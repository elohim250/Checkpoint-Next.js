import type { Metadata } from "next";
import ProjectCard from "./_components/ProjectCards";
import { projects } from "../Projects";

export const metadata: Metadata = { title: "Projets" };

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 pt-16 md:px-12 md:pt-24">
      <header className="mb-12 grid gap-5 border-b border-rule pb-12">
        <span className="font-mono text-xs uppercase tracking-widest text-muted">
          Projets · {projects.length}
        </span>
        <h1 className="font-display text-4xl tracking-tight md:text-6xl">
          Ce que j&apos;ai construit.
        </h1>
        <p className="max-w-[50ch] text-muted">
          Une sélection de projets clients et personnels. Chaque fiche renvoie vers le site
          en ligne ou le dépôt de code.
        </p>
      </header>

      <div className="grid gap-14 md:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} priority={index < 2} />
        ))}
      </div>
    </div>
  );
}