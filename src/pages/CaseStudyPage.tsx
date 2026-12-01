import { Link, useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { CaseStudyLayout } from "@/components/case-study/CaseStudyLayout";
import {
  ForcesBlock,
  HabitsBlock,
  HistoryBlock,
  LearningsBlock,
  ProblemBlock,
  ReactionsBlock,
  ShiftBlock,
  TerrainBlock,
  WorkshopBlock,
} from "@/components/case-study/CaseStudySections";
import { MetricsSection } from "@/components/case-study/MetricsSection";
import { PrototypeGallery } from "@/components/case-study/PrototypeGallery";
import { ScienceFrameworkSection } from "@/components/case-study/ScienceFrameworkSection";
import { STARSection } from "@/components/case-study/STARSection";
import { ButtonLink, ExternalButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Accent } from "@/components/ui/Section";
import { getNextProject, getProject, type Project } from "@/data/projects";
import { site } from "@/data/site";
import { useDocumentTitle } from "@/hooks";
import { NotFoundPage } from "./NotFoundPage";

function CaseStudyCTA({ project }: { project: Project }) {
  const next = getNextProject(project.slug);
  return (
    <section aria-label="Next steps" className="pb-20 pt-16 lg:pb-28 lg:pt-24">
      <div className="container-page">
        <Reveal className="on-dark overflow-hidden rounded-[2rem] bg-inverse text-on-inverse">
          <Link
            to={`/design/${next.slug}`}
            className="group block border-b border-line-inverse px-6 py-12 transition-colors duration-500 hover:bg-card-inverse sm:px-12 lg:px-16 lg:py-16"
          >
            <p className="t-eyebrow text-on-inverse-muted">Next case study · {next.domain}</p>
            <p className="mt-5 flex items-center justify-between gap-6">
              <span className="t-h1">{next.name}</span>
              <span className="flex size-14 shrink-0 items-center justify-center rounded-full border border-on-inverse-muted/50 transition duration-500 ease-soft group-hover:border-transparent group-hover:bg-canvas group-hover:text-fg">
                <ArrowRight aria-hidden className="size-6 transition-transform duration-500 ease-soft group-hover:translate-x-1" />
              </span>
            </p>
            <p className="t-lead mt-4 max-w-2xl text-on-inverse-muted">
              {next.headline.before} <Accent tone="dark">{next.headline.accent}</Accent>
            </p>
          </Link>

          <div className="flex flex-col gap-6 px-6 py-10 sm:px-12 lg:flex-row lg:items-center lg:justify-between lg:px-16">
            <p className="max-w-sm text-[1.125rem] font-medium leading-snug">Want to talk through {project.name} in more detail?</p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink to="/contact" variant="inverse">
                Contact me
              </ButtonLink>
              <ExternalButton href={site.links.resume} variant="inverse-outline" icon="download" download>
                Download résumé
              </ExternalButton>
              <ExternalButton href={site.links.linkedin} variant="inverse-outline">
                Connect on LinkedIn
              </ExternalButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function CaseStudyPage() {
  const { slug } = useParams();
  const project = getProject(slug);
  useDocumentTitle(project ? `${project.name} case study — ${site.name}` : `Page not found — ${site.name}`);

  if (!project) return <NotFoundPage />;

  return (
    <div key={project.slug}>
      <CaseStudyLayout project={project}>
        <ScienceFrameworkSection id="knot">
          <ProblemBlock project={project} />
        </ScienceFrameworkSection>
        <ScienceFrameworkSection id="before-the-brief">
          <HistoryBlock project={project} />
        </ScienceFrameworkSection>
        <ScienceFrameworkSection id="terrain">
          <TerrainBlock project={project} />
        </ScienceFrameworkSection>
        <ScienceFrameworkSection id="forces">
          <ForcesBlock project={project} />
        </ScienceFrameworkSection>
        <ScienceFrameworkSection id="reactions">
          <ReactionsBlock project={project} />
        </ScienceFrameworkSection>
        <ScienceFrameworkSection id="habits">
          <HabitsBlock project={project} />
        </ScienceFrameworkSection>
        <ScienceFrameworkSection id="proof">
          <MetricsSection project={project} />
        </ScienceFrameworkSection>
        <ScienceFrameworkSection id="workshop">
          <WorkshopBlock project={project} />
        </ScienceFrameworkSection>
        <ScienceFrameworkSection id="arc">
          <STARSection project={project} />
        </ScienceFrameworkSection>
        <ScienceFrameworkSection id="knot-to-line">
          <ShiftBlock project={project} />
        </ScienceFrameworkSection>
        <ScienceFrameworkSection id="on-screen">
          <PrototypeGallery project={project} />
        </ScienceFrameworkSection>
        <ScienceFrameworkSection id="stayed-with-me">
          <LearningsBlock project={project} />
        </ScienceFrameworkSection>
      </CaseStudyLayout>
      <CaseStudyCTA project={project} />
    </div>
  );
}
