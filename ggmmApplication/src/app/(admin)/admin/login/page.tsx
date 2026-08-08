import { Suspense } from "react";
import Link from "next/link";

import { AdminLoginForm } from "@/components/admin/login-form";

export default function AdminLoginPage() {
  return (
    <div className="theme-erp flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-sm rounded-xl border bg-card p-8 shadow-sm">
        <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Back-office</p>
        <h1 className="mt-2 text-2xl font-semibold">Connexion GGMM</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Compte staff (Supabase Auth + rôle dans <code className="text-xs">user_roles</code>).
        </p>
        <Suspense fallback={null}>
          <AdminLoginForm />
        </Suspense>
        <Link href="/" className="mt-6 block text-center text-sm text-muted-foreground hover:text-foreground">
          ← Retour au site
        </Link>
      </div>
    </div>
  );
}
