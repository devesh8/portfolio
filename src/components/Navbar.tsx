import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink, matchPath, useLocation } from "react-router-dom";
import { Grid2x2, MapPin, Sparkles, User } from "lucide-react";
import { site } from "@/data/site";
import { buttonClass } from "./ui/Button";
import { cn } from "@/utils/cn";

const tabs = [
  { to: "/", label: "Personal", end: true, icon: User },
  { to: "/passion", label: "Passion", end: false, icon: Sparkles },
  { to: "/design", label: "Design", end: false, icon: Grid2x2 },
];

function Monogram() {
  return (
    <span
      aria-hidden
      className="font-serif text-[2.25rem] leading-none tracking-tight italic text-brand transition-transform duration-300 ease-soft group-hover:-rotate-3"
    >
      dh<span className="text-accent">.</span>
    </span>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const listRef = useRef<HTMLUListElement>(null);
  const tabRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [pill, setPill] = useState({ left: 0, width: 0, visible: false, animate: false });

  const activeIndex = tabs.findIndex((tab) => matchPath({ path: tab.to, end: tab.end }, pathname) !== null);

  const measurePill = useCallback(() => {
    if (activeIndex < 0) {
      setPill((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }
    const el = tabRefs.current[activeIndex];
    if (!el) return;
    const { offsetLeft, offsetWidth } = el;
    setPill((prev) => ({
      left: offsetLeft,
      width: offsetWidth,
      visible: true,
      animate: prev.visible,
    }));
  }, [activeIndex]);

  useLayoutEffect(() => {
    measurePill();
  }, [measurePill]);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const ro = new ResizeObserver(measurePill);
    ro.observe(list);
    document.fonts?.ready.then(measurePill);
    return () => ro.disconnect();
  }, [measurePill]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "z-50 border-b transition-colors duration-300 md:sticky md:top-0",
          scrolled ? "border-line bg-canvas/85 backdrop-blur-md" : "border-transparent bg-canvas",
        )}
      >
        <div className="container-page flex h-18 items-center justify-between gap-4 md:h-20">
          <Link to="/" className="group flex min-h-11 items-center gap-3.5" aria-label={`${site.name}, home`}>
            <Monogram />
            <span className="flex flex-col leading-snug">
              <span className="text-[1rem] font-semibold tracking-tight text-fg">{site.name}</span>
              <span className="text-[0.8125rem] font-normal text-fg-muted">{site.tagline}</span>
            </span>
          </Link>

          {/* Desktop: the three tabs as a segmented control */}
          <nav aria-label="Primary" className="hidden md:block">
            <ul
              ref={listRef}
              className="relative flex items-center gap-1 rounded-full border border-line/80 bg-canvas-alt p-1.5"
            >
              <span
                aria-hidden
                style={{
                  width: pill.width,
                  transform: `translateX(${pill.left}px)`,
                }}
                className={cn(
                  "pointer-events-none absolute top-1.5 bottom-1.5 left-0 rounded-full bg-card shadow-card",
                  pill.animate && "transition-[transform,width,opacity] duration-300 ease-soft motion-reduce:transition-none",
                  pill.visible ? "opacity-100" : "opacity-0",
                )}
              />
              {tabs.map((tab, index) => {
                const Icon = tab.icon;
                return (
                  <li
                    key={tab.to}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    className="relative z-10"
                  >
                    <NavLink
                      to={tab.to}
                      end={tab.end}
                      className={({ isActive }) =>
                        cn(
                          "flex min-h-10 items-center gap-2 rounded-full px-5 text-[0.9375rem] font-medium tracking-tight transition-colors duration-300",
                          isActive ? "text-brand" : "text-fg-muted hover:text-fg",
                        )
                      }
                    >
                      <Icon aria-hidden className="size-4 shrink-0" strokeWidth={1.75} />
                      <span>{tab.label}</span>
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          <Link to="/contact" className={buttonClass("primary", "hidden min-h-11 px-5 md:inline-flex")}>
            Contact me
          </Link>

          <p className="t-mono flex items-center gap-1.5 text-fg-muted md:hidden">
            <MapPin aria-hidden className="size-3.5" />
            {site.location}
          </p>
        </div>
      </header>

      {/* Mobile: thumb-reach tab bar */}
      <nav
        aria-label="Primary"
        className="fixed inset-x-0 bottom-0 z-50 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden"
      >
        <ul className="mx-auto flex max-w-md items-stretch gap-1 rounded-full border border-line bg-card/92 p-1 shadow-lift backdrop-blur-md">
          {[...tabs, { to: "/contact", label: "Contact", end: false }].map((tab) => (
            <li key={tab.to} className="flex-1">
              <NavLink
                to={tab.to}
                end={tab.end}
                className={({ isActive }) =>
                  cn(
                    "flex min-h-12 items-center justify-center rounded-full px-2 text-[0.8125rem] font-semibold tracking-tight transition-colors duration-300",
                    isActive ? "bg-fg text-on-inverse" : "text-fg-secondary active:bg-canvas-alt",
                  )
                }
              >
                {tab.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
