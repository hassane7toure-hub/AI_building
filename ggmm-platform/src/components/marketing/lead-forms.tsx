"use client";

import { useActionState } from "react";

import { submitContact, submitPartnership, submitRfq, type LeadActionState } from "@/lib/actions/leads";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const initial: LeadActionState = { ok: false, message: "" };

function FieldError({ errors }: { errors?: string[] }) {
  if (!errors?.length) return null;
  return <p className="text-sm text-red-600">{errors[0]}</p>;
}

export function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, initial);

  return (
    <form action={action} className="space-y-4 rounded-xl border bg-card p-6 shadow-sm">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="contact_name">Nom *</Label>
          <Input id="contact_name" name="contact_name" required autoComplete="name" />
          <FieldError errors={state.fieldErrors?.contact_name} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email *</Label>
          <Input id="email" name="email" type="email" required autoComplete="email" />
          <FieldError errors={state.fieldErrors?.email} />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="company_name">Entreprise</Label>
          <Input id="company_name" name="company_name" autoComplete="organization" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Téléphone</Label>
          <Input id="phone" name="phone" type="tel" autoComplete="tel" />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Message *</Label>
        <Textarea id="message" name="message" required rows={5} />
        <FieldError errors={state.fieldErrors?.message} />
      </div>
      {state.message ? (
        <p className={`text-sm ${state.ok ? "text-green-700" : "text-red-600"}`} role="status">
          {state.message}
        </p>
      ) : null}
      <Button type="submit" disabled={pending}>
        {pending ? "Envoi…" : "Envoyer"}
      </Button>
    </form>
  );
}

export function RfqForm() {
  const [state, action, pending] = useActionState(submitRfq, initial);

  return (
    <form action={action} className="space-y-4 rounded-xl border bg-card p-6 shadow-sm">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="contact_name">Nom *</Label>
          <Input id="contact_name" name="contact_name" required />
          <FieldError errors={state.fieldErrors?.contact_name} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email *</Label>
          <Input id="email" name="email" type="email" required />
          <FieldError errors={state.fieldErrors?.email} />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="company_name">Entreprise</Label>
        <Input id="company_name" name="company_name" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="products_interest">Produits / gamme souhaitée *</Label>
        <Input id="products_interest" name="products_interest" required />
        <FieldError errors={state.fieldErrors?.products_interest} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="estimated_volume">Volume estimé</Label>
        <Input id="estimated_volume" name="estimated_volume" placeholder="Ex. 500 cartons / mois" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Détails *</Label>
        <Textarea id="message" name="message" required rows={4} />
        <FieldError errors={state.fieldErrors?.message} />
      </div>
      {state.message ? (
        <p className={`text-sm ${state.ok ? "text-green-700" : "text-red-600"}`} role="status">
          {state.message}
        </p>
      ) : null}
      <Button type="submit" disabled={pending}>
        {pending ? "Envoi…" : "Envoyer la RFQ"}
      </Button>
    </form>
  );
}

export function PartnershipForm() {
  const [state, action, pending] = useActionState(submitPartnership, initial);

  return (
    <form action={action} className="space-y-4 rounded-xl border bg-card p-6 shadow-sm">
      <div className="space-y-2">
        <Label htmlFor="partnership_type">Type de partenariat *</Label>
        <Input id="partnership_type" name="partnership_type" placeholder="Distribution, grands comptes…" required />
        <FieldError errors={state.fieldErrors?.partnership_type} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="contact_name">Nom *</Label>
          <Input id="contact_name" name="contact_name" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email *</Label>
          <Input id="email" name="email" type="email" required />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="company_name">Entreprise</Label>
        <Input id="company_name" name="company_name" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Message *</Label>
        <Textarea id="message" name="message" required rows={4} />
      </div>
      {state.message ? (
        <p className={`text-sm ${state.ok ? "text-green-700" : "text-red-600"}`} role="status">
          {state.message}
        </p>
      ) : null}
      <Button type="submit" disabled={pending}>
        {pending ? "Envoi…" : "Demander un partenariat"}
      </Button>
    </form>
  );
}
