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
      "Aerospace and software engineer (M.S. Georgia Tech, 4.0 GPA). Simulation, systems engineering and applied AI: each project's problem, numbers and limits.", // src: R-NV (GPA 4.0)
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
      "Two research projects at Georgia Tech, a cost-allocation tool for Air France Industries, a platform for restaurants and two team challenges. Each starts from its problem.",
    readMore: "Read more",
  },

  projects: [
    /* ======================================================== engineering-studio */
    {
      slug: "engineering-studio",
      title: "Engineering Studio",
      kicker: "Graduate research · Georgia Tech ASDL",
      tagline:
        "Exploring a design means simulating, changing a parameter and simulating again, with every decision traceable. I built a tool where the AI proposes, the engineer decides and plain code checks the requirements: on a stunt-car model, landing tire load fell **94%** in four runs.", // src: story.md §2, §5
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
          label: "Requirements, checked by code only",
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
        "Exploring a design means simulating, changing a parameter and simulating again, and each decision must be traceable. I built a loop where the AI proposes, the engineer decides and plain code checks the requirements. On a stunt-car model, landing tire load fell from **349.5 kN to 20.0 kN** in four runs.", // src: story.md §2, §3, §5; ES-deck s.1, s.13
      summary: {
        problem:
          "Parameters interact, so one fix can break another requirement, and every decision must be traceable to a person.", // src: story.md §3, §5; ES-deck s.1
        built:
          "The AI proposes one or two changes, the engineer decides, PyChrono simulates and plain code checks 9 requirements.", // src: story.md §2, §6; ES-deck s.5
        result:
          "Landing tire load down **94%** and requirements met up from 3 to 7 of 9. The final design still misses two.", // src: story.md §2, §5, §7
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
      ],
      heroMedia: { id: "es-clip-model" },
      parts: [
        {
          title: "The problem",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "A system is described in a model: its parts, their parameters and the requirements the design must meet, each with a limit (I use SysML v2). To check a design you simulate it, compare each result with its limit, change a parameter and run again, and since parameters interact, fixing one requirement can break another.", // src: story.md §3, §5
                "AI could speed this up, but engineering runs on traceability: you must say who made each decision, from what information and why. A language model can't explain why it chose a value and can be wrong while looking right, so no engineer can sign off on a design it declared compliant. Without AI, though, exploring takes simulation code and many connected tools, which isn't the engineer's job.",
              ],
            },
          ],
        },
        {
          title: "Idea and method",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "I split the work by who can answer for it. The AI writes the simulation code from the model, reads the results and proposes new values for one or two parameters. The engineer decides what runs, with which values and when to stop. PyChrono, an open-source physics engine, simulates the design and plain code compares each result with its limit, so the AI never says whether a requirement is met. Each run is saved with its values, result and decision, and every value points to its line in the model.", // src: ES-deck s.1, s.5, s.7, s.9, s.13
              ],
            },
            {
              type: "diagram",
              id: "es-loop",
              caption:
                "The AI proposes, the engineer decides what runs, code gives the verdict.",
            },
            {
              type: "list",
              items: [
                "At most 2 values change per run, so you can tell which change caused the result, and the same design always gives the same numbers, so anyone can re-run a verdict.", // src: story.md §0, §6
                "Local models run through Ollama, so engineering data can stay on site, and a hosted model is used only if the engineer picks it. Workflows run on LangGraph with a human approval gate before anything runs.", // src: README, R-NV
              ],
            },
            {
              type: "text",
              paragraphs: [
                "In an earlier test on a US vehicle safety regulation (49 CFR 571.126) with the same local model (Qwen2.5-Coder 7B), a guarded workflow read **27 of 27 parameters** correctly, each with a source quote. A direct prompt got 25, 27 and 25 right, twice returned yaw limits 100× too lax, and none of its 3 SysML files parsed (56 to 112 syntax errors each).", // src: RESULTS §4
              ],
            },
          ],
        },
        {
          title: "Test case and results",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "The test case is a roadster stunt car that climbs a half loop, holds upside down, leaves the loop, hovers on cold-gas thrusters and lands. Code measures nine requirements per run, such as airtime of at least 30 s, tire load at landing of at most 18 kN and tire deflection of at most 0.060 m.", // src: story.md §2, §5; ES-deck s.6
                "In run 1, with the model's values, 3 of 9 requirements are met. The car hovers until the tank empties at 13.8 s, falls 12.8 m and hits the ground at 15.7 m/s, giving a tire load of **349.5 kN against an 18 kN limit** (the loop itself peaks at 14.2 kN).", // src: story.md §2
              ],
            },
            {
              type: "figure",
              media: [
                {
                  id: "es-clip-baseline",
                  caption:
                    "Run 1: tank empty at 13.8 s, then a 12.8 m fall. 349.5 kN against 18 kN.", // src: story.md §2
                },
              ],
            },
            {
              type: "text",
              paragraphs: [
                "In the recorded session, the AI first proposed a bigger tank (0.6 → 1.5 m³) and a 50 kg gas reserve, and the engineer approved. The car gained 673 kg and stalled on the loop at 118°: only **1 of 9** requirements met, 7 unmeasurable.", // src: story.md §3
              ],
            },
            {
              type: "figure",
              media: [
                {
                  id: "es-clip-stall",
                  caption:
                    "Run 2: the 2,942 kg car stalls at 118°, drive force 12 kN.", // src: story.md §3
                },
              ],
            },
            {
              type: "text",
              paragraphs: [
                "The second proposal, also approved, restored the tank and stiffened the tires (280 → 350 kPa). It gave 3 of 9 again with 326.7 kN, because no gas was kept for the descent. The third proposal named that cause and asked for a 100 kg landing reserve, which the engineer changed to 90 kg. The car now lands on its thrusters at 2.2 m/s: tire load falls to **20.0 kN, 94% below run 1**, and 7 of 9 requirements are met.", // src: story.md §4, §5
              ],
            },
            {
              type: "chart",
              id: "es-tire-load",
              caption:
                "Peak tire load by run, against the 18 kN limit. Run 2 never landed.",
            },
            {
              type: "figure",
              media: [
                {
                  id: "es-clip-run4",
                  caption:
                    "Run 4: touchdown at 2.2 m/s, 20.0 kN.", // src: story.md §5
                },
              ],
            },
            {
              type: "figure",
              media: [
                {
                  id: "es-still-proposal",
                  caption:
                    "An AI proposal waiting for the engineer.",
                },
                {
                  id: "es-still-verification",
                  caption:
                    "Each requirement with its measured value, limit and verdict.",
                },
              ],
              layout: "grid",
            },
            {
              type: "demo",
              id: "design-loop",
              caption:
                "Step through the four runs.", // src: story.md §0
            },
          ],
        },
        {
          title: "What it means",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Airtime never passes: 7.02 s in run 1 and 4.19 s in run 4, against 30 s. A 30 s hover needs about 1,013 kg of gas against 209 kg in the model tank, and the reserve that fixes the landing ends the hover earlier. A bigger tank adds mass that needs more gas: at 1.5 m³ and 48 MPa it holds 603 kg, the 3,023 kg car stalls on the loop, and the gas would last about 13 s.", // src: story.md §1, §2, §5, §7
                "So the tool doesn't solve the stunt. It shows, with numbers anyone can re-run, that **30 s of airtime cannot be reached** within the allowed values. Changing the concept or the requirement is then a human decision.", // src: story.md §7; ES-deck s.12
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
                "The recorded demo replays proposals from an earlier local Gemma 4 12B session (23 Oct 2026) on an earlier vehicle model, and its run step is a timer showing stored results. The simulations, checks and verdicts are real.", // src: story.md §0, §8
                "No real AI model has yet completed the whole task end to end (building the simulation from the SysML model). Runs use a labeled scripted stand-in on real PyChrono, and earlier live Gemma attempts are on record, one of which failed acceptance.", // src: README
                "The final design still fails [[2 of 9 requirements]]: tire load is 2.0 kN over the limit and airtime is 25.8 s short.", // src: story.md §5
                "The engineer edited the AI's 100 kg to 90 kg. Both give 7 of 9, and the reason isn't recorded.", // src: story.md §5
                "One simulated vehicle model: the 94% describes it, not a real car.", // src: story.md §2
                "Near a limit, results depend on the time step: in the earlier regulation study the first failure moved by 18% between 2 ms and 1 ms steps, though the FAIL verdicts held.", // src: RESULTS §7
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
          "An AI proposes design changes, the engineer decides and code checks each requirement. On a stunt-car model, landing tire load fell 94% in four runs.", // src: story.md §5
      },
    },

    /* ========================================================== ai-rule-checking */
    {
      slug: "ai-rule-checking",
      title: "Checking AI explanations of simulation code",
      kicker: "AE 8900 special problem · Georgia Tech",
      tagline:
        "In a wildfire simulation some agents stopped making progress, and no document listed the rules behind them. I ran each AI explanation of the code against the original: **13 of 14** wrong ones were caught, one of them in NASA software.", // src: AE-draft p.11; AE-PD; AE-final s.5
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
        "Some agents in our wildfire simulation stopped making progress, and no document listed their rules. An AI can write each rule down from the code but can be wrong and still sound sure. I run each AI rule and the original code on the same inputs and compare their decisions, which caught **13 of 14 wrong rules** on three testbeds, with no false alarm.", // src: AE-PD; AE-final s.5, s.6; AE-draft p.11, AE-script s.27
      summary: {
        problem:
          "Simulation rules are spread across the code and rarely documented, and a wrong AI explanation sounds as sure as a right one.",
        built:
          "A test bench that runs each AI-written rule and the original code on the same input states and keeps every difference as a counterexample.",
        result:
          "**13 of 14** wrong rules caught (93%), no correct rule flagged. Near-threshold test states found errors with probability 0.90, random ones 0.64.", // src: AE-draft p.11, AE-ES
      },
      keyMetrics: [
        {
          value: "13 of 14", // src: AE-draft p.11
          label: "Wrong AI-written rules caught",
          source: "118 rules run, 3 testbeds", // src: AE-draft p.11
        },
        {
          value: "0.90 vs 0.64", // src: AE-ES
          label: "Error found at 1,000 states: near thresholds vs random",
          source: "Errors introduced on purpose (mutants)", // src: AE-ES, AE-script s.19
        },
        {
          value: "70% vs 14%", // src: AE-script s.25
          label: "Errors turning ≥ into >: near thresholds vs random",
          source: "Same mutants, 1,000 states", // src: AE-script s.25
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
                "In WAARDEN, a wildfire team project, we used COLOSSUS, an agent-based simulation where drones observe the fire and assets are sent to targets ranked by a commander logic. The drones helped (burned area was about 26% lower with six than with none), but some suppression agents stopped making progress and we couldn't tell why.", // src: AE-final s.4, s.5; AE-script s.5
                "Each agent follows rules hard-coded in the software, such as \"if the next cell is blocked, wait\", and none were documented. Finding a cause meant reading the code, finding the rule involved, then the rule it interacts with, and so on, which doesn't scale for this simulation or for any existing engineering software someone must understand before reusing it.", // src: AE-PD; AE-final s.6; AE-script s.6; AE-ES
                "An AI can read code and rebuild undocumented rules from it, with references to the source lines. But AI descriptions of code contain mistakes: in one published study, three models described the same 100 functions and made 28 to 55 incorrect statements, such as a dropped condition (the code moves an agent only if A and B hold, the AI says A is enough). I wanted to know how well running the AI's rule against the original code exposes such errors.", // src: AE-final s.7, s.8, s.9 (Bae et al., ACL 2026)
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
                "The AI writes each rule in a fixed format I call a Rule Card: conditions (WHEN), action (THEN) and the source lines it comes from. I treat it as a hypothesis: the original code and the card get the same input state and I compare their decisions. One state isn't enough, since a card can match in one state and fail in another, for example when the goal is exactly as far right as up and the card says > where the code says ≥. So I repeat the comparison over many valid states and keep every difference as a counterexample.", // src: AE-final s.10, s.11, s.12, s.13, s.29
              ],
            },
            {
              type: "diagram",
              id: "ae-method",
              caption:
                "Same input states for code and card. Any difference is saved as a counterexample.",
            },
            {
              type: "text",
              paragraphs: [
                "Two checks run first: the card may only use allowed facts and actions, and the lines it cites must exist. A test then returns a wrong decision, an uncovered case (the code uses the rule, the card says nothing) or no difference found.", // src: AE-final s.17
                "Three testbeds share one engine: a grid simulator where agents move to goals (7 rules), and the public C++ code of two NASA packages, DAIDALUS (when a drone is too close to other aircraft) and ICAROUS (an autonomy framework). C++ harnesses call the original functions, and the AI sees only the selected code, not the rule names. Qwen2.5-Coder 7B (local, through Ollama) and Claude Sonnet wrote the cards.", // src: AE-script s.18, s.21, s.22, s.23; AE-final s.18, s.21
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
                "I measured how many wrong rules the tests catch and whether they flag a correct one, and how well different test states expose errors. For the second, I broke correct cards on purpose, one small change each (≥ into >, the wrong variable, MOVE into HOLD), and counted how often random values, near-threshold values and every combination of a few values per input found the error.", // src: AE-final s.19, s.20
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
                "A pilot with two cards on the grid: the movement rule matched all 3,296 applicable decisions over 989 scenarios, while the conflict rule gave a wrong next position in **858 of 1,536 scenarios**. In 672 more, final positions matched but decisions differed, so comparing end positions alone would have missed them.", // src: AE-script s.16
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
                "At full scale, 129 extraction attempts gave 125 Rule Cards, 7 were refused by the checks and 118 were run. 14 were wrong and the tests **caught 13**, with no correct card flagged. On the grid, the local 7B model wrote each of the 7 rules three times: six cards were refused and all twelve wrong ones were challenged (ten by a wrong decision or position, two because the card gave no answer). Claude Sonnet's only two wrong cards were on DAIDALUS.", // src: AE-draft p.11, AE-script s.22, s.23, s.27, AE-ES
              ],
            },
            {
              type: "text",
              paragraphs: [
                "One DAIDALUS case shows why running beats reading. The code divides vertical separation by vertical speed and compares the result with 15 s, and for one input gets **15.000000000000002 s**, so there is no advisory. The AI rewrote the division as a multiplication, equal on paper, which lands on exactly 15 and issues one.", // src: AE-ES, AE-script s.24
              ],
            },
            {
              type: "text",
              paragraphs: [
                "Of 1,698 broken cards, 1,610 were exposed by at least one set of states. At 1,000 states per card, near-threshold states found the error with probability **0.90** and random states 0.64, and for errors turning ≥ into > it was 70% against 14%, since random states rarely land on an edge.", // src: AE-script s.19, s.25, AE-ES
              ],
            },
            {
              type: "chart",
              id: "ae-detection-curve",
              caption:
                "Chance of exposing an error by number of test states, for boundary, systematic and random selection.",
            },
            {
              type: "text",
              paragraphs: [
                "The advantage isn't universal: on the main ICAROUS rules, random states did better, **91% against 66%**. Most of those errors sit in one function whose input is a priority list written as a number, which threshold-based states rarely build, so the methods work best together.", // src: AE-script s.26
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
                "The tests cover single functions, not full flight scenarios.", // src: AE-ES
                "Bounded testing isn't formal verification: \"no difference found\" means the card wasn't refuted in the tested states, not that it is correct.",
                "The one wrong card the tests missed was a rounding error that appeared only once extra inputs were added.", // src: AE-script s.23
                "The comparison of selection methods uses errors I introduced, mostly a wrong variable, so it says little about other kinds.", // src: AE-script s.26
                "On the harder NASA functions, the AI often couldn't write a valid card.", // src: AE-script s.28
                "The workbench demo replays a recorded extraction, so no model is called live, and its pilot results hold only inside small declared test spaces.", // src: AE-demo
                "Next: cards for longer calculations (long formulas split into named steps), better test states that combine threshold-based and random values, and a return to the WAARDEN wildfire agents.", // src: AE-final s.28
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
          "Running each AI-written simulation rule against the original code caught 13 of 14 wrong ones on a grid simulator and NASA DAIDALUS and ICAROUS.", // src: AE-draft p.11
      },
    },

    /* ============================================================ air-france-ml */
    {
      slug: "air-france-ml",
      title: "Air France Industries: automating transport cost allocation",
      kicker: "Industry · Air France Industries, Paris",
      tagline:
        "Every month, controllers split carriers' transport costs between business units by hand, from ten file formats and unwritten rules. Explicit rules settle most rows and machine learning handles the rest, so 40 person-days of monthly work now run in **under 3 hours**.", // src: R-NV, R-TT; AF-sout s.4, s.10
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
        "Carriers send Air France Industries a monthly file of every shipment, and the transport costs must be charged to the business units that caused them. Internal audit needs every allocation explained, so I kept explicit rules for the cases they cover and sent only the remaining rows to two classifiers. The first deployment **saved about €100K** by catching duties and taxes a supplier had billed wrongly.", // src: AF-report p.7, p.8, p.61; AF-sout s.4, s.6; R-NV, R-TT
      summary: {
        problem:
          "Controllers split transport costs by hand: **40 person-days a month**, ten file formats, unwritten rules, and an audit that needs every decision explained.", // src: R-NV, R-TT; AF-sout s.4, s.6
        built:
          "Explicit business rules first, then two random forest classifiers for the unresolved rows, in a Python pipeline with a Streamlit dashboard.", // src: AF-sout s.8-s.14
        result:
          "Rules handle about 80% of rows, F1 is 0.99 and 0.88 on the two targets, and the first deployment saved about €100K.", // src: AF-sout s.10; AF-report p.57, p.61; R-NV, R-TT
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
          label: "F1 on the harder target, with many rare classes",
          source: "Held-out 20% of historical data", // src: R-TT; AF-report p.57
        },
      ],
      parts: [
        {
          title: "Context and idea",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Each month, every carrier sends an Excel file of its shipments. Controllers charged the transport costs to business units by hand, with filters, look-ups and a decision per line: about 4 days per carrier for 10 carriers. A first script covered two carriers with hand-coded rules, but each new rule meant editing code.", // src: AF-report p.7, p.11, p.61; AF-sout s.4
              ],
            },
            {
              type: "list",
              items: [
                "Ten carriers, ten file formats.", // src: AF-sout s.4
                "Business rules never written down.", // src: AF-sout s.4, s.5
                "Internal audit requires every allocation to be explained.", // src: AF-sout s.6
                "Users are controllers, not developers, so the tool had to run locally.", // src: AF-sout s.6
              ],
            },
            {
              type: "text",
              paragraphs: [
                "Rules alone always leave rows unresolved (a missing column, a badly formatted value, a new case), and a model alone is a black box that clashes with the audit. So each tool goes where it fits: a rule is exact and readable, and about 80% of the rows were of that kind, while for the rest a classifier learns the pattern in thousands of past decisions. Every line comes from a rule or a prediction, and you can see which.", // src: AF-report p.8, p.20, p.61; AF-sout s.10
              ],
            },
          ],
        },
        {
          title: "Method and checks",
          blocks: [
            {
              type: "diagram",
              id: "af-pipeline",
              caption:
                "Business rules first, two classifiers for the rest, a dashboard for the results.",
            },
            {
              type: "text",
              paragraphs: [
                "The pipeline brings the ten formats to one (columns, dates, amounts, currencies, consistency across carriers). Explicit rules then allocate about 80% of the rows, and ambiguous ones are marked undetermined instead of guessed.", // src: AF-sout s.9, s.10
                "Two RandomForestClassifier (scikit-learn), one per target, handle the rest, trained on 350K+ historical rows covering €87M+ of operations with a stratified 80/20 split. I compared linear models, single trees, ensembles and neural networks and kept random forests: they handle noise better than a single tree, run fast and stay interpretable. A Streamlit dashboard that ships with its own Python replaced the manual process.", // src: R-NV, R-TT; AF-report p.21, p.57; AF-sout s.14
                "I measured F1 on the held-out 20% and read the confusion matrices, checked that the models rely on variables that make business sense, and compared results with allocations the controllers had already validated.", // src: R-TT; AF-report p.61; AF-sout s.13
              ],
            },
          ],
        },
        {
          title: "Results",
          blocks: [
            {
              type: "chart",
              id: "af-before-after",
              caption:
                "Manual effort per month: 40 person-days before, under 3 hours after.", // src: R-NV, R-TT
            },
            {
              type: "text",
              paragraphs: [
                "The tool ran on all carriers over 18 months of data, close to €90M of allocated costs, and controllers now use it on their own. It caught duties and taxes a supplier had billed wrongly, which **saved about €100K**.", // src: AF-report p.61, p.64; AF-sout s.17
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
                "The F1 scores come from a split of historical data, not a live comparison, and the harder target, with many rare classes, is the part to watch.", // src: R-TT; AF-report p.57
                "The models depend on the quality of past allocations.", // src: AF-sout s.16
                "Reading and writing Excel files takes most of the run time, more than the predictions.", // src: AF-report p.60; AF-sout s.15
                "The €100K was saved once, in the first deployment, and is not a yearly figure.", // src: AF-report p.61; R-TT
                "Planned: retraining from the interface, a quality score for incoming files and deployment on an internal server.", // src: AF-sout s.16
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
          "Explicit business rules first, two classifiers for the rest. 40 person-days of monthly manual work now run in under 3 hours, saving about €100K.", // src: R-NV, R-TT; AF-report p.61
      },
    },

    /* ================================================================= piloteat */
    {
      slug: "piloteat",
      title: "PilotEat: each restaurant's own site, with the whole system behind it",
      kicker: "Full-stack project · live at piloteat.com",
      tagline:
        "A restaurant usually has a showcase site and a separate ordering site, and neither brings customers back like a chain's system does. PilotEat gives each restaurant its own site with ordering, kitchen and loyalty behind it, and a restaurant uses it today, covered by **740 unit and 85 end-to-end tests**.", // src: R-NV; PE-site; owner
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
        "Most restaurants have a showcase site and, separately, an ordering site, and neither brings customers back the way a chain's connected system does. I started PilotEat to answer that, and to test how far AI could speed up my own learning and development. It is live at piloteat.com and a real restaurant uses it.", // src: R-NV; PE-site; owner
      summary: {
        problem:
          "Restaurants juggle a showcase site and a separate ordering site, and neither supports loyalty or the customer journey.",
        built:
          "One platform with a mobile site per restaurant, ordering, a kitchen screen, loyalty and a back office.", // src: R-NV; PE-site
        result:
          "Live at piloteat.com and used by a restaurant, with **740 unit and 85 end-to-end tests**.", // src: R-NV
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
          title: "The idea",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "The idea is a site of the restaurant's own with the whole system behind it, so it keeps its identity and gets a chain's tools. The goal covers the kitchen, loyalty and menu building, then promotions, campaigns, analytics and AI-assisted suggestions. Those last four are still goals, and I don't count them as shipped.", // src: PE-site (checked 2026-12-08)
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
                "A mobile site per restaurant, with dishes, prices and hours it edits itself, and printable QR codes.", // src: PE-site (Your site)
                "Ordering with no customer account, payment on collection and collection time slots. Card payment through Stripe and table reservations come with the Premium plan.", // src: PE-site (Kitchen)
                "A kitchen screen: new orders ring, staff accept them and mark them ready in one tap (updating the customer's tracking), and a sold-out dish leaves the menu in one tap.", // src: PE-site (Kitchen)
                "Loyalty: points on every order, rewards such as a free dish, and a view of who comes back and who has stopped.", // src: PE-site (Loyalty)
                "A back office on phone or computer: daily overview, menu, QR codes, orders, customers, loyalty and sales.", // src: PE-site (Manager)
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
                "Multi-tenant: one platform serves many restaurants, each seeing only its own data.",
                "Access control is enforced on the server: three roles (cook, manager, owner) in a strict hierarchy, and three sign-in contexts (customers, the kitchen with a PIN, staff with PKCE-based account recovery).", // src: R-NV, R-SE
                "Real-time order tracking between the customer's phone and the kitchen.", // src: R-NV
                "Angular and TypeScript front end, Supabase (PostgreSQL with row-level security) backend, Docker locally.", // src: R-NV, R-SE
              ],
            },
            {
              type: "text",
              paragraphs: [
                "A broken order flow during service means lost orders, so 740 unit tests and 85 end-to-end tests cover the code, the latter running whole journeys from order to kitchen. Test runs can't reach production or the network, so no test touches real data.", // src: R-NV, R-SE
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
                "I used AI throughout the build to learn and develop faster, partly to find out how far it could take me toward a real product that answers real needs. This is separate from the AI suggestions among the product goals.", // src: owner
              ],
            },
          ],
        },
        {
          title: "Results and limits",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "The platform is live and a restaurant uses it today. The public demo shows four steps: the customer orders on a phone, the kitchen accepts on a tablet, marks it ready and hands it over.", // src: PE-site (/en/demo)
              ],
            },
            {
              type: "list",
              items: [
                "One live restaurant uses it, and I make no claim at larger scale.",
                "The test counts show what is covered, not that there are no bugs.", // src: R-NV
                "Promotions, campaigns and AI suggestions aren't on the public pages, so I give no details or numbers for them.", // src: PE-site (checked 2026-12-08)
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
          "PilotEat gives each restaurant its own site with ordering, a kitchen screen, loyalty and a back office. Live at piloteat.com, 825 automated tests.", // src: R-NV (740 + 85); PE-site
      },
    },

    /* ========================================================= grand-challenges */
    {
      slug: "grand-challenges",
      title: "ASDL Grand Challenges: wildfire response and GPS-denied navigation",
      kicker: "Team research · Georgia Tech ASDL",
      tagline:
        "Fighting a wildfire means deciding on a picture of the fire that is always late. In a team of five we asked in simulation whether drone observation helps, over **2,592 runs**, and in a second team of five I led the visual-odometry module of a boat that navigates without GPS.", // src: R-NV, R-TT, EAB p.20, p.43-44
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
        "Wildfire commanders must send assets while the fire is still spreading and only partly seen. Our team of five (SAAB) asked in simulation whether drone observation and the asset mix change the outcome, with **2,592 runs**. In a second team of five (ONR), I led the visual-odometry module of a ROS2 stack for a boat without GPS.", // src: R-NV, R-TT, EAB p.21, p.43-44, p.50-54
      summary: {
        problem:
          "Firefighting resources are sent based on a fire that spreads unpredictably and is only partly observed. A second team asked how a boat can navigate without GPS.",
        built:
          "A COLOSSUS wildfire simulation extended with drone observation and a 2,592-run experiment, plus an ORB-SLAM module in a ROS2 stack.", // src: R-NV, R-TT
        result:
          "With six drones, burned area was about **26% lower** than with none, and the asset mix mattered strongly. The navigation module was validated in Gazebo.", // src: AE-final s.5 (from EAB p.50); EAB p.54; R-TT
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
          value: "868.56 ha", // src: EAB p.41
          label: "Real fire used as the case study",
          source: "Perdiguera, Spain, July 2019", // src: EAB p.41
        },
      ],
      heroMedia: { id: "gc-waarden-1" },
      parts: [
        {
          title: "Context and question",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Wildfires are costly: the 2018 California fires alone caused an estimated $148.5 billion in losses, and the response depends on knowing where the fire is, how big it is and how fast it spreads. WAARDEN, sponsored by SAAB, asked us to build and simulate a framework for detecting wildfires and deploying firefighting assets under that uncertainty.", // src: EAB p.3, p.6; AE-final s.2
                "The bottleneck is information: satellites update slowly, aircraft see a narrow area in risky conditions and ground units are slow and exposed, so commanders' picture lags the fire. Drones could watch continuously at low risk and cost, but whether that helps, compared with sending more assets, can't be tested on real fires. We asked what impact drone observation and the number and type of assets have on suppression performance.", // src: EAB p.20, p.21, p.22, p.46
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
                "Both projects were team projects of five people, with ASDL advisors. The experiment design and the results below belong to the whole team.", // src: R-NV, R-TT
              ],
            },
            {
              type: "list",
              items: [
                "Wildfire: I co-led the team, added drone observation to COLOSSUS, wrote the logic that assigns resources under uncertainty, and was one of the two presenters to ASDL's External Advisory Board.", // src: R-NV, R-TT
                "Navigation: I led the ORB-SLAM module and integrated the LiDAR and camera perception and the sensor fusion.", // src: R-NV, R-TT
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
                "We chose COLOSSUS, an agent-based toolkit whose fire model reacts to wind and terrain, as the best compromise between realism, agent flexibility, ease of implementation and dynamic simulation. The reference case is the Perdiguera fire in Spain in July 2019 (three days, 868.56 hectares).", // src: EAB p.33, p.35, p.41
                "The experiment crosses 2 observation tactics with 81 team configurations (3 sizes for each of 4 asset types: helicopters, amphibious aircraft, fire squads, bulldozers), giving 162 alternatives, each under 16 wind configurations (4 speeds × 4 directions): **162 × 16 = 2,592 runs**. Each run records burned area, operating and acquisition cost, mission time and CO₂ emissions.", // src: EAB p.40-44, p.47
              ],
            },
            {
              type: "chart",
              id: "gc-doe",
              caption:
                "2 tactics × 81 team configurations × 16 wind configurations = 2,592 runs.", // src: EAB p.43-44
            },
          ],
        },
        {
          title: "Results",
          blocks: [
            {
              type: "list",
              items: [
                "Drone observation **improves suppression overall**: with six drones, mean burned area was about 26% lower than with none, larger fires raise the need, and operating cost drops consistently.", // src: EAB p.50, p.51; AE-final s.5
                "The asset mix has a **strong effect on burned area**, so choosing it well reduces damage.", // src: EAB p.54
                "The two observation tactics gave similar burned area across wind direction, speed and fire size.", // src: EAB p.52
                "The best team isn't always the right one because it can cost too much, so our dashboard ranks teams for a planner to weigh burned area against cost.", // src: EAB p.56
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
                "The second challenge, sponsored by ONR, was navigation for an autonomous boat without GPS. I led the ORB-SLAM module, which estimates the boat's motion from camera images, inside a ROS2 stack with LiDAR and camera perception and sensor fusion. It was validated in Gazebo simulation and presented to the same advisory board.", // src: R-NV, R-TT
              ],
            },
            {
              type: "diagram",
              id: "gc-onr-pipeline",
              caption:
                "ORB-SLAM gives a state estimate from the camera, which feeds ROS2 navigation in Gazebo.",
            },
          ],
        },
        {
          title: "Limits and next steps",
          blocks: [
            {
              type: "list",
              items: [
                "The results were presented as preliminary, on one reference fire. Only two observation tactics were tested, with similar results, so which is best stays open.", // src: EAB p.41, p.49, p.52
                "The model's drones have no battery limit yet. Next steps add battery limits, more tactics, night operations, other terrains, other assets and fires with several ignition points.", // src: EAB p.57
                "Apart from the 26%, which the team's slides state as a number, the findings come from charts, so I give them in words.", // src: AE-final s.5
                "Some suppression agents stopped making progress for reasons we couldn't see in the code, which became my AE 8900 project.", // src: AE-final s.5, s.6
                "The navigation work was validated in simulation only.", // src: R-NV, R-TT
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
          "Do drones watching a wildfire improve firefighting? A 2,592-run wildfire simulation, and an ORB-SLAM visual-odometry module for a boat without GPS.", // src: R-NV, R-TT
      },
    },
  ],

  also: {
    title: "Also built",
    items: [
      {
        title: "Bubblerob: EKF/SLAM localization",
        text: "A ROS2 mobile robot. An extended Kalman filter fuses odometry, IMU and LiDAR into one position estimate, and a scan-matching SLAM front end builds the map and recognizes places the robot has visited.", // src: R-TT
      },
      {
        title: "Regulation to simulation prototype",
        text: "My first test of the idea behind Engineering Studio: a local LLM reads a US vehicle safety regulation (49 CFR 571.126), two SysML v2 models are generated and validated, PyChrono simulates and code gives the verdicts. It read **27 of 27 parameters** correctly and completed 26 of 26 runs.", // src: RESULTS §2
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
          "Engineering Studio: I built a tool where an LLM proposes changes to a SysML v2 design, the engineer approves them and code checks requirements.", // src: R-NV
          "AE 8900: individual research on checking AI explanations of simulation code by running them against the original, on NASA DAIDALUS and ICAROUS.", // src: R-NV; owner
          "Grand Challenges, teams of 5: I co-led the wildfire response project (SAAB) and led the ORB-SLAM module of a GPS-denied navigation stack (ONR).", // src: R-NV, R-TT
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
          "Cost allocation took 40 person-days a month by hand. I automated it: business rules first, scikit-learn only for unresolved rows, so allocations stay explainable.", // src: R-NV, R-TT; AF-sout s.6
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
          "Automated in Python the compliance analysis of safety-critical flight systems (ATA22 auto flight, ATA27 flight controls), cutting manual processing time by 40%.", // src: R-NV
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
      "I chose to start with computer science, at ENSEEIHT in Toulouse, and only then go on to aerospace engineering at Georgia Tech. I wanted to master computing before applying it across engineering. Aerospace then gave me the other thing I was after, a systems approach: how components interact, what they depend on, what constrains them and how the whole behaves. I planned the two degrees as one path.",
      "What I enjoy most is a problem where existing solutions fall short, or where I don't know the answer yet. I start by asking why the problem exists, to reach the cause behind the symptoms, and when something works I want to know why. The best ones make me learn something new and revise what I thought I understood.",
      "I start from the problem, then look at which tools can help. AI is often one of them, because it shortens the time between an idea and a tested result, so I learn faster and try more directions. PilotEat was partly a way to find out how far that goes.",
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
