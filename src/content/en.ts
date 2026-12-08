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
 */

export const en = {
  meta: {
    title: "Anishan Sebanathan — AI tools engineers can trust",
    description:
      "Aerospace engineer (M.S. Georgia Tech, 4.0 GPA) building LLM agents for engineering tools, simulation and software testing. Case studies with numbers, sources and limits.", // src: R-NV (GPA 4.0)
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
    prompt: "What does Anishan build?",
    thinking: "Thinking…",
    questions: [
      { text: "Show me a working demo", href: "/work/engineering-studio#demo-design-loop" },
      { text: "What did he ship at Air France?", href: "/work/air-france-ml" },
      { text: "Is he available in 2027?", href: "#contact" },
    ],
    askLabel: "See the answer",
    headline: "I build AI tools engineers can **trust**.",
    subline: "LLM agents for engineering tools, simulation and software testing.",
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
      label: "Landing tire load cut over 4 runs",
      source: "Engineering Studio, Roadster model: 349.5 kN → 20.0 kN", // src: story.md §2, §5
    },
    {
      value: "93%", // src: AE-draft p.11, AE-script s.27 (13 of 14)
      label: "Wrong AI explanations caught, with 0 false alarms", // src: AE-script s.27
      source: "13 of 14 wrong Rule Cards, AE 8900 study", // src: AE-draft p.11
    },
    {
      value: "€100K", // src: R-NV, R-TT
      label: "Saved in the first deployment",
      source: "Air France Industries, 2025",
    },
    {
      value: "40 days → 3 h", // src: R-NV, R-TT
      label: "Monthly manual work automated",
      source: "40 person-days per month → under 3 hours, Air France Industries", // src: R-NV, R-TT
    },
  ],

  work: {
    eyebrow: "Selected work",
    title: "Five projects, each with its numbers",
    intro:
      "Research on AI that works with engineering models, and an industry system that **saved €100K**. Each case study reads like a short paper: problem, method, results, limits.", // src: R-NV (€100K)
    readMore: "Read the case study",
  },

  projects: [
    /* ======================================================== engineering-studio */
    {
      slug: "engineering-studio",
      title: "Engineering Studio",
      kicker: "Graduate research · Georgia Tech ASDL",
      tagline:
        "An LLM proposes design changes from a SysML v2 model, an engineer approves, physics code runs, and [[plain code gives the verdict]]. On a stunt car, landing tire load fell by **94%** in four runs.", // src: story.md §2, §5
      size: "large",
      steps: ["Reading the SysML model…", "Running the simulation…", "Tire load −94%"], // src: story.md §2, §5
      cover: { kind: "media", media: { id: "es-clip-baseline" } },
      cardMetrics: [
        {
          value: "−94%", // src: story.md §2, §5
          label: "Landing tire load",
          source: "349.5 kN → 20.0 kN, limit 18 kN", // src: story.md §2, §5
        },
        {
          value: "9", // src: story.md §2 (9 requirements)
          label: "Requirements, all checked by code, not by the AI",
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
        "An AI that suggests engineering design changes is only useful if an engineer can check it. Here an LLM reads a SysML v2 model and proposes changes. A named engineer approves each run, PyChrono simulates the physics, and [[plain code, not the AI]], rules each requirement met or not met. On a stunt-car model, landing tire load fell from **349.5 kN to 20.0 kN** in four runs, and the loop showed why 30 s of airtime is out of reach.", // src: story.md §2, §5, §7
      summary: {
        problem:
          "An AI can suggest design changes, but nobody should accept its word that a requirement is met.",
        built:
          "A loop where the AI proposes, an engineer approves, PyChrono simulates and [[code checks 9 requirements]], with every value traced to its line in the model.", // src: story.md §2
        result:
          "Tire load at landing down **94%** (349.5 → 20.0 kN). Requirements met: **3 of 9 → 7 of 9**. The final design still misses two.", // src: story.md §2, §5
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
          label: "Direct prompts that gave valid SysML (56–112 syntax errors each)", // src: RESULTS §4
          source: "Earlier test on a US safety regulation, same local model", // src: RESULTS §4
        },
      ],
      heroMedia: { id: "es-clip-model" },
      parts: [
        {
          title: "Problem",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Engineers describe a system and its requirements in a SysML v2 model. Checking a design against them means running simulations and reading the results by hand. An LLM could speed up that loop. But a language model can be wrong, and [[it must not decide that a requirement is met]].",
                "The test case is a roadster stunt car. It climbs a half loop, holds upside down, leaves the loop, hovers on cold-gas thrusters and lands. [[Nine requirements]] are checked, such as airtime of at least 30 s, tire load at landing of at most 18 kN and tire deflection of at most 0.060 m.", // src: story.md §2, §5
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
                "The loop goes round in steps. The AI reads the model and, after each run, proposes a change to a value. [[A named engineer approves, edits or rejects it]]. PyChrono runs the physics. Plain code measures each requirement and says met or not met. Every run, value and decision is traced to who made it and to its line in the model.",
              ],
            },
            {
              type: "diagram",
              id: "es-loop",
              caption:
                "The design loop. The AI proposes, the engineer decides what runs, and code, not the AI, gives the verdict.",
            },
            {
              type: "list",
              items: [
                "**At most 2 values** change in one run. The platform refuses more.", // src: story.md §6
                "Verdicts come from [[deterministic code]]. The AI explains failures and proposes changes. It does not rule on requirements.",
                "Local models run through Ollama, so [[engineering data can stay on site]]. A hosted model is possible only if the engineer picks it.", // src: README, R-NV
                "Workflows run on LangGraph with [[human approval gates]].", // src: README
              ],
            },
            {
              type: "text",
              paragraphs: [
                "Why these guardrails: an earlier test on a US safety regulation (49 CFR 571.126), with the same local model (Qwen2.5-Coder 7B) and the same text. The guarded workflow read **27 of 27 parameters** correctly, each with a quote from the source. A direct prompt got 25, 27 and 25 right in three tries, and twice returned yaw limits [[100× too lax]]. [[None of its 3 SysML files parsed]], with 56 to 112 syntax errors each.", // src: RESULTS §4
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
                "In the recorded session, the AI proposed a bigger tank (0.6 → 1.5 m³) and a 50 kg gas reserve. The engineer approved. The car became 673 kg heavier and [[stalled on the loop at 118°]]. Only **1 of 9** requirements was met, and 7 could not be measured.", // src: story.md §3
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
                "The second proposal went back to the original tank and added stiffer tires (280 → 350 kPa). The engineer approved. The result was 3 of 9 again, with a tire load of [[326.7 kN]], because the cause was untouched: **no gas was kept for the descent**.", // src: story.md §4
                "The third recorded proposal named that cause: a landing reserve of 100 kg. The engineer changed it to 90 kg and approved. The car now descends on its thrusters and touches down at 2.2 m/s. Tire load falls to **20.0 kN, 94% below run 1**. [[Seven of 9]] requirements are met.", // src: story.md §5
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
                    "From another session of the tool: an AI proposal waiting for the engineer, with the change, the AI's reason, and the decision that is left to a person.",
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
          title: "What the loop found",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "[[Airtime never passes]]. It is 7.02 s in run 1 and 4.19 s in run 4, against 30 s. The reserve that fixes the landing ends the hover early.", // src: story.md §2, §5
                "The cause is the mass of gas. A 30 s hover needs **about 1,013 kg of gas** and the model tank holds [[209 kg]]. A bigger tank makes the car heavier, so it needs even more gas. At 1.5 m³ and 48 MPa the tank holds 603 kg, the 3,023 kg car stalls on the loop, and the gas would support about 13 s of hover.", // src: story.md §1, §7
                "So the tool does not solve the stunt. It shows, with traced numbers, that **30 s of airtime cannot be reached** within the allowed values, and why.", // src: story.md §7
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
                "No real AI model has completed the whole task end to end yet (building the simulation from the SysML model). End-to-end runs so far use a labelled scripted stand-in on real PyChrono. Earlier live attempts with Gemma are on record, including one that failed acceptance.", // src: README
                "The final design still fails [[2 of 9 requirements]]: tire load is 2.0 kN over the limit and airtime is 25.8 s short.", // src: story.md §5
                "The AI proposed 100 kg and the engineer edited it to 90 kg. Both give 7 of 9. The reason for 90 kg is not recorded.", // src: story.md §5
                "One simulated vehicle model. The 94% describes this model, [[not a real car]].", // src: story.md §2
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
        title: "Engineering Studio: an AI design loop with deterministic checks | Anishan Sebanathan",
        description:
          "An LLM proposes changes to a SysML v2 model, an engineer approves, PyChrono simulates, code gives the verdict. Landing tire load down 94% in four runs.", // src: story.md §5
      },
    },

    /* ========================================================== ai-rule-checking */
    {
      slug: "ai-rule-checking",
      title: "Checking AI explanations of simulation code",
      kicker: "AE 8900 special problem · Georgia Tech",
      tagline:
        "An LLM can turn code into a rule and get it wrong. Running each rule against the original code caught **13 of 14** wrong ones, including a rounding change in [[NASA collision-avoidance software]].", // src: AE-draft p.11
      size: "large",
      steps: ["Writing Rule Cards…", "Testing them against the code…", "13 of 14 wrong ones caught"], // src: AE-draft p.11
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
          source: "No correct card flagged", // src: AE-script s.27
        },
      ],
      meta: {
        role: "Researcher. Designed the method, the tests and the workbench.",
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
        "An LLM can read simulation code and write its decision rule as a structured Rule Card. The card may still be wrong: a missed condition, a changed calculation. This study runs the card and the original code on the same inputs and compares their decisions. On a grid simulator and two NASA aircraft-software packages, it caught **13 of 14 wrong cards** and [[flagged no correct one]].", // src: AE-draft p.11, AE-script s.27
      summary: {
        problem:
          "An LLM's explanation of code reads just as confidently when it is wrong. Engineers need a way to tell.",
        built:
          "A method that tests each AI-written rule against the original code on the same input states, and [[keeps every difference as a counterexample]].",
        result:
          "**13 of 14** wrong rules caught (93%) and no correct rule flagged. Boundary-focused test states found errors with probability [[0.90 against 0.64]] for random ones, at 1,000 states.", // src: AE-draft p.11, AE-ES
      },
      keyMetrics: [
        {
          value: "13 of 14", // src: AE-draft p.11
          label: "Wrong Rule Cards caught",
          source: "118 cards tested by execution, 3 testbeds", // src: AE-draft p.11
        },
        {
          value: "129 → 118", // src: AE-draft p.11
          label: "Extraction attempts → cards tested",
          source: "125 cards produced, 7 refused before execution", // src: AE-draft p.11
        },
        {
          value: "0.90 vs 0.64", // src: AE-ES
          label: "Chance to find an error at 1,000 test states: boundary vs random",
          source: "Errors introduced on purpose (mutants)", // src: AE-ES, AE-script s.19
        },
        {
          value: "70% vs 14%", // src: AE-script s.25
          label: "Errors that turn ≥ into >: boundary vs random",
          source: "Same mutant set, 1,000 states", // src: AE-script s.25
        },
      ],
      heroMedia: { id: "ae-demo" },
      parts: [
        {
          title: "Problem",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Simulation software hides its decision rules in code. An engineer who wants to reuse that code must first understand it. An LLM can read a function and write its rule in a structured form, called a Rule Card. But it can miss a condition, misread an operator or change the order of a calculation. [[A wrong card reads as confidently as a right one.]]",
                "The question came from a wildfire simulation I worked on: some agents stopped making progress, and the reason sat in rules spread across the code.", // src: AE-script s.5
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
                "Both sides get the same input state. The original function gives its decision. The Rule Card gives its predicted decision. [[Any difference is kept as a counterexample]] for an engineer to review. Before any test runs, a card must pass two checks: it uses only allowed facts and actions, and the source lines it cites really exist.",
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
                "Three testbeds share one engine, with one small adapter each. The first is a grid simulator where agents move to goals, with 7 rules. The other two are NASA packages in C++: DAIDALUS, which decides when a drone is too close to other aircraft, and ICAROUS, an autonomy framework. C++ harnesses call the original functions, so [[the reference is the real code]]. Two models wrote the cards: Qwen2.5-Coder 7B, run locally through Ollama, and Claude Sonnet.", // src: AE-script s.18, s.21, s.22, s.23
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
          title: "Results",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "A first pilot used two cards on the grid. The movement rule matched all 3,296 applicable simulator decisions over 989 scenarios. The conflict rule gave a wrong next position in **858 of 1,536 scenarios**. In [[672 more]], final positions matched but the decisions differed, so comparing end positions alone would have missed them.", // src: AE-script s.16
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
                "At full scale, 129 extraction attempts gave 125 Rule Cards. 7 were refused by the structural checks, so 118 were tested by execution. 14 were wrong and the tests **caught 13 of them**. [[No correct card was flagged]].", // src: AE-draft p.11, AE-script s.23, s.27
                "On the grid, the local 7B model wrote each of 7 rules three times. Six cards were refused before execution. Twelve were wrong, and [[all twelve were challenged]]: ten with a wrong decision or position, two because the card gave no answer where the code used the rule. Claude Sonnet made far fewer mistakes. Its only two wrong cards were on DAIDALUS.", // src: AE-script s.22, s.23, AE-ES
              ],
            },
            {
              type: "text",
              paragraphs: [
                "One DAIDALUS case shows why running beats reading. The original code divides vertical separation by vertical speed and compares the time with 15 s. For one input it computes **15.000000000000002 s**, just above the limit, so there is no resolution advisory. The AI rewrote the division as a multiplication, which is equal on paper. Its rule lands on exactly 15 and issues an advisory. [[The formula looked right and the decision was different.]]", // src: AE-ES, AE-script s.24
              ],
            },
            {
              type: "text",
              paragraphs: [
                "How test states are chosen matters. To compare methods, I broke correct cards on purpose: 1,698 mutants, 1,610 of them exposed by at least one set of states. With 1,000 states per card, boundary-focused sampling found the error with probability **0.90** and random sampling 0.64. For errors that turn \"greater or equal\" into \"greater\", it was [[70% against 14%]], because random states rarely land exactly on an edge.", // src: AE-script s.19, s.25, AE-ES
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
                "The advantage is not universal. On the main ICAROUS rules random sampling won, **91% against 66%**. Most of those errors sit in one function whose input is a priority list written as a number. Boundary states rarely build a real list. In practice the two methods work best together.", // src: AE-script s.26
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
                "The tests cover single functions, not full flight scenarios.",
                "[[Bounded testing is not formal verification]]. \"No difference found\" means the card was not refuted in the tested states. It does not prove the card correct.",
                "The one wrong card the tests missed was a rounding error that only appeared once extra inputs were added.", // src: AE-script s.23
                "The comparison of test-selection methods uses errors I introduced, and most use a wrong variable. It says little about other kinds of error.", // src: AE-script s.26
                "On the harder NASA functions the AI often could not write a valid card. Splitting long formulas into named steps is the next step.", // src: AE-script s.28
                "The workbench demo replays a recorded extraction, so no model is called live. Its pilot results hold only inside small declared test spaces.", // src: AE-demo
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
          "Running AI-written rules against the original code caught 13 of 14 wrong ones on a grid simulator and NASA DAIDALUS and ICAROUS, with no false alarms.", // src: AE-draft p.11
      },
    },

    /* ============================================================ air-france-ml */
    {
      slug: "air-france-ml",
      title: "Air France Industries: cost allocation with rules plus machine learning",
      kicker: "Industry · Air France Industries, Paris",
      tagline:
        "Business rules left many cost-allocation rows unresolved. Two classifiers and a dashboard replaced [[40 person-days]] of monthly manual work and saved **€100K** in the first deployment.", // src: R-NV, R-TT
      size: "medium",
      steps: ["Applying business rules…", "Classifying unresolved rows…", "€100K saved"], // src: R-NV, R-TT
      cover: { kind: "chart", id: "af-before-after" },
      cardMetrics: [
        {
          value: "€100K", // src: R-NV, R-TT
          label: "Saved in the first deployment",
        },
        {
          value: "40 days → 3 h", // src: R-NV, R-TT
          label: "Monthly manual work",
          source: "40 person-days per month → under 3 hours", // src: R-NV, R-TT
        },
      ],
      meta: {
        role: "Data Scientist & Engineer Intern",
        period: "May 2025 – Dec 2025", // src: R-NV
        stack: ["Python", "scikit-learn", "pandas", "Streamlit"], // src: R-NV, R-TT
      },
      abstract:
        "Hand-coded business rules could not resolve part of the cost-allocation data, and people filled the gap by hand for 40 person-days each month. A hybrid system keeps the rules and sends only the unresolved rows to two classifiers, with a dashboard on top. It runs in [[under 3 hours]] and saved **€100K** in the first deployment.", // src: R-NV, R-TT
      summary: {
        problem:
          "Business rules left some cost-allocation rows unresolved. A manual process of **40 person-days per month** covered them.", // src: R-NV, R-TT
        built:
          "A Python pipeline: [[rules first]], then two random forest classifiers for the unresolved rows, then a Streamlit dashboard.",
        result:
          "**F1 of 0.99** on the main target and 0.88 on a rare class. The monthly run takes under 3 hours. **€100K saved** in the first deployment.", // src: R-TT
      },
      keyMetrics: [
        {
          value: "€100K", // src: R-NV, R-TT
          label: "Saved",
          source: "First deployment phase", // src: R-TT
        },
        {
          value: "40 days → 3 h", // src: R-NV, R-TT
          label: "Manual effort per month",
          source: "About 99% less", // src: R-TT
        },
        {
          value: "0.99", // src: R-TT
          label: "F1 on the primary target",
          source: "Held-out 20% of historical data", // src: R-TT
        },
        {
          value: "0.88", // src: R-TT
          label: "F1 on a rare class",
          source: "Held-out 20% of historical data", // src: R-TT
        },
      ],
      parts: [
        {
          title: "Problem",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Cost-allocation labels were assigned by business rules written by hand. The rules could not resolve every row. A manual process of [[40 person-days per month]] handled the rest.", // src: R-NV, R-TT
                "The history was large: **350K+ rows** covering **€87M+** of operations. That is enough data to learn from, if the system stays within what the rules already do well.", // src: R-NV, R-TT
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
                "The rules stay in charge where they work. [[Only unresolved rows reach the models]]. Two independent RandomForestClassifier models (scikit-learn) do text classification on the cost-allocation labels. They were trained on the 350K+ historical rows with a stratified 80/20 split. A Streamlit dashboard replaced the manual process.", // src: R-TT
                "Checks used confusion matrices and a feature-importance analysis, read against the controllers' business logic.", // src: R-TT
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
                  value: "0.99", // src: R-TT
                  label: "F1, primary target",
                },
                {
                  value: "0.88", // src: R-TT
                  label: "F1, rare class",
                },
                {
                  value: "< 3 h", // src: R-NV, R-TT
                  label: "Monthly run, was 40 person-days", // src: R-NV, R-TT
                },
                {
                  value: "€100K", // src: R-NV, R-TT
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
          ],
        },
        {
          title: "Limits",
          blocks: [
            {
              type: "list",
              items: [
                "The F1 scores come from a split of historical data. They are not a live comparison.", // src: R-TT
                "The rare class scores lower ([[0.88 against 0.99]]), so it is the part to watch.", // src: R-TT
                "The €100K covers the [[initial deployment phase only]].", // src: R-TT
                "This page shows no company data, only totals.",
              ],
            },
          ],
        },
      ],
      links: [],
      seo: {
        title: "Air France Industries: rules plus ML for cost allocation | Anishan Sebanathan",
        description:
          "A hybrid rules and machine learning pipeline with a dashboard replaced 40 person-days of monthly manual work and saved €100K in the first deployment.", // src: R-NV, R-TT
      },
    },

    /* ================================================================= piloteat */
    {
      slug: "piloteat",
      title: "PilotEat: a multi-tenant SaaS for restaurants",
      kicker: "Full-stack project · live at piloteat.com",
      tagline:
        "A web platform that a live restaurant uses today, with real-time order tracking and server-side access control, covered by **740 unit and 85 end-to-end tests**.", // src: R-NV
      size: "medium",
      steps: ["Checking server-side access…", "Running the test suites…", "740 unit · 85 E2E tests"], // src: R-NV
      cover: { kind: "media", media: { id: "pe-desktop" } },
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
        stack: ["Angular", "TypeScript", "PostgreSQL", "Docker"], // src: R-NV
      },
      abstract:
        "PilotEat is a multi-tenant web platform for restaurants. It is [[live at piloteat.com]] and used by a real restaurant. Access control is enforced on the server, orders are tracked in real time, and the code is covered by **740 unit tests and 85 end-to-end tests**.", // src: R-NV
      summary: {
        problem:
          "A restaurant needs one place to take orders and follow them live. Several restaurants should be able to share one platform without seeing each other's data.",
        built:
          "A full-stack platform in Angular and TypeScript with a PostgreSQL database, packaged with Docker.", // src: R-NV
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
          title: "Problem",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "A restaurant needs to take orders and follow each one while it moves through the kitchen. A platform shared by several restaurants adds a second need: [[each restaurant must see only its own data]].",
              ],
            },
          ],
        },
        {
          title: "Method",
          blocks: [
            {
              type: "list",
              items: [
                "Multi-tenant design: one platform, many restaurants.",
                "Access control [[enforced on the server]], not only in the browser.",
                "Real-time order tracking.",
                "Angular and TypeScript front end, PostgreSQL database, Docker for packaging.", // src: R-NV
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
                "The platform is live at piloteat.com and used by a live restaurant. It is covered by **740 unit tests and 85 end-to-end tests**.", // src: R-NV
              ],
            },
            {
              type: "figure",
              media: [
                { id: "pe-desktop", caption: "piloteat.com on a desktop screen." },
                { id: "pe-mobile", caption: "The same site on a phone." },
              ],
              layout: "grid",
            },
          ],
        },
        {
          title: "Limits",
          blocks: [
            {
              type: "list",
              items: [
                "One live restaurant uses it. This page makes no claim about results at larger scale.",
                "The test counts show how much is covered by tests, not that the platform has no bugs.", // src: R-NV
              ],
            },
          ],
        },
      ],
      links: [{ label: "Visit piloteat.com", href: "https://piloteat.com" }],
      seo: {
        title: "PilotEat: multi-tenant restaurant SaaS | Anishan Sebanathan",
        description:
          "A full-stack multi-tenant platform for restaurants, live at piloteat.com, with server-side access control, real-time order tracking and 825 automated tests.", // src: R-NV (740 + 85)
      },
    },

    /* ========================================================= grand-challenges */
    {
      slug: "grand-challenges",
      title: "ASDL Grand Challenges: wildfire response and GPS-denied navigation",
      kicker: "Team research · Georgia Tech ASDL",
      tagline:
        "Two team projects with five people each: a **2,592-run** study of drones and firefighting teams in a wildfire simulation, and a visual-odometry module for an autonomous boat.", // src: R-NV, R-TT, EAB p.43-44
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
        role: "Wildfire: co-led the team, built UAV observation, presented to the advisory board. Navigation: led the ORB-SLAM module.", // src: R-NV, R-TT
        period: "2026", // src: R-TT
        team: "5 people per project. Advisors: Prof. Dimitri Mavris, Dr. Michael Balchanos", // src: R-TT
        stack: ["Python", "COLOSSUS", "ROS2", "Gazebo", "ORB-SLAM", "LiDAR and cameras"], // src: R-NV, R-TT
      },
      abstract:
        "Wildfire response: how do drone observation and the mix of firefighting assets change suppression in a simulated fire? A designed experiment of **2,592 runs** gave answers. Navigation: a visual-odometry module in a ROS2 boat stack, tested in Gazebo. Both were presented to the lab's [[External Advisory Board]].", // src: R-NV, R-TT, EAB p.43-44
      summary: {
        problem:
          "Fire spread is uncertain, and so is where and when to send firefighting resources. A second team asked how a boat navigates without GPS.",
        built:
          "A COLOSSUS wildfire simulation extended with UAV observation and a **2,592-run** experiment. A ROS2 navigation stack with an ORB-SLAM visual-odometry module.", // src: R-NV, R-TT
        result:
          "Drone observation **improved suppression and lowered operating cost**. The mix of assets changed burnt area strongly. The navigation module was validated in Gazebo.", // src: EAB p.50-54, R-TT
      },
      keyMetrics: [
        {
          value: "2,592", // src: EAB p.43-44 (162 alternatives × 16 wind configurations)
          label: "Simulation runs",
          source: "162 alternatives × 16 wind configurations", // src: EAB p.43-44
        },
        {
          value: "81", // src: EAB p.42
          label: "Team configurations",
          source: "3 team sizes for each of 4 asset types", // src: EAB p.42
        },
        {
          value: "16", // src: EAB p.44
          label: "Wind configurations",
          source: "4 wind speeds × 4 wind directions", // src: EAB p.44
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
          title: "Problem",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "WAARDEN, sponsored by SAAB, asks how to detect wildfires and deploy firefighting assets when the fire's spread is uncertain. The team wanted to know how drone observation, and the number and type of suppression agents, change suppression performance in an agent-based simulation.",
                "The reference case is the Perdiguera fire in Spain in July 2019. It burned for three days over **868.56 hectares**.", // src: EAB p.41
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
                "The team used COLOSSUS, an agent-based wildfire toolkit with a cellular-automata fire model that reacts to wind and terrain. [[I extended it with UAV observation]] and implemented the decision logic that assigns resources under uncertainty.", // src: R-NV, R-TT, EAB p.33
                "The experiment crosses 2 observation tactics with 81 team configurations: 3 team sizes for each of 4 asset types (helicopters, amphibious aircraft, fire squads, bulldozers). That gives 162 alternatives. Each runs under 16 wind configurations (4 speeds × 4 directions). **162 × 16 = 2,592 runs**.", // src: EAB p.40-44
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
                "Drone observation **improves fire suppression overall**, and larger fires raise the need for it.", // src: EAB p.50
                "Drone integration **consistently lowers operating cost**.", // src: EAB p.51
                "The team's asset mix has a **strong effect on burnt area**, so choosing it well reduces damage.", // src: EAB p.54
                "The two observation tactics gave similar burnt area across wind direction, wind speed and fire size.", // src: EAB p.52
                "The best team is not always the right one, because it can cost too much. The dashboard ranks teams so a planner can [[weigh burnt area against cost]].", // src: EAB p.56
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
                "The second challenge, sponsored by ONR, was navigation for an autonomous boat without GPS. [[I led the ORB-SLAM module]], which estimates the boat's motion from camera images, inside a ROS2 stack. LiDAR and camera perception and sensor fusion close the loop. The stack was validated in Gazebo simulation, and the results went to the same advisory board.", // src: R-NV, R-TT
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
          title: "Limits",
          blocks: [
            {
              type: "list",
              items: [
                "The wildfire results were presented as [[preliminary]], on one reference fire.", // src: EAB p.41, p.49
                "Only two observation tactics were tested. The team's next steps include more tactics, drone battery limits, other terrains and night operations.", // src: EAB p.52, p.57
                "This page gives the wildfire findings in words. It quotes no values that the sources do not state as numbers.",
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
          "A 2,592-run designed experiment on drones and firefighting teams in a wildfire simulation, and an ORB-SLAM visual-odometry module for an autonomous boat in ROS2 and Gazebo.", // src: R-NV, R-TT
      },
    },
  ],

  also: {
    title: "Also built",
    items: [
      {
        title: "Bubblerob — EKF/SLAM localization",
        text: "A ROS2 mobile robot. An extended Kalman filter [[fuses odometry, IMU and LiDAR]] into one pose estimate. A scan-matching SLAM front end builds the map and detects loop closures.", // src: R-TT
      },
      {
        title: "Regulation to simulation prototype",
        text: "A local LLM reads a US safety regulation (49 CFR 571.126), two SysML v2 models are generated and validated, PyChrono simulates, and code gives the verdicts. **27 of 27 parameters** were read correctly and **26 of 26 simulation runs** completed.", // src: RESULTS §2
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
          "Advisors: Prof. Dimitri Mavris and Dr. Michael Balchanos. Focus: [[AI-enabled, MBSE-based MDAO]].",
          "Engineering Studio (research prototype): a harness that guides an LLM to propose PyChrono simulation changes from a SysML v2 model; **the engineer approves every change**.",
          "AE 8900: built a method that catches errors in LLM explanations of code by running them against the original code. Applied it to **NASA DAIDALUS and ICAROUS**.",
          "Grand Challenges: wildfire response (SAAB) and GPS-denied navigation (ONR), in teams of 5.", // src: R-TT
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
          "Designed a [[hybrid rules and machine learning system]] (scikit-learn) for cost-allocation data that the business rules could not resolve.",
          "Trained on **350K+ historical records** covering €87M+ of operations. **F1 of 0.99** on the main target and 0.88 on a rare class.", // src: R-NV, R-TT
          "Replaced a [[40 person-day]] monthly manual process with a Python pipeline and Streamlit dashboard that runs in **under 3 hours**.", // src: R-NV
        ],
        metrics: [
          {
            value: "€100K", // src: R-NV
            label: "Saved in the first deployment",
          },
          {
            value: "40 days → 3 h", // src: R-NV
            label: "Monthly manual work",
          },
        ],
      },
      {
        org: "Airbus",
        role: "Flight Systems Validation Intern",
        period: "Jun 2024 – Aug 2024", // src: R-NV
        place: "Toulouse, France",
        bullets: [
          "Automated compliance analysis of [[safety-critical flight systems]] (ATA22 auto flight, ATA27 flight controls) in Python.",
          "Delivered reusable data-processing and traceability tools for the validation team.", // src: R-NV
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
        name: "Engineering Domain",
        items: [
          "MBSE",
          "SysML v2",
          "MDAO (OpenMDAO)",
          "Requirements verification",
          "Simulation",
          "Design of Experiments",
        ], // src: R-NV
      },
    ],
  },

  about: {
    eyebrow: "About",
    title: "Engineer first, then software",
    paragraphs: [
      "I studied computer science in Toulouse, then [[aerospace engineering at Georgia Tech]]. I have worked on flight-systems validation at Airbus, on machine learning at Air France Industries, and on research at Georgia Tech's Aerospace Systems Design Laboratory.",
      "Engineers will use AI for design and testing only if they can check it. So I build tools where the AI proposes and **a person decides**, and where [[plain code, not the AI, gives the verdict]]. Every claim on this site comes with its number, its source and its limits.",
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
    text: "I am looking for roles in LLM agents for engineering tools, simulation and software testing. I am **available from February 2027** and can work in the US on OPT.", // src: R-NV
    email: "anishan.sebanathan@outlook.com",
    linkedin: "https://www.linkedin.com/in/anishan-sebanathan",
    github: "https://github.com/Neosilver09",
    copy: "Copy email",
    copied: "Copied",
    write: "Write to Anishan…",
    writeLabel: "Email Anishan",
    suggestions: ["Discuss an Applied AI role", "Ask about Engineering Studio", "Grab a coffee in Atlanta"],
  },

  footer: { line: "Anishan Sebanathan · Aerospace engineering, Georgia Tech" },

  ui: {
    abstract: "Abstract",
    summarizing: "Summarizing…",
    overview: "Overview",
    readDetails: "Read the details",
    problem: "Problem",
    built: "What I built",
    result: "Result",
    keyNumbers: "Key numbers",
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
