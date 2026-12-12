import type { Dictionary } from "./types";
import { engineeringStudio } from "./projects/en/engineering-studio";
import { aiRuleChecking } from "./projects/en/ai-rule-checking";
import { airFranceMl } from "./projects/en/air-france-ml";
import { piloteat } from "./projects/en/piloteat";
import { grandChallenges } from "./projects/en/grand-challenges";

/*
 * Source legend for the `// src:` comments.
 *   R-NV     Resume NVIDIA Applied AI (PDF)
 *   R-TT     Resume TikTok MLE (same folder)
 *   story.md GRA Project2, presentation/data/story.md (section number after "§")
 *   RESULTS  GRA Project2, docs/RESULTS.md (section number after "§")
 *   README   GRA Project2, README.md
 *   AE-ES    AE8900 Executive_Summary_Sebanathan_Anishan.pdf
 *   AE-draft AE8900 Final_Draft_Anishan_Sebanathan.pdf (page after "p.")
 *   AE-script AE8900 Final_Presentation_figures/speaker_script.md (slide after "s.")
 *   AE-demo  AE8900 Project/docs/demo_video_narration.md
 *   EAB      WAARDEN_11_EAB_Presentation.pdf (page after "p.")
 *   AE-final AE8900 Final-Presentation_Sebanathan_Anishan.pptx (slide after "s.")
 *   AE-PD    AE8900 Problem-Description_Sebanathan_Anishan.pdf
 *   ES-deck  GRA Project2, presentation/ASDL_Engineering_Studio_keynote_v6.pptx (slide after "s.")
 *   AF-report Air France end-of-studies report, Rapport_fin_d_études (page after "p.")
 *   AF-sout  Air France defence slides, Soutenance_Anishan_AF_FINAL2.pptx (slide after "s.")
 *   R-SE     Resume Systems Engineering (same folder)
 *   PE-site  Public pages of piloteat.com/en and /en/demo, checked 2026-12-08
 *   owner    The owner's own account in the editorial brief, 2026-12-11 (motives, path, use of AI)
 *   owner-2  The owner's positioning brief, 2026-12-12 (aims of Engineering Studio and AE 8900, how the projects should be framed)
 *   ES-live  GRA Project2, docs/workbench/evidence/20261208/live_build_reliability.md (AI-written simulation code, live builds)
 *   ES-sim   GRA Project2, docs/workbench/copilot/SIMULATION_MODULES.md (static gate and physics checks on AI-written code)
 *   ES-cap   GRA Project2, docs/ecc/CAPABILITIES.md (what is and is not implemented)
 *   ES-next  GRA Project2, HANDOFF_NEXT.md (section after "§")
 *   ES-sat   GRA Project2, docs/ecc/evidence/demo_20261024/README.md (CubeSat case)
 *   ES-gemma GRA Project2, docs/workbench/evidence/20261103/pychrono_live.md (local model improvement loop)
 *   AE-paper AE8900 submitted final paper, FINAL_REPORT_SUBIMITTED (printed page after "p.")
 *   AE-p2    AE8900 Project/docs/research_phase2_results.md (section after "§")
 *   AE-gate  AE8900 Project/docs/evidence_gating_results.md (section after "§")
 *   AE-port  AE8900 Project/docs/porting_guide.md
 *   AE-wb    AE8900 Project/docs/workbench.md
 *   AF-sout  see above; R-SE see above
 */

