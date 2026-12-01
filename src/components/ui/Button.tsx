import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { TBA } from "@/data/site";
import { cn } from "@/utils/cn";

export type ButtonVariant = "primary" | "secondary" | "inverse" | "inverse-outline";
type IconName = "arrow" | "external" | "download" | "none";

const base =
  "group/btn inline-flex min-h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-6 text-[0.9375rem] font-semibold tracking-tight transition duration-300 ease-soft active:scale-[0.98]";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-brand text-on-inverse hover:-translate-y-0.5 hover:bg-brand-2 hover:shadow-lift",
  secondary: "border border-line-strong text-fg hover:-translate-y-0.5 hover:border-fg hover:bg-card",
  inverse: "bg-canvas text-fg hover:-translate-y-0.5 hover:bg-card",
  "inverse-outline": "border border-on-inverse-muted/60 text-on-inverse hover:-translate-y-0.5 hover:border-on-inverse",
};

export function buttonClass(variant: ButtonVariant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}

function Icon({ name }: { name: IconName }) {
  const cls = "size-4 shrink-0 transition-transform duration-300 ease-soft";
  if (name === "arrow") return <ArrowRight aria-hidden className={cn(cls, "group-hover/btn:translate-x-1")} />;
  if (name === "external")
    return <ArrowUpRight aria-hidden className={cn(cls, "group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5")} />;
  if (name === "download") return <Download aria-hidden className={cn(cls, "group-hover/btn:translate-y-0.5")} />;
  return null;
}

interface ButtonLinkProps {
  to: string;
  children: ReactNode;
  variant?: ButtonVariant;
  icon?: IconName;
  className?: string;
}

/** Internal navigation styled as a button. */
export function ButtonLink({ to, children, variant = "primary", icon = "arrow", className }: ButtonLinkProps) {
  return (
    <Link to={to} className={buttonClass(variant, className)}>
      {children}
      <Icon name={icon} />
    </Link>
  );
}

interface ExternalButtonProps {
  /** Empty string = link not provided yet. Renders a clear "To be added" state instead of a dead link. */
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  icon?: IconName;
  className?: string;
  download?: boolean;
}

/** External link styled as a button, with an honest fallback when the URL is missing. */
export function ExternalButton({
  href,
  children,
  variant = "secondary",
  icon = "external",
  className,
  download,
}: ExternalButtonProps) {
  if (!href) {
    const onDark = variant === "inverse" || variant === "inverse-outline";
    return (
      <span
        aria-disabled="true"
        className={cn(
          "inline-flex min-h-12 flex-wrap items-center justify-center gap-x-2.5 rounded-full border border-dashed px-6 py-2 text-center text-[0.9375rem] font-semibold tracking-tight min-[380px]:flex-nowrap min-[380px]:whitespace-nowrap",
          onDark ? "border-on-inverse-muted/60 text-on-inverse-muted" : "border-line-strong text-fg-muted",
          className,
        )}
      >
        {children}
        <span className="t-mono rounded-full px-0 font-normal">· {TBA}</span>
      </span>
    );
  }

  const isMail = href.startsWith("mailto:");
  return (
    <a
      href={href}
      className={buttonClass(variant, className)}
      {...(isMail ? {} : { target: "_blank", rel: "noopener noreferrer" })}
      {...(download ? { download: true } : {})}
    >
      {children}
      <Icon name={icon} />
      {!isMail && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}

/** Small rounded label for domains, tags, and brand words. */
export function Pill({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "brand" | "inverse" }) {
  return (
    <span
      className={cn(
        "t-mono inline-flex min-h-7 items-center rounded-full border px-3 py-1 leading-none",
        tone === "neutral" && "border-line bg-card text-fg-secondary",
        tone === "brand" && "border-brand/20 bg-brand-soft text-brand",
        tone === "inverse" && "border-line-inverse bg-card-inverse text-on-inverse-muted",
      )}
    >
      {children}
    </span>
  );
}
