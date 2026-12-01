/**
 * The case study framework. Each project is told through the same sequence
 * of lenses. `title` is the creative name, `lens` is the plain-language origin.
 */
export interface FrameworkSection {
  id: string;
  title: string;
  lens: string;
  blurb: string;
}

export const framework: FrameworkSection[] = [
  { id: "knot", title: "The Knot", lens: "Problem context", blurb: "What was tangled, who felt it, and why it mattered." },
  { id: "before-the-brief", title: "Before the Brief", lens: "History", blurb: "What was happening before the project, and what triggered it." },
  { id: "terrain", title: "The Terrain", lens: "Geography", blurb: "Who the users are and the context they work in." },
  { id: "forces", title: "Forces & Friction", lens: "Physics", blurb: "The mechanics: tasks, flows, and where things slowed down." },
  { id: "reactions", title: "Reactions & Trust", lens: "Chemistry", blurb: "What people felt, what they doubted, and the emotion the UI had to create." },
  { id: "habits", title: "Habits in the Wild", lens: "Biology", blurb: "Repeated behaviours, workarounds, and the loops that kept them alive." },
  { id: "proof", title: "Proof in Numbers", lens: "Mathematics", blurb: "Research, testing, and what the evidence says." },
  { id: "workshop", title: "The Workshop", lens: "Design engineering", blurb: "From first ideas to the final solution." },
  { id: "arc", title: "The Arc", lens: "STAR story", blurb: "Situation, task, action, result." },
  { id: "knot-to-line", title: "Knot to Line", lens: "Before & after", blurb: "The change, stated plainly." },
  { id: "on-screen", title: "On Screen", lens: "Final screens", blurb: "The interface, with the decisions behind it." },
  { id: "stayed-with-me", title: "What Stayed With Me", lens: "Learnings", blurb: "Lessons, improvements, and what comes next." },
];

export const scienceLenses = framework.slice(1, 9);
