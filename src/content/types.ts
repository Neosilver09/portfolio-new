/**
 * Content contract shared by the whole site.
 *
 * - `en.ts` exports `en` with `satisfies Dictionary`; `fr.ts` exports `fr: Dictionary`.
 *   A key missing in one language is a compile error.
 * - Language-neutral media (paths, sizes, alt text and captions in both languages)
 *   live in `media.ts`; dictionaries only reference them by id.
 * - Charts, diagrams and demos own their own strings (in both languages) next to
 *   their components; dictionaries only reference them by id and give a caption.
 */

export type Locale = "en" | "fr";

/* ------------------------------------------------------------------ media */

/** Ids of every media file in `public/media/**` (see `media.ts`). */
export type MediaId =
  // Engineering Studio (GRA)
  | "es-hero" // clean, unannotated clip for the home hero (from presentation/source/x/ppt/media)
  | "es-clip-model" // annotated: the SysML v2 model, parts and requirements
  | "es-clip-baseline" // annotated: baseline run, tire load 349.5 kN vs 18 kN limit
  | "es-clip-stall" // annotated: bigger-tank run that stalls on the loop
  | "es-clip-run4" // annotated: run 4, tire load 20.0 kN
  | "es-still-simtab" // app: Simulation tab, full window
  | "es-still-proposal" // app: AI proposal card waiting for the engineer
  | "es-still-result" // app: result card of RUN-0001
  | "es-still-hover" // 3D: hover on cold-gas thrusters
  | "es-still-impact" // 3D: touchdown impact
  | "es-still-verification" // app: requirement verification panel
  | "es-fig-course" // figure: the stunt course
  // AE 8900: checking AI explanations of simulation code
  | "ae-demo" // 60 s silent walkthrough of the Workbench
  | "ae-side-by-side" // grid multi-agent sim, original vs AI rule (from GIF)
  | "ae-ledger" // Workbench: evidence ledger
  | "ae-report" // Workbench: verified report
  | "ae-trace" // Workbench: trace witness of a mismatch
  | "ae-fig-testbed" // figure: the grid testbed
  // PilotEat
  | "pe-demo-en" // recording of the public demo, English
  | "pe-demo-fr" // recording of the public demo, French
  // ASDL Grand Challenges (WAARDEN wildfire, SAAB)
  | "gc-waarden-1"
  | "gc-waarden-2"
  | "gc-waarden-3"
  | "gc-waarden-4";

export interface MediaAsset {
  kind: "video" | "image";
  /** Public path, e.g. `/media/engineering-studio/clip-model.mp4`. */
  src: string;
  /** Video only: poster image path (`.jpg`). */
  poster?: string;
  /** Video only: a lighter encode for phones (`(max-width: 767px)`). */
  srcSmall?: string;
  width: number;
  height: number;
  /** Size on disk, in bytes (informative). */
  bytes: number;
  alt: Record<Locale, string>;
  /** Default figure caption, without the "Fig. n —" prefix (added by the renderer). */
  caption: Record<Locale, string>;
}

/** A reference to a media item from a dictionary; `caption` overrides the default. */
export interface MediaRef {
  id: MediaId;
  caption?: string;
}

/* ------------------------------------------------- charts, diagrams, demos */

export type ChartId =
  | "es-tire-load" // tire load at landing across runs, 18 kN limit
  | "ae-detection-curve" // chance of finding the error vs test states, boundary/systematic/random
  | "af-before-after" // 40 person-days/month vs < 3 h
  | "gc-doe"; // the 2,592-run design of experiments

export type DiagramId =
  | "es-loop" // SysML model -> AI proposes -> engineer approves -> PyChrono run -> deterministic verdict -> trace
  | "ae-method" // code + AI rule card -> same input states -> compare decisions -> counterexample
  | "af-pipeline" // business rules -> unresolved rows -> 2 random forests -> dashboard
  | "gc-onr-pipeline"; // camera -> ORB-SLAM -> state estimate -> ROS2 navigation (Gazebo)

export type DemoId = "design-loop" | "catch-wrong-rule";

/** What a card or a figure shows. */
export type Visual =
  | { kind: "media"; media: MediaRef }
  | { kind: "chart"; id: ChartId }
  | { kind: "diagram"; id: DiagramId };

/* --------------------------------------------------------------- building */

export interface Metric {
  /** Final display string, e.g. "94%", "€100K", "< 3 h". The renderer may count up its leading number. */
  value: string;
  label: string;
  /** Short provenance shown under the number, e.g. "Run 1 vs run 4, Roadster model". */
  source?: string;
}

export interface Link {
  label: string;
  href: string;
}

export type Block =
  | { type: "text"; paragraphs: string[] }
  | { type: "list"; items: string[] }
  | { type: "metrics"; items: Metric[] }
  | { type: "figure"; media: MediaRef[]; layout?: "single" | "grid" }
  | { type: "chart"; id: ChartId; caption: string }
  | { type: "diagram"; id: DiagramId; caption: string }
  | { type: "demo"; id: DemoId; caption: string }
  /**
   * Where the work stands, in three columns: what is built and works today,
   * what experiments have shown, and what is still a goal or a perspective.
   */
  | { type: "scope"; built: string[]; shown: string[]; next: string[] };

