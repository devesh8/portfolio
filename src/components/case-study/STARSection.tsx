import { Reveal } from "@/components/ui/Reveal";
import type { Project } from "@/data/projects";
import { cn } from "@/utils/cn";

/** "The Arc": Situation, Task, Action, Result. */
export function STARSection({ project }: { project: Project }) {
  const { star } = project;
  const steps: { letter: string; label: string; text?: string; intro?: string; list?: string[]; highlight?: boolean }[] = [
    { letter: "S", label: "Situation", text: star.situation },
    { letter: "T", label: "Task", text: star.task },
    { letter: "A", label: "Action", intro: star.actionIntro, list: star.action },
    { letter: "R", label: "Result", list: star.result, highlight: true },
  ];

  return (
    <ol className="grid gap-4 md:grid-cols-2">
      {steps.map((step, index) => (
        <Reveal
          as="li"
          key={step.label}
          delay={(index % 2) * 80}
          className={cn(
            "rounded-2xl border p-6 sm:p-7",
            step.highlight ? "on-dark border-transparent bg-brand text-on-inverse" : "border-line bg-card shadow-card",
          )}
        >
          <div className="flex items-baseline gap-4">
            <span
              aria-hidden
              className={cn("font-serif text-[3.25rem] italic leading-none", step.highlight ? "text-brand-on-inverse" : "text-brand")}
            >
              {step.letter}
            </span>
            <h3 className={cn("t-eyebrow", step.highlight ? "text-on-inverse/80" : "text-fg-muted")}>{step.label}</h3>
          </div>

          {step.text && <p className={cn("mt-5", step.highlight ? "text-on-inverse" : "text-fg-secondary")}>{step.text}</p>}
          {step.intro && <p className="mt-5 text-fg-secondary">{step.intro}</p>}
          {step.list && (
            <ul className={cn("space-y-3", step.intro ? "mt-3" : "mt-5")}>
              {step.list.map((line) => (
                <li key={line} className={cn("flex gap-3.5", step.highlight ? "text-on-inverse" : "text-fg-secondary")}>
                  <span
                    aria-hidden
                    className={cn("mt-[0.6rem] size-2 shrink-0 rounded-full", step.highlight ? "bg-brand-on-inverse" : "bg-accent")}
                  />
                  {line}
                </li>
              ))}
            </ul>
          )}
        </Reveal>
      ))}
    </ol>
  );
}
