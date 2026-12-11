import type { Dictionary } from "./types";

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
 */

export const en = {
  meta: {
    title: "Anishan Sebanathan, aerospace and software engineer",
    description:
      "Engineer trained in computer science (ENSEEIHT) and aerospace engineering (M.S. Georgia Tech, 4.0 GPA). Simulation, systems engineering, software and applied AI, with the problem, the reasoning, the numbers and the limits of each project.", // src: R-NV (GPA 4.0)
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
    subline: "I studied computer science at ENSEEIHT in Toulouse, then aerospace engineering at Georgia Tech. I work on simulation and engineering software.", // src: owner, R-NV
    facts: [
      "M.S. Georgia Tech · **4.0 GPA**", // src: R-NV
      "Available Feb 2027 · US OPT (STEM, up to 3 years)", // src: R-NV
      "EU citizen",
    ],
    ctaWork: "See the work",
    ctaContact: "Get in touch",
    media: { id: "es-hero" },
  },

  proof: [
    {
      value: "94%", // src: story.md §2, §5 (349 523 N → 20 013 N = −94.3%)
      label: "Lower landing tire load after 4 design runs",
      source: "Engineering Studio, Roadster model: 349.5 kN → 20.0 kN", // src: story.md §2, §5
    },
    {
      value: "93%", // src: AE-draft p.11, AE-script s.27 (13 of 14)
      label: "Wrong AI explanations caught, with no false alarm", // src: AE-script s.27
      source: "13 of 14 wrong AI-written rules, AE 8900 study", // src: AE-draft p.11
    },
    {
      value: "€100K", // src: R-NV, R-TT; AF-report p.61, p.64 (about €100K of duties and taxes wrongly billed; the owner confirmed on 2026-12-08 that it was money saved)
      label: "Saved in the first deployment",
      source: "Air France Industries, first deployment, 2025", // src: AF-report p.61, R-NV
    },
    {
      value: "40 days → 3 h", // src: R-NV, R-TT
      label: "Monthly manual work, now automated",
      source: "40 person-days per month → under 3 hours, Air France Industries", // src: R-NV, R-TT
    },
  ],

  work: {
    eyebrow: "Work",
    title: "What I've worked on",
    intro:
      "Two research projects at Georgia Tech, a cost-allocation tool for Air France Industries, a platform for restaurants and two team challenges. Each one starts with the problem it was meant to solve.",
    readMore: "Read more",
  },

  projects: [
    /* ======================================================== engineering-studio */
    {
      slug: "engineering-studio",
      title: "Engineering Studio",
      kicker: "Graduate research · Georgia Tech ASDL",
      tagline:
        "Exploring a design means simulating, changing a parameter and simulating again, and every decision on the way has to be traceable. I built a tool where the AI proposes changes, the engineer decides and plain code checks the requirements. On a stunt-car model, landing tire load fell **94%** in four runs.", // src: story.md §2, §5
      size: "large",
      steps: ["Reading the requirements…", "Simulating the proposed design…", "Tire load −94%"], // src: story.md §2, §5
      cover: { kind: "media", media: { id: "es-clip-baseline" } },
      cardMetrics: [
        {
          value: "−94%", // src: story.md §2, §5
          label: "Landing tire load",
          source: "349.5 kN → 20.0 kN, limit 18 kN", // src: story.md §2, §5
        },
        {
          value: "9", // src: story.md §2 (9 requirements)
          label: "Requirements, checked by plain code and never by the AI",
          source: "Roadster stunt model",
        },
      ],
      meta: {
        role: "Graduate Research Assistant. Built the tool end to end.",
        period: "Jan 2026 – present", // src: R-NV
        stack: [
          "Python",
          "SysML v2",
          "PyChrono",
          "LangGraph",
          "Ollama (local LLMs)",
          "Gemma 4 12B",
        ], // src: README, R-NV
      },
      abstract:
        "A design is explored by changing a parameter, simulating and checking the requirements, again and again. The parameters interact: a bigger gas tank holds more gas, but it also makes the car heavier, and a heavier car stalls on the loop. In systems engineering each of these decisions also has to be traced to a person and a reason, which is hard to get from a language model whose inner workings can't be inspected. I built a loop on a SysML v2 model where the AI reads the results and proposes changes, the engineer decides what runs, and plain code checks each requirement. On a stunt-car model, landing tire load fell from **349.5 kN to 20.0 kN** in four runs, and the traced numbers showed why 30 s of airtime is out of reach.", // src: story.md §2, §3, §5, §7; ES-deck s.1, s.13
      summary: {
        problem:
          "Parameters interact, so one change can fix a requirement and break another. Each decision must also be traceable to a person, and exploring by hand takes simulation code and tools that aren't really the engineer's job.", // src: story.md §3, §5; ES-deck s.1
        built:
          "A loop on a SysML v2 model. The AI proposes one or two changes, the engineer approves, edits or rejects them, PyChrono simulates, and plain code checks 9 requirements. Every value points to who set it and to its line in the model.", // src: story.md §2, §6; ES-deck s.5
        result:
          "Landing tire load down **94%** (349.5 → 20.0 kN). Requirements met went from 3 of 9 to 7 of 9. The final design still misses two, and the loop shows why.", // src: story.md §2, §5, §7
      },
      keyMetrics: [
        {
          value: "−94%", // src: story.md §2, §5
          label: "Peak tire load at landing",
          source: "Run 1: 349.5 kN. Run 4: 20.0 kN. Limit: 18 kN", // src: story.md §2, §5
        },
        {
          value: "3 → 7 of 9", // src: story.md §2, §5
          label: "Requirements met",
          source: "Run 1 vs run 4, Roadster model", // src: story.md §2, §5
        },
        {
          value: "1,013 kg", // src: story.md §7
          label: "Gas a 30 s hover needs. The model tank holds 209 kg", // src: story.md §1, §7
          source: "Tank 0.6 m³ at 38 MPa", // src: story.md §1
        },
        {
          value: "0 of 3", // src: RESULTS §4
          label: "Direct prompts whose SysML parsed (56 to 112 syntax errors each)", // src: RESULTS §4
          source: "Earlier test on a US safety regulation, same local model", // src: RESULTS §4
        },
      ],
      heroMedia: { id: "es-clip-model" },
      parts: [
        {
          title: "Context",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "In systems engineering, a system is described in a model: its parts, their parameters, and the requirements the design must meet, each with a limit. I use SysML v2, a standard language for writing such models. To check a design, you turn the model into a simulation, run it, and compare each result with its limit. Then you change a parameter and run again. Doing that many times is what exploring the design space means. The difficulty is that parameters interact: a change that fixes one requirement can break another.", // src: story.md §3, §5
              ],
            },
          ],
        },
        {
          title: "The problem",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "AI could make that loop much faster, but engineering, and systems engineering above all, runs on traceability. For every decision you must be able to say who made it, from what information, and why. With a language model you don't control what happens inside, and you can't explain afterwards why it picked one value over another. It can also be wrong in a way that looks right. An engineer can't sign off on a design that an AI changed and then declared compliant.",
                "Leaving AI out isn't a good answer either. Exploring a design space means writing simulation code, connecting several tools and re-running everything after each change. That takes a lot of code and a mastery of many tools, which is not really the engineer's job. So the question I worked on was how to get that help from AI without losing control of a single decision.",
              ],
            },
          ],
        },
        {
          title: "The idea",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Split the work by who can be held responsible for it. The AI does the tedious part: it writes the simulation code from the model, reads the results, explains why a requirement failed and proposes the next change. The engineer keeps every decision: what runs, with which values, and when to stop. Deterministic code does what has to be exact: it runs the physics and compares each result with its limit. The AI never says whether a requirement is met.", // src: ES-deck s.1, s.7, s.13
              ],
            },
          ],
        },
        {
          title: "Method",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "The loop goes round in steps. After each run, the AI reads the saved results, says why a requirement is not met and proposes new values for one or two parameters. Nothing is simulated until the engineer runs the proposal, changes its values or declines it. PyChrono, an open-source physics engine, then simulates the design, and plain code measures each requirement. Each run is saved with its values, its result and the engineer's decision, and every value points to its line in the model.", // src: ES-deck s.1, s.5, s.9
              ],
            },
            {
              type: "diagram",
              id: "es-loop",
              caption:
                "The design loop. The AI proposes, the engineer decides what runs, and code gives the verdict.",
            },
            {
              type: "list",
              items: [
                "At most 2 values change in one run, and the platform refuses more. With one or two changes, you can still tell which one caused the result.", // src: story.md §6
                "Verdicts come from deterministic code. The same design always gives the same numbers, so anyone can re-run a verdict and get it again.", // src: story.md §0 (deterministic solver, re-runs give the same values)
                "Local models run through Ollama, so engineering data can stay on site. A hosted model is used only if the engineer picks it.", // src: README, R-NV
                "The workflows run on LangGraph, with a human approval gate before anything runs.", // src: README
              ],
            },
            {
              type: "text",
              paragraphs: [
                "I didn't start by just prompting a model. Before this project, I compared a guarded workflow with a plain prompt on a US vehicle safety regulation (49 CFR 571.126), with the same local model (Qwen2.5-Coder 7B) and the same text. The guarded workflow read **27 of 27 parameters** correctly, each with a quote from the source. A direct prompt got 25, 27 and 25 right in three tries, and twice returned yaw limits 100× too lax. None of its 3 SysML files parsed, with 56 to 112 syntax errors each. These are the errors nobody notices without a checker: wrong units and a model file that doesn't parse.", // src: RESULTS §4
              ],
            },
          ],
        },
        {
          title: "Test case and what I measured",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "The test case is a roadster stunt car. It climbs a half loop, holds upside down, leaves the loop, hovers on cold-gas thrusters and lands. Nine requirements are measured by code on each run, such as airtime of at least 30 s, tire load at landing of at most 18 kN and tire deflection of at most 0.060 m.", // src: story.md §2, §5
                "I follow one of them through the whole session: the tire load at landing. If the car lands too hard, the tires are overloaded.", // src: ES-deck s.6
              ],
            },
          ],
        },
        {
          title: "Results",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Run 1 uses the model's values. 3 of 9 requirements are met. The car leaves the loop upside down, hovers until the gas tank is empty at 13.8 s, then falls 12.8 m and hits the ground at 15.7 m/s. Tire load is **349.5 kN against a limit of 18 kN**. The loop itself is fine: its largest tire load is 14.2 kN.", // src: story.md §2
              ],
            },
            {
              type: "figure",
              media: [
                {
                  id: "es-clip-baseline",
                  caption:
                    "Run 1, model values. The tank is empty at 13.8 s, then the car falls 12.8 m. Tire load: 349.5 kN against the 18 kN limit.", // src: story.md §2
                },
              ],
            },
            {
              type: "text",
              paragraphs: [
                "In the recorded session, the AI first proposed a bigger tank (0.6 → 1.5 m³) and a 50 kg gas reserve. The engineer approved. The car became 673 kg heavier and stalled on the loop at 118°. Only **1 of 9** requirements was met, and 7 could not be measured.", // src: story.md §3
              ],
            },
            {
              type: "figure",
              media: [
                {
                  id: "es-clip-stall",
                  caption:
                    "Run 2, bigger tank. The heavier car (2,942 kg) stalls at 118° on the loop, with a 12 kN drive force.", // src: story.md §3
                },
              ],
            },
            {
              type: "text",
              paragraphs: [
                "The second proposal went back to the original tank and added stiffer tires (280 → 350 kPa). The engineer approved. The result was 3 of 9 again, with a tire load of 326.7 kN, because the cause was untouched: **no gas was kept for the descent**.", // src: story.md §4
                "The third proposal named that cause and asked for a 100 kg landing reserve. The engineer changed it to 90 kg and approved. The car now descends on its thrusters and touches down at 2.2 m/s. Tire load falls to **20.0 kN, 94% below run 1**, and 7 of 9 requirements are met.", // src: story.md §5
              ],
            },
            {
              type: "chart",
              id: "es-tire-load",
              caption:
                "Peak tire load at landing, run by run, against the 18 kN limit. Run 2 never reached the landing, so it has no value.",
            },
            {
              type: "figure",
              media: [
                {
                  id: "es-clip-run4",
                  caption:
                    "Run 4, 90 kg reserve. Touchdown at 2.2 m/s. Tire load: 20.0 kN, still above the limit.", // src: story.md §5
                },
              ],
            },
            {
              type: "figure",
              media: [
                {
                  id: "es-still-proposal",
                  caption:
                    "From another session of the tool: an AI proposal waiting for the engineer, with the change, the AI's reason, and the decision left to a person.",
                },
                {
                  id: "es-still-verification",
                  caption:
                    "The verification panel: each requirement with its measured value, its limit and its verdict, given by code.",
                },
              ],
              layout: "grid",
            },
            {
              type: "demo",
              id: "design-loop",
              caption:
                "Step through the four runs. Each step shows who proposed the change, what the engineer decided and what the checks found.", // src: story.md §0
            },
          ],
        },
        {
          title: "What it means",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Airtime never passes. It is 7.02 s in run 1 and 4.19 s in run 4, against 30 s. The reserve that fixes the landing ends the hover earlier.", // src: story.md §2, §5
                "The cause is the mass of gas. A 30 s hover needs about 1,013 kg of gas and the model tank holds 209 kg. A bigger tank makes the car heavier, so it needs even more gas. At 1.5 m³ and 48 MPa the tank holds 603 kg, the 3,023 kg car stalls on the loop, and the gas would support about 13 s of hover.", // src: story.md §1, §7
                "So the tool doesn't solve the stunt. It shows, with numbers anyone can re-run, that **30 s of airtime cannot be reached** within the allowed values, and why. That is a useful answer for an engineer: the next move is to change the design concept or to review the requirement, and that decision stays with a person.", // src: story.md §7; ES-deck s.12
              ],
            },
          ],
        },
        {
          title: "Limits",
          blocks: [
            {
              type: "list",
              items: [
                "In the recorded demo, the AI's proposals are a replay of tool calls recorded earlier from a local Gemma 4 12B session (23 Oct 2026), made against an earlier version of the vehicle model. The demo's run step is a short timer that shows the stored results. The simulations, checks and verdicts are real and re-run to the same values.", // src: story.md §0, §8
                "No real AI model has completed the whole task end to end yet (building the simulation from the SysML model). End-to-end runs so far use a labeled scripted stand-in on real PyChrono. Earlier live attempts with Gemma are on record, including one that failed acceptance.", // src: README
                "The final design still fails [[2 of 9 requirements]]: tire load is 2.0 kN over the limit and airtime is 25.8 s short.", // src: story.md §5
                "The AI proposed 100 kg and the engineer edited it to 90 kg. Both give 7 of 9. The reason for 90 kg is not recorded.", // src: story.md §5
                "One simulated vehicle model. The 94% describes this model, not a real car.", // src: story.md §2
                "Near a limit, results depend on the simulation time step. In the earlier regulation study, the first failure moved by 18% between 2 ms and 1 ms steps, while the FAIL verdicts held.", // src: RESULTS §7
              ],
            },
          ],
        },
      ],
      gallery: [
        { id: "es-still-simtab" },
        { id: "es-still-hover" },
        { id: "es-still-impact" },
        { id: "es-still-result" },
        { id: "es-fig-course" },
      ],
      links: [],
      seo: {
        title: "Engineering Studio: AI design exploration an engineer can trace | Anishan Sebanathan",
        description:
          "Exploring a design means many simulations, and each decision on the way has to be traceable. Here the AI proposes changes, the engineer decides and code checks each requirement. On a stunt-car model, landing tire load fell 94% in four runs.", // src: story.md §5
      },
    },

    /* ========================================================== ai-rule-checking */
    {
      slug: "ai-rule-checking",
      title: "Checking AI explanations of simulation code",
      kicker: "AE 8900 special problem · Georgia Tech",
      tagline:
        "In a wildfire simulation, some agents stopped making progress and no document listed the rules behind them. An AI can read the code and explain a rule, but it can be wrong with confidence. I ran each explanation against the original code: **13 of 14** wrong ones were caught, one of them in NASA software.", // src: AE-draft p.11; AE-PD; AE-final s.5
      size: "large",
      steps: ["Reading the agent's code…", "Comparing with the real decisions…", "13 of 14 wrong ones caught"], // src: AE-draft p.11
      cover: { kind: "media", media: { id: "ae-demo" } },
      cardMetrics: [
        {
          value: "93%", // src: AE-draft p.11 (13 of 14)
          label: "Wrong AI explanations caught",
          source: "13 of 14, three testbeds", // src: AE-draft p.11
        },
        {
          value: "0",
          label: "False alarms",
          source: "No correct rule flagged", // src: AE-script s.27
        },
      ],
      meta: {
        role: "Individual research with an advisor. I designed the method, the tests and the workbench.", // src: owner (individual research, advisor Dr. Balchanos)
        period: "Fall 2026",
        team: "Advisor: Dr. Michael Balchanos",
        stack: [
          "Python",
          "C++ harnesses",
          "NASA DAIDALUS",
          "NASA ICAROUS",
          "Qwen2.5-Coder 7B (Ollama)",
          "Claude Sonnet",
        ], // src: R-NV, AE-script s.18, s.22, s.23
      },
      abstract:
        "In the wildfire simulation of a team project, some agents stopped making progress and nobody could say why. Each agent follows rules written in the code, no document listed them, and what they do together is hard to predict. Having an AI read the code and write each rule down could save a lot of reading, but an AI explanation can be wrong and still sound sure of itself. So I treat the AI's rule as a hypothesis: I run it and the original code on the same inputs and compare their decisions. On a grid simulator and two NASA aircraft-software packages, this caught **13 of 14 wrong rules** and flagged no correct one.", // src: AE-PD; AE-final s.5, s.6; AE-draft p.11, AE-script s.27
      summary: {
        problem:
          "The rules inside a simulation are spread across the code and rarely documented. An AI can explain them, but a wrong explanation reads just as confidently as a right one.",
        built:
          "A test bench that runs each AI-written rule and the original code on the same input states, compares their decisions, and keeps every difference as a counterexample.",
        result:
          "**13 of 14** wrong rules caught (93%) and no correct rule flagged. At 1,000 test states, states chosen near the code's thresholds found errors with probability 0.90, against 0.64 for random ones.", // src: AE-draft p.11, AE-ES
      },
      keyMetrics: [
        {
          value: "13 of 14", // src: AE-draft p.11
          label: "Wrong AI-written rules caught",
          source: "118 rules tested by running them, 3 testbeds", // src: AE-draft p.11
        },
        {
          value: "129 → 118", // src: AE-draft p.11
          label: "AI extraction attempts → rules tested",
          source: "125 rules written, 7 refused by the checks before running", // src: AE-draft p.11
        },
        {
          value: "0.90 vs 0.64", // src: AE-ES
          label: "Chance to find an error at 1,000 test states: near thresholds vs random",
          source: "Errors introduced on purpose (mutants)", // src: AE-ES, AE-script s.19
        },
        {
          value: "70% vs 14%", // src: AE-script s.25
          label: "Errors that turn ≥ into >: near thresholds vs random",
          source: "Same mutant set, 1,000 states", // src: AE-script s.25
        },
      ],
      heroMedia: { id: "ae-demo" },
      parts: [
        {
          title: "Where it started",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "In WAARDEN, a wildfire team project, we used COLOSSUS, an agent-based simulation. Drones observe the fire, a commander logic ranks targets, and helicopters, aircraft, ground crews and bulldozers are sent to them. The drones helped: with six of them, burned area was about 26% lower than with none. But some suppression agents stopped making progress, and we couldn't tell why.", // src: AE-final s.4, s.5; AE-script s.5
                "Each agent acts on decision rules written in the code, such as \"if the next cell is blocked, wait\". Those rules were hard-coded and no document listed them. To find the cause, we had to observe the behavior, read the code, find the rule involved, then the rule it interacts with, and so on.", // src: AE-PD; AE-script s.6
              ],
            },
          ],
        },
        {
          title: "The problem",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Reading the code works for a small system. A real simulation has many agents and many rules that interact. The rules are often poorly documented, and even when they are documented, their combined consequences are hard to predict. Reading every rule by hand doesn't scale. This isn't specific to WAARDEN. It holds for most agent-based simulations, and for any existing engineering software that someone needs to understand before reusing it.", // src: AE-final s.6; AE-ES
              ],
            },
          ],
        },
        {
          title: "The idea, and why it isn't enough",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Recent work shows that an AI can read code and rebuild undocumented rules from it, with references to the source lines. That could replace most of the manual reading.", // src: AE-final s.7
                "The catch is that AI descriptions of code contain mistakes. In one published study, three models described the same 100 functions and made between 28 and 55 incorrect statements about what the code does. A typical mistake is a dropped condition: the code moves an agent only if A and B hold, and the AI says it moves if A holds. A wrong explanation reads exactly as confidently as a right one. So my research question was how well running the AI's rule against the original code can expose the wrong ones.", // src: AE-final s.8, s.9 (Bae et al., ACL 2026)
              ],
            },
          ],
        },
        {
          title: "Method",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "I treat the AI's rule as a hypothesis, never as a fact. The AI writes it in a fixed format, which I call a Rule Card: the conditions (WHEN), the action (THEN) and the source lines it comes from. Then the original code and the card get the same input state, and I compare their two decisions.", // src: AE-final s.10, s.11, s.12
                "One test is not enough, because a decision depends on the rule and on the situation. A rule can match in one state and fail in another, for example when the goal is exactly as far right as it is up and the card says > where the code says ≥. So I repeat the comparison over many valid states. Any difference is kept as a counterexample for an engineer to review.", // src: AE-final s.13, s.29
              ],
            },
            {
              type: "diagram",
              id: "ae-method",
              caption:
                "Code and Rule Card receive the same input states. Their decisions are compared. Any difference is saved as a counterexample.",
            },
            {
              type: "text",
              paragraphs: [
                "After the pilot, I added two checks before anything runs: the card may only use allowed facts and actions, and the source lines it cites must exist. A test then returns one of three things: a wrong decision, an uncovered case (the code uses the rule but the card says nothing), or no difference found.", // src: AE-final s.17
                "Three testbeds share one engine, with one small adapter each. The first is a grid simulator where agents move to goals, with 7 rules. The other two are NASA packages in C++: DAIDALUS, which decides when a drone is too close to other aircraft, and ICAROUS, an autonomy framework. I chose them because their source is public, so every rule can be checked against the real function. C++ harnesses call the original functions, and the AI sees only the selected code, not the rule names. Two models wrote the cards: Qwen2.5-Coder 7B, run locally through Ollama, and Claude Sonnet.", // src: AE-script s.18, s.21, s.22, s.23; AE-final s.18, s.21
              ],
            },
            {
              type: "figure",
              media: [
                { id: "ae-fig-testbed" },
                { id: "ae-side-by-side" },
              ],
              layout: "grid",
            },
          ],
        },
        {
          title: "What I measured",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "First, how many of the AI's wrong rules the tests catch, and whether they ever flag a correct one.",
                "Second, how good my test states are. A test only finds an error if it reaches a state that shows it. To measure that, I broke correct cards on purpose, one small change each: ≥ into >, the wrong variable, MOVE into HOLD. Since I know where each error is, I can count how often each way of choosing states finds it. I compared random values, values at or near the thresholds in the code, and every combination of a few values per input.", // src: AE-final s.19, s.20
              ],
            },
          ],
        },
        {
          title: "Results",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "A first pilot used two cards on the grid. The movement rule matched all 3,296 applicable simulator decisions over 989 scenarios. The conflict rule gave a wrong next position in **858 of 1,536 scenarios**. In 672 more, final positions matched but the decisions differed, so comparing end positions alone would have missed them.", // src: AE-script s.16
              ],
            },
            {
              type: "demo",
              id: "catch-wrong-rule",
              caption:
                "Compare a wrong Rule Card with the original code and see where their decisions differ.",
            },
            {
              type: "text",
              paragraphs: [
                "At full scale, 129 extraction attempts gave 125 Rule Cards. 7 were refused by the checks, so 118 were tested by running them. 14 were wrong and the tests **caught 13 of them**. No correct card was flagged.", // src: AE-draft p.11, AE-script s.23, s.27
                "On the grid, the local 7B model wrote each of the 7 rules three times. Six cards were refused before running. Twelve were wrong, and all twelve were challenged: ten with a wrong decision or position, two because the card gave no answer where the code used the rule. Claude Sonnet made far fewer mistakes. Its only two wrong cards were on DAIDALUS.", // src: AE-script s.22, s.23, AE-ES
              ],
            },
            {
              type: "text",
              paragraphs: [
                "One DAIDALUS case shows why running beats reading. The original code divides vertical separation by vertical speed and compares the time with 15 s. For one input it computes **15.000000000000002 s**, just above the limit, so there is no resolution advisory. The AI rewrote the division as a multiplication, which is equal on paper. Its rule lands on exactly 15 and issues an advisory. The formula looked right and the decision was different.", // src: AE-ES, AE-script s.24
              ],
            },
            {
              type: "text",
              paragraphs: [
                "How the test states are chosen matters. Out of 1,698 broken cards, 1,610 were exposed by at least one set of states. With 1,000 states per card, states near the thresholds found the error with probability **0.90** and random states 0.64. For errors that turn \"greater or equal\" into \"greater\", it was 70% against 14%, because random states rarely land exactly on an edge.", // src: AE-script s.19, s.25, AE-ES
              ],
            },
            {
              type: "chart",
              id: "ae-detection-curve",
              caption:
                "Chance of exposing an error against the number of test states, for boundary, systematic and random selection.",
            },
            {
              type: "text",
              paragraphs: [
                "The advantage is not universal. On the main ICAROUS rules, random states did better, **91% against 66%**. Most of those errors sit in one function whose input is a priority list written as a number, and threshold-based states rarely build a real list. The two methods find different errors, so they work best together.", // src: AE-script s.26
              ],
            },
          ],
        },
        {
          title: "What it means, and its limits",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Running the AI's rule against the code catches errors that reading misses, like a formula that is right on paper and still changes the decision. And how you choose the test states matters as much as how many you run.", // src: AE-final s.27
              ],
            },
            {
              type: "list",
              items: [
                "The tests cover single functions, not full flight scenarios.", // src: AE-ES
                "Bounded testing is not formal verification. \"No difference found\" means the card was not refuted in the tested states. It does not prove the card correct.",
                "The one wrong card the tests missed was a rounding error that only appeared once extra inputs were added.", // src: AE-script s.23
                "The comparison of test-selection methods uses errors I introduced, and most of them use a wrong variable. It says little about other kinds of error.", // src: AE-script s.26
                "On the harder NASA functions, the AI often could not write a valid card.", // src: AE-script s.28
                "The workbench demo replays a recorded extraction, so no model is called live. Its pilot results hold only inside small declared test spaces.", // src: AE-demo
              ],
            },
          ],
        },
        {
          title: "Next steps",
          blocks: [
            {
              type: "list",
              items: [
                "Rule Cards for longer calculations: split long formulas into named steps, so the AI can write a valid card for the harder NASA functions.", // src: AE-final s.28
                "Better test states: combine threshold-based and random states, and aim at values close to a decision limit, like the 15 s time in DAIDALUS.", // src: AE-final s.28
                "Back to WAARDEN: apply the method to the wildfire agents, where the question started.", // src: AE-final s.28
              ],
            },
          ],
        },
      ],
      gallery: [{ id: "ae-ledger" }, { id: "ae-trace" }, { id: "ae-report" }],
      links: [],
      seo: {
        title: "Checking AI explanations of simulation code | Anishan Sebanathan",
        description:
          "Simulation rules are rarely documented, and an AI's explanation of them can be wrong. Running each AI-written rule against the original code caught 13 of 14 wrong ones on a grid simulator and NASA DAIDALUS and ICAROUS, with no false alarms.", // src: AE-draft p.11
      },
    },

    /* ============================================================ air-france-ml */
    {
      slug: "air-france-ml",
      title: "Air France Industries: automating transport cost allocation",
      kicker: "Industry · Air France Industries, Paris",
      tagline:
        "Every month, controllers split carriers' transport costs between business units by hand, from ten files in ten formats and with rules nobody had written down. Explicit rules could settle most rows, and machine learning was needed only for the rest. 40 person-days of monthly work now runs in **under 3 hours**.", // src: R-NV, R-TT; AF-sout s.4, s.10
      size: "medium",
      steps: ["Applying the business rules…", "Classifying the rows left over…", "40 days → 3 h"], // src: R-NV, R-TT
      cover: { kind: "chart", id: "af-before-after" },
      cardMetrics: [
        {
          value: "40 days → 3 h", // src: R-NV, R-TT
          label: "Monthly manual work",
          source: "40 person-days per month → under 3 hours", // src: R-NV, R-TT
        },
        {
          value: "€100K", // src: R-NV, R-TT; AF-report p.61
          label: "Saved in the first deployment",
          source: "First deployment", // src: R-NV, AF-report p.61
        },
      ],
      meta: {
        role: "Data Scientist & Engineer Intern. Designed the hybrid system, built the pipeline and the dashboard.", // src: R-NV, R-TT
        period: "May 2025 – Dec 2025", // src: R-NV
        stack: ["Python", "scikit-learn", "pandas", "Streamlit"], // src: R-NV, R-TT
      },
      abstract:
        "At Air France Industries, carriers send a file each month listing every shipment, and the transport costs must be charged to the business units that caused them. Controllers did this by hand, about 4 days per carrier for 10 carriers, following rules nobody had written down. A model trained on past decisions could do it, but a model alone is a black box, and internal audit needs every allocation explained. So I kept explicit rules for the cases they handle and sent only the rows they leave open to two classifiers. The monthly run takes under 3 hours instead of 40 person-days, and the first deployment **saved about €100K** by catching duties and taxes a supplier had billed wrongly.", // src: AF-report p.7, p.8, p.61; AF-sout s.4, s.6; R-NV, R-TT
      summary: {
        problem:
          "Controllers allocated transport costs by hand: **40 person-days a month**, ten file formats, unwritten rules, and an audit that needs every decision explained.", // src: R-NV, R-TT; AF-sout s.4, s.6
        built:
          "A Python pipeline that cleans the ten formats, applies explicit business rules first, sends only unresolved rows to two random forest classifiers, and shows the result in a Streamlit dashboard.", // src: AF-sout s.8-s.14
        result:
          "The rules handle about 80% of the rows. F1 of 0.99 on the main target and 0.88 on the harder one. The monthly run takes under 3 hours and saved about €100K in the first deployment by catching duties and taxes a supplier had billed wrongly.", // src: AF-sout s.10; AF-report p.57, p.61; R-NV, R-TT
      },
      keyMetrics: [
        {
          value: "40 days → 3 h", // src: R-NV, R-TT
          label: "Manual effort per month",
          source: "About 4 days per carrier × 10 carriers before", // src: AF-sout s.4; AF-report p.61
        },
        {
          value: "€100K", // src: R-NV, R-TT; AF-report p.61
          label: "Saved in the first deployment",
          source: "Found during the first deployment", // src: AF-report p.61, p.64; R-TT
        },
        {
          value: "0.99", // src: R-TT; AF-report p.57
          label: "F1 on the main target",
          source: "Held-out 20% of historical data", // src: R-TT
        },
        {
          value: "0.88", // src: R-TT; AF-report p.57 (weighted F1)
          label: "F1 on the harder target, which has many rare classes",
          source: "Held-out 20% of historical data", // src: R-TT; AF-report p.57
        },
      ],
      parts: [
        {
          title: "Context",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Air France Industries runs the maintenance and industrial logistics of Air France. Every month, each carrier sends an Excel file listing the shipments it handled. The transport costs in those files have to be charged to the right business unit, which feeds budget tracking and forecasts.", // src: AF-report p.7, p.61
                "Before the project, controllers did this by hand: filters, look-ups and a decision on each line, often from rules known only by habit. It took about 4 days per carrier each month, for 10 carriers. A first script already covered two carriers with hand-coded rules, but every new rule meant editing code.", // src: AF-report p.7, p.11, p.61; AF-sout s.4
              ],
            },
          ],
        },
        {
          title: "Why it's hard",
          blocks: [
            {
              type: "list",
              items: [
                "Ten carriers send ten different file formats.", // src: AF-sout s.4
                "The business rules were never written down.", // src: AF-sout s.4, s.5
                "Internal audit requires every allocation to be explained.", // src: AF-sout s.6
                "The users are controllers, not developers, and the tool had to run locally on their machines.", // src: AF-sout s.6
              ],
            },
            {
              type: "text",
              paragraphs: [
                "Hand-coded rules alone always leave rows unresolved: a missing column, a badly formatted value, a new case nobody anticipated. A model trained on past decisions could fill those gaps. But a model on its own is a black box, and that clashes with the audit requirement.", // src: AF-report p.8, p.20
              ],
            },
          ],
        },
        {
          title: "The idea",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Use each tool where it fits. A rule works when someone can state it: it is exact, an auditor can read it, and about 80% of the rows were like that. The other rows had no rule to apply, because of a missing column, a badly formatted value or a new case, and there the best evidence left was the pattern in thousands of past decisions, which is what a classifier learns. Every line then comes either from an explicit rule or from a model prediction, and you can always see which.", // src: AF-report p.8, p.20, p.61; AF-sout s.10
              ],
            },
          ],
        },
        {
          title: "Method",
          blocks: [
            {
              type: "diagram",
              id: "af-pipeline",
              caption:
                "Business rules run first. Rows they cannot resolve go to two classifiers. Results appear in a dashboard.",
            },
            {
              type: "text",
              paragraphs: [
                "First, the pipeline brings the ten formats to one: it finds the columns, cleans dates, amounts and currencies, and checks consistency across carriers. Then explicit business rules allocate about 80% of the rows. Ambiguous rows are marked as undetermined instead of guessed.", // src: AF-sout s.9, s.10
                "Only those rows reach the models. I trained two RandomForestClassifier models (scikit-learn), one per target, on 350K+ historical rows covering €87M+ of operations, with a stratified 80/20 split. I compared linear models, single decision trees, ensembles and neural networks, and kept random forests: they cope with noisy data better than a single tree, run fast, and stay interpretable.", // src: R-NV, R-TT; AF-report p.21, p.57
                "A Streamlit dashboard replaced the manual process. It ships with its own Python, so the controllers install nothing.", // src: AF-sout s.14
              ],
            },
          ],
        },
        {
          title: "How I checked it",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "I measured F1 on a held-out 20% of the historical data and read the confusion matrices. I also looked at which inputs the models relied on and checked them against the controllers' own logic, so the predictions rest on variables that make business sense. Finally, the results were compared with manual allocations the controllers had already validated.", // src: R-TT; AF-report p.61; AF-sout s.13
              ],
            },
          ],
        },
        {
          title: "Results",
          blocks: [
            {
              type: "metrics",
              items: [
                {
                  value: "0.99", // src: R-TT; AF-report p.57
                  label: "F1, main target",
                },
                {
                  value: "0.88", // src: R-TT; AF-report p.57
                  label: "F1, harder target",
                },
                {
                  value: "< 3 h", // src: R-NV, R-TT
                  label: "Monthly run, was 40 person-days", // src: R-NV, R-TT
                },
                {
                  value: "€100K", // src: R-NV, R-TT; AF-report p.61
                  label: "Saved in the first deployment",
                },
              ],
            },
            {
              type: "chart",
              id: "af-before-after",
              caption:
                "Manual effort per month, before and after: 40 person-days against under 3 hours.", // src: R-NV, R-TT
            },
            {
              type: "text",
              paragraphs: [
                "The tool was run for all carriers over 18 months of data, close to €90M of allocated costs, and the controllers now use it on their own. Along the way it caught duties and taxes a supplier had billed wrongly, which **saved about €100K**.", // src: AF-report p.61, p.64; AF-sout s.17
              ],
            },
          ],
        },
        {
          title: "Limits and next steps",
          blocks: [
            {
              type: "list",
              items: [
                "The F1 scores come from a split of historical data. They are not a live comparison.", // src: R-TT
                "The harder target scores lower (0.88 against 0.99) because it has many rare classes, so it is the part to watch.", // src: R-TT; AF-report p.57
                "The models learn from past allocations, so they depend on the quality of that history.", // src: AF-sout s.16
                "Reading and writing Excel files takes most of the run time, more than the predictions.", // src: AF-report p.60; AF-sout s.15
                "The €100K was saved once, in the first deployment. It is not a yearly figure.", // src: AF-report p.61; R-TT
                "Planned next: retraining from the interface, a quality score for incoming files, and deployment on an internal server.", // src: AF-sout s.16
                "This page shows no company data, only totals.",
              ],
            },
          ],
        },
      ],
      links: [],
      seo: {
        title: "Air France Industries: rules plus machine learning for cost allocation | Anishan Sebanathan",
        description:
          "Explicit business rules first, two classifiers only for the rows they can't resolve, and a dashboard. 40 person-days of monthly manual work now runs in under 3 hours, and the tool saved about €100K in its first deployment.", // src: R-NV, R-TT; AF-report p.61
      },
    },

    /* ================================================================= piloteat */
    {
      slug: "piloteat",
      title: "PilotEat: each restaurant's own site, with the whole system behind it",
      kicker: "Full-stack project · live at piloteat.com",
      tagline:
        "A restaurant usually has a showcase site and a separate ordering site, and neither brings customers back the way a fast-food chain's system does. I built PilotEat to give each restaurant its own site, with ordering, kitchen and loyalty behind it. A restaurant uses it today, and **740 unit and 85 end-to-end tests** cover the code.", // src: R-NV; PE-site; owner
      size: "medium",
      steps: ["Taking the order…", "Ringing the kitchen…", "740 unit · 85 E2E tests"], // src: R-NV; PE-site
      cover: { kind: "media", media: { id: "pe-demo-en" } },
      cardMetrics: [
        {
          value: "740", // src: R-NV
          label: "Unit tests",
        },
        {
          value: "85", // src: R-NV
          label: "End-to-end tests",
        },
      ],
      meta: {
        role: "Designed and shipped the full platform",
        period: "Live now",
        stack: ["Angular", "TypeScript", "Supabase", "PostgreSQL", "Docker"], // src: R-NV, R-SE
      },
      heroMedia: { id: "pe-demo-en" },
      abstract:
        "Most restaurants have a showcase site and, separately, a site to order from. Neither is built around the restaurant, and neither helps bring customers back the way a big fast-food chain's system does, where ordering, kitchen and loyalty are connected. I started PilotEat to answer that. It was also a way to test how far AI could speed up my own learning and development. Today it gives a restaurant a mobile site, ordering without an account, a kitchen screen, loyalty and a back office. It is live at piloteat.com, a real restaurant uses it, and **740 unit tests and 85 end-to-end tests** cover the code. Promotions, campaigns, analytics and AI suggestions are the goal for the product, and I don't count them as shipped.", // src: R-NV; PE-site; owner
      summary: {
        problem:
          "Restaurants juggle a showcase site and a separate ordering site. Neither is optimized for them, and neither helps with loyalty or the customer journey like a fast-food chain's system.",
        built:
          "One platform that gives each restaurant its own mobile site, online ordering, a kitchen screen, a loyalty programme and a back office. Angular, TypeScript, PostgreSQL, Docker.", // src: R-NV; PE-site
        result:
          "Live at piloteat.com and used by a live restaurant, with **740 unit and 85 end-to-end tests**.", // src: R-NV
      },
      keyMetrics: [
        {
          value: "740", // src: R-NV
          label: "Unit tests",
        },
        {
          value: "85", // src: R-NV
          label: "End-to-end tests",
        },
        {
          value: "1",
          label: "Live restaurant using it",
          source: "piloteat.com",
        },
      ],
      parts: [
        {
          title: "Context",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Online, a typical restaurant has two separate things: a showcase site with the menu and opening hours, and a site where customers order. Neither is built around that restaurant. They don't follow a customer from one order to the next, and they don't help bring people back.",
                "Big fast-food chains have solved this with their own system, where ordering, the kitchen, loyalty and customer data are all connected. A single restaurant doesn't have that.",
              ],
            },
          ],
        },
        {
          title: "The idea",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Give each restaurant a site of its own, with the complete system behind it, so that it keeps its identity and gets the kind of tools a chain has. The goal covers the kitchen, loyalty and menu building, then promotions, campaigns, analytics and AI-assisted suggestions. Those last four are still goals here, and the list below is what is live today.", // src: PE-site (checked 2026-12-08)
              ],
            },
          ],
        },
        {
          title: "What's live today",
          blocks: [
            {
              type: "list",
              items: [
                "A mobile site for each restaurant, with dishes, prices and opening hours the restaurant edits itself, and QR codes ready to print.", // src: PE-site (Your site)
                "Online ordering with no customer account, payment on collection and collection time slots. Card payment through Stripe and table reservations on the Premium plan.", // src: PE-site (Kitchen)
                "A kitchen screen: new orders ring, staff accept them in one tap and mark them ready, which updates the customer's tracking. A sold-out dish comes off the menu in one tap.", // src: PE-site (Kitchen)
                "A loyalty programme: points on every order, rewards such as a free dish, and a view of who comes back and who has stopped coming.", // src: PE-site (Loyalty)
                "A back office on phone or computer, with the day's overview, menu, QR codes, orders, customers, loyalty and sales.", // src: PE-site (Manager)
              ],
            },
          ],
        },
        {
          title: "How it's built",
          blocks: [
            {
              type: "list",
              items: [
                "Multi-tenant: one platform serves many restaurants, and each one sees only its own data.",
                "Access control is enforced on the server, so the browser is never the only guard. Three roles, cook, manager and owner, form a strict hierarchy, and there are three separate sign-in contexts: customers, the kitchen with a PIN, and staff with PKCE-based account recovery.", // src: R-NV, R-SE
                "Orders are tracked in real time between the customer's phone and the kitchen.", // src: R-NV
                "Angular and TypeScript front end, Supabase (PostgreSQL with row-level security) as the backend, Docker for the local environment.", // src: R-NV, R-SE
              ],
            },
            {
              type: "text",
              paragraphs: [
                "A restaurant uses it during service, where a broken order flow means lost orders. That is why the code is covered by **740 unit tests and 85 end-to-end tests**, the second kind going through whole journeys, from the order to the kitchen. Test runs are also blocked from reaching production or the network, so a test can't touch real data.", // src: R-NV, R-SE
              ],
            },
          ],
        },
        {
          title: "How AI helped me build it",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "I used AI throughout the build, to learn faster and to develop faster. Part of the point was to find out how far that could take me toward a real product that answers real needs. That is separate from the AI suggestions listed among the product's goals, which I don't count as shipped.", // src: owner
              ],
            },
          ],
        },
        {
          title: "Results",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "The platform is live at piloteat.com and a restaurant uses it today. The public demo shows the order flow in four steps: the customer orders on a phone, the kitchen accepts on a tablet, marks it ready, and hands it over.", // src: PE-site (/en/demo)
              ],
            },
          ],
        },
        {
          title: "Limits",
          blocks: [
            {
              type: "list",
              items: [
                "One live restaurant uses it. I make no claim about results at larger scale.",
                "The test counts show how much is covered by tests, not that the platform has no bugs.", // src: R-NV
                "Promotions, campaigns and the AI suggestions are part of the goal but don't appear on the public pages, so I give no details or numbers for them here.", // src: PE-site (checked 2026-12-08)
              ],
            },
          ],
        },
      ],
      links: [
        { label: "Try the live demo", href: "https://www.piloteat.com/en/demo" },
        { label: "Visit piloteat.com", href: "https://piloteat.com" },
      ],
      seo: {
        title: "PilotEat: each restaurant's own site, with the whole system behind it | Anishan Sebanathan",
        description:
          "Restaurants have a showcase site and a separate ordering site, and neither builds loyalty. PilotEat gives each one its own site with ordering, a kitchen screen, loyalty and a back office. Live at piloteat.com, 825 automated tests.", // src: R-NV (740 + 85); PE-site
      },
    },

    /* ========================================================= grand-challenges */
    {
      slug: "grand-challenges",
      title: "ASDL Grand Challenges: wildfire response and GPS-denied navigation",
      kicker: "Team research · Georgia Tech ASDL",
      tagline:
        "Fighting a wildfire means deciding on a picture of the fire that is always late. In a team of five, we asked in simulation whether drone observation helps, over **2,592 runs**. In a second team of five, I led the visual-odometry module of a boat that navigates without GPS.", // src: R-NV, R-TT, EAB p.20, p.43-44
      size: "medium",
      steps: ["Building wildfire scenarios…", "Running the designed experiment…", "2,592 runs"], // src: R-NV, R-TT; EAB p.43-44
      cover: { kind: "media", media: { id: "gc-waarden-1" } },
      cardMetrics: [
        {
          value: "2,592", // src: R-NV, R-TT; EAB p.43-44 (162 × 16)
          label: "Simulation runs in the designed experiment",
        },
        {
          value: "5", // src: R-NV, R-TT
          label: "People per team",
          source: "Sponsors: SAAB and ONR",
        },
      ],
      meta: {
        role: "Wildfire: co-led the team, extended COLOSSUS with UAV observation, presented to the advisory board. Navigation: led the ORB-SLAM module.", // src: R-NV, R-TT
        period: "2026", // src: R-TT
        team: "5 people per project. Advisors: Prof. Dimitri Mavris, Dr. Michael Balchanos", // src: R-TT
        stack: ["Python", "COLOSSUS", "ROS2", "Gazebo", "ORB-SLAM", "LiDAR and cameras"], // src: R-NV, R-TT
      },
      abstract:
        "When a wildfire starts, commanders must decide where to send helicopters, aircraft, ground crews and bulldozers while the fire is still spreading and only partly seen. Satellites update slowly and aircraft see a narrow area, so our team of five, sponsored by SAAB, asked whether drones watching the fire, and the mix of assets sent, change the outcome. We answered with a designed experiment of **2,592 runs** in an agent-based wildfire simulation. I co-led the team, extended the simulation with UAV observation and presented the results. Drones lowered burned area and operating cost, and the team mix mattered a lot. In a second team of five, sponsored by ONR, I led the visual-odometry module of a ROS2 navigation stack for a boat without GPS.", // src: R-NV, R-TT, EAB p.21, p.43-44, p.50-54
      summary: {
        problem:
          "Firefighting resources are sent based on a fire that spreads unpredictably and is only partly observed. A second team asked how a boat can navigate when GPS is not available.",
        built:
          "A COLOSSUS wildfire simulation extended with UAV observation, and a 2,592-run experiment. A ROS2 navigation stack with an ORB-SLAM visual-odometry module.", // src: R-NV, R-TT
        result:
          "With six drones, burned area was about **26% lower** than with none, and drones consistently lowered operating cost. The team mix changed burned area strongly. The navigation module was validated in Gazebo.", // src: AE-final s.5 (from EAB p.50); EAB p.51, p.54; R-TT
      },
      keyMetrics: [
        {
          value: "2,592", // src: EAB p.43-44 (162 alternatives × 16 wind configurations)
          label: "Simulation runs",
          source: "162 alternatives × 16 wind configurations", // src: EAB p.43-44
        },
        {
          value: "≈26%", // src: AE-final s.5 (from EAB p.50)
          label: "Less burned area with 6 drones than with none",
          source: "Mean burned area, WAARDEN results", // src: AE-final s.5
        },
        {
          value: "81", // src: EAB p.42
          label: "Team configurations",
          source: "3 team sizes for each of 4 asset types", // src: EAB p.42
        },
        {
          value: "868.56 ha", // src: EAB p.41
          label: "Real fire used as the case study",
          source: "Perdiguera, Spain, July 2019", // src: EAB p.41
        },
      ],
      heroMedia: { id: "gc-waarden-1" },
      parts: [
        {
          title: "Context",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Wildfires are expensive: the 2018 California fires alone caused an estimated $148.5 billion in losses. A large part of the response is deciding where and when to send firefighting resources, and that depends on knowing where the fire is, how big it is and how fast it spreads.", // src: EAB p.6; AE-final s.2
                "WAARDEN, sponsored by SAAB, asked us to build and simulate a framework for detecting wildfires and deploying firefighting assets when the fire is uncertain.", // src: EAB p.3
              ],
            },
          ],
        },
        {
          title: "Who did what",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Both projects were done in teams of five, with ASDL advisors. In the wildfire project I co-led the team, extended COLOSSUS with the drone observation, implemented the logic that assigns resources under uncertainty, and was one of the two people who presented the results to ASDL's External Advisory Board. The team designed and ran the experiment together, and the results below are the team's results. In the navigation project I led the ORB-SLAM module and integrated the LiDAR and camera perception and the sensor fusion.", // src: R-NV, R-TT
              ],
            },
          ],
        },
        {
          title: "The problem",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "The bottleneck is information. The fire changes faster than the picture commanders have of it. Satellites update slowly and with delay, aircraft see a narrow area and fly in risky conditions, and ground units are slow and exposed. Drones could watch the fire continuously, at low risk and low cost. Whether that actually improves suppression, and by how much compared with simply sending more assets, is not obvious, and you can't test it on real fires.", // src: EAB p.20, p.21
                "So the team's question was: what is the impact of drone observation, and of the number and type of suppression assets, on suppression performance? We answered it in simulation.", // src: EAB p.22, p.46
              ],
            },
          ],
        },
        {
          title: "Method",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "We picked COLOSSUS, an agent-based wildfire toolkit whose fire model reacts to wind and terrain, as the best compromise between realism, flexibility with agents, ease of implementation and dynamic simulation. I extended it with UAV observation and implemented the decision logic that assigns resources under uncertainty.", // src: R-NV, R-TT, EAB p.33, p.35
                "The reference case is the Perdiguera fire in Spain, in July 2019. It burned for three days over 868.56 hectares.", // src: EAB p.41
                "The experiment crosses 2 observation tactics with 81 team configurations: 3 team sizes for each of 4 asset types (helicopters, amphibious aircraft, fire squads, bulldozers). That gives 162 alternatives. Each runs under 16 wind configurations (4 speeds × 4 directions), to see whether a result holds when the weather changes. **162 × 16 = 2,592 runs**. For each run we recorded burned area, operating and acquisition cost, mission time and CO₂ emissions.", // src: EAB p.40-44, p.47
              ],
            },
            {
              type: "chart",
              id: "gc-doe",
              caption:
                "The design of experiments: 2 observation tactics × 81 team configurations × 16 wind configurations = 2,592 runs.", // src: EAB p.43-44
            },
          ],
        },
        {
          title: "Results",
          blocks: [
            {
              type: "list",
              items: [
                "Drone observation **improves fire suppression overall**: with six drones, mean burned area was about 26% lower than with none. Larger fires raise the need for it.", // src: EAB p.50; AE-final s.5
                "Drone integration consistently lowers operating cost.", // src: EAB p.51
                "The team's asset mix has a **strong effect on burned area**, so choosing it well reduces damage.", // src: EAB p.54
                "The two observation tactics gave similar burned area across wind direction, wind speed and fire size.", // src: EAB p.52
                "The best team is not always the right one, because it can cost too much. Our dashboard ranks teams so a planner can weigh burned area against cost.", // src: EAB p.56
              ],
            },
          ],
        },
        {
          title: "GPS-denied navigation",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "The second challenge, sponsored by ONR, was navigation for an autonomous boat without GPS. I led the ORB-SLAM module, which estimates the boat's motion from camera images, inside a ROS2 stack. LiDAR and camera perception and sensor fusion close the loop. The stack was validated in Gazebo simulation, and the results went to the same advisory board.", // src: R-NV, R-TT
              ],
            },
            {
              type: "diagram",
              id: "gc-onr-pipeline",
              caption:
                "From camera to navigation: ORB-SLAM gives a state estimate, which feeds ROS2 navigation in Gazebo.",
            },
          ],
        },
        {
          title: "Limits and next steps",
          blocks: [
            {
              type: "list",
              items: [
                "The wildfire results were presented as preliminary, on one reference fire.", // src: EAB p.41, p.49
                "Only two observation tactics were tested, and they gave similar results, so the question of which tactic is best stays open.", // src: EAB p.52
                "The drones in the model have no battery limit yet. The team's next steps add battery limits, more tactics, night operations, other terrains, other assets and fires with several ignition points.", // src: EAB p.57
                "Apart from the 26%, which the team's own slides state as a number, the findings come from charts, so I give them in words.", // src: AE-final s.5
                "While running these experiments, some suppression agents stopped making progress for reasons we couldn't see in the code. That question became my AE 8900 project.", // src: AE-final s.5, s.6
                "The navigation work was validated in simulation (Gazebo).", // src: R-NV, R-TT
              ],
            },
          ],
        },
      ],
      gallery: [{ id: "gc-waarden-2" }, { id: "gc-waarden-3" }, { id: "gc-waarden-4" }],
      links: [],
      seo: {
        title: "ASDL Grand Challenges: wildfire response and GPS-denied navigation | Anishan Sebanathan",
        description:
          "Do drones watching a wildfire improve firefighting, and how much does the team mix matter? A 2,592-run designed experiment in a wildfire simulation, and an ORB-SLAM visual-odometry module for a boat without GPS.", // src: R-NV, R-TT
      },
    },
  ],

  also: {
    title: "Also built",
    items: [
      {
        title: "Bubblerob: EKF/SLAM localization",
        text: "A ROS2 mobile robot. An extended Kalman filter fuses odometry, IMU and LiDAR into one estimate of where the robot is. A scan-matching SLAM front end builds the map and notices when the robot comes back to a known place.", // src: R-TT
      },
      {
        title: "Regulation to simulation prototype",
        text: "My first test of the idea behind Engineering Studio. A local LLM reads a US vehicle safety regulation (49 CFR 571.126), two SysML v2 models are generated and validated, PyChrono simulates, and code gives the verdicts. It read **27 of 27 parameters** correctly and completed 26 of 26 simulation runs.", // src: RESULTS §2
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
          "Advisors: Prof. Dimitri Mavris and Dr. Michael Balchanos. My research is on using AI in model-based design and optimization (MBSE, MDAO).", // src: R-NV
          "Engineering Studio: I built, end to end, a tool where an LLM proposes design changes from a SysML v2 model, the engineer approves each one, and code checks the requirements, so every decision can be traced.", // src: R-NV
          "AE 8900: individual research on checking AI explanations of simulation code by running them against the original code, applied to NASA DAIDALUS and ICAROUS.", // src: R-NV; owner
          "Grand Challenges, in teams of 5: I co-led the wildfire response project (SAAB) and led the ORB-SLAM module of a GPS-denied navigation stack (ONR).", // src: R-NV, R-TT
        ],
        metrics: [
          {
            value: "94%", // src: story.md §2, §5
            label: "Landing tire load cut",
            source: "Engineering Studio, 4 runs", // src: story.md
          },
          {
            value: "93%", // src: AE-draft p.11
            label: "Wrong AI explanations caught",
            source: "13 of 14, AE 8900", // src: AE-draft p.11
          },
        ],
      },
      {
        org: "Air France Industries",
        role: "Data Scientist & Engineer Intern",
        period: "May 2025 – Dec 2025", // src: R-NV
        place: "Paris, France",
        bullets: [
          "Controllers allocated carriers' transport costs by hand, 40 person-days a month. I automated it with explicit business rules first and machine learning (scikit-learn) only for the rows the rules couldn't resolve, because every allocation had to stay explainable.", // src: R-NV, R-TT; AF-sout s.6
          "Trained on 350K+ historical records covering €87M+ of operations. **F1 of 0.99** on the main target and 0.88 on the harder one.", // src: R-NV, R-TT; AF-report p.57
          "The Python pipeline and Streamlit dashboard run in **under 3 hours** a month, and saved about €100K in the first deployment.", // src: R-NV; AF-report p.61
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
          "Automated in Python the compliance analysis of safety-critical flight systems (ATA22 auto flight, ATA27 flight controls), which cut manual processing time by 40%.", // src: R-NV
          "Left the validation team reusable data-processing and traceability tools.", // src: R-NV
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
      "I wanted to work in aerospace from the start. What drew me to it was how so many complex systems, often from very different disciplines, manage to work together toward a single goal.",
      "I chose to start with computer science, at ENSEEIHT in Toulouse, and only then go on to aerospace engineering at Georgia Tech. I thought it was essential to understand and master computing before I could make full use of it in the other fields of engineering. Aerospace then gave me the other thing I was after, a systems approach: how components interact, what they depend on, what constrains them and how the whole behaves. I planned the two degrees as one path.",
      "What I enjoy most is a problem where the existing solutions fall short, or where I don't know the answer yet. I usually start by asking why the problem exists at all, so that I work on the cause and not only on the symptoms. When something works, I want to know why. The problems I like best are the ones that make me learn something new and revise what I thought I understood.",
      "I don't start from a technology and then look for a problem to justify it. I start from the problem, and then I look at which tools can actually help. AI is often one of them, because it shortens the time between an idea and a tested result. I learn faster and can try more directions. PilotEat was partly a way to find out how far that goes.",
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
    text: "I'm looking for a software, aerospace or R&D role starting in **February 2027**, and I can work in the US on OPT. If you're working on a hard problem, I'd be glad to talk about it.", // src: R-NV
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
    problem: "Problem",
    built: "What I built",
    result: "Result",
    keyNumbers: "Key numbers",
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