export const en = {
  meta: {
    title: "Anishan Sebanathan, aerospace and software engineer",
    description:
      "Aerospace and software engineer (M.S. Georgia Tech, 4.0 GPA) working on complex systems and on making AI useful in engineering. Each project shows the problem, what I built, how it was tested and where it stops.", // src: R-NV (GPA 4.0); owner-2
  },

  nav: {
    work: "Work",
    experience: "Experience",
    about: "About",
    contact: "Contact",
    menu: "Menu",
    close: "Close",
    switchLabel: "Lire en français",
  },

  hero: {
    prompt: "What kind of problems does Anishan like?",
    thinking: "Thinking…",
    questions: [
      { text: "Why computer science before aerospace?", href: "#about" },
      { text: "Show me a working demo", href: "/work/engineering-studio#demo-design-loop" },
      { text: "What did he ship at Air France?", href: "/work/air-france-ml" },
      { text: "Is he available in 2027?", href: "#contact" },
    ],
    askLabel: "See the answer",
    headline: "I like working on **problems** I don't yet know how to solve.", // src: owner
    subline: "I studied computer science at ENSEEIHT in Toulouse, then aerospace engineering at Georgia Tech. I work on the design of complex systems such as vehicles and on understanding existing software, using AI where it helps.", // src: owner, owner-2, R-NV
    facts: [
      "M.S. Georgia Tech · **4.0 GPA**", // src: R-NV
      "Available Feb 2027 · US OPT (STEM, up to 3 years)", // src: R-NV
      "EU citizen",
    ],
    ctaWork: "See the work",
    ctaContact: "Get in touch",
    media: { id: "es-hero" },
  },


  work: {
    eyebrow: "Work",
    title: "What I've worked on",
    intro:
      "Each project starts from a general problem that people face today. I explain what I built to address it, then the case study I used to test it, with its results and limits.",
    readMore: "Read more",
  },

  projects: [engineeringStudio, aiRuleChecking, airFranceMl, piloteat, grandChallenges],

  also: {
    title: "Also built",
    items: [
      {
        title: "Bubblerob: EKF/SLAM localization",
        text: "A ROS2 mobile robot. An extended Kalman filter fuses odometry, IMU and LiDAR into one position estimate, and a scan-matching SLAM front end builds the map and recognizes places the robot has visited.", // src: R-TT
      },
      {
        title: "Regulation to simulation prototype",
        text: "This became the first test of Engineering Studio. A language model running locally reads a US vehicle stability regulation (49 CFR 571.126), two SysML v2 models are generated and validated, PyChrono simulates and code gives the verdicts. In one run it found **all 27 parameters**, each with a quote from the text, and 26 of 26 simulations completed.", // src: RESULTS §2
      },
    ],
  },

  experience: {
    eyebrow: "Experience",
    title: "Research and industry",
    jobs: [
      {
        org: "Georgia Tech · Aerospace Systems Design Laboratory (ASDL)",
        role: "Graduate Research Assistant",
        period: "Jan 2026 – Present", // src: R-NV
        place: "Atlanta, GA",
        bullets: [
          "Advisors: Prof. Dimitri Mavris and Dr. Michael Balchanos. My research is on AI in model-based design and optimization (MBSE, MDAO).", // src: R-NV
          "Engineering Studio: testing an engineering idea takes a lot of technical work before any answer. I build a workflow where AI does the technical steps, such as extracting values from a regulation and proposing design changes, and the engineer sets the goals and approves each change. Code checks every requirement.", // src: R-NV; owner-2; ES-cap
          "Understanding existing software with AI (AE 8900): before software is changed or migrated, someone has to know what it does. My method turns an AI explanation into a rule, runs the original code and the rule on the same inputs, and lists every disagreement. Tested on a grid simulation and on NASA's DAIDALUS and ICAROUS.", // src: R-NV; owner-2; AE-paper
          "Grand Challenges, teams of 5 with ASDL advisors. Wildfire response (SAAB): I co-led the team, added drone observation to the simulation and wrote the logic that assigns resources under uncertainty. GPS-denied navigation (ONR): I led the ORB-SLAM module and integrated the LiDAR and camera perception and sensor fusion.", // src: R-NV, R-TT; owner-2
        ],
        metrics: [
          {
            value: "27 of 27", // src: RESULTS §2, §5
            label: "Values the AI found in a safety regulation, each with a quote",
            source: "Engineering Studio, regulation test", // src: RESULTS §2
          },
          {
            value: "13 of 14", // src: AE-draft p.11
            label: "Wrong AI explanations caught in the first three test rounds",
            source: "AE 8900", // src: AE-draft p.11
          },
        ],
      },
      {
        org: "Air France Industries",
        role: "Data Scientist & Engineer Intern",
        period: "May 2025 – Dec 2025", // src: R-NV
        place: "Paris, France",
        bullets: [
          "Each month, controllers assigned transport costs to business units by hand, from ten carriers' files in ten formats: 40 person-days a month. I built on a notebook my supervisor had started for two carriers.", // src: R-NV, R-TT; AF-report p.7, p.13
          "I wrote one Python pipeline for all ten formats and explicit rules that settle about 80% of lines. Two random forests handle only the lines the rules leave open, so each allocation stays explainable. The model choice came from a literature comparison.", // src: AF-sout s.10; AF-report p.21-22, p.24
          "Trained on 350K+ historical records covering €87M+ of operations: **F1 of 0.99** on the main target and 0.88 on the harder one. A local Streamlit app runs the monthly work in **under 3 hours**, and the first deployment saved about €100K.", // src: R-NV, R-TT; AF-report p.57, p.61
        ],
        metrics: [
          {
            value: "40 days → 3 h", // src: R-NV
            label: "Monthly manual work",
          },
          {
            value: "€100K", // src: R-NV; AF-report p.61
            label: "Saved in the first deployment",
          },
        ],
      },
      {
        org: "Airbus",
        role: "Flight Systems Validation Intern",
        period: "Jun 2024 – Aug 2024", // src: R-NV
        place: "Toulouse, France",
        bullets: [
          "Showing that flight systems meet their requirements means a lot of manual analysis. I automated the compliance analysis in Python for two systems, ATA 22 (auto flight) and ATA 27 (flight controls), which cut manual processing time by 40%.", // src: R-NV; R-SE
          "I left the validation team reusable data-processing and traceability tools.", // src: R-NV
        ],
        metrics: [
          {
            value: "−40%", // src: R-NV
            label: "Manual processing time",
          },
        ],
      },
    ],
    educationTitle: "Education",
    education: [
      {
        name: "Georgia Institute of Technology",
        degree: "M.S. Aerospace Engineering",
        period: "Jan 2025 – Dec 2026", // src: R-NV
        detail:
          "**GPA 4.0/4.0**. Atlanta, GA. Machine Learning, Optimization of Engineering Systems, Systems of Systems Engineering.", // src: R-NV
      },
      {
        name: "INP-ENSEEIHT",
        degree: "M.S. Computer Science / Digital Sciences",
        period: "Sep 2022 – Jan 2025", // src: R-NV
        detail: "Toulouse, France. Software Engineering, Big Data Processing, Machine Learning.",
      },
    ],
  },

  skills: {
    eyebrow: "Skills",
    title: "Tools I work with",
    groups: [
      {
        name: "Programming",
        items: [
          "Python",
          "C++",
          "TypeScript",
          "SQL",
          "Java",
          "MATLAB",
          "scikit-learn",
          "Pandas",
          "NumPy",
          "Streamlit",
        ], // src: R-NV
      },
      {
        name: "Engineering",
        items: [
          "MBSE",
          "SysML v2",
          "MDAO (OpenMDAO)",
          "Requirements verification",
          "Simulation",
          "Design of Experiments",
        ], // src: R-NV
      },
      {
        name: "Infrastructure & Tools",
        items: [
          "Linux",
          "Git",
          "Docker",
          "PostgreSQL",
          "Playwright",
          "Angular",
          "React",
          "PyChrono",
          "ROS2",
          "Gazebo",
          "ArduPilot",
        ], // src: R-NV
      },
      {
        name: "AI & Agents",
        items: [
          "LLM harnesses (skills, tests)",
          "Evaluation of AI outputs",
          "LangGraph",
          "LangChain",
          "Ollama",
          "Claude Code",
          "Codex",
        ], // src: R-NV
      },
    ],
  },

  about: {
    eyebrow: "About",
    title: "Computer science first, then aerospace",
    paragraphs: [
      "Aerospace has drawn me from the start. I was fascinated by how so many complex systems interact and work together toward a single goal.", // src: owner, owner-2
      "I began with computer science at ENSEEIHT in Toulouse, because I wanted to master it before applying it across engineering. I then studied aerospace engineering at Georgia Tech to understand systems: how parts interact and what constrains their design. I planned the two degrees as one path.",
      "I like to think in a structured way, driven by curiosity. When I meet a problem, I look for its source, ask why it exists, find the interactions that cause it and try several ways to solve it. I am drawn to hard problems, especially those where existing solutions fall short.",
      "I see AI as something that extends what people can do. It speeds up learning, understanding, experiments and development. I start from a real problem and then look at which technologies can help. Engineering Studio applies this to engineering work, and PilotEat was partly a way to test how far AI can speed up my own learning and building.",
    ],
    languagesTitle: "Languages",
    languages: [
      { name: "English", level: "Fluent" },
      { name: "French", level: "Native" },
      { name: "Tamil", level: "Native" },
      { name: "German", level: "B1" }, // src: R-NV
      { name: "Japanese", level: "B2" }, // src: R-NV
    ],
  },

  contact: {
    eyebrow: "Contact",
    title: "Let's talk",
    text: "I'm looking for a software, aerospace or R&D role from **February 2027**, and I can work in the US on OPT. If you have a hard problem, I'd be glad to talk.", // src: R-NV
    email: "anishan.sebanathan@outlook.com",
    linkedin: "https://www.linkedin.com/in/anishan-sebanathan",
    github: "https://github.com/Neosilver09",
    copy: "Copy email",
    copied: "Copied",
    write: "Write to Anishan…",
    writeLabel: "Email Anishan",
    suggestions: ["Talk about a hard problem", "Ask about Engineering Studio", "Grab a coffee in Atlanta"],
  },

  footer: { line: "Anishan Sebanathan · Computer science and aerospace engineering" },

  ui: {
    abstract: "Abstract",
    summarizing: "Summarizing…",
    overview: "Overview",
    readDetails: "Read the details",
    problem: "The problem",
    built: "What I built",
    result: "What the tests show",
    outlook: "Where it's going",
    keyNumbers: "Measured results",
    scopeBuilt: "Built and working",
    scopeShown: "Shown in experiments",
    scopeNext: "Not done yet",
    orgs: "Where I have worked",
    source: "Source",
    figure: "Fig.",
    role: "Role",
    period: "Period",
    team: "Team",
    stack: "Stack",
    links: "Links",
    gallery: "Gallery",
    nextProject: "Next project",
    backToWork: "Back to work",
    play: "Play",
    pause: "Pause",
    close: "Close",
    notFoundTitle: "Page not found",
    notFoundText: "This page does not exist. The work is on the home page.",
    home: "Home",
    mainNav: "Main",
    email: "Email",
    skipToContent: "Skip to content",
    previous: "Previous",
    next: "Next",
  },
} satisfies Dictionary;
