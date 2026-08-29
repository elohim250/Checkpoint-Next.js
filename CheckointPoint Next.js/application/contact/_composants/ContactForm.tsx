"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";

const EMAIL = "bamba@example.com";

type FormState = {
  name: string;
  email: string;
  message: string;
};

const inputClass =
  "rounded border border-rule px-3.5 py-2.5 outline-none transition-colors hover:border-muted focus:border-accent";

const labelClass = "font-mono text-xs uppercase tracking-widest text-muted";

export default function ContactForm() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });

  const update =
    (field: keyof FormState) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((current) => ({ ...current, [field]: event.target.value }));

  // Sans back-end : on ouvre le client mail pré-rempli. Pour stocker les
  // messages, remplacez par un fetch("/api/contact") + app/api/contact/route.ts
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Contact portfolio — ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <form onSubmit={handleSubmit} className="grid content-start gap-6">
      <div className="grid gap-2">
        <label htmlFor="name" className={labelClass}>Nom</label>
        <input id="name" type="text" required value={form.name} onChange={update("name")} className={inputClass} />
      </div>

      <div className="grid gap-2">
        <label htmlFor="email" className={labelClass}>E-mail</label>
        <input id="email" type="email" required value={form.email} onChange={update("email")} className={inputClass} />
      </div>

      <div className="grid gap-2">
        <label htmlFor="message" className={labelClass}>Message</label>
        <textarea id="message" rows={6} required value={form.message} onChange={update("message")} className={inputClass} />
      </div>

      <button
        type="submit"
        className="w-fit cursor-pointer rounded bg-accent px-6 py-2.5 text-sm text-white transition-colors hover:bg-ink"
      >
        Envoyer le message
      </button>
    </form>
  );
}