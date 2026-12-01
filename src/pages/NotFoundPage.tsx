import { ButtonLink } from "@/components/ui/Button";
import { ClarityLine } from "@/components/ui/ClarityLine";
import { Accent } from "@/components/ui/Section";

export function NotFoundPage() {
  return (
    <section aria-labelledby="notfound-title" className="py-28 lg:py-40">
      <div className="container-page max-w-3xl">
        <p className="t-eyebrow text-fg-muted">Page not found</p>
        <h1 id="notfound-title" className="t-h1 mt-5 text-fg">
          This page took <Accent>a wrong turn.</Accent>
        </h1>
        <ClarityLine className="mt-6 max-w-sm" />
        <p className="t-lead mt-8 text-fg-secondary">The link may be old or mistyped. The work and the story are a tap away.</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <ButtonLink to="/design">View case studies</ButtonLink>
          <ButtonLink to="/" variant="secondary" icon="none">
            Back to home
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
