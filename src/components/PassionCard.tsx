import { BookOpen, Camera, Compass } from "lucide-react";
import type { Passion, PassionId } from "@/data/passions";
import { ImageSlot } from "./ui/ImageSlot";

export const passionIcons: Record<PassionId, typeof Compass> = {
  travel: Compass,
  photography: Camera,
  learning: BookOpen,
};

export function PassionCard({ passion }: { passion: Passion }) {
  const Icon = passionIcons[passion.id];
  return (
    <article className="group flex h-full flex-col rounded-3xl border border-line bg-card p-4 shadow-card transition duration-500 ease-soft hover:-translate-y-1 hover:border-brand/30 hover:shadow-lift sm:p-5">
      <ImageSlot
        src={passion.image}
        alt={`${passion.title} cover image`}
        label={`${passion.title} cover`}
        hint="4:3"
        ratio="aspect-[4/3]"
        kind={passion.id === "learning" ? "video" : "image"}
      />
      <div className="flex flex-1 flex-col px-2 pb-3 pt-7">
        <div className="flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-full bg-brand-soft text-brand transition-transform duration-500 ease-soft group-hover:rotate-12">
            <Icon aria-hidden className="size-5" strokeWidth={1.75} />
          </span>
          <h2 className="t-h3 text-fg">{passion.title}</h2>
        </div>
        <p className="mt-4 font-serif text-[1.5rem] italic leading-snug text-brand">{passion.line}</p>

        <h3 className="t-eyebrow mt-7 text-fg-muted">How it shapes my design thinking</h3>
        <p className="mt-2.5 text-fg-secondary">{passion.shapes}</p>

        <h3 className="t-eyebrow mt-6 text-fg-muted">What I’ll share here</h3>
        <p className="t-small mt-2.5 text-fg-secondary">{passion.show}</p>
      </div>
    </article>
  );
}
