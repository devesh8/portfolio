import wondrflyPreviewImg from "@/assets/wondrfly-preview.png";
import { TBA } from "../site";
import type { Project } from "./types";

export const wondrfly: Project = {
  slug: "wondrfly",
  name: "Wondrfly",
  domain: "B2C Marketplace",
  type: "Website / EdTech",
  team: "Team",
  duration: "1 year",
  role: "Design Manager",
  status: "Completed",
  tools: [],
  tags: ["B2C Marketplace", "EdTech", "Two-sided", "Design system"],
  thumb: "wondrfly",

  headline: { before: "Hours of scattered research,", accent: "down to a few taps." },
  problemSolved:
    "Parents jumped across dozens of websites to find age-appropriate activities, while independent educators had no central way to reach families. Wondrfly brings both sides into one marketplace.",
  targetUser: "Busy parents of children aged 6 months to 16 years, and independent educators",
  topOutcome: "Time to shortlist two classes fell from 9m 40s to 3m 15s",
  outcomeContext: "Prototype usability testing, 8 moderated sessions",
  heroStats: [
    { value: "87.5%", label: "completed find, compare, and shortlist unassisted, up from 50%" },
    { value: "~66%", label: "less time to shortlist two suitable classes" },
    { value: "−72%", label: "pricing misclicks and age-filter dead ends" },
    { value: "38 → 75%", label: "detail page to high-intent action, in prototype" },
  ],

  media: {
    hero: wondrflyPreviewImg,
  },

  problem: {
    existed:
      "Busy parents had to research across multiple disconnected websites to find age-appropriate local and online activities for their children. Independent educators had no central way to reach those families.",
    affected: [
      {
        title: "Busy parents",
        body: "Looking for age-appropriate activities for children aged 6 months to 16 years, with little free time to research.",
      },
      {
        title: "Local and online educators",
        body: "Independent providers trying to get discovered and reach new families.",
      },
    ],
    mattered:
      "Families were losing hours to tedious research and missing quality local programmes, while independent educators struggled to get discovered and grow their businesses.",
  },

  history: {
    before:
      "Parents jumped across multiple disconnected websites to research and compare local classes, camps, and activities for their children.",
    trigger:
      "A clear gap for a centralised, mobile-friendly marketplace that brings vetted providers together in one place and simplifies discovery by age, subject, and location.",
  },

  geography: [
    {
      label: "Target user",
      value: "Primary: busy parents. Secondary: independent educators and local activity providers.",
    },
    {
      label: "Role & background",
      value:
        "Parents of children aged 6 months to 16 years balancing packed family schedules, alongside educators and studios looking to expand reach and enrolment.",
    },
    {
      label: "Environment",
      value:
        "Urban and suburban family hubs, primarily New Jersey (Jersey City, Hoboken, Montclair, Livingston, Millburn, Bayonne) and Wilmington, DE, plus at-home settings for online classes.",
    },
    {
      label: "Devices",
      value: "Primarily mobile for quick, on-the-go browsing (“just a few taps on my phone”), alongside desktop browsers.",
    },
    {
      label: "Digital comfort",
      value:
        "Moderate to high. Comfortable with modern marketplaces, filters, and online booking, but frustrated by clunky, scattered websites.",
    },
    {
      label: "Market",
      value:
        "Two-sided EdTech and local kids’ enrichment marketplace: in-person classes, online classes, camps, local experiences, and upcoming daycare listings.",
    },
    {
      label: "Where it happens",
      value:
        "Online, across dozens of disconnected provider websites and local listings, whenever parents research, vet, and compare activities in their limited free time.",
    },
  ],

  physics: {
    tasksLabel: "Top parent tasks",
    tasks: [
      {
        title: "Discover and filter activities",
        body: "Narrow down local or online classes, camps, and experiences by child’s age, location, subject, and format.",
      },
      {
        title: "Evaluate and build trust",
        body: "Compare programme cards and detail pages to check schedule fit, upfront pricing, provider credibility, and parent reviews.",
      },
      {
        title: "Save, contact, or enrol",
        body: "Shortlist promising options, message educators with questions, or register directly or through the provider’s site.",
      },
    ],
    friction: [
      {
        title: "Fragmented, time-consuming research",
        body: "Jumping across dozens of provider websites, social groups, and local blogs to piece together age fit, schedules, and proximity.",
      },
      {
        title: "Hard to compare and vet",
        body: "No standard format. Hidden pricing, inconsistent schedules, and scattered reviews make side-by-side comparison exhausting.",
      },
      {
        title: "Poor local visibility, clunky booking",
        body: "Good neighbourhood classes go undiscovered, and enrolling means separate studio portals, multiple accounts, or slow email and payment chains.",
      },
    ],
    stuck: [
      {
        title: "Scattered initial search",
        body: "Parents stall early, jumping across studio sites, social groups, and blogs just to find age-appropriate options nearby.",
      },
      {
        title: "Evaluation and comparison",
        body: "Pricing, schedules, and session lengths are hidden or inconsistent, forcing multiple tabs or messages to compare basics.",
      },
      {
        title: "Trust and vetting",
        body: "Parents hesitate when provider credibility is unclear, reviews are scattered, or listings feel outdated.",
      },
      {
        title: "Booking and coordination",
        body: "Drop-off spikes when enrolling requires separate portals, a new account per activity, or tracking schedules across apps.",
      },
    ],
    simplifiedLabel: "What I simplified",
    simplified: [
      {
        title: "Multi-modal discovery",
        body: "One mobile-friendly hub with direct entry points by format (in-person, online, camps, experiences), subject (8 verticals with sub-category chips), exact child age, and local city.",
      },
      {
        title: "At-a-glance evaluation",
        body: "Standardised, scannable programme cards that surface upfront pricing, age range, duration, verified badges, and star ratings before clicking through.",
      },
      {
        title: "Streamlined path to action",
        body: "Local and online providers, saved programmes, and direct educator messaging in one platform.",
      },
    ],
  },

  chemistry: {
    before:
      "Busy parents felt overwhelmed, time-strapped, and exhausted from juggling packed family schedules while hunting for activities across dozens of disconnected websites.",
    feelings: [
      {
        kind: "Frustration",
        body: "Spending hours across scattered provider sites, social groups, and blogs to piece together age fit, schedules, and location.",
      },
      {
        kind: "Confusion",
        body: "Struggling to compare options when every studio structured classes, schedules, and pricing differently.",
      },
      {
        kind: "Fear",
        body: "Missing great local programmes they never knew existed, or picking an activity that did not fit their child’s age and interests.",
      },
    ],
    trust:
      "Parents hesitated to commit to unfamiliar, unvetted providers for their children when reviews were scattered and credibility, safety, and quality were hard to verify.",
    target: {
      words: "Effortless relief, warmth, and confidence",
      body: "Parents should feel they have a calm, trustworthy, and joyful shortcut to the right activity for their child.",
    },
    levers: [
      {
        name: "Colour",
        body: "A clean white canvas with soft pastel glows (lavender, sky blue, warm yellow, soft pink) feels airy and kid-friendly without clutter. A vibrant purple-blue CTA (“Discover now”) creates clear focus.",
      },
      {
        name: "Copy",
        body: "Benefit-led headlines (“Countless activities for kids of all ages!”) and authentic parent testimonials validate time savings and build social proof.",
      },
      {
        name: "Layout",
        body: "Discovery is broken into scannable sections: format cards, a two-column subject grid, a photo grid by exact age milestone, an educator section, and a testimonial carousel.",
      },
      {
        name: "Interaction",
        body: "Multiple entry points (format cards, clickable subject sub-tags, age photo cards, and a top search bar) let parents filter by their own mental model in a few taps.",
      },
    ],
  },

  biology: {
    behaviours: [
      {
        title: "The seasonal scramble",
        body: "Every time a new season started, a weekend opened up, or a child hit a new age milestone, parents went back to dozens of studio websites, social groups, and blogs to piece together age fit, schedules, and pricing.",
      },
    ],
    workarounds: [
      {
        title: "Tabs, groups, and screenshots",
        body: "Multiple browser tabs to compare classes, word-of-mouth in local parent groups, back-and-forth messages to uncover prices or schedules, and screenshots shared with co-parents to coordinate.",
      },
    ],
    loop: {
      cue: "A child shows a new interest, reaches a developmental milestone, or the family has an open weekend or school break.",
      routine:
        "Searching Google, local blogs, and individual provider sites, then cross-checking reviews, locations, and schedules across tabs.",
      reward:
        "A vetted, age-appropriate activity that keeps the child engaged, often at the cost of hours of research.",
    },
    change: [
      {
        title: "From multi-tab hunting to constraint-first discovery",
        body: "Parents filter by exact age, subject, format, and location, compare standardised cards with upfront pricing and trust signals, and act in a few taps.",
      },
    ],
    feedback: [
      {
        title: "Discovery-to-trust loop",
        body: "Parents find and book activities, manage them in Programs and Messages, and leave ratings and reviews. That strengthens provider credibility and attracts more families and educators.",
      },
      {
        title: "Milestone and retention loop",
        body: "For parents still browsing, a monthly newsletter (DIY activities, kid-friendly recipes, early offers) keeps Wondrfly in mind so they return as their child grows into new age brackets.",
      },
    ],
  },

  maths: {
    research: {
      value: "19",
      label: "research participants",
      detail:
        "14 parents (ages 28 to 44, with kids aged 1 to 12) and 5 local activity providers across Hoboken and Jersey City.",
    },
    usability: {
      value: "8",
      label: "moderated usability sessions",
      detail: "5 on mobile web and 3 on desktop, across two iterative prototype rounds.",
    },
    tiles: [
      {
        label: "Task completion",
        value: "87.5%",
        from: "50%",
        note: "7 of 8 participants completed “find, compare, and shortlist a Saturday activity” unassisted, up from 4 of 8.",
      },
      {
        label: "Time to shortlist",
        value: "3m 15s",
        from: "9m 40s",
        note: "Median time to shortlist two age- and budget-compatible classes, about 66% less. Tab-switching and backtracking halved.",
      },
      {
        label: "Errors per session",
        value: "0.7",
        from: "2.5",
        note: "Misclicks on ambiguous pricing and wrong-age filter dead ends dropped by 72%.",
      },
      {
        label: "Confidence",
        value: "4.4 / 5",
        from: "3.1 / 5",
        note: "“I feel confident I know what this program costs and how to enroll.”",
      },
      {
        label: "High-intent action",
        value: "75%",
        from: "38%",
        note: "Share of prototype detail-page views that led to a save, message, or booking.",
      },
    ],
    quote: {
      text: "Normally I have six studio tabs open and still have to email someone just to find out the price. Seeing the age range, schedule, and verified reviews right on the card made this feel effortless.",
      who: "Parent, usability testing participant",
    },
    impactLabel: "Business and user impact",
    impact: [
      "Standardised programme cards and an explicit booking and handoff CTA lifted prototype detail-to-action from 38% to 75%",
      "Parents needed to message providers less often for basic pricing or schedule details",
    ],
    toValidate:
      "Live 30-day repeat discovery rate, actual off-site provider booking conversion (handoff attribution), and provider first-response time in production.",
  },

  engineering: {
    stages: [
      { name: "Ideation", caption: `Early concepts and sketches. Caption: ${TBA}` },
      { name: "Wireframes", caption: `Low-fidelity structure of key flows. Caption: ${TBA}` },
      {
        name: "Design system",
        caption: `My role on Wondrfly was Design System Manager. Components, tokens, and governance: ${TBA}`,
      },
      { name: "Prototype", caption: `Interactive prototype used in testing. Caption: ${TBA}` },
      {
        name: "Testing",
        caption: "Eight moderated sessions, five on mobile web and three on desktop.",
      },
      {
        name: "Iteration",
        caption: `Two iterative prototype rounds. Specific changes between rounds: ${TBA}`,
      },
    ],
    solution: [
      "Multi-modal discovery by format, subject, exact age (6 months to 16 years), and city.",
      "Standardised programme cards with upfront pricing, age range, duration, verified badges, and star ratings.",
      "Saved programmes and direct educator messaging in the same platform.",
    ],
  },

  star: {
    situation:
      "Busy parents struggled with fragmented, time-consuming research across multiple websites to find age-appropriate local and online activities for their children, while independent educators lacked a centralised way to reach families.",
    task: "Design a streamlined, two-sided marketplace that simplifies activity discovery for parents and gives educators an intuitive growth channel.",
    action: [
      "Built a multi-modal discovery experience that lets parents browse by format, subject, age (6 months to 16 years), and location.",
      "Paired it with scannable programme cards featuring verified badges, star ratings, and transparent upfront pricing.",
    ],
    result: [
      "Delivered an intuitive platform that consolidates local providers and saves parents hours of research.",
      "Families can find classes, camps, and experiences in a few taps.",
      "In prototype testing, median time to shortlist two classes fell from 9m 40s to 3m 15s.",
    ],
  },

  shift: {
    before: [
      "Dozens of disconnected studio sites, social groups, and blogs",
      "Hidden pricing and inconsistent schedules",
      "Six tabs open, and an email just to find out the price",
    ],
    after: [
      "One hub with entry points by format, subject, age, and city",
      "Price, age range, duration, verified badge, and rating on every card",
      "Shortlisting in about three minutes instead of nearly ten",
    ],
    transformation: "From multi-tab hunting to constraint-first discovery.",
  },

  screens: [
    {
      label: "Home and discovery",
      caption:
        "A white canvas with soft pastel glows keeps the page airy and kid-friendly. One purple-blue CTA holds the focus.",
    },
    {
      label: "Browse by subject and age",
      caption:
        "Format cards, a two-column subject grid, and age photo cards let parents start from whatever they already know.",
    },
    {
      label: "Programme cards",
      caption:
        "Upfront pricing, age range, duration, verified badge, and star rating are visible before clicking through.",
    },
    {
      label: "Social proof",
      caption: "Benefit-led headlines and authentic parent testimonials build trust in unfamiliar providers.",
    },
  ],

  learnings: {
    learned: TBA,
    improve: TBA,
    future:
      "Measure live 30-day repeat discovery, off-site provider booking conversion, and provider first-response time in production.",
  },
};
