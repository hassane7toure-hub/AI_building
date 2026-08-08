"use server";

import { z } from "zod";

import { createClient } from "@/lib/supabase/server";

const contactSchema = z.object({
  contact_name: z.string().min(2, "Nom requis"),
  email: z.string().email("Email invalide"),
  phone: z.string().optional(),
  company_name: z.string().optional(),
  message: z.string().min(10, "Message trop court"),
});

const rfqSchema = contactSchema.extend({
  products_interest: z.string().min(3, "Précisez les produits"),
  estimated_volume: z.string().optional(),
});

const partnershipSchema = contactSchema.extend({
  partnership_type: z.string().min(2, "Type de partenariat requis"),
});

export type LeadActionState = {
  ok: boolean;
  message: string;
  fieldErrors?: Record<string, string[]>;
};

function mapZodErrors(error: z.ZodError): Record<string, string[]> {
  return error.flatten().fieldErrors as Record<string, string[]>;
}

export async function submitContact(
  _prev: LeadActionState,
  formData: FormData
): Promise<LeadActionState> {
  const parsed = contactSchema.safeParse({
    contact_name: formData.get("contact_name"),
    email: formData.get("email"),
    phone: formData.get("phone") || undefined,
    company_name: formData.get("company_name") || undefined,
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return { ok: false, message: "Vérifiez le formulaire.", fieldErrors: mapZodErrors(parsed.error) };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("leads").insert({
    lead_type: "contact",
    contact_name: parsed.data.contact_name,
    email: parsed.data.email,
    phone: parsed.data.phone,
    company_name: parsed.data.company_name,
    message: parsed.data.message,
    source_page: "/contact",
  });

  if (error) {
    console.error("submitContact", error);
    return { ok: false, message: "Envoi impossible pour le moment. Réessayez plus tard." };
  }

  return { ok: true, message: "Merci — votre message a bien été enregistré." };
}

export async function submitRfq(
  _prev: LeadActionState,
  formData: FormData
): Promise<LeadActionState> {
  const parsed = rfqSchema.safeParse({
    contact_name: formData.get("contact_name"),
    email: formData.get("email"),
    phone: formData.get("phone") || undefined,
    company_name: formData.get("company_name") || undefined,
    message: formData.get("message"),
    products_interest: formData.get("products_interest"),
    estimated_volume: formData.get("estimated_volume") || undefined,
  });

  if (!parsed.success) {
    return { ok: false, message: "Vérifiez le formulaire.", fieldErrors: mapZodErrors(parsed.error) };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("leads").insert({
    lead_type: "rfq",
    contact_name: parsed.data.contact_name,
    email: parsed.data.email,
    phone: parsed.data.phone,
    company_name: parsed.data.company_name,
    message: parsed.data.message,
    source_page: "/demande-devis",
    payload: {
      products_interest: parsed.data.products_interest,
      estimated_volume: parsed.data.estimated_volume,
    },
  });

  if (error) {
    console.error("submitRfq", error);
    return { ok: false, message: "Envoi impossible pour le moment. Réessayez plus tard." };
  }

  return { ok: true, message: "Demande de prix enregistrée — nous vous recontacterons." };
}

export async function submitPartnership(
  _prev: LeadActionState,
  formData: FormData
): Promise<LeadActionState> {
  const parsed = partnershipSchema.safeParse({
    contact_name: formData.get("contact_name"),
    email: formData.get("email"),
    phone: formData.get("phone") || undefined,
    company_name: formData.get("company_name") || undefined,
    message: formData.get("message"),
    partnership_type: formData.get("partnership_type"),
  });

  if (!parsed.success) {
    return { ok: false, message: "Vérifiez le formulaire.", fieldErrors: mapZodErrors(parsed.error) };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("leads").insert({
    lead_type: "partnership",
    contact_name: parsed.data.contact_name,
    email: parsed.data.email,
    phone: parsed.data.phone,
    company_name: parsed.data.company_name,
    message: parsed.data.message,
    source_page: "/partenariat",
    payload: { partnership_type: parsed.data.partnership_type },
  });

  if (error) {
    console.error("submitPartnership", error);
    return { ok: false, message: "Envoi impossible pour le moment. Réessayez plus tard." };
  }

  return { ok: true, message: "Demande de partenariat enregistrée." };
}
