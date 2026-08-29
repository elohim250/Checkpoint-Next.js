import Image from "next/image";
import type { Project} from "../../Projects";

type Props = {
  project: Project;
  priority?: boolean;
};

export default function ProjectCard({ project, priority = false }: Props) {
  const { title, year, summary, stack, image, url } = project;

  return (
    <article className="grid gap-5">
      {/* fill exige un parent en position: relative avec une hauteur définie */}
      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        className="relative block aspect-[16/10] overflow-hidden rounded border border-rule bg-mist"
      >
        <Image
          src={image}
          alt={`Aperçu du projet ${title}`}
          fill
          sizes="(max-width: 768px) 100vw, 45vw"
          className="object-cover transition-transform duration-500 hover:scale-[1.03]"
          // priority : uniquement pour les images visibles sans scroll
          priority={priority}
        />
      </a>

      <div className="grid gap-3">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-xl">{title}</h3>
          <span className="font-mono text-xs uppercase tracking-widest text-muted">{year}</span>
        </div>

        <p className="text-muted">{summary}</p>

        <ul className="flex flex-wrap gap-2">
          {stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-rule px-3 py-0.5 font-mono text-xs uppercase tracking-widest text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>

        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className="w-fit border-b border-transparent text-sm text-accent transition-colors hover:border-accent"
        >
          Voir le projet →
        </a>
      </div>
    </article>
  );
}