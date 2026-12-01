/**
 * SITE CONTENT — single source of truth for everything personal.
 *
 * REPLACE MANUALLY:
 *  - links.*          → add real URLs. Empty strings render as "To be added".
 *  - portrait         → e.g. "/images/devesh.jpg" (put the file in /public/images)
 *  - introVideoUrl    → YouTube / Vimeo / Loom link for "Watch my design story"
 *  - tools            → confirm the tools you actually use
 */

import portraitImg from "@/assets/devesh.jpg";

export const TBA = "To be added";

export const site = {
  name: "Devesh Haridas",
  initials: "DH",
  role: "Lead UX Designer",
  tagline: "Designer. Thinker. Human.",
  location: "Bangalore",
  niche: "UX/UI Design",
  aspiration: "SaaS Product Designer",
  brandWords: ["Human-Centered", "Strategic", "Minimal"],

  headline: { before: "Bringing clarity to", accent: "complex systems." },
  subheadline:
    "Lead UX Designer crafting scalable B2B SaaS and enterprise applications where dense data, technical constraints, and human usability meet.",
  mission:
    "I help SaaS companies solve complex usability challenges through simple, user-centred UX/UI design.",

  portrait: portraitImg,
  introVideoUrl: "",

  links: {
    linkedin: "https://www.linkedin.com/in/devesh-haridas/",
    email: "",
    resume: "",
    behance: "",
    dribbble: "",
    github: "",
  },
};

export const trustStrip = [
  { value: "9+", label: "years of continuous design practice" },
  { value: "10+", label: "applications designed for organisations" },
  { value: "Gold", label: "Business Awards for IgniteRE" },
  { value: "91.7%", label: "unassisted task completion in IgniteRE testing" },
];

export const story = {
  title: { before: "I came to design", accent: "through code." },
  lead: "I wanted to build professional layouts and couldn't get there with code alone. That gap became a career. The coding foundation still helps me turn complex requirements into simple, usable experiences.",
  beats: [
    {
      label: "Before design",
      body: "I was learning to code, with a strong interest in creating professional layouts.",
    },
    {
      label: "The challenge",
      body: "I struggled to turn the layouts I imagined into something that looked professional through coding alone.",
    },
    {
      label: "The turning point",
      body: "I discovered Adobe tools and joined Arena Animation Institute. Learning to design before coding, and getting the chance to teach other students, showed me where my interest really was.",
    },
    {
      label: "What design changed in me",
      body: "It gave me a direction I enjoyed more than coding. My curiosity grew from creating layouts to understanding how people experience and use a product.",
    },
    {
      label: "Today",
      body: "A foundation in coding, 9 years of continuous learning, and more than 10 applications designed for organisations. I use that experience to create simple, user-centred UX/UI design.",
    },
    {
      label: "Next",
      body: "SaaS product design: helping SaaS companies solve complex usability challenges through simple, user-centred design.",
    },
  ],
};

export const belief = {
  quote: {
    before: "Good design should make things",
    accent: "clear and easy to use.",
  },
  support: "A screen should help people complete their tasks, as well as look good.",
  principles: [
    {
      word: "Human-Centered",
      body: "I start with how people experience and use a product: their tasks, their context, and what gets in their way.",
    },
    {
      word: "Strategic",
      body: "Every design decision answers a defined problem and is checked against research, usability testing, and measurable outcomes.",
    },
    {
      word: "Minimal",
      body: "Dense data and complex requirements are reduced to what helps people finish the task. Nothing extra competes for attention.",
    },
  ],
};

export const skillGroups = [
  {
    title: "Research & strategy",
    items: ["User research", "Stakeholder interviews", "Moderated usability testing", "Journey mapping"],
  },
  {
    title: "Structure",
    items: ["Information architecture", "User flows", "Task analysis", "Complex workflow design"],
  },
  {
    title: "Interface",
    items: ["UI design", "Interaction design", "Data-heavy dashboards", "Responsive web & mobile"],
  },
  {
    title: "Systems & collaboration",
    items: ["Design systems", "Prototyping", "Front-end foundations", "Teaching & mentoring"],
  },
];

/** Confirmed tools come from the codex. */
export const tools: { name: string; note: string; pending?: boolean }[] = [
  { name: "Adobe creative tools", note: "Where my design practice started" },
  { name: "Front-end code", note: "HTML, CSS, JavaScript, Angular, React" },
  { name: "Design & prototyping tool", note: "Figma Design, Figma Make, Lovable, Motion Path" },
  { name: "Research & testing tool", note: "Dovetail, Perplexity, ChatGPT, Claude" },
  { name: "Handoff & collaboration tool", note: "Storybook" },
];

export const projectTypes = [
  "Full-time UX / Product Design role",
  "SaaS product design",
  "Freelance project",
  "Consulting or UX audit",
  "Mentoring or speaking",
  "Something else",
];
