import { Link } from "react-router-dom";
import { ArrowRight, Quote } from "lucide-react";
import { ContactCTA } from "@/components/ContactCTA";
import { HeroSection } from "@/components/HeroSection";
import { ProjectCardCompact } from "@/components/ProjectCard";
import { SkillsSection } from "@/components/SkillsSection";
import { BeliefSection, StorySection } from "@/components/StorySection";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Accent, SectionHeading } from "@/components/ui/Section";
import { projects, testingVoices } from "@/data/projects";
import { site, TBA } from "@/data/site";
import { useDocumentTitle } from "@/hooks";

function FeaturedProjects() {
  return (
    <section aria-labelledby="featured-title" className="py-24 lg:py-36">
      <div className="container-page">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Featured projects"
            title={
              <span id="featured-title">
                Three products, <Accent>each tested with real users.</Accent>
              </span>
            }
            lead="Real estate, recruitment, and a marketplace for families. Every case study shows the problem, the decisions, and the evidence."
          />
          <Reveal className="shrink-0">
            <ButtonLink to="/design" variant="secondary">
              All case studies
            </ButtonLink>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal as="li" key={project.slug} delay={index * 90}>
              <ProjectCardCompact project={project} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function VoicesSection() {
  return (
    <section aria-labelledby="voices-title" className="border-y border-line bg-canvas-alt/60 py-24 lg:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="Heard in usability testing"
          title={
            <span id="voices-title">
              What people said <Accent>while using the work.</Accent>
            </span>
          }
          lead="Participant quotes from moderated usability sessions, one from each project."
        />

        <ul className="mt-14 grid gap-6 lg:grid-cols-3">
          {testingVoices.map((voice, index) => (
            <Reveal as="li" key={voice.slug} delay={index * 90}>
              <figure className="flex h-full flex-col rounded-3xl border border-line bg-card p-7 shadow-card sm:p-8">
                <Quote aria-hidden className="size-6 text-accent" strokeWidth={1.75} />
                <blockquote className="mt-5 text-[1.0625rem] leading-relaxed text-fg">“{voice.text}”</blockquote>
                <figcaption className="mt-auto pt-7">
                  <p className="font-semibold tracking-tight text-fg">{voice.who}</p>
                  <Link
                    to={`/design/${voice.slug}`}
                    className="group mt-1 inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-semibold text-brand"
                  >
                    {voice.project} case study
                    <ArrowRight aria-hidden className="size-4 transition-transform duration-300 ease-soft group-hover:translate-x-1" />
                  </Link>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>

        <p className="t-mono mt-8 text-fg-muted">Client and colleague testimonials · {TBA}</p>
      </div>
    </section>
  );
}

export function PersonalPage() {
  useDocumentTitle(`${site.name} — ${site.role}, ${site.location}`);

  return (
    <>
      <HeroSection />
      <FeaturedProjects />
      <BeliefSection />
      <StorySection />
      <VoicesSection />
      <SkillsSection />
      <ContactCTA />
    </>
  );
}
