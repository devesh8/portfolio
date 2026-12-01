import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { TBA } from "@/data/site";
import { spotlightMove } from "@/hooks";
import { Pill } from "./ui/Button";
import { ProjectThumb } from "./ProjectThumb";
import { cn } from "@/utils/cn";

const cardBase =
  "spotlight group relative rounded-3xl border border-line bg-card shadow-card transition duration-500 ease-soft hover:-translate-y-1 hover:scale-[1.01] hover:border-brand/30 hover:shadow-lift focus-within:border-brand/40";

function Cta() {
  return (
    <span className="inline-flex min-h-11 items-center gap-2 font-semibold tracking-tight text-brand">
      View case study
      <ArrowRight aria-hidden className="size-4 transition-transform duration-300 ease-soft group-hover:translate-x-1.5" />
    </span>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="t-eyebrow text-fg-muted">{label}</dt>
      <dd className="mt-1.5 font-medium leading-snug text-fg">{value}</dd>
    </div>
  );
}

/** Full project card for the Design tab. The whole card is one link target. */
export function ProjectCard({ project, flip = false }: { project: Project; flip?: boolean }) {
  const titleId = `project-${project.slug}`;
  return (
    <article onPointerMove={spotlightMove} aria-labelledby={titleId} className={cn(cardBase, "p-4 sm:p-6 lg:p-8")}>
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <ProjectThumb project={project} preferCard className={cn("lg:aspect-[5/4]", flip && "lg:order-2")} />

        <div className="px-1 pb-2 sm:px-2 lg:px-0 lg:pb-0">
          <ul aria-label="Domain and tags" className="flex flex-wrap gap-2">
            {project.tags.map((tag, index) => (
              <li key={tag}>
                <Pill tone={index === 0 ? "brand" : "neutral"}>{tag}</Pill>
              </li>
            ))}
          </ul>

          <h2 id={titleId} className="t-h2 mt-5 text-fg">
            <Link to={`/design/${project.slug}`} className="rounded-lg after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-brand">
              {project.name}
            </Link>
          </h2>
          <p className="mt-4 text-fg-secondary">{project.problemSolved}</p>

          <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5">
            <div className="col-span-2">
              <Meta label="Target user" value={project.targetUser} />
            </div>
            <Meta label="Role" value={project.role} />
            <Meta label="Duration" value={project.duration} />
            <Meta label="Domain" value={project.domain} />
            <Meta label="Tools" value={project.tools.length ? project.tools.join(", ") : TBA} />
          </dl>

          <div className="mt-7 rounded-2xl border border-brand/15 bg-brand-soft/60 p-4 sm:p-5">
            <p className="t-eyebrow text-brand">Top outcome</p>
            <p className="mt-2 text-[1.125rem] font-semibold leading-snug tracking-tight text-fg">{project.topOutcome}</p>
            <p className="t-mono mt-1.5 text-fg-secondary">{project.outcomeContext}</p>
          </div>

          <div className="mt-5">
            <Cta />
          </div>
        </div>
      </div>
    </article>
  );
}

/** Compact card for the Featured Projects preview on the Personal tab. */
export function ProjectCardCompact({ project }: { project: Project }) {
  const titleId = `featured-${project.slug}`;
  return (
    <article onPointerMove={spotlightMove} aria-labelledby={titleId} className={cn(cardBase, "flex h-full flex-col p-4 sm:p-5")}>
      <ProjectThumb project={project} />
      <div className="flex flex-1 flex-col px-1 pt-6 sm:px-2">
        <div className="flex">
          <Pill tone="brand">{project.domain}</Pill>
        </div>
        <p className="t-mono mt-4 text-fg-muted">{project.role}</p>
        <h3 id={titleId} className="t-h3 mt-1.5 text-fg">
          <Link to={`/design/${project.slug}`} className="rounded-lg after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-brand">
            {project.name}
          </Link>
        </h3>
        <p className="t-small mt-2 text-fg-secondary">
          {project.headline.before} {project.headline.accent}
        </p>
        <p className="mt-5 border-t border-line pt-4 font-semibold leading-snug tracking-tight text-fg">{project.topOutcome}</p>
        <div className="mt-auto pt-3">
          <Cta />
        </div>
      </div>
    </article>
  );
}
