import { igniteRE } from "./igniteRE";
import { valueMatrix } from "./valueMatrix";
import { wondrfly } from "./wondrfly";
import type { Project } from "./types";

export type { Project } from "./types";

/** Order here is the order shown on the Design tab and in "next project" links. */
export const projects: Project[] = [igniteRE, valueMatrix, wondrfly];

export function getProject(slug: string | undefined): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): Project {
  const index = projects.findIndex((p) => p.slug === slug);
  return projects[(index + 1) % projects.length];
}

/** Participant quotes from usability testing, reused on the Personal tab. */
export const testingVoices = projects.map((p) => ({
  project: p.name,
  slug: p.slug,
  text: p.maths.quote.text,
  who: p.maths.quote.who,
}));
