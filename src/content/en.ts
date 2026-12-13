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
 *   owner-3  The owner's third brief and his written application answers, 2026-12-12 (Engineering Studio framing, industry interest, PilotEat results, EAB presentation, SciTech paper in preparation)
 */

export const en = {
  meta: {
    title: "Anishan Sebanathan, aerospace and software engineer",
    description:
      "Computer science, then aerospace engineering (M.S. Georgia Tech). I build tools that give engineers time back for decisions and check what AI says about code.", // src: R-NV; owner-3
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
      { text: "How did he decide where AI fits?", href: "/work/engineering-studio" },
      { text: "Is he available in 2027?", href: "#contact" },
    ],
    askLabel: "See the answer",
    headline: "I like working on **problems** I don't yet know how to solve.", // src: owner
    subline: "I studied computer science in Toulouse, then aerospace engineering at Georgia Tech. I start from how people work and what slows them down, from aerospace engineers to a restaurant owner, then build what helps, using AI where it is the right tool.", // src: owner, owner-3, R-NV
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
      "For each project I start with the people who have the problem and what gets in their way. Then I show what I built and why, and the tests, with their results and limits.",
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
          "Engineering Studio: engineers already trust their simulation tools, but they spend too much time operating them, writing code, connecting tools and preparing models. I used SysML v2 as a common language between engineers, AI agents and simulation tools, and built a modular harness with LangChain and LangGraph that orchestrates the existing tools with deterministic checks and human approval. After I presented it, and the systems thinking behind it, to the lab, several industry professionals contacted the lab to explore the approach.", // src: R-NV; owner-3; ES-cap
          "Research on checking AI explanations of existing software (AE 8900): before a company changes or modernizes software, it has to know what the software really does, and a wrong explanation carries errors into later changes. I turn the explanation into a rule, run it beside the real code on the same inputs (differential testing) and list every disagreement. It caught 13 of 14 wrong explanations (93%) in an evaluation that included NASA's collision-avoidance software.", // src: AE-paper p.8–9; owner-3
          "Grand Challenges, teams of 5 with ASDL advisors. Wildfire response (SAAB): I co-led the team, added drone observation to the simulation and wrote the logic that assigns resources under uncertainty. I presented the work to senior industry leaders on ASDL's External Advisory Board in May 2026, and I am preparing an AIAA SciTech paper on it (in preparation, not published). GPS-denied navigation (ONR): I led the ORB-SLAM module and integrated the LiDAR and camera perception and sensor fusion.", // src: R-NV, R-TT; owner-2; EAB p.1; owner-3
        ],
        metrics: [
          {
            value: "27 of 27", // src: RESULTS §2, §5
            label: "Values a local model found in a safety regulation, each with a quote",
            source: "Engineering Studio, one regulation test", // src: RESULTS §2
          },
          {
            value: "13 of 14", // src: AE-draft p.11
            label: "Wrong AI explanations caught in the first three rounds, on a grid simulation and NASA software",
            source: "AE 8900 evaluation", // src: AE-draft p.11; AE-paper p.8–9
          },
        ],
      },
      {
        org: "Air France Industries",
        role: "Data Scientist & Engineer Intern",
        period: "May 2025 – Dec 2025", // src: R-NV
        place: "Paris, France",
        bullets: [
          "Each month, controllers assigned transport costs to business units by hand, from ten carriers' files in ten formats: 40 person-days a month. I started from a notebook my supervisor had begun for two carriers.", // src: R-NV, R-TT; AF-report p.7, p.13
          "I wrote one Python pipeline for all ten formats, with explicit rules that settle about 80% of lines, so each of those allocations can be explained line by line. Two random forests handle only the lines the rules leave open. I chose the model type after comparing options in the literature.", // src: AF-sout s.10; AF-report p.21-22, p.24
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
          "Showing that flight systems meet their requirements takes a lot of manual analysis. I automated the compliance analysis in Python for two systems, ATA 22 (auto flight) and ATA 27 (flight controls), which cut manual processing time by 40%.", // src: R-NV; R-SE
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
      "I like discovering new fields and learning how the people in them think and work. What interests me most is what keeps a person or a system from being more effective: two tools that cannot talk to each other, a task done by hand every month, a step nobody can check.", // src: owner-3
      "Aerospace was the dream from the start, because I wanted to understand how so many complex systems work together toward one goal. I chose to master computer science first, at ENSEEIHT in Toulouse, and then studied aerospace engineering at Georgia Tech to get the systems view: how parts interact and what limits their design.", // src: owner, owner-3
      "I try to understand a problem and its causes before I pick a tool. At ASDL I looked at how engineers actually work before deciding where AI could fit, and the result is a workflow in which they keep the decisions. At Air France, plain rules came before machine learning, and the models only handle the lines the rules leave open. PilotEat is a product I founded for independent restaurants, built by working directly with my first customer. I presented Engineering Studio to my lab, and our wildfire work to senior industry leaders on ASDL's External Advisory Board.", // src: owner-3; AF-sout s.10; EAB p.1
      "I see AI as an enabler. We decide where we want to go, from point A to point B, and AI helps us get there faster and with fewer resources, so people spend their time where their expertise and judgment matter. If a task is done better and more reliably without AI, I see no reason to add it.", // src: owner, owner-3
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
    text: "I'm looking for a software, aerospace or R&D role from **February 2027**, and I can work in the US on OPT. I like sitting down with people to understand what slows them down, so if you have a problem like that, I'd be glad to talk.", // src: R-NV
    email: "anishan.sebanathan@outlook.com",
    linkedin: "https://www.linkedin.com/in/anishan-sebanathan",
    github: "https://github.com/Neosilver09",
    copy: "Copy email",
    copied: "Copied",
    write: "Write to Anishan…",
    writeLabel: "Email Anishan",
    suggestions: ["Talk about a problem that slows your team", "Ask about Engineering Studio", "Grab a coffee in Atlanta"],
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
