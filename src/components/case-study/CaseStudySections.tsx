import { Fragment } from "react";
import { ArrowRight, Check } from "lucide-react";
import { ClarityLine } from "@/components/ui/ClarityLine";
import { ImageSlot, TextSlot } from "@/components/ui/ImageSlot";
import { Reveal } from "@/components/ui/Reveal";
import type { Project } from "@/data/projects";
import { TBA } from "@/data/site";
import { Items, Panel, Sub } from "./ScienceFrameworkSection";

interface BlockProps {
  project: Project;
}

/* 01 · Problem context ---------------------------------------------------- */
export function ProblemBlock({ project }: BlockProps) {
  const { problem } = project;
  return (
    <>
      <Reveal>
        <Sub>What problem existed</Sub>
        <p className="t-lead mt-4 max-w-3xl text-fg">{problem.existed}</p>
      </Reveal>
      <Reveal>
        <Sub>Who was affected</Sub>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {problem.affected.map((group) => (
            <li key={group.title}>
              <Panel className="h-full">
                <p className="font-semibold tracking-tight text-fg">{group.title}</p>
                <p className="t-small mt-2 text-fg-secondary">{group.body}</p>
              </Panel>
            </li>
          ))}
        </ul>
      </Reveal>
      <Reveal>
        <div className="border-l-2 border-accent pl-5 sm:pl-6">
          <Sub className="text-accent">Why it mattered</Sub>
          <p className="mt-3 max-w-3xl text-[1.125rem] leading-relaxed text-fg">{problem.mattered}</p>
        </div>
      </Reveal>
    </>
  );
}

/* 02 · History ------------------------------------------------------------ */
export function HistoryBlock({ project }: BlockProps) {
  return (
    <Reveal className="grid gap-4 lg:grid-cols-2">
      <Panel tone="sand">
        <Sub>Context before the solution</Sub>
        <p className="mt-4 text-fg-secondary">{project.history.before}</p>
      </Panel>
      <Panel tone="brand">
        <Sub>What triggered the project</Sub>
        <p className="mt-4 text-fg">{project.history.trigger}</p>
      </Panel>
    </Reveal>
  );
}

/* 03 · Geography ---------------------------------------------------------- */
export function TerrainBlock({ project }: BlockProps) {
  return (
    <Reveal>
      <Panel className="p-0 sm:p-0">
        <dl className="divide-y divide-line">
          {project.geography.map((row) => (
            <div key={row.label} className="grid gap-1.5 px-6 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6 sm:px-7">
              <dt className="t-eyebrow pt-1 text-brand">{row.label}</dt>
              <dd className="text-fg-secondary">{row.value}</dd>
            </div>
          ))}
        </dl>
      </Panel>
    </Reveal>
  );
}

