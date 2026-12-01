import { TBA } from "./site";

export type PassionId = "travel" | "photography" | "learning";

export interface Passion {
  id: PassionId;
  title: string;
  line: string;
  shapes: string;
  show: string;
  /** Optional cover image path, e.g. "/images/passion-travel.jpg" */
  image?: string;
}

export const passionIntro = {
  title: { before: "Curious beyond", accent: "the screen." },
  lead: "Three interests keep me observant: travel, photography, and learning out loud. Together they influence how I understand people and approach design problems.",
};

export const passions: Passion[] = [
  {
    id: "travel",
    title: "Travel",
    line: "New places, and the people who live in them.",
    shapes:
      "Travel helps me appreciate different people and perspectives, which is where understanding the people I design for begins.",
    show: "Travel photos with short stories about memorable places and experiences.",
  },
  {
    id: "photography",
    title: "Photography",
    line: "Slowing down long enough to notice.",
    shapes:
      "Photography encourages me to slow down, observe, and notice small details. I try to bring the same attention to an interface.",
    show: "My photography, with captions explaining what caught my attention.",
  },
  {
    id: "learning",
    title: "Learning & sharing",
    line: "Staying curious, and passing it on.",
    shapes:
      "Learning and sharing knowledge keeps me curious and helps me explain my ideas clearly. It started with teaching fellow students at Arena Animation Institute.",
    show: "Short videos or notes sharing something I learned and found useful.",
  },
];

export interface GalleryItem {
  kind: PassionId;
  label: string;
  caption: string;
  ratio: "portrait" | "landscape" | "square";
  /** Optional image path — replaces the placeholder when set */
  image?: string;
}

/** Replace `caption` with your story and add `image` paths as you collect them. */
export const gallery: GalleryItem[] = [
  { kind: "travel", label: "Travel photo", caption: `Place and short story — ${TBA}`, ratio: "portrait" },
  { kind: "photography", label: "Photograph", caption: `What caught my attention — ${TBA}`, ratio: "landscape" },
  { kind: "learning", label: "Video or note", caption: `Something I learned and found useful — ${TBA}`, ratio: "square" },
  { kind: "photography", label: "Photograph", caption: `What caught my attention — ${TBA}`, ratio: "square" },
  { kind: "travel", label: "Travel photo", caption: `Place and short story — ${TBA}`, ratio: "landscape" },
  { kind: "learning", label: "Video or note", caption: `Something I learned and found useful — ${TBA}`, ratio: "portrait" },
];

export const passionQuote =
  "Exploring new places, noticing small details, and sharing what I learn keep me curious.";

export const offDuty = [
  { label: "On the plate", value: "South Indian" },
  { label: "Favourite film", value: "Spider-Man" },
  { label: "Engineering I admire", value: "Porsche" },
  { label: "Design benchmark", value: "Apple" },
];
