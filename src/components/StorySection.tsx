import { belief, story } from "@/data/site";
import { Reveal } from "./ui/Reveal";
import { Accent, Eyebrow, SectionHeading } from "./ui/Section";
import { cn } from "@/utils/cn";

/** Personal transformation story as a timeline: before → challenge → turning point → today. */
export function StorySection() {
  return (
    <section id="story" aria-labelledby="story-title" className="py-24 lg:py-36">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
          <SectionHeading
            eyebrow="My story"
            title={
              <span id="story-title">
                {story.title.before} <Accent>{story.title.accent}</Accent>
              </span>
            }
            lead={story.lead}
          />
        </div>

        <ol className="relative ml-2 border-l border-line lg:col-span-6 lg:col-start-7">
          {story.beats.map((beat, index) => {
            const last = index === story.beats.length - 1;
            return (
              <Reveal as="li" key={beat.label} delay={index * 60} className={cn("relative pl-8 sm:pl-10", !last && "pb-11")}>
                <span
                  aria-hidden
                  className={cn(
                    "absolute -left-[7px] top-1 size-3.5 rounded-full border-2",
                    last ? "border-accent bg-accent" : "border-brand bg-canvas",
                  )}
                />
                <h3 className={cn("t-eyebrow", last ? "text-accent" : "text-brand")}>{beat.label}</h3>
                <p className="mt-3 text-[1.125rem] leading-relaxed text-fg-secondary">{beat.body}</p>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/** "What I believe about design": the one dark, quiet moment on the Personal tab. */
export function BeliefSection() {
  return (
    <section aria-labelledby="belief-title" className="on-dark bg-inverse py-24 text-on-inverse lg:py-36">
      <div className="container-page">
        <Reveal>
          <Eyebrow tone="dark">What I believe about design</Eyebrow>
          <h2 id="belief-title" className="t-h1 mt-6 max-w-4xl">
            {belief.quote.before} <Accent tone="dark">{belief.quote.accent}</Accent>
          </h2>
          <p className="t-lead mt-7 max-w-2xl text-on-inverse-muted">{belief.support}</p>
        </Reveal>

        <ul className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8 lg:mt-20">
          {belief.principles.map((principle, index) => (
            <Reveal as="li" key={principle.word} delay={index * 90} className="border-t border-line-inverse pt-6">
              <h3 className="t-h3 text-on-inverse">{principle.word}</h3>
              <p className="mt-3 text-on-inverse-muted">{principle.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
