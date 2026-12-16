import { ImageSlot } from "@/components/ui/ImageSlot";
import { Reveal } from "@/components/ui/Reveal";
import type { Project } from "@/data/projects";
import { Sub } from "./ScienceFrameworkSection";

/** "On Screen": final screen gallery with design-decision captions, plus the prototype embed. */
export function PrototypeGallery({ project }: { project: Project }) {
  const { screens, media, name } = project;

  return (
    <>
      <ul className="grid gap-x-5 gap-y-10 md:grid-cols-2">
        {screens.map((screen, index) => (
          <Reveal as="li" key={screen.label} delay={(index % 2) * 80}>
            <figure className="group">
              <div className="overflow-hidden rounded-2xl transition duration-500 ease-soft group-hover:-translate-y-1 group-hover:shadow-lift">
                <ImageSlot
                  src={screen.image}
                  alt={`${name} final screen: ${screen.label}`}
                  label={screen.label}
                  hint="1600 × 1000"
                  ratio="aspect-[16/10]"
                  expandable
                />
              </div>
              <figcaption className="mt-4">
                <p className="font-semibold tracking-tight text-fg">{screen.label}</p>
                <p className="t-small mt-1.5 text-fg-secondary">
                  <span className="t-mono mr-2 text-accent">Decision</span>
                  {screen.caption}
                </p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>

      <Reveal>
        <Sub>Interactive prototype</Sub>
        {media.prototype ? (
          <iframe
            src={media.prototype}
            title={`${name} interactive prototype`}
            loading="lazy"
            allowFullScreen
            className="mt-5 aspect-[4/3] w-full rounded-2xl border border-line bg-canvas-alt sm:aspect-video"
          />
        ) : (
          <ImageSlot
            alt={`${name} interactive prototype embed`}
            label="Prototype embed"
            hint="paste an embed link"
            ratio="aspect-[4/3] sm:aspect-video"
            kind="video"
            className="mt-5"
          />
        )}
      </Reveal>
    </>
  );
}
