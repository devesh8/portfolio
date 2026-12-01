import type { Project } from "@/data/projects";
import { cn } from "@/utils/cn";

/**
 * Project thumbnail. Shows `project.media.thumb ?? project.media.hero` (or `project.media.card` when `preferCard` is set)
 * when provided. Until then it draws a small schematic of the product's layout as a tasteful placeholder.
 */
export function ProjectThumb({
  project,
  className,
  preferCard = false,
}: {
  project: Project;
  className?: string;
  preferCard?: boolean;
}) {
  const thumbSrc = (preferCard ? project.media.card : undefined) ?? project.media.thumb ?? project.media.hero;
  if (thumbSrc) {
    return (
      <div className={cn("aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-canvas-alt", className)}>
        <img
          src={thumbSrc}
          alt={`${project.name} interface`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.04]"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`Placeholder schematic of the ${project.name} interface`}
      className={cn("relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-canvas-alt px-4 pt-4 sm:px-7 sm:pt-6", className)}
    >
      <div className="flex h-[135%] origin-top flex-col overflow-hidden rounded-xl border border-line bg-card shadow-card transition-transform duration-700 ease-soft group-hover:scale-[1.03]">
        <div className="flex h-6 shrink-0 items-center gap-1.5 border-b border-line bg-canvas px-3">
          <span className="size-1.5 rounded-full bg-line-strong/50" />
          <span className="size-1.5 rounded-full bg-line-strong/50" />
          <span className="size-1.5 rounded-full bg-line-strong/50" />
        </div>
        <div className="min-h-0 flex-1">
          {project.thumb === "ignite" && <IgniteSchematic />}
          {project.thumb === "value" && <ValueSchematic />}
          {project.thumb === "wondrfly" && <WondrflySchematic />}
        </div>
      </div>
      <span className="t-mono absolute bottom-2 right-3 rounded-full bg-card/90 px-2 py-0.5 text-[0.6875rem] text-fg-muted">
        Preview placeholder
      </span>
    </div>
  );
}

const bar = "h-1.5 rounded-full";

/** IgniteRE: navigation left, five-column template grid centre, filters right. */
function IgniteSchematic() {
  return (
    <div className="flex h-full">
      <div className="flex w-[13%] flex-col gap-2 bg-fg p-2">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <span key={i} className={cn(bar, i === 2 ? "bg-accent-soft" : "bg-on-inverse/25")} />
        ))}
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-[13%] items-center gap-2 border-b border-line px-3">
          <span className={cn(bar, "w-1/3 bg-canvas-alt")} />
          <span className={cn(bar, "ml-auto w-8 bg-brand-soft")} />
          <span className={cn(bar, "w-5 bg-line")} />
        </div>
        <div className="flex min-h-0 flex-1">
          <div className="grid flex-1 grid-cols-5 content-start gap-1.5 p-2.5">
            {Array.from({ length: 15 }, (_, i) => (
              <span key={i} className="flex aspect-[4/5] flex-col overflow-hidden rounded-[3px] border border-line bg-canvas">
                <span className={cn("flex-1", i % 3 === 0 ? "bg-brand-soft" : i % 3 === 1 ? "bg-accent-soft" : "bg-canvas-alt")} />
                <span className="m-1 h-0.5 w-2/3 rounded-full bg-line-strong/40" />
              </span>
            ))}
          </div>
          <div className="flex w-[21%] flex-col gap-2 border-l border-line bg-canvas p-2">
            <span className={cn(bar, "w-2/3 bg-fg/70")} />
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <span key={i} className="flex items-center gap-1">
                <span className="size-1.5 rounded-[2px] border border-line-strong/60" />
                <span className={cn(bar, "flex-1 bg-line")} />
                <span className={cn(bar, "w-2 bg-brand-soft")} />
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** ValueMatrix: quick-view metrics, today's interview, invites beside a calendar. */
function ValueSchematic() {
  const tints = ["bg-brand-soft", "bg-accent-soft", "bg-warning-soft", "bg-success-soft"];
  return (
    <div className="flex h-full flex-col gap-2 p-3">
      <div className="grid grid-cols-4 gap-2">
        {tints.map((tint) => (
          <span key={tint} className={cn("flex h-9 flex-col justify-center gap-1 rounded-md px-2 sm:h-11", tint)}>
            <span className={cn(bar, "w-1/2 bg-fg/60")} />
            <span className="h-1 w-3/4 rounded-full bg-fg/20" />
          </span>
        ))}
      </div>
      <div className="flex items-center gap-2 rounded-md border border-line bg-canvas px-2 py-2">
        <span className={cn(bar, "w-1/3 bg-line-strong/40")} />
        <span className="ml-auto h-3 w-9 rounded-full bg-brand" />
        <span className="h-3 w-9 rounded-full border border-line-strong/50" />
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-2 gap-2">
        <div className="flex flex-col gap-1.5 rounded-md border border-line bg-canvas p-2">
          {[0, 1, 2].map((i) => (
            <span key={i} className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-canvas-alt" />
              <span className={cn(bar, "flex-1 bg-line")} />
              <span className="h-2 w-5 rounded-full bg-brand" />
              <span className="h-2 w-5 rounded-full bg-accent-soft" />
            </span>
          ))}
        </div>
        <div className="grid grid-cols-7 content-start gap-1 rounded-md border border-line bg-canvas p-2">
          {Array.from({ length: 28 }, (_, i) => (
            <span
              key={i}
              className={cn(
                "aspect-square rounded-[2px]",
                i === 9 ? "bg-brand" : i === 16 ? "bg-accent-soft" : i === 20 ? "bg-success-soft" : "bg-canvas-alt",
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/** Wondrfly: search, format entry points, standardised programme cards. */
function WondrflySchematic() {
  const tints = ["bg-brand-soft", "bg-warning-soft", "bg-accent-soft", "bg-success-soft"];
  return (
    <div className="flex h-full flex-col gap-2.5 p-3">
      <div className="mx-auto flex h-5 w-3/4 items-center gap-2 rounded-full border border-line bg-canvas px-2">
        <span className={cn(bar, "flex-1 bg-line")} />
        <span className="h-3 w-8 rounded-full bg-brand" />
      </div>
      <div className="grid grid-cols-4 gap-2">
        {tints.map((tint) => (
          <span key={tint} className={cn("flex h-7 items-end rounded-md p-1.5 sm:h-9", tint)}>
            <span className="h-1 w-2/3 rounded-full bg-fg/40" />
          </span>
        ))}
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => (
          <span key={i} className="flex flex-col overflow-hidden rounded-md border border-line bg-canvas">
            <span className="relative flex-1 bg-canvas-alt">
              <span className="absolute left-1 top-1 h-1.5 w-4 rounded-full bg-success" />
            </span>
            <span className="flex flex-col gap-1 p-1.5">
              <span className={cn(bar, "w-3/4 bg-fg/60")} />
              <span className="flex items-center gap-0.5">
                {[0, 1, 2, 3, 4].map((s) => (
                  <span key={s} className="size-1 rounded-full bg-accent" />
                ))}
                <span className="ml-auto h-1.5 w-4 rounded-full bg-brand-soft" />
              </span>
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
