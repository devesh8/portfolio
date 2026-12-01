import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { cn } from "@/utils/cn";

/** The one emphasised phrase inside a heading, set in serif italic. */
export function Accent({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return <span className={cn("t-accent", tone === "light" ? "text-brand" : "text-brand-on-inverse")}>{children}</span>;
}

export function Eyebrow({ children, tone = "light", className }: { children: ReactNode; tone?: "light" | "dark"; className?: string }) {
  return (
    <p className={cn("t-eyebrow flex items-center gap-3", tone === "light" ? "text-fg-muted" : "text-on-inverse-muted", className)}>
      <span aria-hidden className="h-px w-6 bg-accent" />
      {children}
    </p>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  tone?: "light" | "dark";
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeading({ eyebrow, title, lead, tone = "light", as: Tag = "h2", className }: SectionHeadingProps) {
  return (
    <Reveal as="header" className={cn("max-w-3xl", className)}>
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <Tag className={cn(Tag === "h1" ? "t-h1" : "t-h2", "mt-5", tone === "light" ? "text-fg" : "text-on-inverse")}>{title}</Tag>
      {lead && (
        <p className={cn("t-lead mt-6 max-w-2xl", tone === "light" ? "text-fg-secondary" : "text-on-inverse-muted")}>{lead}</p>
      )}
    </Reveal>
  );
}
