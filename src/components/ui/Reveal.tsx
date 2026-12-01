import { createElement, type CSSProperties, type ReactNode } from "react";
import { useInView } from "@/hooks";
import { cn } from "@/utils/cn";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Stagger in milliseconds */
  delay?: number;
  as?: "div" | "section" | "li" | "article" | "figure" | "header";
  id?: string;
}

/** Fades and lifts content into place the first time it enters the viewport. */
export function Reveal({ children, className, delay = 0, as = "div", id }: RevealProps) {
  const [ref, visible] = useInView<HTMLElement>();

  return createElement(
    as,
    {
      ref,
      id,
      className: cn("reveal", visible && "is-visible", className),
      style: { "--reveal-delay": `${delay}ms` } as CSSProperties,
    },
    children,
  );
}
