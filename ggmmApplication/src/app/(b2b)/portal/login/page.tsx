"use client";

import { useActionState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

import { signInStaff, type AuthActionState } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initial: AuthActionState = { ok: true, message: "" };

function PortalLoginForm() {
  const params = useSearchParams();
  const error = params.get("error");
  const [state, action, pending] = useActionState(signInStaff, initial);

  return (
    <>
      {error === "unauthorized" ? (
        <p className="mt-4 rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">
          Compte B2B requis (rôle <code className="text-xs">b2b_client</code>).
        </p>
      ) : null}
      {!state.ok && state.message ? (
        <p className="mt-4 rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">
          {state.message}
        </p>
      ) : null}
      <form action={action} className="mt-6 space-y-4">
        <input type="hidden" name="redirect_to" value="/portal" />
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" autoComplete="email" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Mot de passe</Label>
          <Input id="password" name="password" type="password" autoComplete="current-password" required />
        </div>
        <Button type="submit" className="w-full" disabled={pending}>
          {pending ? "Connexion…" : "Accéder au portail"}
        </Button>
      </form>
    </>
  );
}

export default function PortalLoginPage() {
  return (
    <div className="theme-erp flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-sm rounded-xl border bg-card p-8 shadow-sm">
        <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">B2B</p>
        <h1 className="mt-2 text-2xl font-semibold">Connexion client</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Consultez vos tarifs, commandes et documents commerciaux.
        </p>
        <Suspense fallback={null}>
          <PortalLoginForm />
        </Suspense>
        <Link href="/" className="mt-6 block text-center text-sm text-muted-foreground hover:text-foreground">
          ← Site public
        </Link>
      </div>
    </div>
  );
}
