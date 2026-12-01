import { MapPin } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { ContactLinks } from "@/components/ContactLinks";
import { Reveal } from "@/components/ui/Reveal";
import { Accent, SectionHeading } from "@/components/ui/Section";
import { site } from "@/data/site";
import { useDocumentTitle } from "@/hooks";

const goodFor = [
  "UX/UI and Product Design roles",
  "SaaS products with complex, data-heavy workflows",
  "Freelance and consulting projects",
];

export function ContactPage() {
  useDocumentTitle(`Contact — ${site.name}`);

  return (
    <section aria-labelledby="contact-title" className="relative overflow-hidden pb-24 pt-10 lg:pb-32 lg:pt-20">
      <div aria-hidden className="pointer-events-none absolute -left-48 -top-48 size-[36rem] rounded-full bg-brand-soft/70 blur-3xl" />
      <div className="container-page relative grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHeading
            as="h1"
            eyebrow="Contact"
            title={
              <span id="contact-title">
                Let’s make something complex <Accent>feel simple.</Accent>
              </span>
            }
            lead="Tell me what you’re building or hiring for. A few lines is enough to start, and I’ll reply by email."
          />

          <Reveal delay={100} className="mt-10">
            <h2 className="t-eyebrow text-fg-muted">A good fit for</h2>
            <ul className="mt-4 space-y-3">
              {goodFor.map((item) => (
                <li key={item} className="flex items-baseline gap-3 font-medium text-fg">
                  <span aria-hidden className="size-1.5 shrink-0 -translate-y-0.5 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={160} className="mt-10">
            <h2 className="t-eyebrow mb-3 text-fg-muted">Other ways to reach me</h2>
            <ContactLinks />
            <p className="t-mono mt-5 flex items-center gap-2 text-fg-muted">
              <MapPin aria-hidden className="size-3.5" />
              Based in {site.location}
            </p>
          </Reveal>
        </div>

        <Reveal delay={120} className="lg:col-span-7">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