/* 04 · Physics ------------------------------------------------------------ */
export function ForcesBlock({ project }: BlockProps) {
  const { physics, media, name } = project;
  return (
    <>
      <Reveal>
        <Sub>Main user journey</Sub>
        <ImageSlot
          src={media.journey}
          alt={`${name} main user journey map`}
          label="User journey map"
          hint="2400 × 1000"
          ratio="aspect-[4/3] sm:aspect-[21/9]"
          kind="diagram"
          className="mt-5"
        />
      </Reveal>

      <Reveal>
        <Sub>{physics.tasksLabel}</Sub>
        <ol className="mt-5 grid gap-4 md:grid-cols-3">
          {physics.tasks.map((task, index) => (
            <li key={task.title}>
              <Panel className="h-full">
                <span aria-hidden className="t-mono text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-3 font-semibold leading-snug tracking-tight text-fg">{task.title}</p>
                <p className="t-small mt-2 text-fg-secondary">{task.body}</p>
              </Panel>
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal>
        <Sub>Main friction points</Sub>
        <Items items={physics.friction} className="mt-5 grid gap-x-10 gap-y-6 space-y-0 sm:grid-cols-2" />
      </Reveal>

      <Reveal className="grid gap-8">
        <div>
          <Sub>Information architecture</Sub>
          <ImageSlot
            src={media.ia}
            alt={`${name} information architecture diagram`}
            label="Information architecture"
            hint="1600 × 1200"
            ratio="aspect-[4/3]"
            kind="diagram"
            className="mt-5"
          />
        </div>
        <div>
          <Sub>User flow</Sub>
          <ImageSlot
            src={media.flow}
            alt={`${name} user flow diagram`}
            label="User flow"
            hint="1600 × 1200"
            ratio="aspect-[4/3]"
            kind="diagram"
            className="mt-5"
          />
        </div>
      </Reveal>

      {/* Cause → effect */}
      <Reveal className="grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1fr]">
        <Panel tone="sand">
          <Sub className="text-accent">Where users got stuck</Sub>
          <Items items={physics.stuck} className="mt-5" />
        </Panel>
        {/* The arrow and ticks claim cause → fix. Only show them when the right-hand list really is the fix. */}
        <div aria-hidden className="flex items-center justify-center text-fg-muted">
          {!physics.simplifiedNote && <ArrowRight className="size-6 rotate-90 lg:rotate-0" strokeWidth={1.5} />}
        </div>
        <Panel>
          <Sub>{physics.simplifiedLabel}</Sub>
          {physics.simplifiedNote && <p className="t-small mt-3 text-fg-muted">{physics.simplifiedNote}</p>}
          <Items items={physics.simplified} marker={physics.simplifiedNote ? "number" : "fix"} className="mt-5" />
        </Panel>
      </Reveal>
    </>
  );
}

/* 05 · Chemistry ---------------------------------------------------------- */
export function ReactionsBlock({ project }: BlockProps) {
  const { chemistry } = project;
  return (
    <>
      <Reveal>
        <Sub>What users felt before</Sub>
        <p className="t-lead mt-4 max-w-3xl text-fg">{chemistry.before}</p>
      </Reveal>

      <Reveal>
        <ul className="grid gap-4 md:grid-cols-3">
          {chemistry.feelings.map((feeling) => (
            <li key={feeling.kind}>
              <Panel tone="sand" className="h-full">
                <p className="t-eyebrow inline-flex rounded-full bg-accent-soft px-3 py-1.5 text-accent">{feeling.kind}</p>
                <p className="t-small mt-4 text-fg-secondary">{feeling.body}</p>
              </Panel>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal className="grid gap-4 lg:grid-cols-2">
        <Panel>
          <Sub className="text-accent">The trust issue</Sub>
          <p className="mt-4 text-fg-secondary">{chemistry.trust}</p>
        </Panel>
        <Panel tone="ink">
          <h3 className="t-eyebrow text-brand-on-inverse">The emotion the UI should create</h3>
          <p className="mt-4 font-serif text-[1.75rem] italic leading-tight text-on-inverse">{chemistry.target.words}</p>
          <p className="t-small mt-3 text-on-inverse-muted">{chemistry.target.body}</p>
        </Panel>
      </Reveal>

      <Reveal>
        <Sub>Aesthetic direction: how the design supports that emotion</Sub>
        <dl className="mt-5 grid gap-x-10 gap-y-7 md:grid-cols-2">
          {chemistry.levers.map((lever) => (
            <div key={lever.name} className="border-t border-line pt-4">
              <dt className="font-semibold tracking-tight text-fg">{lever.name}</dt>
              <dd className="t-small mt-2 text-fg-secondary">{lever.body}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </>
  );
}

/* 06 · Biology ------------------------------------------------------------ */
export function HabitsBlock({ project }: BlockProps) {
  const { biology } = project;
  const loop = [
    { label: "Cue", body: biology.loop.cue },
    { label: "Routine", body: biology.loop.routine },
    { label: "Reward", body: biology.loop.reward },
  ];
  return (
    <>
      <Reveal className="grid gap-10 md:grid-cols-2">
        <div>
          <Sub>Repeated behaviour I observed</Sub>
          <Items items={biology.behaviours} className="mt-5" />
        </div>
        <div>
          <Sub>Workarounds people used</Sub>
          <Items items={biology.workarounds} className="mt-5" />
        </div>
      </Reveal>

      <Reveal>
        <Panel tone="sand">
          <Sub>The habit loop</Sub>
          <ol className="mt-5 grid gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-stretch">
            {loop.map((step, index) => (
              <Fragment key={step.label}>
                <li className="rounded-xl border border-line bg-card p-5">
                  <p className="t-eyebrow text-accent">{step.label}</p>
                  <p className="t-small mt-2.5 text-fg">{step.body}</p>
                </li>
                {index < loop.length - 1 && (
                  <li aria-hidden className="flex items-center justify-center text-fg-muted">
                    <ArrowRight className="size-5 rotate-90 lg:rotate-0" strokeWidth={1.5} />
                  </li>
                )}
              </Fragment>
            ))}
          </ol>
        </Panel>
      </Reveal>

      <Reveal>
        <Panel tone="brand">
          <Sub>The behaviour the design should change</Sub>
          <Items items={biology.change} marker="fix" className="mt-5" />
        </Panel>
      </Reveal>

      <Reveal>
        <Sub>Feedback loops built into the product</Sub>
        <ul className="mt-5 grid gap-4 md:grid-cols-2">
          {biology.feedback.map((item) => (
            <li key={item.title}>
              <Panel className="h-full">
                <p className="font-semibold tracking-tight text-fg">{item.title}</p>
                <p className="t-small mt-2 text-fg-secondary">{item.body}</p>
              </Panel>
            </li>
          ))}
        </ul>
      </Reveal>
    </>
  );
}

/* 08 · Design engineering ------------------------------------------------- */
export function WorkshopBlock({ project }: BlockProps) {
  const { engineering, name } = project;
  return (
    <>
      <ol className="grid gap-x-5 gap-y-9 sm:grid-cols-2 xl:grid-cols-3">
        {engineering.stages.map((stage, index) => (
          <Reveal
            as="li"
            key={stage.name}
            delay={(index % 3) * 70}
            className={stage.fullWidth ? "sm:col-span-2 xl:col-span-3" : undefined}
          >
            <figure>
              {stage.embedUrl ? (
                <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl border border-line bg-card shadow-card">
                  <iframe
                    src={stage.embedUrl}
                    title={`${name}: ${stage.name.toLowerCase()} artefact`}
                    allowFullScreen
                    loading="lazy"
                    className="h-full w-full border-0"
                  />
                </div>
              ) : (
                <ImageSlot
                  src={stage.image}
                  alt={`${name}: ${stage.name.toLowerCase()} artefact`}
                  label={stage.name}
                  hint="1600 × 1200"
                  ratio="aspect-[4/3]"
                  kind={stage.name === "Prototype" ? "video" : stage.fullWidth ? "diagram" : "image"}
                />
              )}
              <figcaption className="mt-4">
                <p className="flex items-baseline gap-3 font-semibold tracking-tight text-fg">
                  <span aria-hidden className="t-mono text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {stage.name}
                </p>
                <p className="t-small mt-1.5 text-fg-secondary">{stage.caption}</p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </ol>

      <Reveal>
        <Panel>
          <Sub>Final solution</Sub>
          <ul className="mt-5 grid gap-x-10 gap-y-4 md:grid-cols-2">
            {engineering.solution.map((point) => (
              <li key={point} className="flex gap-3.5">
                <span aria-hidden className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand text-on-inverse">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                <span className="text-fg">{point}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </Reveal>
    </>
  );
}

/* 10 · Before & after ----------------------------------------------------- */
export function ShiftBlock({ project }: BlockProps) {
  const { shift } = project;
  return (
    <>
      <Reveal className="grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1fr]">
        <Panel tone="sand">
          <Sub className="text-accent">Before</Sub>
          <ul className="mt-5 space-y-4">
            {shift.before.map((line) => (
              <li key={line} className="flex gap-3.5 text-fg-secondary">
                <span aria-hidden className="mt-[0.6rem] size-2 shrink-0 rounded-full bg-accent" />
                {line}
              </li>
            ))}
          </ul>
        </Panel>
        <div aria-hidden className="flex items-center justify-center text-fg-muted">
          <ArrowRight className="size-6 rotate-90 lg:rotate-0" strokeWidth={1.5} />
        </div>
        <Panel>
          <Sub>After</Sub>
          <ul className="mt-5 space-y-4">
            {shift.after.map((line) => (
              <li key={line} className="flex gap-3.5 font-medium text-fg">
                <span aria-hidden className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand text-on-inverse">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                {line}
              </li>
            ))}
          </ul>
        </Panel>
      </Reveal>

      <Reveal>
        <Sub>The transformation</Sub>
        <ClarityLine className="mt-5 max-w-sm" />
        <p className="mt-5 max-w-3xl font-serif text-[clamp(1.75rem,1.3rem+2vw,2.75rem)] italic leading-[1.12] text-fg">
          {shift.transformation}
        </p>
      </Reveal>
    </>
  );
}

/* 12 · Learnings ---------------------------------------------------------- */
export function LearningsBlock({ project }: BlockProps) {
  const { learnings } = project;
  const cards = [
    { title: "What I learned", value: learnings.learned, prompt: "One lesson from this project that changed how you design." },
    { title: "What I would improve", value: learnings.improve, prompt: "One decision you would revisit, and why." },
    { title: "Future scope", value: learnings.future, prompt: "What should be measured or built next." },
  ];
  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {cards.map((card, index) => (
        <Reveal as="li" key={card.title} delay={index * 70}>
          <Panel className="h-full">
            <Sub>{card.title}</Sub>
            <div className="mt-4">
              {card.value === TBA ? <TextSlot prompt={card.prompt} /> : <p className="text-fg-secondary">{card.value}</p>}
            </div>
          </Panel>
        </Reveal>
      ))}
    </ul>
  );
}
