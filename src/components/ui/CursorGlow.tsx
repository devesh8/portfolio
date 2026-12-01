import { useEffect, useRef } from "react";

const SIZE = 560;

/**
 * Soft teal light that trails the cursor. Skipped entirely on touch devices
 * and when the visitor prefers reduced motion.
 */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    let frame = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 3;
    let targetX = x;
    let targetY = y;

    const tick = () => {
      x += (targetX - x) * 0.14;
      y += (targetY - y) * 0.14;
      el.style.transform = `translate3d(${x - SIZE / 2}px, ${y - SIZE / 2}px, 0)`;
      frame = Math.abs(targetX - x) > 0.4 || Math.abs(targetY - y) > 0.4 ? window.requestAnimationFrame(tick) : 0;
    };

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      el.style.opacity = "1";
      if (!frame) frame = window.requestAnimationFrame(tick);
    };
    const onLeave = () => {
      el.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-40 rounded-full opacity-0 transition-opacity duration-700"
      style={{
        width: SIZE,
        height: SIZE,
        background:
          "radial-gradient(circle, hsl(var(--ds-color-brand-secondary) / 0.11) 0%, hsl(var(--ds-color-brand-secondary) / 0.04) 38%, transparent 66%)",
      }}
    />
  );
}
