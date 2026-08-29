import Image from "next/image";
import Link from "next/link";
import ProjectCards from "./projects/_components/ProjectCards";
import { projects } from "./Projects";


export default function HomePage() {
  const featured = projects.slice(0, 2);

  return (
    <>
      <section className="mx-auto grid max-w-5xl items-center gap-10 px-6 pb-16 pt-20 md:grid-cols-[1.4fr_1fr] md:px-12 md:pt-28">
        <div className="grid justify-items-start gap-6">
          <span className="font-mono text-xs uppercase tracking-widest text-muted">
            Développeur web fullstack · Dakar
          </span>

          <h1 className="max-w-[16ch] font-display text-4xl leading-[1.05] tracking-tight md:text-6xl">
            Je conçois et je livre des applications web de bout en bout.
          </h1>

          <p className="max-w-[46ch] text-muted">
            Next.js côté interface, Node.js et MongoDB côté serveur. Je forme aussi des
            développeurs juniors depuis trois ans, ce qui m&apos;a appris à écrire du code
            que quelqu&apos;un d&apos;autre peut reprendre.
          </p>

          <div className="mt-2 flex flex-wrap gap-3 text-sm">
            <Link
              href="/projects"
              className="rounded bg-accent px-6 py-2.5 text-white transition-colors hover:bg-ink"
            >
              Voir les projets
            </Link>
            <Link
              href="/contact"
              className="rounded border border-rule px-6 py-2.5 transition-colors hover:bg-mist"
            >
              Me contacter
            </Link>
          </div>
        </div>

        {/* Taille connue à l'avance : width/height plutôt que fill */}
        <Image
          src="/images/profile.jpeg"
          alt="Portrait de Bamba Djigal"
          width={320}
          height={320}
          priority
          className="order-first w-full max-w-[220px] rounded border border-rule bg-mist md:order-none md:max-w-none"
        />
      </section>

      <section className="mx-auto max-w-5xl px-6 md:px-12">
        <div className="mb-10 flex items-baseline justify-between gap-4 border-b border-rule pb-5">
          <h2 className="font-display text-2xl md:text-3xl">Travaux récents</h2>
          <Link href="/projects" className="text-sm text-accent">
            Tout voir
          </Link>
        </div>

         <div className="grid gap-12 md:grid-cols-2">
          {featured.map((project) => (
            <ProjectCards key={project.slug} project={project} />
          ))}
        </div> 
      </section>
    </>
  );
}