/** A numbered part of a case study ("01 Problem", "02 Method", ...). */
export interface Part {
  title: string;
  blocks: Block[];
}

export type ProjectSlug =
  | "engineering-studio"
  | "ai-rule-checking"
  | "air-france-ml"
  | "piloteat"
  | "grand-challenges";

export interface Project {
  slug: ProjectSlug;
  title: string;
  /** Optional plain line under the title that says what the project is. */
  subtitle?: string;
  /** Small line above the title, e.g. "Graduate research · Georgia Tech ASDL". */
  kicker: string;
  /** Two sentences for the home card: the general problem, then what I built. */
  tagline: string;
  /** Card size on the home page. */
  size: "large" | "medium";
  /**
   * Mini agent run at the bottom of the home card: two short working steps
   * ("Reading the SysML model…"), then the result, reusing a sourced number.
   */
  steps: [string, string, string];
  cover: Visual;
  /** Up to two results on the home card, each with its context in the label. */
  cardMetrics: Metric[];
  meta: {
    role: string;
    period: string;
    team?: string;
    stack: string[];
  };
  /** Three-line abstract, like a paper. */
  abstract: string;
  /**
   * The overview card under the abstract: the general problem, what I built,
   * what the experiments show, and (optional) where it is going.
   */
  summary: { problem: string; built: string; result: string; outlook?: string };
  /** 3-4 key numbers, each with a source. */
  keyMetrics: Metric[];
  /** Main video or image at the top of the case study. */
  heroMedia?: MediaRef;
  /** Numbered parts: Problem, Method, Results, Limits (titles are free). */
  parts: Part[];
  gallery?: MediaRef[];
  links: Link[];
  seo: { title: string; description: string };
}

export interface Job {
  org: string;
  role: string;
  period: string;
  place: string;
  bullets: string[];
  metrics?: Metric[];
}

export interface School {
  name: string;
  degree: string;
  period: string;
  detail: string;
}

/* ------------------------------------------------------------- dictionary */

export interface Dictionary {
  meta: { title: string; description: string };
  nav: {
    work: string;
    experience: string;
    about: string;
    contact: string;
    menu: string;
    close: string;
    /** aria-label of the language switch, e.g. "Lire en français". */
    switchLabel: string;
  };
  hero: {
    /** The question typed into the glass prompt bar. */
    prompt: string;
    /** Short status shown between the question and the answer, e.g. "Thinking…". */
    thinking: string;
    /**
     * Questions the prompt bar cycles through after the answer. `href` is
     * relative to the language root: "#contact", "/work/air-france-ml".
     */
    questions: { text: string; href: string }[];
    /** Stable accessible name of the prompt bar's send link. */
    askLabel: string;
    /** The streamed answer: headline, then subline. */
    headline: string;
    subline: string;
    /** Short facts, e.g. "M.S. Georgia Tech · 4.0 GPA". */
    facts: string[];
    ctaWork: string;
    ctaContact: string;
    media: MediaRef;
  };
  work: {
    eyebrow: string;
    title: string;
    intro: string;
    readMore: string;
  };
  /** Display order = array order. */
  projects: Project[];
  also: {
    title: string;
    items: { title: string; text: string; href?: string }[];
  };
  experience: {
    eyebrow: string;
    title: string;
    jobs: Job[];
    educationTitle: string;
    education: School[];
  };
  skills: {
    eyebrow: string;
    title: string;
    groups: { name: string; items: string[] }[];
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    languagesTitle: string;
    languages: { name: string; level: string }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    text: string;
    email: string;
    linkedin: string;
    github: string;
    copy: string;
    copied: string;
    /** Placeholder of the glass message bar, e.g. "Write to Anishan…". */
    write: string;
    /** Stable accessible name of the message bar's mailto link. */
    writeLabel: string;
    /** Suggestions the bar cycles through; the shown one becomes the email subject. */
    suggestions: string[];
  };
  footer: { line: string };
  /** Small interface words used by the case-study template and components. */
  ui: {
    abstract: string;
    /** Status shown while the abstract streams in, e.g. "Summarizing…". */
    summarizing: string;
    /** Header of the Problem / What I built / Result card. */
    overview: string;
    /** Button of that card, to the first numbered part. */
    readDetails: string;
    problem: string;
    built: string;
    result: string;
    /** Label of the optional fourth row of the overview card. */
    outlook: string;
    keyNumbers: string;
    /** Column titles of a "scope" block. */
    scopeBuilt: string;
    scopeShown: string;
    scopeNext: string;
    /** Quiet label of the organisation logo row under the key numbers. */
    orgs: string;
    source: string;
    /** Figure prefix, "Fig." in both languages. */
    figure: string;
    role: string;
    period: string;
    team: string;
    stack: string;
    links: string;
    gallery: string;
    nextProject: string;
    backToWork: string;
    play: string;
    pause: string;
    close: string;
    notFoundTitle: string;
    notFoundText: string;
    home: string;
    /** aria-label of the main navigation. */
    mainNav: string;
    email: string;
    skipToContent: string;
    previous: string;
    next: string;
  };
}
