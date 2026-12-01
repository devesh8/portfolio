import { skillGroups, tools } from "@/data/site";
import { Reveal } from "./ui/Reveal";
import { Accent, SectionHeading } from "./ui/Section";
import { cn } from "@/utils/cn";

export function SkillsSection() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="pb-8 pt-24 lg:pb-12 lg:pt-36">
      <div className="container-page">
        <SectionHeading
          eyebrow="Skills and tools"
          title={
            <span id="skills-title">
              Research to interface, <Accent>and the system behind it.</Accent>
            </span>
          }
          lead="The skills below are the ones used across the three case studies in this portfolio."
        />

        <div className="mt-14 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:col-span-7">
            {skillGroups.map((group, index) => (
              <Reveal key={group.title} delay={index * 70} className="border-t border-line pt-5">
                <h3 className="t-eyebrow text-brand">{group.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-baseline gap-3 font-medium text-fg">
                      <span aria-hidden className="size-1.5 shrink-0 -translate-y-0.5 rounded-full bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120} className="lg:col-span-5">
            <div className="rounded-3xl border border-line bg-card p-6 shadow-card sm:p-8">
              <h3 className="t-eyebrow text-brand">Tools</h3>
              <ul className="mt-5 space-y-3">
                {tools.map((tool) => (
                  <li
                    key={tool.name}
                    className={cn(
                      "flex min-h-14 flex-col justify-center rounded-xl border px-4 py-3",
                      tool.pending ? "border-dashed border-line-strong/60 bg-canvas-alt/50" : "border-line bg-canvas",
                    )}
                  >
                    <span className={cn("font-semibold tracking-tight", tool.pending ? "text-fg-muted" : "text-fg")}>{tool.name}</span>
                    <span className={cn("text-fg-muted", tool.pending ? "t-mono" : "t-small")}>{tool.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
