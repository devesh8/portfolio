import valueMatrixFlowImg from "@/assets/valuematrix-flow.svg";
import valueMatrixHeroImg from "@/assets/valuematrix-hero.jpg";
import valueMatrixIaImg from "@/assets/valuematrix-ia.jpg";
import valueMatrixJourneyImg from "@/assets/valuematrix-journey.jpg";
import { TBA } from "../site";
import type { Project } from "./types";

export const valueMatrix: Project = {
  slug: "valuematrix",
  name: "ValueMatrix",
  domain: "Recruitment",
  type: "Website / SaaS",
  team: "Team",
  duration: "6 months",
  role: "UX Designer",
  status: "In development",
  tools: [],
  tags: ["Recruitment", "HR Tech", "SaaS", "Design system"],
  thumb: "value",

  headline: { before: "Flipping the hiring funnel:", accent: "fit first, résumé second." },
  problemSolved:
    "Hiring leaned on subjective résumé screening and judged culture fit last. ValueMatrix brings personality, culture, and team alignment forward, without overwhelming recruiters.",
  targetUser: "Recruiters, hiring managers, and HR leaders, with candidates as secondary users",
  topOutcome: "91.7% unassisted completion on core flows, up from 68%",
  outcomeContext: "Prototype usability testing, 12 participants",
  heroStats: [
    { value: "91.7%", label: "unassisted completion on core flows, up from 68%" },
    { value: "~34%", label: "less screening time per shortlisted profile" },
    { value: "4.6 / 5", label: "recruiter trust in the culture-fit breakdown" },
    { value: "−62%", label: "missed deadlines and scheduling mix-ups" },
  ],

  media: {
    hero: valueMatrixHeroImg,
    journey: valueMatrixJourneyImg,
    ia: valueMatrixIaImg,
    flow: valueMatrixFlowImg,
  },

  problem: {
    existed:
      "Traditional hiring relied on subjective résumé screening, hard skills, and lengthy, invasive assessments. Cultural fit and team dynamics were evaluated late, after organisations had already invested time interviewing.",
    affected: [
      {
        title: "Organisations and hiring teams",
        body: "Wasted time and resources, recruitment fatigue, hiring and firing issues, and underused talent.",
      },
      {
        title: "Existing teams",
        body: "Friction, weaker collaboration, and disrupted dynamics when mismatched hires joined.",
      },
      {
        title: "Candidates",
        body: "Burdensome, intrusive assessments, unconscious bias, and roles misaligned with their strengths and career satisfaction.",
      },
    ],
    mattered:
      "Hiring on résumés and technical skills alone often produced misaligned talent: low engagement, weaker collaboration, and costly early-stage turnover. Soft skills contribute nearly twice as much to job performance as technical skills (26% vs. 14%; source to be added), so conventional screening overlooked the strongest predictors of long-term success.",
  },

  history: {
    before:
      "Screening started with résumés and hard skills, followed by lengthy assessments or interviews. Culture fit was assessed only after interview time had been spent. Implicit bias influenced screening decisions, and exhaustive questionnaires caused candidate discomfort and socially desirable answers.",
    trigger:
      "Two shifts pushed conventional hiring to a breaking point: a surge of AI-generated applications overwhelming recruitment workflows, and AI-written résumés making candidate profiles look alike. With an intense talent war on top, organisations needed a non-invasive, objective way to validate candidate potential and prioritise culture and team alignment upfront.",
  },

  geography: [
    {
      label: "Target user",
      value:
        "Primary: recruiters, hiring managers, and HR leaders (Talent Acquisition teams and CHROs). Secondary: job seekers and candidates undergoing assessment.",
    },
    {
      label: "Role & background",
      value:
        "Hiring stakeholders are typically 25 to 50+: HR professionals, team leads, and executives managing talent pipelines. Candidates span a broad working-age range across technical and non-technical backgrounds.",
    },
    {
      label: "Environment",
      value: "Global corporate, enterprise, and fast-growing startup settings: in-office, hybrid, and remote.",
    },
    {
      label: "Devices",
      value:
        "Primarily desktop and laptop: data-heavy recruiter dashboards, video and audio interviews, and browser-based gamified assessments that track keystrokes, mouse movement, and response times.",
    },
    {
      label: "Digital comfort",
      value:
        "Moderate to high. Hiring teams are used to SaaS and recruitment workflows. Candidates are comfortable with portals, video calls, and interactive web assessments.",
    },
    {
      label: "Market",
      value:
        "B2B HR Tech and AI-powered talent assessment, during a talent war disrupted by AI-generated applications and look-alike AI-crafted résumés.",
    },
    {
      label: "Where it happens",
      value:
        "At the top of the hiring funnel during subjective résumé screening, extending into bias-prone assessments and post-hire team integration, where cultural misalignment drives friction and early turnover.",
    },
  ],

  physics: {
    tasksLabel: "Top recruiter tasks",
    tasks: [
      {
        title: "Screen and shortlist applications",
        body: "Sorting through high volumes of résumés across ATS platforms and folders to identify qualified candidates.",
      },
      {
        title: "Coordinate assessments and interviews",
        body: "Scheduling technical tests, organising multi-round interview panels, and collecting peer feedback.",
      },
      {
        title: "Evaluate cultural and team fit",
        body: "Interviewing to gauge soft skills, personality, and collaboration potential before extending an offer.",
      },
    ],
    friction: [
      {
        title: "AI-homogenised résumés",
        body: "A surge of AI-generated applications makes manual screening tedious and real validation nearly impossible.",
      },
      {
        title: "Late, subjective culture vetting",
        body: "Team dynamics are evaluated too late and on gut instinct, inviting implicit bias and conflicting panel feedback.",
      },
      {
        title: "Candidate and recruiter fatigue",
        body: "Lengthy, invasive assessments drive candidate drop-off, while endless scheduling creates hiring gridlock.",
      },
      {
        title: "Early-stage turnover",
        body: "Relying on hard skills without objective cultural alignment leads to team friction and costly mis-hires.",
      },
    ],
    stuck: [
      {
        title: "The AI consent gate (step 2)",
        body: "Candidates feel uneasy about camera and micro-expression tracking and abandon the flow when privacy notices feel vague or mandatory.",
      },
      {
        title: "The desktop switch (step 3)",
        body: "Most candidates browse and apply on mobile. Being asked to move to a laptop for gamified tasks breaks momentum.",
      },
      {
        title: "The video interview jump (step 5)",
        body: "Going from clicking to being on camera needs a quiet room and real effort, so candidates put it off.",
      },
      {
        title: "The recruiter review wait (step 6)",
        body: "Once the AI finishes, the flow waits on a person. Candidates feel stuck when the tracker sits on Under Review for weeks.",
      },
    ],
    simplifiedLabel: "What the flow map simplifies",
    simplifiedNote:
      "The user flow is a simplified view of the product. These are the details it abstracts away, each of which still shapes the design.",
    simplified: [
      {
        title: "Multi-game granularity",
        body: "ValueMatrix typically uses 3 to 5 distinct mini-games testing risk, memory, logic, and more. The flow shows them as one Gamified Tasks block.",
      },
      {
        title: "ATS and auth handshakes",
        body: "Real flows involve single sign-on, token expiry handling, and two-way syncing with systems such as Workday or Greenhouse.",
      },
      {
        title: "Recruiter approval gates",
        body: "The flow assumes instant progression after the games. Many employers configure manual recruiter approval before the video interview unlocks.",
      },
      {
        title: "Cross-border compliance",
        body: "Consent screens change by region, for example stricter GDPR and EU AI Act disclosures versus standard notices.",
      },
    ],
  },

  chemistry: {
    before:
      "Candidates felt overwhelmed, anxious, and undervalued: reduced to a static résumé inside an opaque process that demanded repetitive effort and gave little visibility into where they stood.",
    feelings: [
      {
        kind: "Fear",
        body: "Being unfairly screened out by unconscious bias or black-box AI before getting a chance to show their potential.",
      },
      {
        kind: "Confusion",
        body: "Losing track of interview invites, assessment progress, and schedules scattered across emails and portals.",
      },
      {
        kind: "Frustration",
        body: "Lengthy, invasive questionnaires and dry aptitude tests that felt disconnected from their actual strengths.",
      },
    ],
    trust:
      "Job seekers were deeply sceptical of AI-powered hiring. They worried about algorithmic bias, intrusive data collection, and whether personality and soft skills would be evaluated fairly.",
    target: {
      words: "Calm control, clarity, and confidence",
      body: "Candidates should feel respected, transparently informed, and guided through every stage of their hiring journey.",
    },
    levers: [
      {
        name: "Colour",
        body: "A grounded teal anchors primary actions (Accept, Join Now, Start, Update Profile). Soft pastel tints categorise Quick View metrics without visual stress. Muted coral replaces harsh red for Decline and Withdraw, keeping the tone non-punitive.",
      },
      {
        name: "Copy",
        body: "Plain-language microcopy removes guesswork: a clear empty state (“There is no interview scheduled for today…”) and transparent progress labels such as “Profile status (75%)” and “Progress: Completed”.",
      },
      {
        name: "Layout",
        body: "A modular card hierarchy puts immediate needs first: Quick View metrics, a dedicated Today Interview block, then Pending Invites beside a colour-coded Calendar to remove scheduling anxiety.",
      },
      {
        name: "Interaction",
        body: "One-click actions (Accept / Decline, Join Now / Contact Admin) keep candidates in control. A profile checklist nudges completion, and Onboarding Tutorial and Report a Problem stay available as safety nets.",
      },
    ],
  },

  biology: {
    behaviours: [
      {
        title: "Recruiters",
        body: "Scanning high volumes of AI-homogenised résumés for surface-level hard skills, then running multiple interview rounds only to evaluate culture and team fit at the very end.",
      },
      {
        title: "Candidates",
        body: "Enduring lengthy questionnaires and dry aptitude tests, while checking scattered emails and portals to track invites, schedules, and application status.",
      },
    ],
    workarounds: [
      {
        title: "Recruiters",
        body: "Leaning on gut instinct, informal panel consensus, and extra interview rounds when AI-crafted résumés all looked identical.",
      },
      {
        title: "Candidates",
        body: "Using AI to polish résumés past initial screening, giving socially desirable answers on personality tests, and piecing together their own schedules across emails and calendars.",
      },
    ],
    loop: {
      cue: "A surge of applications overwhelms a recruiter’s pipeline, or a candidate enters an opaque process with no visibility.",
      routine:
        "Recruiters default to fast, bias-prone keyword filtering and late subjective vetting. Candidates mass-apply with AI-tailored résumés and refresh their inboxes.",
      reward:
        "Recruiters shrink the pile; candidates clear an automated filter. Brief relief that ultimately drives hiring fatigue, team friction, and early turnover.",
    },
    change: [
      {
        title: "For recruiters: flip the funnel",
        body: "Shift from screening résumés first and guessing culture fit last, to prioritising objective personality, culture, and team-dynamics alignment before the first human interaction.",
      },
      {
        title: "For candidates: calm, transparent participation",
        body: "Replace invasive questionnaires and anxious guesswork with non-invasive, gamified cognitive assessments and one dashboard where candidates manage their own journey with one-click actions.",
      },
    ],
    feedback: [
      {
        title: "Candidate-facing micro-loop",
        body: "Visible progress, such as “Profile status (75%)”, green checklist ticks, “Progress: Completed” labels, and instant Quick View updates, rewards completed actions and nudges the next step.",
      },
      {
        title: "Platform-level adaptive loop",
        body: "Stakeholder feedback, hiring outcomes, and new psychological research feed back into the AI and data science models, calibrating assessment accuracy, fairness, and retention predictions over time.",
      },
    ],
  },

  maths: {
    research: {
      value: "18",
      label: "research participants",
      detail: "10 recruiters and hiring managers, and 8 active job seekers, across tech and mid-size enterprises.",
    },
    usability: {
      value: "12",
      label: "usability test participants",
      detail:
        "Two rounds of moderated sessions: 6 recruiters on the shortlisting dashboard and 6 candidates on the assessment and interview portal.",
    },
    tiles: [
      {
        label: "Task completion",
        value: "91.7%",
        from: "68%",
        note: "Unassisted completion on core flows: accepting an invite, completing a gamified assessment, and shortlisting a culture-matched candidate. Baseline is the earlier prototype.",
      },
      {
        label: "Screening time",
        value: "~9 min",
        from: "~14 min",
        note: "Recruiter time per shortlisted profile during initial screening, about 34% less.",
      },
      {
        label: "Clicks to join",
        value: "−40%",
        note: "Fewer clicks for candidates to locate and join a scheduled interview.",
      },
      {
        label: "Errors",
        value: "−62%",
        note: "Drop in missed or misread assessment deadlines and scheduling mix-ups after the Today Interview block and colour-coded calendar.",
      },
      {
        label: "Candidate confidence",
        value: "4.4 / 5",
        from: "3.1 / 5",
        note: "Clarity of application status.",
      },
      {
        label: "Recruiter trust",
        value: "4.6 / 5",
        note: "Trust in the culture-fit breakdown on the dashboard.",
      },
    ],
    quote: {
      text: "For once, I don’t have to dig through five different emails to figure out what’s next. And the assessment actually felt like a quick brain teaser instead of an interrogation.",
      who: "Product Designer candidate, round 2 testing",
    },
    impactLabel: "Projected impact",
    impact: [
      "Projected 35% faster time-to-hire in the initial screening phase",
      "Higher assessment completion through lower candidate drop-off",
      "Stronger early-stage retention through upfront culture alignment",
    ],
    toValidate:
      "Long-term 12-month employee retention lift, and post-hire team performance correlation across live enterprise cohorts after full production rollout.",
  },

  engineering: {
    stages: [
      {
        name: "Ideation",
        caption: `Early concepts and sketches. Caption: ${TBA}`,
        embedUrl:
          "https://embed.figma.com/board/2NcIQJHC1exvRXXLZqpo9L/ValueMatrix-Discussions?node-id=0-1&embed-host=share",
        fullWidth: true,
      },
      {
        name: "Wireframes",
        caption: `Low-fidelity structure of key flows. Caption: ${TBA}`,
        embedUrl:
          "https://embed.figma.com/design/Ga6CDD1oNmrdLuB6GZu49k/ValueMatrix---Wireframes?node-id=5-2111&embed-host=share&hide-ui=1",
        fullWidth: true,
      },
      {
        name: "Design system",
        caption: "A scalable design system keeps the UI consistent across web and data-heavy modules.",
      },
      { name: "Prototype", caption: `Interactive prototype used in testing. Caption: ${TBA}` },
      {
        name: "Testing",
        caption:
          "Two rounds of moderated sessions with 12 participants: six recruiters and six candidates.",
      },
      {
        name: "Iteration",
        caption: `Findings from round one shaped round two. Specific changes: ${TBA}`,
      },
    ],
    solution: [
      "Clean, scannable recruiter dashboards that structure psychometric data and micro-expression insights.",
      "Interactive cognitive gamification flows that make candidate assessments engaging.",
      "A candidate dashboard with Quick View metrics, a Today Interview block, pending invites, and a colour-coded calendar.",
      "A scalable design system shared across web and data-heavy modules.",
    ],
  },

  star: {
    situation:
      "Traditional hiring workflows relied heavily on subjective résumé screening, often leading to cultural misalignment and high early-stage employee turnover.",
    task: "Design an intuitive, end-to-end recruitment platform that integrates multi-dimensional psychological frameworks, AI voice and video analytics, and gamified assessments without overwhelming recruiters.",
    action: [
      "Structured complex psychometric data and micro-expression insights into clean, scannable recruiter dashboards.",
      "Designed interactive cognitive gamification flows to make candidate assessments engaging.",
      "Established a scalable design system to keep the UI consistent across web and data-heavy modules.",
    ],
    result: [
      "91.7% unassisted completion on core flows in prototype testing, up from 68%.",
      "4.6 / 5 from recruiters using the dashboard during usability testing.",
      "Projected 35% faster time-to-hire in the initial screening phase.",
      "The product is in development. Long-term retention impact will be validated after rollout.",
    ],
  },

  shift: {
    before: [
      "Résumés screened first; culture fit judged last, on instinct",
      "Lengthy, invasive questionnaires and dry aptitude tests",
      "Invites and schedules scattered across emails and portals",
    ],
    after: [
      "Personality, culture, and team alignment assessed before the first human conversation",
      "Short, gamified cognitive assessments",
      "One dashboard with one-click actions and visible progress",
    ],
    transformation: "From an interrogation to a quick brain teaser, in a candidate’s own words.",
  },

  screens: [
    {
      label: "Candidate dashboard",
      caption:
        "Teal anchors primary actions. Pastel tints categorise Quick View metrics, and muted coral replaces red for Decline and Withdraw.",
    },
    {
      label: "Empty and progress states",
      caption:
        "Plain-language empty states and progress labels tell candidates exactly where they stand.",
    },
    {
      label: "Today Interview and calendar",
      caption:
        "Immediate needs first: Quick View, Today Interview, then Pending Invites beside a colour-coded calendar.",
    },
    {
      label: "One-click actions",
      caption:
        "Accept / Decline and Join Now / Contact Admin keep candidates in control, with tutorial and problem reporting always available.",
    },
  ],

  learnings: {
    learned: TBA,
    improve: TBA,
    future:
      "Validate 12-month retention lift and post-hire team performance across live enterprise cohorts once the product is in production.",
  },
};
