import type { Metadata } from "next";

export const metadata: Metadata = { title: "À propos" };

const skills = [
  { group: "Front-end", items: ["JavaScript / TypeScript", "React", "Next.js", "Tailwind CSS"] },
  { group: "Back-end", items: ["Node.js", "Express", "MongoDB", "API REST"] },
  { group: "Outils", items: ["Git", "Vercel", "Railway", "Cloudinary"] },
];

const timeline = [
  {
    period: "2023",
    title: "Bootcamp développement web",
    detail: "Bascule vers le développement, six mois intensifs sur la stack JavaScript.",
  },
  {
    period: "2023 — aujourd'hui",
    title: "Formateur développement web",
    detail: "Accompagnement de promotions entières, du premier commit au projet final.",
  },
  {
    period: "2024 — aujourd'hui",
    title: "Freelance",
    detail: "Sites et applications sur mesure pour des clients au Sénégal et ailleurs.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 pt-16 md:px-12 md:pt-24">
      <header className="grid gap-5 border-b border-rule pb-12">
        <span className="font-mono text-xs uppercase tracking-widest text-muted">À propos</span>
        <h1 className="max-w-[18ch] font-display text-4xl tracking-tight md:text-6xl">
          Du code, et des gens à qui l&apos;expliquer.
        </h1>
        <p className="max-w-[54ch] text-muted">
          J&apos;ai commencé le développement web en 2023 par un bootcamp. Depuis, je partage
          mon temps entre la formation de développeurs juniors et mes projets clients. Les
          deux se nourrissent : enseigner oblige à comprendre vraiment, développer donne de
          quoi enseigner.
        </p>
      </header>

      <section className="border-b border-rule py-12">
        <h2 className="mb-8 font-display text-2xl md:text-3xl">Compétences</h2>
        <div className="grid gap-8 sm:grid-cols-3">
          {skills.map(({ group, items }) => (
            <div key={group} className="grid content-start gap-3">
              <span className="font-mono text-xs uppercase tracking-widest text-muted">
                {group}
              </span>
              <ul className="grid gap-1.5">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="py-12">
        <h2 className="mb-8 font-display text-2xl md:text-3xl">Parcours</h2>
        <ol className="grid gap-8">
          {timeline.map(({ period, title, detail }) => (
            <li key={title} className="grid items-start gap-2 sm:grid-cols-[12rem_1fr] sm:gap-4">
              <span className="font-mono text-xs uppercase tracking-widest text-muted">
                {period}
              </span>
              <div>
                <h3 className="mb-1 font-display text-xl">{title}</h3>
                <p className="text-muted">{detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}