import { ContactCTA } from "@/components/ContactCTA";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { Accent, Eyebrow, SectionHeading } from "@/components/ui/Section";
import { scienceLenses } from "@/data/framework";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { useDocumentTitle } from "@/hooks";

export function DesignPage() {
  useDocumentTitle(`Design case studies — ${site.name}`);

  return (
    <>
      <section aria-labelledby="design-title" className="relative overflow-hidden pb-14 pt-10 lg:pb-20 lg:pt-20">
        <div aria-hidden className="pointer-events-none absolute -right-48 -top-48 size-[38rem] rounded-full bg-brand-soft/70 blur-3xl" />
        <div className="container-page relative">
          <SectionHeading
            as="h1"
            eyebrow="Design · Case studies"
            title={
              <span id="design-title">
                Complex workflows, <Accent>made usable.</Accent>
              </span>
            }
            lead="Three products across real estate, recruitment, and a kids’ activity marketplace. Each case study covers the problem, the people, the decisions, and the evidence."
          />

          {/* How each case study is told */}
          <Reveal delay={120} className="mt-12 rounded-3xl border border-line bg-card/70 p-6 sm:p-8">
            <Eyebrow>How every case study is told: eight lenses</Eyebrow>
            <ol className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
              {scienceLenses.map((lens, index) => (
                <li key={lens.id} className="flex gap-3">
                  <span className="t-mono mt-0.5 text-accent">{String(index + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block font-semibold leading-snug tracking-tight text-fg">{lens.title}</span>
                    <span className="t-small block text-fg-muted">{lens.lens}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section aria-label="Projects" className="pb-8">
        <div className="container-page">
          <ul className="space-y-8 lg:space-y-10">
            {projects.map((project, index) => (
              <Reveal as="li" key={project.slug}>
                <ProjectCard project={project} flip={index % 2 === 1} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <ContactCTA
        title={
          <>
            Want the detail behind <Accent tone="dark">a decision?</Accent>
          </>
        }
        body="I’m happy to walk through any of these projects: the research, the trade-offs, and what I would do differently."
      />
    </>
  );
}
