import type { CSSProperties } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { site, TBA, trustStrip } from "@/data/site";
import { useParallax } from "@/hooks";
import { ButtonLink } from "./ui/Button";
import { ClarityLine } from "./ui/ClarityLine";
import { ImageSlot } from "./ui/ImageSlot";
import { Reveal } from "./ui/Reveal";
import { Accent, Eyebrow } from "./ui/Section";
import { cn } from "@/utils/cn";

const speed = (value: number) => ({ "--parallax-speed": value }) as CSSProperties;

function VideoCard() {
  const body = (
    <>
      <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand text-on-inverse transition-transform duration-300 ease-soft group-hover:scale-110">
        <Play aria-hidden className="size-4 translate-x-px fill-current" />
      </span>
      <span className="flex flex-col leading-snug">
        <span className="font-semibold tracking-tight text-fg">Watch my design story</span>
        <span className="t-mono text-fg-muted">{site.introVideoUrl ? "Intro video" : `Intro video · ${TBA}`}</span>
      </span>
    </>
  );
  const cls = "group flex min-h-16 items-center gap-4 rounded-2xl border border-line bg-card/95 p-3 pr-6 shadow-lift backdrop-blur";

  return site.introVideoUrl ? (
    <a href={site.introVideoUrl} target="_blank" rel="noopener noreferrer" className={cls}>
      {body}
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  ) : (
    <div className={cls}>{body}</div>
  );
}

export function HeroSection() {
  const ref = useParallax<HTMLElement>();
  const { links } = site;

  return (
    <section ref={ref} aria-labelledby="hero-title" className="relative overflow-hidden">
      <div
        aria-hidden
        className="parallax pointer-events-none absolute -right-48 -top-56 size-[42rem] rounded-full bg-brand-soft/70 blur-3xl"
        style={speed(0.16)}
      />
      <div
        aria-hidden
        className="parallax pointer-events-none absolute -left-40 top-[28rem] size-[26rem] rounded-full bg-accent-soft/60 blur-3xl"
        style={speed(0.08)}
      />

      <div className="container-page relative grid gap-14 pb-16 pt-8 lg:grid-cols-12 lg:gap-12 lg:pb-24 lg:pt-16">
        <div className="lg:col-span-7">
          <Reveal>
            <Eyebrow>
              {site.name} · {site.role}, {site.location}
            </Eyebrow>
          </Reveal>

          <Reveal delay={80}>
            <h1 id="hero-title" className="t-display mt-6 text-fg">
              {site.headline.before} <Accent>{site.headline.accent}</Accent>
            </h1>
            <ClarityLine className="mt-6 max-w-xl" />
          </Reveal>

          <Reveal delay={160}>
            <p className="t-lead mt-8 max-w-xl text-fg-secondary">{site.subheadline}</p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink to="/design">View my work</ButtonLink>
              <ButtonLink to="/contact" variant="secondary" icon="none">
                Contact me
              </ButtonLink>
            </div>
            <p className="mt-4 flex min-h-11 items-center text-[0.9375rem] text-fg-muted">
              {links.linkedin ? (
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-11 items-center gap-1.5 font-semibold text-brand underline decoration-brand/30 underline-offset-4 transition-colors hover:decoration-brand"
                >
                  Connect on LinkedIn
                  <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ) : (
                <span>
                  Connect on LinkedIn <span className="t-mono">· {TBA}</span>
                </span>
              )}
            </p>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative lg:col-span-5">
          <div className="parallax relative mx-auto max-w-md lg:ml-auto lg:mr-0" style={speed(-0.04)}>
            <ImageSlot
              src={site.portrait || undefined}
              alt={`Portrait of ${site.name}`}
              label="Professional photo"
              hint="4:5 portrait"
              ratio="aspect-[4/5]"
              rounded="rounded-[2rem]"
              className="shadow-card"
            />
            <div className="parallax absolute -bottom-6 left-3 right-3 sm:-left-8 sm:right-auto" style={speed(-0.05)}>
              <VideoCard />
            </div>
          </div>
          <div className="mx-auto mt-16 max-w-md border-l-2 border-accent pl-5 lg:ml-auto lg:mr-0">
            <p className="t-eyebrow text-fg-muted">Mission</p>
            <p className="mt-2 text-[1.125rem] font-medium leading-relaxed text-fg">{site.mission}</p>
          </div>
        </Reveal>
      </div>

      {/* Trust strip */}
      <div className="relative border-y border-line bg-card/60">
        <dl className="container-page grid grid-cols-2 lg:grid-cols-4">
          {trustStrip.map((item, index) => (
            <Reveal
              key={item.label}
              delay={index * 70}
              className={cn(
                "flex flex-col-reverse justify-end gap-2 border-line py-7 lg:px-8 lg:py-9",
                index % 2 === 0 ? "border-r pr-5" : "pl-5",
                index < 2 && "border-b lg:border-b-0",
                index === 0 && "lg:pl-0",
                index < trustStrip.length - 1 ? "lg:border-r" : "lg:pr-0",
              )}
            >
              <dt className="t-small max-w-[22ch] text-fg-muted">{item.label}</dt>
              <dd className="text-[clamp(1.9rem,1.4rem+2vw,2.75rem)] font-semibold leading-none tracking-tight text-fg">
                {item.value}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
