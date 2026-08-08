"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";

import { signInStaff, type AuthActionState } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initial: AuthActionState = { ok: true, message: "" };

export function AdminLoginForm() {
  const params = useSearchParams();
  const error = params.get("error");
  const [state, action, pending] = useActionState(signInStaff, initial);

  return (
    <>
      {error === "unauthorized" ? (
        <p className="mt-4 rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">
          Accès refusé — rôle staff requis.
        </p>
      ) : null}
      {!state.ok && state.message ? (
        <p className="mt-4 rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">
          {state.message}
        </p>
      ) : null}
      <form action={action} className="mt-6 space-y-4">
        <input type="hidden" name="redirect_to" value="/admin" />
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" autoComplete="email" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Mot de passe</Label>
          <Input id="password" name="password" type="password" autoComplete="current-password" required />
        </div>
        <Button type="submit" className="w-full" disabled={pending}>
          {pending ? "Connexion…" : "Se connecter"}
        </Button>
      </form>
    </>
  );
}
