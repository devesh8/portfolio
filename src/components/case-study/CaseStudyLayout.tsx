import { useEffect, useRef, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Pill } from "@/components/ui/Button";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Reveal } from "@/components/ui/Reveal";
import { Accent } from "@/components/ui/Section";
import { framework } from "@/data/framework";
import type { Project } from "@/data/projects";
import { TBA } from "@/data/site";
import { scrollToId, useScrollSpy } from "@/hooks";
import { cn } from "@/utils/cn";

const sectionIds = framework.map((section) => section.id);

function CaseStudyHero({ project }: { project: Project }) {
  const meta = [
    { label: "Domain", value: project.domain },
    { label: "Role", value: project.role },
    { label: "Duration", value: project.duration },
    { label: "Team", value: project.team },
    { label: "Status", value: project.status },
    { label: "Tools", value: project.tools.length ? project.tools.join(", ") : TBA },
  ];

  return (
    <header className="relative overflow-hidden pb-14 pt-6 lg:pb-20 lg:pt-12">
      <div aria-hidden className="pointer-events-none absolute -right-48 -top-56 size-[40rem] rounded-full bg-brand-soft/70 blur-3xl" />
      <div className="container-page relative">
        <Reveal>
          <Link
            to="/design"
            className="group inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-semibold text-fg-secondary transition-colors hover:text-brand"
          >
            <ArrowLeft aria-hidden className="size-4 transition-transform duration-300 ease-soft group-hover:-translate-x-1" />
            All case studies
          </Link>

          <ul aria-label="Domain and tags" className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag, index) => (
              <li key={tag}>
                <Pill tone={index === 0 ? "brand" : "neutral"}>{tag}</Pill>
              </li>
            ))}
          </ul>

          <p className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-[1.625rem] font-semibold leading-none tracking-tight text-fg">{project.name}</span>
            <span className="t-mono text-fg-muted">
              Case study{project.client ? ` · ${project.client}` : ""} · {project.type}
            </span>
          </p>
          <h1 className="t-h1 mt-4 max-w-4xl text-fg">
            {project.headline.before} <Accent>{project.headline.accent}</Accent>
          </h1>
          <p className="t-lead mt-6 max-w-2xl text-fg-secondary">{project.problemSolved}</p>
        </Reveal>

        <Reveal delay={100}>
          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-y border-line py-7 sm:grid-cols-3 lg:grid-cols-6">
            {meta.map((item) => (
              <div key={item.label}>
                <dt className="t-eyebrow text-fg-muted">{item.label}</dt>
                <dd className="mt-2 font-medium leading-snug text-fg">{item.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={160} className="mt-10">
          <h2 className="t-eyebrow text-brand">Outcome summary · {project.outcomeContext}</h2>
          <ul className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            {project.heroStats.map((stat) => (
              <li key={stat.label} className="rounded-2xl border border-line bg-card p-5 shadow-card">
                <p className="text-[clamp(1.6rem,1.2rem+1.6vw,2.4rem)] font-semibold leading-none tracking-tight text-brand">{stat.value}</p>
                <p className="t-small mt-3 text-fg-secondary">{stat.label}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={220} className="mt-10">
          <ImageSlot
            src={project.media.hero}
            alt={`${project.name} hero image showing the main product screen`}
            label={`${project.name} hero image`}
            hint="1920 × 1080"
            ratio="aspect-[4/3] sm:aspect-[16/9]"
            rounded="rounded-3xl"
          />
        </Reveal>
      </div>
    </header>
  );
}

interface CaseStudyLayoutProps {
  project: Project;
  children: ReactNode;
}

/** Case study shell: hero, section navigation with scroll-spy, and the content column. */
export function CaseStudyLayout({ project, children }: CaseStudyLayoutProps) {
  const active = useScrollSpy(sectionIds);
  const chipRail = useRef<HTMLUListElement>(null);

  // Keep the active chip in view on small screens without touching page scroll.
  useEffect(() => {
    const rail = chipRail.current;
    const chip = rail?.querySelector<HTMLElement>(`[data-chip="${active}"]`);
    if (!rail || !chip) return;
    rail.scrollTo({ left: chip.offsetLeft - rail.clientWidth / 2 + chip.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  return (
    <article>
      <CaseStudyHero project={project} />

      {/* Small screens: horizontal chip rail */}
      <nav
        aria-label="Case study sections"
        className="sticky top-0 z-30 border-y border-line bg-canvas/90 backdrop-blur-md md:top-20 lg:hidden"
      >
        <ul ref={chipRail} className="relative flex gap-2 overflow-x-auto px-5 py-2 [scrollbar-width:none] sm:px-8 [&::-webkit-scrollbar]:hidden">
          {framework.map((section) => (
            <li key={section.id} className="shrink-0">
              <button
                type="button"
                data-chip={section.id}
                aria-current={active === section.id ? "true" : undefined}
                onClick={() => scrollToId(section.id)}
                className={cn(
                  "min-h-11 whitespace-nowrap rounded-full border px-4 text-[0.875rem] font-semibold tracking-tight transition-colors duration-300",
                  active === section.id ? "border-fg bg-fg text-on-inverse" : "border-line bg-card text-fg-secondary",
                )}
              >
                {section.title}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="container-page grid gap-10 pb-8 pt-14 lg:grid-cols-12 lg:pt-20">
        {/* Large screens: sticky index */}
        <aside className="hidden lg:col-span-3 lg:block">
          <nav aria-label="Case study sections" className="sticky top-28">
            <p className="t-eyebrow text-fg-muted">In this case study</p>
            <ol className="mt-4 border-l border-line">
              {framework.map((section, index) => {
                const current = active === section.id;
                return (
                  <li key={section.id}>
                    <button
                      type="button"
                      aria-current={current ? "true" : undefined}
                      onClick={() => scrollToId(section.id)}
                      className={cn(
                        "-ml-px flex min-h-10 w-full items-baseline gap-3 border-l-2 py-1.5 pl-4 text-left text-[0.9375rem] transition-colors duration-300",
                        current
                          ? "border-accent font-semibold text-fg"
                          : "border-transparent text-fg-muted hover:border-line-strong hover:text-fg",
                      )}
                    >
                      <span className={cn("t-mono", current ? "text-accent" : "text-fg-muted")}>{String(index + 1).padStart(2, "0")}</span>
                      {section.title}
                    </button>
                  </li>
                );
              })}
            </ol>
          </nav>
        </aside>

        <div className="min-w-0 space-y-24 lg:col-span-9 lg:space-y-32">{children}</div>
      </div>
    </article>
  );
}
