import React from 'react'
import ContactForm from './_components/ContactForm'


const channels = [
  { label: "E-mail", value: "bamba@example.com", href: "mailto:bamba@example.com" },
  { label: "GitHub", value: "github.com/bambadjigal", href: "https://github.com" },
  { label: "LinkedIn", value: "in/bambadjigal", href: "https://linkedin.com" },
];
 
export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 pt-16 md:px-12 md:pt-24">
      <header className="mb-12 grid gap-5 border-b border-rule pb-12">
        <span className="font-mono text-xs uppercase tracking-widest text-muted">Contact</span>
        <h1 className="font-display text-4xl tracking-tight md:text-6xl">
          Parlons de votre projet.
        </h1>
        <p className="max-w-[48ch] text-muted">
          Décrivez en quelques lignes ce que vous voulez construire. Je réponds sous
          48 heures, avec une première estimation de délai.
        </p>
      </header>
 
      <div className="grid gap-10 md:grid-cols-[1.3fr_1fr] md:gap-16">
        <ContactForm />
 
        <aside className="grid content-start gap-6">
          {channels.map(({ label, value, href }) => (
            <div key={label} className="grid gap-1.5 border-b border-rule pb-5">
              <span className="font-mono text-xs uppercase tracking-widest text-muted">
                {label}
              </span>
              <a
                href={href}
                className="w-fit border-b border-transparent transition-colors hover:border-accent"
              >
                {value}
              </a>
            </div>
          ))}
        </aside>
      </div>
    </div>
  );
}
 