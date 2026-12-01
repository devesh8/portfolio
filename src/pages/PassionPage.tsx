import { PassionCard, passionIcons } from "@/components/PassionCard";
import { ButtonLink } from "@/components/ui/Button";
import { ClarityLine } from "@/components/ui/ClarityLine";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Reveal } from "@/components/ui/Reveal";
import { Accent, Eyebrow, SectionHeading } from "@/components/ui/Section";
import { gallery, offDuty, passionIntro, passionQuote, passions } from "@/data/passions";
import { site } from "@/data/site";
import { useDocumentTitle } from "@/hooks";

const ratios = {
  portrait: "aspect-[4/5]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
};

const kindLabels = { travel: "Travel", photography: "Photography", learning: "Learning & sharing" };

export function PassionPage() {
  useDocumentTitle(`Passion — ${site.name}`);

  return (
    <>
      {/* Intro */}
      <section aria-labelledby="passion-title" className="relative overflow-hidden pb-16 pt-10 lg:pb-20 lg:pt-20">
        <div aria-hidden className="pointer-events-none absolute -left-40 -top-40 size-[34rem] rounded-full bg-accent-soft/60 blur-3xl" />
        <div className="container-page relative">
          <SectionHeading
            as="h1"
            eyebrow="Passion · Beyond design"
            title={
              <span id="passion-title">
                {passionIntro.title.before} <Accent>{passionIntro.title.accent}</Accent>
              </span>
            }
            lead={passionIntro.lead}
          />
        </div>
      </section>

      {/* Three passions */}
      <section aria-label="My top three passions" className="pb-24 lg:pb-32">
        <div className="container-page">
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {passions.map((passion, index) => (
              <Reveal as="li" key={passion.id} delay={index * 90}>
                <PassionCard passion={passion} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Quote */}
      <section aria-label="Personal quote" className="on-dark bg-inverse py-24 text-on-inverse lg:py-36">
        <div className="container-page">
          <Reveal as="figure" className="mx-auto max-w-4xl">
            <ClarityLine tone="inverse" className="max-w-[14rem]" />
            <blockquote className="mt-8 font-serif text-[clamp(2rem,1.3rem+3.4vw,4rem)] italic leading-[1.08] tracking-tight">
              “{passionQuote}”
            </blockquote>
            <figcaption className="t-eyebrow mt-8 text-on-inverse-muted">{site.name}</figcaption>
          </Reveal>
        </div>
      </section>

      {/* Gallery */}
      <section aria-labelledby="gallery-title" className="py-24 lg:py-36">
        <div className="container-page">
          <SectionHeading
            eyebrow="Gallery"
            title={
              <span id="gallery-title">
                Places, frames, <Accent>and things worth sharing.</Accent>
              </span>
            }
            lead="Travel photos with the stories behind them, photographs with a note on what caught my attention, and short videos or notes on things I’ve learned."
          />

          <ul className="mt-14 columns-1 gap-6 sm:columns-2 lg:columns-3">
            {gallery.map((item, index) => {
              const Icon = passionIcons[item.kind];
              return (
                <Reveal as="li" key={index} delay={(index % 3) * 80} className="mb-6 break-inside-avoid">
                  <figure className="group rounded-3xl border border-line bg-card p-3 shadow-card transition duration-500 ease-soft hover:-translate-y-1 hover:shadow-lift">
                    <ImageSlot
                      src={item.image}
                      alt={`${item.label} for the ${kindLabels[item.kind]} gallery`}
                      label={item.label}
                      ratio={ratios[item.ratio]}
                      kind={item.kind === "learning" ? "video" : "image"}
                    />
                    <figcaption className="flex items-start gap-3 px-2 pb-2 pt-4">
                      <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                        <Icon aria-hidden className="size-4" strokeWidth={1.75} />
                      </span>
                      <span>
                        <span className="t-eyebrow block text-fg-muted">{kindLabels[item.kind]}</span>
                        <span className="t-small mt-1 block text-fg-secondary">{item.caption}</span>
                      </span>
                    </figcaption>
                  </figure>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Off duty */}
      <section aria-labelledby="offduty-title" className="border-y border-line bg-canvas-alt/60 py-16 lg:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-4">
            <Eyebrow>Off duty</Eyebrow>
            <h2 id="offduty-title" className="t-h3 mt-4 text-fg">
              A few small things that say a lot.
            </h2>
          </Reveal>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:col-span-8 lg:grid-cols-4">
            {offDuty.map((item, index) => (
              <Reveal key={item.label} delay={index * 70} className="border-t border-line-strong/40 pt-4">
                <dt className="t-eyebrow text-fg-muted">{item.label}</dt>
                <dd className="mt-2 text-[1.375rem] font-semibold leading-tight tracking-tight text-fg">{item.value}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Back to the work */}
      <section aria-labelledby="back-title" className="py-24 lg:py-32">
        <div className="container-page">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 id="back-title" className="t-h2 text-fg">
              See how that curiosity <Accent>shows up in the work.</Accent>
            </h2>
            <p className="t-lead mx-auto mt-6 max-w-xl text-fg-secondary">
              Three case studies, each built on observing people closely and explaining decisions clearly.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink to="/design">View design work</ButtonLink>
              <ButtonLink to="/contact" variant="secondary" icon="none">
                Contact me
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
