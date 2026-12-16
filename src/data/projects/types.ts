export interface TitledText {
  title: string;
  body: string;
}

export interface MetricTile {
  label: string;
  value: string;
  /** Baseline, shown as "from X" */
  from?: string;
  note: string;
}

export interface Project {
  slug: string;
  name: string;
  client?: string;
  domain: string;
  type: string;
  team: string;
  duration: string;
  role: string;
  status: string;
  /** Empty array renders "To be added" */
  tools: string[];
  tags: string[];
  thumb: "ignite" | "value" | "wondrfly";

  headline: { before: string; accent: string };
  problemSolved: string;
  targetUser: string;
  topOutcome: string;
  outcomeContext: string;
  heroStats: { value: string; label: string }[];

  /** Optional image paths. Leave undefined to show a placeholder. */
  media: {
    thumb?: string;
    card?: string;
    hero?: string;
    journey?: string;
    ia?: string;
    flow?: string;
    prototype?: string;
  };

  problem: {
    existed: string;
    affected: TitledText[];
    mattered: string;
  };

  history: {
    before: string;
    trigger: string;
  };

  geography: { label: string; value: string }[];

  physics: {
    tasksLabel: string;
    tasks: TitledText[];
    friction: TitledText[];
    stuck: TitledText[];
    simplifiedLabel: string;
    simplifiedNote?: string;
    simplified: TitledText[];
  };

  chemistry: {
    before: string;
    feelings: { kind: "Fear" | "Confusion" | "Frustration"; body: string }[];
    trust: string;
    target: { words: string; body: string };
    levers: { name: "Colour" | "Copy" | "Layout" | "Interaction"; body: string }[];
  };

  biology: {
    behaviours: TitledText[];
    workarounds: TitledText[];
    loop: { cue: string; routine: string; reward: string };
    change: TitledText[];
    feedback: TitledText[];
  };

  maths: {
    research: { value: string; label: string; detail: string };
    usability: { value: string; label: string; detail: string };
    tiles: MetricTile[];
    quote: { text: string; who: string };
    impactLabel: string;
    impact: string[];
    toValidate: string;
  };

  engineering: {
    stages: { name: string; caption: string; image?: string; embedUrl?: string; fullWidth?: boolean }[];
    solution: string[];
  };

  star: {
    situation: string;
    task: string;
    /** Optional sentence introducing the action list */
    actionIntro?: string;
    action: string[];
    result: string[];
  };

  shift: {
    before: string[];
    after: string[];
    transformation: string;
  };

  screens: { label: string; caption: string; image?: string }[];

  learnings: {
    learned: string;
    improve: string;
    future: string;
  };
}
