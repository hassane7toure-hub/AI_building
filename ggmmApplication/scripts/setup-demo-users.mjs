/**
 * Provisionne comptes démo GGMM (admin + client B2B) via Supabase Auth Admin.
 *
 * Prérequis :
 * - Migrations appliquées sur le projet (voir docs/setup-supabase-fr.md)
 * - seed.sql exécuté (produits)
 * - .env.local : NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY
 *
 * Usage :
 *   node scripts/setup-demo-users.mjs
 *
 * Variables optionnelles :
 *   DEMO_ADMIN_EMAIL, DEMO_ADMIN_PASSWORD
 *   DEMO_B2B_EMAIL, DEMO_B2B_PASSWORD
 */
import { createClient } from "@supabase/supabase-js";
import { readFileSync, existsSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");

function loadEnvLocal() {
  const path = resolve(root, ".env.local");
  if (!existsSync(path)) return;
  for (const line of readFileSync(path, "utf8").split(/\r?\n/)) {
    const m = line.match(/^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/);
    if (!m) continue;
    const key = m[1];
    let val = m[2].trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = val;
  }
}

loadEnvLocal();

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const ADMIN_EMAIL = process.env.DEMO_ADMIN_EMAIL ?? "admin@ggmm.local";
const ADMIN_PASSWORD = process.env.DEMO_ADMIN_PASSWORD ?? "GgmmAdmin2026!";
const B2B_EMAIL = process.env.DEMO_B2B_EMAIL ?? "client@ggmm.local";
const B2B_PASSWORD = process.env.DEMO_B2B_PASSWORD ?? "GgmmClient2026!";

if (!url || !serviceKey) {
  console.error("Manque NEXT_PUBLIC_SUPABASE_URL ou SUPABASE_SERVICE_ROLE_KEY dans .env.local");
  process.exit(1);
}

if (!url.includes(".supabase.co") && !url.includes("127.0.0.1") && !url.includes("localhost")) {
  console.warn(
    "⚠ L’URL Supabase semble incorrecte. Attendu : https://VOTRE_REF.supabase.co (Dashboard → Settings → API)"
  );
}

const admin = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

async function findUserByEmail(email) {
  const { data, error } = await admin.auth.admin.listUsers({ perPage: 1000 });
  if (error) throw error;
  return data.users.find((u) => u.email?.toLowerCase() === email.toLowerCase()) ?? null;
}

async function ensureUser(email, password, metadata) {
  const existing = await findUserByEmail(email);
  if (existing) {
    console.log(`  Utilisateur existant : ${email} (${existing.id})`);
    return existing.id;
  }
  const { data, error } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: metadata,
  });
  if (error) throw error;
  console.log(`  Créé : ${email} (${data.user.id})`);
  return data.user.id;
}

async function main() {
  console.log("Connexion Supabase…", url.replace(/\/\/.*@/, "//***@"));

  const { error: pingErr } = await admin.from("products").select("id").limit(1);
  if (pingErr) {
    console.error("\nImpossible d’accéder à la table products :", pingErr.message);
    console.error("→ Appliquez d’abord les migrations SQL (docs/setup-supabase-fr.md).");
    process.exit(1);
  }

  console.log("\n1) Comptes Auth");
  const adminId = await ensureUser(ADMIN_EMAIL, ADMIN_PASSWORD, { full_name: "Admin GGMM" });
  const b2bId = await ensureUser(B2B_EMAIL, B2B_PASSWORD, { full_name: "Client démo B2B" });

  console.log("\n2) Rôles");
  const { error: roleAdminErr } = await admin.from("user_roles").upsert(
    { user_id: adminId, role: "super_admin" },
    { onConflict: "user_id,role" }
  );
  if (roleAdminErr) throw roleAdminErr;

  const { error: roleB2bErr } = await admin.from("user_roles").upsert(
    { user_id: b2bId, role: "b2b_client" },
    { onConflict: "user_id,role" }
  );
  if (roleB2bErr) throw roleB2bErr;
  console.log("  super_admin + b2b_client OK");

  console.log("\n3) Fiche client (parties) + tarifs");
  const category = "retailer";

  let partyId;
  const { data: existingParty } = await admin
    .from("parties")
    .select("id")
    .eq("email", B2B_EMAIL)
    .maybeSingle();

  if (existingParty?.id) {
    partyId = existingParty.id;
    console.log("  Party existante :", partyId);
  } else {
    const { data: party, error: partyErr } = await admin
      .from("parties")
      .insert({
        party_type: "customer",
        legal_name: "Distributeur Démo Ratoma SARL",
        trade_name: "Point focal démo",
        email: B2B_EMAIL,
        phone: "+224 622 41 18 47",
        address: "Ratoma, Conakry",
        customer_category: category,
        credit_limit: 5000000,
      })
      .select("id")
      .single();
    if (partyErr) throw partyErr;
    partyId = party.id;
    console.log("  Party créée :", partyId);
  }

  const { error: profileErr } = await admin.from("user_profiles").upsert(
    {
      id: b2bId,
      full_name: "Client démo B2B",
      party_id: partyId,
      is_active: true,
    },
    { onConflict: "id" }
  );
  if (profileErr) throw profileErr;

  const { error: adminProfileErr } = await admin.from("user_profiles").upsert(
    {
      id: adminId,
      full_name: "Admin GGMM",
      is_active: true,
    },
    { onConflict: "id" }
  );
  if (adminProfileErr) throw adminProfileErr;

  let listId;
  const { data: existingList } = await admin
    .from("price_lists")
    .select("id")
    .eq("code", "LIST-RETAIL-DEMO")
    .maybeSingle();

  if (existingList?.id) {
    listId = existingList.id;
  } else {
    const { data: list, error: listErr } = await admin
      .from("price_lists")
      .insert({
        code: "LIST-RETAIL-DEMO",
        name: "Tarif détaillants — démo",
        currency: "XOF",
        customer_category: category,
        is_active: true,
      })
      .select("id")
      .single();
    if (listErr) throw listErr;
    listId = list.id;
    console.log("  Liste de prix créée :", listId);
  }

  const { data: products, error: prodErr } = await admin
    .from("products")
    .select("id, sku")
    .eq("is_active", true);
  if (prodErr) throw prodErr;

  const demoPrices = {
    "PAR-001": 85000,
    "DET-900": 12000,
    "DET-450": 7500,
    "DET-300": 5500,
    "CG-001": 25000,
  };

  for (const p of products ?? []) {
    const unitPrice = demoPrices[p.sku];
    if (unitPrice == null) continue;
    const { error } = await admin.from("price_list_items").upsert(
      {
        price_list_id: listId,
        product_id: p.id,
        unit_price: unitPrice,
        min_qty: 1,
      },
      { onConflict: "price_list_id,product_id" }
    );
    if (error) throw error;
  }
  console.log("  Prix B2B associés (liste retailer)");

  console.log("\n✅ Terminé.\n");
  console.log("Admin back-office :");
  console.log(`  URL      http://localhost:3000/admin/login`);
  console.log(`  Email    ${ADMIN_EMAIL}`);
  console.log(`  Mot de passe  ${ADMIN_PASSWORD}`);
  console.log("\nClient B2B :");
  console.log(`  URL      http://localhost:3000/portal/login`);
  console.log(`  Email    ${B2B_EMAIL}`);
  console.log(`  Mot de passe  ${B2B_PASSWORD}`);
  console.log("\nChangez ces mots de passe en production.\n");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
