import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { framework } from "@/data/framework";
import type { TitledText } from "@/data/projects/types";
import { cn } from "@/utils/cn";

/**
 * Wrapper for one lens of the case study framework. Looks up its creative
 * title, plain-language lens name, and position from `data/framework.ts`.
 */
export function ScienceFrameworkSection({ id, children }: { id: string; children: ReactNode }) {
  const index = framework.findIndex((section) => section.id === id);
  const meta = framework[index];
  if (!meta) return null;

  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <Reveal as="header" className="border-t border-line-strong/50 pt-7">
        <p className="t-eyebrow flex items-center gap-3 text-fg-muted">
          <span className="text-accent">{String(index + 1).padStart(2, "0")}</span>
          <span aria-hidden className="h-px w-6 bg-line-strong/60" />
          {meta.lens}
        </p>
        <h2 id={`${id}-title`} className="t-h2 mt-4 text-fg">
          {meta.title}
        </h2>
        <p className="mt-3 max-w-2xl text-[1.125rem] text-fg-muted">{meta.blurb}</p>
      </Reveal>
      <div className="mt-10 space-y-10 lg:mt-12 lg:space-y-12">{children}</div>
    </section>
  );
}

/* ---------------------------------------------------------------------------
   Shared building blocks for lens content
   --------------------------------------------------------------------------- */

export function Sub({ children, className }: { children: ReactNode; className?: string }) {
  return <h3 className={cn("t-eyebrow text-brand", className)}>{children}</h3>;
}

type PanelTone = "card" | "sand" | "brand" | "ink";

const panelTones: Record<PanelTone, string> = {
  card: "border-line bg-card shadow-card",
  sand: "border-line bg-canvas-alt/70",
  brand: "border-brand/15 bg-brand-soft/60",
  ink: "on-dark border-transparent bg-inverse text-on-inverse",
};

export function Panel({ children, tone = "card", className }: { children: ReactNode; tone?: PanelTone; className?: string }) {
  return <div className={cn("rounded-2xl border p-6 sm:p-7", panelTones[tone], className)}>{children}</div>;
}

/** Titled list. `friction` uses a clay dot, `fix` a teal tick, `number` an ordinal. */
export function Items({
  items,
  marker = "friction",
  className,
}: {
  items: TitledText[];
  marker?: "friction" | "fix" | "number";
  className?: string;
}) {
  const List = marker === "number" ? "ol" : "ul";
  return (
    <List className={cn("space-y-5", className)}>
      {items.map((item, index) => (
        <li key={item.title} className="flex gap-3.5">
          {marker === "friction" && <span aria-hidden className="mt-[0.55rem] size-2 shrink-0 rounded-full bg-accent" />}
          {marker === "fix" && (
            <span aria-hidden className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand text-on-inverse">
              <Check className="size-3" strokeWidth={3} />
            </span>
          )}
          {marker === "number" && (
            <span aria-hidden className="t-mono mt-0.5 shrink-0 text-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
          )}
          <div>
            <p className="font-semibold leading-snug tracking-tight text-fg">{item.title}</p>
            <p className="t-small mt-1 text-fg-secondary">{item.body}</p>
          </div>
        </li>
      ))}
    </List>
  );
}
