import type { Project } from "../../types";

/* ai-rule-checking, English. Legend of the `// src:` comments: see ../../en.ts. */
export const aiRuleChecking: Project = {
  slug: "ai-rule-checking",
  title: "Understanding existing software with AI",
  subtitle: "The AI explains what the code does; the original code is then run to test that explanation.", // src: owner-2
  kicker: "AE 8900 special problem · Georgia Tech",
  tagline:
    "Before changing or reusing software, you must know what it really does, and an AI explanation can sound right and be wrong. I built a method that runs that explanation beside the original code on the same inputs and lists every disagreement.", // src: owner-2; AE-ES p.i
  size: "large",
  steps: [
    "Reading the code…",
    "Running code and explanation side by side…",
    "Disagreement found, with the input",
  ], // src: owner-2
  cover: { kind: "media", media: { id: "ae-demo" } },
  cardMetrics: [
    {
      value: "13 of 14", // src: AE-paper p.8–9
      label: "Wrong AI explanations caught in the first three test rounds",
      source: "A grid simulation and two NASA programs", // src: AE-paper p.8–9
    },
    {
      value: "0 of 124", // src: AE-ES p.i; AE-p2 §5
      label: "Correct explanations wrongly flagged",
      source: "By the tests that run the code", // src: AE-p2 §5
    },
  ],
  meta: {
    role: "Individual research with an advisor. I designed the method, the tests and the workbench.", // src: owner (individual research, advisor Dr. Balchanos)
    period: "Fall 2026",
    team: "Advisor: Dr. Michael Balchanos",
    stack: [
      "Python",
      "C++ probes",
      "NASA DAIDALUS",
      "NASA ICAROUS",
      "Qwen2.5-Coder 7B (Ollama)",
      "Claude models",
    ], // src: R-NV, AE-paper p.7; AE-p2 §1
  },
  abstract:
    "Before you change, migrate or reuse software, you need to know what it really does, and the rules are often spread across the code and never written down. An AI can write them down quickly, but its explanation can be wrong while sounding right. My method turns the explanation into a rule a program can run, runs it with the original code on the same inputs and reports every disagreement with the input that shows it.", // src: AE-ES p.i; owner-2
  summary: {
    problem:
      "Before changing or reusing software you need to know what it really does, and an AI explanation of code can be wrong while sounding right.", // src: AE-ES p.i
    built:
      "A method and a test bench that turn the AI's explanation into a rule a program can run, run it with the original code on the same inputs, and keep every disagreement as an example.", // src: AE-paper p.3–5
    result:
      "In the first three test rounds, 13 of 14 wrong explanations were caught and none of 124 correct ones was flagged. With a harder fourth round it is 13 of 17. Tested on single functions with code excerpts chosen by a person.", // src: AE-paper p.8–9; AE-p2 §5; AE-port
    outlook:
      "The goal is to help teams that maintain, migrate or reuse software understand it before they change it. No migration or modernization has been tested yet.", // src: owner-2; AE-paper p.11
  },
  keyMetrics: [
    {
      value: "13 of 14", // src: AE-paper p.8–9
      label: "Wrong AI explanations caught, first three test rounds",
      source: "118 explanations ran. With the harder fourth round: 13 of 17", // src: AE-paper p.8–9; AE-p2 §5
    },
    {
      value: "0 of 124", // src: AE-ES p.i; AE-p2 §5
      label: "Correct explanations wrongly flagged by the tests",
      source: "104 from rounds 1 to 3, 20 from round 4. The citation check refused 8 correct ones", // src: AE-p2 §3, §5
    },
    {
      value: "90% vs 64%", // src: AE-paper p.10
      label: "Planted error found at 1,000 test inputs: boundary inputs vs random",
      source: "1,610 deliberately broken rules. Reversed on ICAROUS: 66% vs 91%", // src: AE-paper p.10; AE-p2 §4
    },
  ],
  heroMedia: { id: "ae-demo" },
  parts: [
    {
      title: "The problem",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "Before you change, migrate or reuse a piece of software, you need to know what it really does. In older or poorly documented programs, the decision rules are often spread over several functions and were never written down, and the people who knew them may have left.", // src: AE-ES p.i; AE-paper p.1; owner-2
            "An AI can read the code and write those rules down, which saves a lot of time. The risk is that its explanation can be wrong and still read well. Say an AI summary states \"approve if the amount is above the limit\" while the code approves at or above the limit. A migrated system built on that summary would reject every request exactly at the limit. In a published study, three AI models described the same 100 functions and made 28 to 55 incorrect statements.", // src: AE-paper p.2; AE-final s.8 (Bae et al., ACL 2026)
            "I first met this problem in a wildfire team simulation, where some simulated firefighting agents stopped making progress and nobody could say which hard-coded rules caused it.", // src: AE-PD; AE-paper p.1
          ],
        },
      ],
    },
    {
      title: "The approach",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "I treat the AI's explanation as a hypothesis and test it against the code. The AI writes the rule it sees in a selected piece of code in a fixed format: a condition, the action that follows and the source lines it cites. A program can run that format. The original code and the rule then receive the same test inputs, and I compare their decisions. Every input where they disagree is saved as a counterexample. If none turns up, the rule is not refuted on the inputs tested, which is weaker than proven.", // src: AE-paper p.3–5
          ],
        },
        {
          type: "diagram",
          id: "ae-method",
          caption:
            "The existing code and the AI's explanation, written as a rule, receive the same test inputs, and their decisions are compared. A match means the rule is not refuted on those inputs. A difference becomes a counterexample in the report.",
        },
        {
          type: "list",
          items: [
            "I run the code instead of asking the AI to check itself, because the AI can be confidently wrong and the code is the reference.", // src: AE-script s.10; AE-port
            "The rule has a testable format because a sentence cannot be run. Writing rules this way exposed one whose text said \"closer\" while its expression said \"strictly greater\".", // src: AE-paper p.5
            "I test many inputs, since a rule can match on one input and fail on another.", // src: AE-script s.13
            "I place inputs at the thresholds, because rounding errors only show up there.", // src: AE-p2 §4
            "Two cheap checks run first: the rule may use only allowed facts and actions, and the lines it cites must exist. They stopped 7 wrong rules before anything ran.", // src: AE-gate §5
          ],
        },
      ],
    },
    {
      title: "What I built",
      blocks: [
        {
          type: "list",
          items: [
            "A rule format with a small expression language: typed facts, a fixed set of operators, no generated code. The AI's own confidence is never used to accept a rule.", // src: AE-paper p.4; AE-port
            "One comparison engine with adapters: Python for the grid simulator, and small C++ probes that call the unmodified NASA functions and record which branch ran.", // src: AE-port
            "Six ways to choose test inputs: random, boundary, systematic, scenario, rule-guided, and boundary plus rule.", // src: AE-paper p.7–8; AE-p2 §4
            "Planted-error testing: I break correct rules on purpose to measure how well each way of choosing inputs finds errors.", // src: AE-gate §6
            "A read-only Workbench app that replays recorded cases (two on the grid, five on NASA code) in five steps and checks every number it shows against its file. It calls no model.", // src: AE-wb; AE-demo
          ],
        },
      ],
    },
    {
      title: "Testing it",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "To test the method, I used a grid simulation where agents move toward goals, and the public C++ code of two NASA programs. DAIDALUS is NASA software that warns a drone when another aircraft gets too close. ICAROUS is NASA software that flies drones on their own: it plans routes, avoids traffic and keeps them inside allowed areas. A person picked the code excerpts, and the AI saw only the excerpt, not the rule names.", // src: AE-paper p.7; AE-port; AE-gate §1
            "On the grid, the movement rule matched all 3,296 decisions it applies to across 989 scenarios, while the conflict rule gave a wrong next position in 858 of 1,536.", // src: AE-paper p.6, p.8; AE-script s.16
          ],
        },
        {
          type: "demo",
          id: "catch-wrong-rule",
          caption:
            "Compare a wrong rule with the original code and see which inputs make their decisions differ.",
        },
        {
          type: "text",
          paragraphs: [
            "Over the first three rounds on the grid and the two NASA programs, 129 attempts gave 125 rules. The checks refused 7 and 118 ran. 14 of those were wrong and the tests caught 13. Twelve of the 13 came from the small local model on the grid, and the thirteenth is the DAIDALUS case below. A harder fourth round on NASA functions added 3 wrong rules the tests missed, because their errors only appear around 1e-300 m/s, which makes 13 of 17 overall.", // src: AE-paper p.8–9; AE-p2 §3, §5
            "None of the 124 correct rules was flagged by the tests. The citation check did refuse 8 correct ones in the fourth round, because they named a file by its base name.", // src: AE-ES p.i; AE-p2 §3, §5
            "The DAIDALUS case shows why the code has to be run. The code divides the vertical gap by the vertical speed and compares the result with 15 s. For one input it gets **15.000000000000002 s** and gives no advisory. The AI rewrote the division as a product, equal on paper, which lands on exactly 15 and gives one. Only a hand-built input sitting exactly on the threshold exposed it.", // src: AE-paper p.9; AE-final s.24; AE-p2 §4
            "On ICAROUS, all 27 rules were correct and none was flagged. The same engine ran on it after adding only two registry lines, so the engine can be carried to new code with little work. Apart from the rounding errors, no AI logic error on the NASA code reached the test step, so how well it catches those is not shown yet.", // src: AE-paper p.9; AE-port; AE-p2 §5
            "To compare ways of choosing inputs, I tested 1,610 deliberately broken rules. At 1,000 inputs, boundary inputs found the error 90% of the time on average against 64% for random ones (95% interval for the gap: 4 to 39 points), and 70% against 14% for errors turning ≥ into >. On ICAROUS the order reversed, with random at 91% and boundary at 66%. On the real rounding errors, random inputs found none.", // src: AE-paper p.10; AE-p2 §4; AE-script s.25
          ],
        },
        {
          type: "chart",
          id: "ae-detection-curve",
          caption:
            "Chance of exposing a planted error by number of test inputs, for boundary, systematic and random selection.",
        },
        {
          type: "figure",
          media: [{ id: "ae-fig-testbed" }, { id: "ae-side-by-side" }],
          layout: "grid",
        },
      ],
    },
    {
      title: "Where it stands",
      blocks: [
        {
          type: "scope",
          built: [
            "A rule format with two checks before anything runs",
            "A comparison engine with Python and C++ adapters",
            "Six ways to choose test inputs, and planted-error testing",
            "A read-only Workbench app that replays recorded cases",
          ], // src: AE-port; AE-wb; AE-p2 §4
          shown: [
            "First three rounds: 13 of 14 wrong explanations caught. With the harder fourth round: 13 of 17",
            "0 of 124 correct explanations flagged by the tests",
            "Boundary inputs beat random ones on planted errors, except on ICAROUS",
            "The same engine ran on NASA C++ with two registry lines",
          ], // src: AE-paper p.8–10; AE-p2 §5; AE-port
          next: [
            "Rules spread over many functions",
            "Code located by the AI instead of picked by a person",
            "Other languages",
            "A human audit of the correctness labels",
            "A study with engineers",
            "A return to the wildfire agents",
          ], // src: AE-paper p.11; AE-port; AE-p2 §6–7
        },
        {
          type: "list",
          items: [
            "The sample of real errors is small: 14, and 12 come from one small local model (Qwen2.5-Coder 7B) on a toy grid.", // src: AE-paper p.9
            "\"Wrong\" means a later machine re-check against the code found a difference. The labels were made by AI and await a human audit.", // src: AE-p2 §2, §6–7
            "Only single functions were tested. A person chose the excerpts and the vocabulary, and rules must fit a small expression language with no loops.", // src: AE-paper p.11; AE-port; AE-gate §4
            "The two C++ codebases are related, since ICAROUS embeds a copy of DAIDALUS.", // src: AE-gate §7
            "\"Not refuted\" holds only inside the inputs tested, and a rule that is true but broader than asked goes unseen.", // src: AE-gate §6, §9
            "The method checks that an explanation matches the code, not that the code is right. It is not formal verification.", // src: AE-paper p.11
          ],
        },
        {
          type: "text",
          paragraphs: [
            "Where it could help, none of it tested yet: teams that maintain, modernize or migrate banking, industrial or aerospace software, who need the rules their code really applies before they change it. Testing a migration needs a real legacy codebase in another language. A refactoring could be checked by running the same inputs before and after the change. Business rules are untested so far, since I have only extracted rules from simulation and avionics functions. The same test could also check what an AI agent believes a codebase does before it acts on it.", // src: AE-p2 §7; AE-paper p.11-12; owner-2
          ],
        },
      ],
    },
  ],
  gallery: [{ id: "ae-ledger" }, { id: "ae-trace" }, { id: "ae-report" }],
  links: [],
  seo: {
    title: "Understanding existing software with AI | Anishan Sebanathan",
    description:
      "How to test what an AI says existing code does: run both on the same inputs and list the disagreements. Tested on a simulation and two NASA programs.", // src: AE-paper p.8–9
  },
};
