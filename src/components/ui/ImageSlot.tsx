import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { createPortal } from "react-dom";
import { Film, Image as ImageIcon, Maximize2, RotateCcw, Workflow, X, ZoomIn, ZoomOut } from "lucide-react";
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
  /** Allow clicking the image to open the full-screen zoomable preview. Defaults to true for diagrams. */
  expandable?: boolean;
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
  expandable,
  className,
  rounded = "rounded-2xl",
}: ImageSlotProps) {
  const isExpandable = expandable ?? kind === "diagram";
  const [open, setOpen] = useState(false);
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragOrigin = useRef({ pointerX: 0, pointerY: 0, startX: 0, startY: 0 });
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const resetView = useCallback(() => {
    setScale(1);
    setOffset({ x: 0, y: 0 });
  }, []);

  const clampScale = (next: number) => Math.min(4, Math.max(1, Number(next.toFixed(2))));

  const updateScale = useCallback((next: number | ((prev: number) => number)) => {
    setScale((prev) => {
      const raw = typeof next === "function" ? next(prev) : next;
      const clamped = clampScale(raw);
      if (clamped === 1) setOffset({ x: 0, y: 0 });
      return clamped;
    });
  }, []);

  useEffect(() => {
    if (!open) return;
    resetView();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key === "+" || event.key === "=") updateScale((s) => s + 0.5);
      if (event.key === "-") updateScale((s) => s - 0.5);
      if (event.key === "0") resetView();
    };
    window.addEventListener("keydown", onKeyDown);

    const dialogEl = dialogRef.current;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const step = Math.sign(-event.deltaY) * Math.min(0.35, Math.max(0.1, Math.abs(event.deltaY) * 0.0025));
      if (step !== 0) updateScale((s) => s + step);
    };
    dialogEl?.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      dialogEl?.removeEventListener("wheel", onWheel);
    };
  }, [open, resetView, updateScale]);

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (scale <= 1) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    dragOrigin.current = {
      pointerX: event.clientX,
      pointerY: event.clientY,
      startX: offset.x,
      startY: offset.y,
    };
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging || scale <= 1) return;
    setOffset({
      x: dragOrigin.current.startX + (event.clientX - dragOrigin.current.pointerX),
      y: dragOrigin.current.startY + (event.clientY - dragOrigin.current.pointerY),
    });
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setDragging(false);
  };

  if (src) {
    if (isExpandable) {
      return (
        <>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={`View ${alt} in full screen`}
            className={cn(
              "group relative block w-full cursor-zoom-in overflow-hidden border border-line bg-card text-left transition hover:border-brand/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
              kind !== "diagram" && ratio,
              rounded,
              className,
            )}
          >
            <img
              src={src}
              alt={alt}
              loading="lazy"
              decoding="async"
              className={kind === "diagram" ? "block h-auto w-full" : "h-full w-full object-cover object-top"}
            />
            <span
              aria-hidden
              className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-line bg-card/90 px-3 py-1.5 text-xs font-medium text-fg shadow-card backdrop-blur-sm transition-transform duration-300 ease-soft group-hover:scale-105"
            >
              <Maximize2 className="size-3.5 text-brand" strokeWidth={1.75} />
              Expand
            </span>
          </button>

          {open &&
            createPortal(
              <div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-label={alt}
                onClick={() => setOpen(false)}
                className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-inverse/90 p-4 backdrop-blur-sm sm:p-8"
              >
                {/* Top-right controls: zoom & close */}
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="fixed top-4 right-4 z-[101] flex items-center gap-1.5 rounded-full border border-line bg-card/95 p-1.5 shadow-lift backdrop-blur-md sm:top-6 sm:right-6"
                >
                  <button
                    type="button"
                    onClick={() => updateScale(scale - 0.5)}
                    disabled={scale <= 1}
                    aria-label="Zoom out"
                    className="flex size-9 cursor-pointer items-center justify-center rounded-full text-fg transition hover:bg-canvas-alt disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ZoomOut aria-hidden className="size-4" strokeWidth={2} />
                  </button>
                  <span className="t-mono min-w-12 text-center text-xs text-fg-secondary">
                    {Math.round(scale * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => updateScale(scale + 0.5)}
                    disabled={scale >= 4}
                    aria-label="Zoom in"
                    className="flex size-9 cursor-pointer items-center justify-center rounded-full text-fg transition hover:bg-canvas-alt disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ZoomIn aria-hidden className="size-4" strokeWidth={2} />
                  </button>
                  {scale > 1 && (
                    <button
                      type="button"
                      onClick={resetView}
                      aria-label="Reset zoom"
                      className="flex size-9 cursor-pointer items-center justify-center rounded-full text-fg transition hover:bg-canvas-alt"
                    >
                      <RotateCcw aria-hidden className="size-4" strokeWidth={2} />
                    </button>
                  )}
                  <span aria-hidden className="mx-0.5 h-5 w-px bg-line" />
                  <button
                    ref={closeRef}
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close image preview"
                    className="flex size-9 cursor-pointer items-center justify-center rounded-full text-fg transition hover:bg-canvas-alt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    <X aria-hidden className="size-4" strokeWidth={2} />
                  </button>
                </div>

                {/* Zoomable & pannable canvas */}
                <div
                  onClick={(e) => e.stopPropagation()}
                  onDoubleClick={() => updateScale(scale > 1 ? 1 : 2.25)}
                  onPointerDown={onPointerDown}
                  onPointerMove={onPointerMove}
                  onPointerUp={onPointerUp}
                  onPointerCancel={onPointerUp}
                  className={cn(
                    "relative flex max-h-[88vh] max-w-[94vw] items-center justify-center select-none touch-none",
                    scale > 1 ? (dragging ? "cursor-grabbing" : "cursor-grab") : "cursor-zoom-in",
                  )}
                >
                  <img
                    src={src}
                    alt={alt}
                    draggable={false}
                    style={{
                      transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${scale})`,
                    }}
                    className={cn(
                      "max-h-[88vh] max-w-[94vw] rounded-2xl bg-card object-contain shadow-lift",
                      !dragging && "transition-transform duration-150 ease-out",
                    )}
                  />
                </div>

                <p className="t-mono pointer-events-none fixed bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-line bg-card/90 px-3.5 py-1.5 text-xs text-fg-muted shadow-card backdrop-blur-sm">
                  {scale > 1 ? "Drag to pan · Scroll or double-click to zoom" : "Scroll or double-click to zoom · Esc to close"}
                </p>
              </div>,
              document.body,
            )}
        </>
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
