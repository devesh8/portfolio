import type { ReactNode } from "react";
import { site } from "@/data/site";
import { ButtonLink, ExternalButton } from "./ui/Button";
import { ClarityLine } from "./ui/ClarityLine";
import { Reveal } from "./ui/Reveal";
import { Accent } from "./ui/Section";

interface ContactCTAProps {
  title?: ReactNode;
  body?: string;
}

/** Closing call-to-action band used at the end of every tab. */
export function ContactCTA({ title, body }: ContactCTAProps) {
  return (
    <section aria-labelledby="cta-title" className="py-20 lg:py-28">
      <div className="container-page">
        <Reveal className="on-dark relative overflow-hidden rounded-[2rem] bg-brand px-6 py-14 text-on-inverse sm:px-12 sm:py-16 lg:px-20 lg:py-20">
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-brand-2/60 blur-3xl" />
          <div className="relative grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <ClarityLine tone="inverse" className="max-w-[16rem]" />
              <h2 id="cta-title" className="t-h1 mt-6">
                {title ?? (
                  <>
                    Have a complex product that needs to feel <Accent tone="dark">simple?</Accent>
                  </>
                )}
              </h2>
              <p className="t-lead mt-6 max-w-xl text-on-inverse/85">
                {body ??
                  "I’m looking at UX/UI and Product Design roles, and I work with SaaS teams that need a clearer, more usable product."}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:col-span-4 lg:flex-col lg:items-end">
              <ButtonLink to="/contact" variant="inverse" className="w-full sm:w-auto">
                Contact me
              </ButtonLink>
              <ExternalButton href={site.links.linkedin} variant="inverse-outline" className="w-full sm:w-auto">
                Connect on LinkedIn
              </ExternalButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
