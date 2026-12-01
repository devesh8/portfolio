import { Film, Image as ImageIcon, Workflow } from "lucide-react";
import { TBA } from "@/data/site";
import { cn } from "@/utils/cn";

interface ImageSlotProps {
  /** When provided, the real image replaces the placeholder. */
  src?: string;
  /** Describe the image for screen readers. Update when the real image is added. */
  alt: string;
  label: string;
  /** e.g. "1600 × 1000" */
  hint?: string;
  /** Tailwind aspect class */
  ratio?: string;
  kind?: "image" | "video" | "diagram";
  className?: string;
  rounded?: string;
}

const icons = { image: ImageIcon, video: Film, diagram: Workflow };

/**
 * Clean placeholder for any image, diagram, or video that has not been supplied.
 * Pass `src` to swap in the real asset without touching layout.
 */
export function ImageSlot({
  src,
  alt,
  label,
  hint,
  ratio = "aspect-[16/10]",
  kind = "image",
  className,
  rounded = "rounded-2xl",
}: ImageSlotProps) {
  if (src) {
    if (kind === "diagram") {
      return (
        <div className={cn("overflow-hidden border border-line bg-card", rounded, className)}>
          <img src={src} alt={alt} loading="lazy" decoding="async" className="block h-auto w-full" />
        </div>
      );
    }
    return (
      <div className={cn("overflow-hidden border border-line bg-canvas-alt", ratio, rounded, className)}>
        <img src={src} alt={alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
      </div>
    );
  }

  const Icon = icons[kind];
  return (
    <div
      role="img"
      aria-label={`Placeholder: ${alt}`}
      className={cn(
        "slot-pattern flex flex-col items-center justify-center gap-3 border border-dashed border-line-strong/60 p-6 text-center",
        ratio,
        rounded,
        className,
      )}
    >
      <span className="flex size-11 items-center justify-center rounded-full border border-line bg-card text-brand">
        <Icon aria-hidden className="size-5" strokeWidth={1.75} />
      </span>
      <span className="max-w-[22ch] text-[0.9375rem] font-semibold leading-snug text-fg">{label}</span>
      <span className="t-mono rounded-full bg-card px-2.5 py-1 text-fg-muted">
        {TBA}
        {hint ? ` · ${hint}` : ""}
      </span>
    </div>
  );
}

/** Inline text slot for copy that is still missing. */
export function TextSlot({ prompt }: { prompt: string }) {
  return (
    <p className="rounded-xl border border-dashed border-line-strong/60 bg-canvas-alt/60 px-4 py-3 text-[0.9375rem] text-fg-muted">
      <span className="t-mono mr-2 text-accent">{TBA}</span>
      {prompt}
    </p>
  );
}
