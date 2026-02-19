import Button from "./Button";
import Image from "next/image";

export type Project = {
  title: string;
  tag: string;
  description: string;
  highlights: string[];
  githubUrl: string;
  caseStudyUrl: string;
  imageSrc?: string;
  imageAlt?: string;
  stack?: string[];
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <div
      className="rounded-3xl border border-neutral-800/60 bg-neutral-900/40 p-6 backdrop-blur-xl
      shadow-[0_10px_40px_rgba(0,0,0,0.35)] transition will-change-transform
      hover:-translate-y-0.5 hover:bg-neutral-900/55 hover:border-violet-500/30
      hover:ring-1 hover:ring-violet-500/15"
    >
      {project.imageSrc ? (
        <div className="relative mb-4 aspect-16/10 overflow-hidden rounded-2xl border border-neutral-800/60 bg-neutral-950/40">
          <Image
            src={project.imageSrc}
            alt={project.imageAlt ?? project.title}
            fill
            className="object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/35 via-transparent to-transparent" />
        </div>
      ) : null}

      <div className="text-sm text-neutral-400">{project.tag}</div>

      <h3 className="mt-2 text-xl font-semibold tracking-tight text-neutral-50">
        {project.title}
      </h3>

      {project.stack?.length ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <span
              key={s}
              className="rounded-full border border-violet-500/15 bg-violet-500/10 px-2.5 py-1 text-xs text-violet-200"
            >
              {s}
            </span>
          ))}
        </div>
      ) : null}

      <p className="mt-3 text-sm leading-6 text-neutral-300">
        {project.description}
      </p>

      <ul className="mt-4 space-y-2 text-sm text-neutral-200">
        {project.highlights.map((h) => (
          <li key={h} className="flex gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-300/80" />
            <span>{h}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex gap-3">
        <Button href={project.caseStudyUrl} variant="secondary">
          Case Study
        </Button>
        {/*<Button href={project.githubUrl} target="_blank" rel="noreferrer">
          GitHub
        </Button>*/}
      </div>
    </div>
  );
}

export function FeaturedProject({ project }: { project: Project }) {
  return (
    <div
      className="rounded-3xl border border-neutral-800/60 bg-neutral-900/40 p-6 backdrop-blur-xl
      shadow-[0_10px_50px_rgba(0,0,0,0.4)] transition
      hover:bg-neutral-900/55 hover:border-violet-500/30
      hover:ring-1 hover:ring-violet-500/15"
    >
      <div className="grid gap-6 md:grid-cols-2 md:items-center">
        <div className="relative aspect-16/10 overflow-hidden rounded-2xl border border-neutral-800/60 bg-neutral-950/40">
          {project.imageSrc ? (
            <Image
              src={project.imageSrc}
              alt={project.imageAlt ?? project.title}
              fill
              className="object-cover"
              priority
            />
          ) : null}
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/35 via-transparent to-transparent" />
        </div>

        <div>
          <div className="text-sm text-neutral-400">
            {project.tag} <span className="text-violet-300/80">• Featured</span>
          </div>

          <h3 className="mt-2 text-xl font-semibold tracking-tight text-neutral-50">
            {project.title}
          </h3>

          {project.stack?.length ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-violet-500/15 bg-violet-500/10 px-2.5 py-1 text-xs text-violet-200"
                >
                  {s}
                </span>
              ))}
            </div>
          ) : null}

          <p className="mt-3 text-sm leading-6 text-neutral-300">
            {project.description}
          </p>

          <ul className="mt-4 space-y-2 text-sm text-neutral-200">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-300/80" />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex gap-3">
            <Button href={project.caseStudyUrl} variant="secondary">
              Case Study
            </Button>
            <Button href={project.githubUrl} target="_blank" rel="noreferrer">
              GitHub
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
