import { CircleAlert, Quote } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import type { Project } from "@/data/projects";
import { Panel, Sub } from "./ScienceFrameworkSection";

/** "Proof in Numbers": samples, measured results, a participant quote, impact, and open questions. */
export function MetricsSection({ project }: { project: Project }) {
  const { maths } = project;
  const samples = [maths.research, maths.usability];

  return (
    <>
      <Reveal>
        <Sub>Who took part</Sub>
        <ul className="mt-5 grid gap-4 md:grid-cols-2">
          {samples.map((sample) => (
            <li key={sample.label}>
              <Panel tone="sand" className="flex h-full items-start gap-5">
                <p className="text-[clamp(2.4rem,1.8rem+2vw,3.25rem)] font-semibold leading-none tracking-tight text-fg">{sample.value}</p>
                <div>
                  <p className="font-semibold tracking-tight text-fg">{sample.label}</p>
                  <p className="t-small mt-1.5 text-fg-secondary">{sample.detail}</p>
                </div>
              </Panel>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal>
        <Sub>What testing showed</Sub>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {maths.tiles.map((tile) => (
            <li key={tile.label}>
              <Panel className="h-full transition duration-500 ease-soft hover:-translate-y-1 hover:shadow-lift">
                <p className="t-eyebrow text-fg-muted">{tile.label}</p>
                <p className="mt-4 text-[clamp(1.9rem,1.5rem+1.4vw,2.6rem)] font-semibold leading-none tracking-tight text-brand">
                  {tile.value}
                </p>
                {tile.from && (
                  <p className="t-mono mt-2.5 text-fg-muted">
                    <span className="sr-only">Baseline: </span>from {tile.from}
                  </p>
                )}
                <p className="t-small mt-4 border-t border-line pt-4 text-fg-secondary">{tile.note}</p>
              </Panel>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal as="figure" className="border-l-2 border-accent pl-6 sm:pl-8">
        <Quote aria-hidden className="size-6 text-accent" strokeWidth={1.75} />
        <blockquote className="mt-4 max-w-3xl font-serif text-[clamp(1.5rem,1.2rem+1.4vw,2.25rem)] italic leading-[1.2] text-fg">
          “{maths.quote.text}”
        </blockquote>
        <figcaption className="t-mono mt-5 text-fg-muted">{maths.quote.who}</figcaption>
      </Reveal>

      <Reveal className="grid gap-4 lg:grid-cols-2">
        <Panel tone="brand">
          <Sub>{maths.impactLabel}</Sub>
          <ul className="mt-5 space-y-3.5">
            {maths.impact.map((line) => (
              <li key={line} className="flex gap-3.5 font-medium text-fg">
                <span aria-hidden className="mt-[0.6rem] size-2 shrink-0 rounded-full bg-brand" />
                {line}
              </li>
            ))}
          </ul>
        </Panel>
        <Panel className="border-warning/25 bg-warning-soft/60 shadow-none">
          <h3 className="t-eyebrow flex items-center gap-2 text-warning">
            <CircleAlert aria-hidden className="size-4" />
            Still to be validated
          </h3>
          <p className="mt-4 text-fg">{maths.toValidate}</p>
        </Panel>
      </Reveal>
    </>
  );
}
