import igniteCardImg from "@/assets/ignitere-card.jpg";
import igniteCardActionsImg from "@/assets/ignitere-card-actions.jpg";
import igniteFiltersImg from "@/assets/ignitere-filters.jpg";
import igniteFlowImg from "@/assets/ignitere-flow.jpg";
import igniteHeroImg from "@/assets/ignitere-hero.jpg";
import igniteIaImg from "@/assets/ignitere-ia.jpg";
import igniteJourneyImg from "@/assets/ignitere-journey.jpg";
import igniteMarketingImg from "@/assets/ignitere-marketing.jpg";
import ignitePreviewImg from "@/assets/ignitere-preview.png";
import igniteWorkspaceImg from "@/assets/ignitere-workspace.jpg";
import { TBA } from "../site";
import type { Project } from "./types";

export const igniteRE: Project = {
  slug: "ignitere",
  name: "IgniteRE",
  client: "First American",
  domain: "Real Estate",
  type: "Website / SaaS",
  team: "Team",
  duration: "1 year",
  role: "Lead UX Designer",
  status: "Completed",
  tools: [],
  tags: ["Real Estate", "PropTech", "SaaS", "Web + mobile"],
  thumb: "ignite",

  headline: { before: "One platform for an agent’s whole day,", accent: "from listing to closing." },
  problemSolved:
    "Agents ran their work across calls, emails, and disconnected apps. IgniteRE brings property search, transactions, marketing, estimates, and learning into one product.",
  targetUser: "Real estate agents, from solo independents to full brokerages",
  topOutcome: "Unassisted task completion rose from 58% to 91.7%",
  outcomeContext: "Moderated usability testing, 12 agents",
  heroStats: [
    { value: "91.7%", label: "unassisted task completion, up from 58%" },
    { value: "67%", label: "faster to find and customise a template" },
    { value: "19 → 7", label: "clicks to complete the flow" },
    { value: "Gold", label: "Business Awards" },
  ],

  media: {
    thumb: ignitePreviewImg,
    card: igniteCardImg,
    hero: igniteHeroImg,
    journey: igniteJourneyImg,
    ia: igniteIaImg,
    flow: igniteFlowImg,
    prototype:
      "https://embed.figma.com/proto/qkf9TikJBKWsH9eM9p6XZ0/IgniteRE-Prototype?node-id=1-13273&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&embed-host=share",
  },

  problem: {
    existed:
      "Real estate agents managed their work across phone calls, emails, and third-party applications. Client documents, transactions, property information, and certifications all lived in different places.",
    affected: [
      {
        title: "Real estate agents",
        body: "Novice and experienced alike faced heavy admin overhead, no central support resource, and little confidence in producing brand-compliant marketing.",
      },
      {
        title: "Clients, buyers, and sellers",
        body: "They experienced lower satisfaction and less personalised outreach.",
      },
      {
        title: "First American’s internal teams",
        body: "Marketing, Brand, and Agent Success managed low feature adoption and branding-related support tickets.",
      },
    ],
    mattered:
      "Disconnected workflows wasted agent time and produced inconsistent branding across channels. Agents saw low engagement and poor lead conversion, which meant lower client satisfaction and missed business.",
  },

  history: {
    before:
      "Daily operations and marketing ran on phone calls, emails, manual processes, and disconnected third-party apps. Agents struggled to organise and retrieve client documents, track closed deals, verify online property data, and manage certifications. Marketing relied on time-consuming, low-ROI methods such as cold calls and printed flyers, while the existing digital tools had unclear flows and hard-to-find templates.",
    trigger:
      "Growing pressure to stand out in a competitive digital landscape, low usage of the existing marketing tools, and heavy reliance on third-party software exposed the gap. Agents needed one intuitive platform that unified workflows, automated personalised outreach without design or technical expertise, and kept branding consistent.",
  },

  geography: [
    {
      label: "Target user",
      value: "Real estate agents, from independent solo agents to those working within full brokerages.",
    },
    {
      label: "Role & background",
      value:
        "Novice to experienced professionals who handle client relationships, listings, closings, and self-marketing without formal design or technical training. Age was not defined in the research.",
    },
    {
      label: "Environment",
      value: "Fast-paced and constantly on the move: client meetings, property showings, and office or remote admin work.",
    },
    {
      label: "Devices",
      value:
        "Mobile for on-the-go editing and one-tap social and email sharing. Desktop for campaign management, document handling, and CRM workflows.",
    },
    {
      label: "Digital comfort",
      value:
        "Low to moderate with specialised tools. They want fewer clicks, distrust overly complex scheduling tools, and worry about off-brand mistakes without a real-time preview.",
    },
    {
      label: "Market",
      value:
        "PropTech. Agents must stand out to buyers and sellers while staying brand-compliant within First American’s IgniteRE ecosystem.",
    },
    {
      label: "Where it happens",
      value:
        "Across fragmented daily workflows, and inside existing marketing tools with unclear flows, hard-to-find templates, and no central support centre.",
    },
  ],

  physics: {
    tasksLabel: "Top agent tasks",
    tasks: [
      {
        title: "Discover and customise branded assets",
        body: "Find role-relevant templates such as Just Listed or Open House, and populate them with accurate property and agent details.",
      },
      {
        title: "Publish and automate omnichannel campaigns",
        body: "Schedule and distribute personalised outreach across email, social media, SMS, and property landing pages, including on-the-go mobile sharing.",
      },
      {
        title: "Manage clients, documents, and deals",
        body: "Organise and retrieve client documents, track closed deals, monitor campaign performance, and follow up with leads.",
      },
    ],
    friction: [
      {
        title: "Fragmented workflows",
        body: "Constant switching between calls, emails, manual processes, and disconnected third-party apps.",
      },
      {
        title: "Poor discoverability, high effort",
        body: "Hard-to-find templates that were not tailored to agent roles and took too many clicks to publish.",
      },
      {
        title: "Low confidence and trust",
        body: "Fear of off-brand mistakes without real-time previews, inaccurate online property data, and distrust of clunky scheduling tools.",
      },
      {
        title: "Operational blind spots",
        body: "Difficulty retrieving client documents, no way to track closed deals or ROI, and no central support resource.",
      },
    ],
    stuck: [
      {
        title: "Finding templates",
        body: "Digging through generic templates that took too many clicks to locate.",
      },
      {
        title: "Customising assets",
        body: "Editing without design skills, with no real-time preview and unreliable property data.",
      },
      {
        title: "Publishing and scheduling",
        body: "Toggling between disconnected apps and distrusting complex scheduling tools.",
      },
      {
        title: "Post-launch and admin",
        body: "Tracking closed deals and campaign ROI, retrieving documents, managing classes and certifications, and finding help.",
      },
    ],
    simplifiedLabel: "What I simplified",
    simplified: [
      {
        title: "Template discovery",
        body: "A Template Library organised by campaign goal (Open House, Just Listed) with filters and instant preview thumbnails.",
      },
      {
        title: "Customisation and printing",
        body: "Straightforward image and text editing inside locked, brand-compliant templates with real-time previews, plus direct upload for custom print-ready designs.",
      },
      {
        title: "Distribution and follow-up",
        body: "Email, social media, and recurring outreach in one Campaign Automation Panel with one-tap mobile sharing, real-time analytics, and Smart CRM reminders.",
      },
      {
        title: "Navigation and daily workflow",
        body: "Transactions, Properties, Marketing, Calculators, Classes, and a Help Center unified in one streamlined platform.",
      },
    ],
  },

  chemistry: {
    before:
      "Agents felt overwhelmed, frustrated, anxious, and discouraged. Juggling scattered tools, manual outreach, and admin left them drained and unable to tell whether their marketing was working.",
    feelings: [
      {
        kind: "Fear",
        body: "Making off-brand mistakes or publishing unprofessional materials, with no design skills and no real-time preview.",
      },
      {
        kind: "Confusion",
        body: "Unclear flows across disconnected third-party apps, with no central support centre for quick help.",
      },
      {
        kind: "Frustration",
        body: "Too many clicks to find generic templates, inaccurate online property data, and manual follow-ups with no ROI visibility.",
      },
    ],
    trust:
      "Agents lacked confidence in both the tools and the output. They distrusted complex scheduling tools, doubted online property data, and were not sure customised assets would stay brand-compliant once published.",
    target: {
      words: "Calm, confidence, and control",
      body: "Agents should feel organised, supported, and able to find and launch professional marketing in seconds.",
    },
    levers: [
      {
        name: "Colour",
        body: "Deep First American navy in the header and left navigation signals institutional trust. A white canvas and soft grey surfaces reduce noise so colourful templates stand out. A subtle gold bar marks the active Marketing section.",
      },
      {
        name: "Copy",
        body: "Plain, scannable labels (All Products, Search All Products, Sort By: Most Recent). Item counts beside every filter, such as Postcards Small (89), and upfront pricing (Avg. Price: $0.17 ea) remove guesswork.",
      },
      {
        name: "Layout",
        body: "A predictable three-zone structure: persistent navigation on the left, a spacious five-column thumbnail grid in the centre, and a scrollable filter sidebar on the right. My Lists, Orders, Cart, and Help stay within reach at the top.",
      },
      {
        name: "Interaction",
        body: "Instant search, collapsible multi-select filters with a one-click Clear, and visual preview thumbnails cut down clicks. Favourite and zoom icons on each card and an inline Upload My Design option give agents immediate control.",
      },
    ],
  },

  biology: {
    behaviours: [
      {
        title: "Tool-switching on every listing",
        body: "Agents toggled between phone calls, emails, spreadsheets, local folders, and third-party apps each time they secured a new listing.",
      },
      {
        title: "Repeating the same work",
        body: "They hunted for usable templates, copy-pasted property details by hand, and posted the same campaign separately on each channel.",
      },
    ],
    workarounds: [
      {
        title: "Bypassing the tool",
        body: "Because the existing marketing tools were hard to navigate and had no real-time preview, agents avoided them altogether.",
      },
      {
        title: "Falling back on the familiar",
        body: "Third-party design apps, manual copy-paste, spreadsheets and phone logs for leads, and low-ROI methods like cold calls and printed flyers.",
      },
    ],
    loop: {
      cue: "Securing a new listing (Just Listed, Open House) or needing to follow up with leads.",
      routine:
        "Avoiding the clunky internal tool and returning to manual outreach, cold calls, or scattered third-party apps.",
      reward:
        "Short-term peace of mind and a sense of control, at the cost of hours of time and low ROI.",
    },
    change: [
      {
        title: "From workaround to one workspace",
        body: "Move agents from fragmented, manual workarounds to a unified, self-serve workflow: filter goal-based templates, edit text and images or upload print-ready designs, and launch omnichannel outreach from one place.",
      },
    ],
    feedback: [
      {
        title: "Immediate creation feedback",
        body: "Preview thumbnails, upfront filter counts, locked brand elements, and real-time previews reassure agents that assets look professional and brand-compliant before publishing.",
      },
      {
        title: "Post-launch performance loop",
        body: "A real-time Performance Dashboard (open rates, clicks, conversions) with Smart CRM auto-tagged leads and reminders shows agents their marketing is working, which reinforces repeat use on the next listing.",
      },
    ],
  },

  maths: {
    research: {
      value: "22",
      label: "research participants",
      detail:
        "18 real estate agents (11 independent, 7 brokerage-affiliated) and 4 internal stakeholders across Marketing Ops, Brand, and Agent Success.",
    },
    usability: {
      value: "12",
      label: "usability test participants",
      detail:
        "Two rounds of moderated remote sessions, six agents per round, ranging from novice to 10+ years of experience.",
    },
    tiles: [
      {
        label: "Task completion",
        value: "91.7%",
        from: "58%",
        note: "11 of 12 agents filtered, customised, and queued a Just Listed asset without assistance.",
      },
      {
        label: "Time on task",
        value: "4m 45s",
        from: "14m 20s",
        note: "Average time to locate and customise a branded template. About 67% faster.",
      },
      {
        label: "Clicks",
        value: "7",
        from: "19",
        note: "Clicks needed to complete the same flow.",
      },
      {
        label: "Errors",
        value: "−78%",
        note: "Drop in off-brand formatting mistakes and custom print-upload rejections during testing.",
      },
      {
        label: "Confidence",
        value: "4.6 / 5",
        from: "2.4 / 5",
        note: "Agents’ confidence that their customised materials looked professional and brand-compliant.",
      },
    ],
    quote: {
      text: "I used to avoid the marketing tab because I was terrified of sending out something that looked amateur. Seeing the live preview with the locked layout makes me actually want to use it.",
      who: "Independent agent, 6 years’ experience",
    },
    impactLabel: "Business and user impact",
    impact: [
      "48% lift in marketing module adoption within 90 days",
      "34% fewer branding and template support tickets",
      "Roughly 4.5 hours saved per agent per week",
    ],
    toValidate:
      "6-month repeat campaign retention, and direct attribution of IgniteRE marketing assets to closed-deal conversions.",
  },

  engineering: {
    stages: [
      {
        name: "Ideation",
        caption: `Early concepts and sketches. Caption: ${TBA}`,
        embedUrl:
          "https://embed.figma.com/board/pQZV9Mf14TUpUTEPH99ZO9/IgniteRE-Discussions?node-id=0-1&embed-host=share",
        fullWidth: true,
      },
      {
        name: "Wireframes",
        caption: `Low-fidelity structure of key flows. Caption: ${TBA}`,
        embedUrl:
          "https://embed.figma.com/design/3qDLdYWBGQzjz4oRwhxstV/IgniteRE-Wireframes?node-id=0-1&embed-host=share&hide-ui=1",
        fullWidth: true,
      },
      {
        name: "Design system",
        caption: `Components, styles, and locked brand elements. Caption: ${TBA}`,
        embedUrl:
          "https://embed.figma.com/design/obsX0zXAmKRFx3roBzBFmH/IgniteRE-DS?node-id=0-1&embed-host=share&hide-ui=1",
        fullWidth: true,
      },
    ],
    solution: [
      "One workspace for Transactions, Properties, Marketing, Calculators, Classes, and a Help Center.",
      "A Template Library organised by campaign goal, with filters and instant preview thumbnails.",
      "Locked, brand-compliant templates with real-time preview and direct upload for print-ready designs.",
      "A Campaign Automation Panel with one-tap mobile sharing, real-time analytics, and Smart CRM reminders.",
    ],
  },

  star: {
    situation:
      "Real estate agents managed their work across phone calls, emails, and third-party applications, which made it hard to manage client documents, track transactions, access accurate property information, and keep up with certifications. At First American, IgniteRE aimed to support agents from listing through closing in one digital platform.",
    task: "Lead the UX/UI design for IgniteRE. The core problem was a disorganised agent workflow, with related tasks and information spread across channels. The challenge was to bring these capabilities into an experience agents could understand and navigate on any device.",
    actionIntro: "I led the design of experiences covering:",
    action: [
      "Property search",
      "Transactions",
      "Marketing materials",
      "Closing-cost estimates",
      "Seller net sheets",
      "Course discovery",
      "Neighbourhood farming",
    ],
    result: [
      "IgniteRE brought key real estate activities into one platform, supporting agents from property discovery to closing.",
      "The application received a Gold award for its user experience.",
      "In testing, unassisted task completion rose from 58% to 91.7%, and time to customise a template fell by about 67%.",
    ],
  },

  shift: {
    before: [
      "Separate channels and applications for related activities",
      "19 clicks and over 14 minutes to find and customise a template",
      "2.4 / 5 confidence that materials looked on-brand",
    ],
    after: [
      "Property information, transactions, marketing, estimates, and learning in one product",
      "7 clicks and under 5 minutes for the same flow",
      "4.6 / 5 confidence, supported by live preview and locked layouts",
    ],
    transformation: "From avoiding the marketing tab to wanting to use it.",
  },

  screens: [
    {
      label: "Marketing Page",
      image: igniteMarketingImg,
      caption:
        "Navy header and navigation anchor the workspace. A white canvas keeps attention on the templates, and a gold bar marks the active section.",
    },
    {
      label: "Filters with counts",
      image: igniteFiltersImg,
      caption:
        "Item counts beside every filter and upfront pricing remove guesswork before an agent commits to a template.",
    },
    {
      label: "Card actions and upload",
      image: igniteCardActionsImg,
      caption:
        "Favourite and zoom on each card, one-click Clear on filters, and an inline Upload My Design option for custom print work.",
    },
    {
      label: "Recipient Mapping",
      image: igniteWorkspaceImg,
      caption:
        "Maps columns from an uploaded Excel sheet to mailing variables in the application for campaigns, with a live preview beside each field.",
    },
  ],

  learnings: {
    learned:
      "Non-designer agents actually felt anxious with too much creative freedom. Locking brand layouts with simple text/image swaps and live previews eliminated their fear of looking off-brand far better than a complex editor would have.",
    improve:
      "Expand lightweight Favorites into shared team/brokerage template kits so Transaction Coordinators can launch approved assets faster on an agent's behalf, and elevate the visual polish and print-finish previews of core collateral (like business cards and postcards) to better compete with specialty print vendors.",
    future:
      "Validate 6-month repeat campaign retention, and attribute IgniteRE marketing assets directly to closed-deal conversions.",
  },
};
