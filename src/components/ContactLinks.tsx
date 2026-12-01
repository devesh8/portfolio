import { ArrowUpRight } from "lucide-react";
import { site, TBA } from "@/data/site";
import { cn } from "@/utils/cn";

interface Row {
  label: string;
  href: string;
  display: string;
  always: boolean;
}

function rows(): Row[] {
  const { links } = site;
  return [
    { label: "LinkedIn", href: links.linkedin, display: "Connect on LinkedIn", always: true },
    { label: "Email", href: links.email ? `mailto:${links.email}` : "", display: links.email, always: true },
    { label: "Résumé", href: links.resume, display: "Download résumé", always: true },
    { label: "Behance", href: links.behance, display: "View on Behance", always: false },
    { label: "Dribbble", href: links.dribbble, display: "View on Dribbble", always: false },
    { label: "GitHub", href: links.github, display: "View on GitHub", always: false },
  ].filter((row) => row.always || row.href);
}

/**
 * Alternate contact routes. LinkedIn, Email, and Résumé always show (as
 * "To be added" until a URL exists). Other profiles appear only when provided.
 */
export function ContactLinks({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <ul className={cn("divide-y border-y", dark ? "divide-line-inverse border-line-inverse" : "divide-line border-line")}>
      {rows().map((row) => (
        <li key={row.label}>
          {row.href ? (
            <a
              href={row.href}
              {...(row.href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
              className={cn(
                "group flex min-h-14 items-center justify-between gap-4 py-3 transition-colors duration-300",
                dark ? "text-on-inverse hover:text-brand-on-inverse" : "text-fg hover:text-brand",
              )}
            >
              <span className={cn("t-eyebrow w-24 shrink-0", dark ? "text-on-inverse-muted" : "text-fg-muted")}>{row.label}</span>
              <span className="flex-1 truncate font-semibold tracking-tight">{row.display}</span>
              <ArrowUpRight
                aria-hidden
                className="size-4 shrink-0 transition-transform duration-300 ease-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          ) : (
            <p className="flex min-h-14 items-center justify-between gap-4 py-3">
              <span className={cn("t-eyebrow w-24 shrink-0", dark ? "text-on-inverse-muted" : "text-fg-muted")}>{row.label}</span>
              <span className={cn("t-mono flex-1", dark ? "text-on-inverse-muted" : "text-fg-muted")}>{TBA}</span>
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}
