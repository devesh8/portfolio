import { cn } from "@/utils/cn";

/**
 * Signature motif: a tangled line that resolves into a straight one.
 * It is the brand promise drawn once: complexity in, clarity out.
 */
export function ClarityLine({ className, tone = "brand" }: { className?: string; tone?: "brand" | "inverse" }) {
  return (
    <svg
      viewBox="0 0 640 80"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn("clarity-line block h-auto w-full", tone === "brand" ? "text-brand" : "text-brand-on-inverse", className)}
    >
      <path
        pathLength={1}
        d="M6 54 C 6 18, 60 6, 64 34 C 67 58, 24 68, 30 42 C 35 14, 100 8, 102 36 C 104 60, 62 66, 70 42 C 77 18, 136 14, 138 38 C 140 58, 104 62, 112 42 C 119 24, 166 22, 172 38 C 178 50, 204 40, 240 40 L 618 40"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="628" cy="40" r="6" className="fill-accent" style={{ transformOrigin: "628px 40px" }} />
    </svg>
  );
}
