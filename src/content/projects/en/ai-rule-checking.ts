import type { Project } from "../../types";

/* ai-rule-checking, English. Legend of the `// src:` comments: see ../../en.ts. */
export const aiRuleChecking: Project = {
  slug: "ai-rule-checking",
  title: "Reliably understanding existing software",
  subtitle: "For teams that inherit, modernize or change complex code: testing an AI's explanation of it against the code itself.", // src: owner-3
  kicker: "AE 8900 special problem · Georgia Tech",
  tagline:
    "Before a company changes or modernizes software, it has to know what the code really does. AI can speed that up but may explain it wrongly, so I built a workflow that runs each explanation beside the original code and lists every disagreement.", // src: owner-3; AE-ES p.i
  size: "large",
  steps: [
    "An AI explains what a piece of code does…",
    "The explanation runs beside the original code…",
    "Wrong explanations caught: 13 of 14", // src: AE-paper p.8–9
  ], // src: owner-3
  cover: { kind: "media", media: { id: "ae-demo" } },
  cardMetrics: [
    {
      value: "93%", // src: owner-3; AE-paper p.8–9
      label: "Wrong AI explanations caught, 13 of 14, in an evaluation that included NASA software",
      source: "First three test rounds: a grid simulation and two NASA programs", // src: AE-paper p.8–9
    },
    {
      value: "0 of 124", // src: AE-ES p.i; AE-p2 §5
      label: "Correct explanations wrongly flagged",
      source: "By the tests that run the code", // src: AE-p2 §5
    },
  ],
  meta: {
    role: "Individual research with an advisor. I designed the workflow, the tests and the workbench.", // src: owner (individual research, advisor Dr. Balchanos)
    period: "Fall 2026",
    team: "Advisor: Dr. Michael Balchanos",
    stack: [
      "LangGraph", // src: owner-3
      "Python",
      "C++ probes",
      "NASA DAIDALUS",
      "NASA ICAROUS",
      "Qwen2.5-Coder 7B (Ollama)",
      "Claude models",
    ], // src: R-NV, AE-paper p.7; AE-p2 §1; owner-3
  },
  abstract:
    "Teams that maintain or modernize complex software first need to know what it really does. AI can give them an explanation quickly, but a wrong one carries errors into every later decision. I built a workflow that turns the explanation into a rule, runs it beside the original code on the same inputs and shows each disagreement as a concrete example a person can check.", // src: AE-ES p.i; owner-3
  summary: {
    problem:
      "Before a company maintains, changes or modernizes complex software, it has to understand what the software really does, and an AI explanation of code can be wrong while sounding right.", // src: AE-ES p.i; owner-3
    built:
      "An evaluation workflow that turns the AI's explanation into a rule a program can run, runs it beside the original code on the same inputs, and keeps every disagreement as an example.", // src: AE-paper p.3–5; owner-3
    result:
      "In my evaluation, which included NASA's aircraft collision-avoidance software, the tests caught 13 of the 14 wrong explanations (93%) and flagged none of 124 correct ones. This covers single functions, with code chosen by a person.", // src: owner-3; AE-paper p.8–9; AE-p2 §5; AE-port
    outlook:
      "The goal is to help teams understand software before they change it. No migration or modernization has been tested yet.", // src: owner-3; AE-paper p.11
  },
  keyMetrics: [
    {
      value: "13 of 14", // src: AE-paper p.8–9
      label: "Wrong AI explanations caught, first three test rounds (93%)",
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
            "Teams inherit software that nobody fully understands any more. Before they maintain it, change it, refactor it or move it to a new platform, they have to find out what it really does. Today that means reading the code function by function or asking the colleagues who remember, and the decision rules are often spread over several functions and never written down.", // src: AE-ES p.i; AE-paper p.1; owner-3
            "AI can read the code and write those rules down much faster, and engineers who rely on its summaries build on them. A wrong summary then carries into every later decision and change, and it can read well while being wrong. Say a summary states \"approve if the amount is above the limit\" while the code approves at or above the limit. A system rebuilt on that summary would reject every request exactly at the limit. In one published study, three AI models described the same 100 functions and made 28 to 55 incorrect statements.", // src: AE-paper p.2; AE-final s.8 (Bae et al., ACL 2026); owner-3
            "The question came from a wildfire team simulation, where some simulated firefighting agents stopped making progress and nobody could say which hard-coded rules caused it. I turned it into a general one: how far can you trust an AI's reading of code?", // src: AE-PD; AE-paper p.1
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
            "An explanation needs a check that does not depend on the AI, so I treat it as a hypothesis and test it against the code. I built the workflow with LangGraph, around differential testing. The AI writes the rule it sees in a selected piece of code, in a fixed format: a condition, the action that follows and the source lines it cites. The original code and the rule then receive the same test inputs, and I compare their decisions. Each disagreement is a concrete counterexample that a person can check. If none turns up, the rule is not refuted on the inputs tested.", // src: owner-3; AE-paper p.3–5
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
            "I run the code instead of asking the AI to judge itself, because the AI can be confidently wrong and the code is the reference.", // src: AE-script s.10; AE-port
            "The rule has a fixed format because a sentence cannot be run. Writing rules this way exposed one whose text said \"closer\" while its expression said \"strictly greater\".", // src: AE-paper p.5
            "I test many inputs and place them near thresholds, because a rule can match on one input and fail on another, and rounding errors only show up at a threshold.", // src: AE-script s.13; AE-p2 §4
            "Two cheap checks run first: the rule may use only allowed facts and actions, and the lines it cites must exist. They stopped 7 wrong rules before anything ran.", // src: AE-gate §5
            "AI has one job here: writing the rule from the code. Plain code does the rest, from the format check and the citation check to choosing inputs, running both sides and comparing. The AI's own confidence is never used to accept a rule, and a person reads each counterexample.", // src: AE-paper p.4; AE-port; owner-3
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
            "A rule format with a small expression language: typed facts, a fixed set of operators, no generated code.", // src: AE-paper p.4; AE-port
            "One comparison engine with adapters: Python for the grid simulator, and small C++ probes that call the unmodified NASA functions and record which branch ran.", // src: AE-port
            "Six ways to choose test inputs, and planted-error testing: I break correct rules on purpose to measure how well each way finds errors.", // src: AE-paper p.7–8; AE-p2 §4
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
            "To test the workflow, I used a grid simulation where agents move toward goals, and the public C++ code of two NASA programs. DAIDALUS is NASA software that warns a drone when another aircraft gets too close, and ICAROUS flies drones on their own. A person picked the code excerpts, and the AI saw only the excerpt, not the rule names.", // src: AE-paper p.7; AE-port; AE-gate §1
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
            "In my evaluation, which included NASA's aircraft collision-avoidance software (DAIDALUS), the tests caught 13 of the 14 wrong explanations (93%). That figure covers the first three rounds, on the grid and the two NASA programs: 129 attempts gave 125 rules, the checks refused 7 and 118 ran. Twelve of the 13 caught came from the small local model on the grid, and the thirteenth is the DAIDALUS case below. A harder fourth round on NASA functions added 3 wrong rules the tests missed, because their errors only appear around 1e-300 m/s, which makes 13 of 17 overall.", // src: owner-3; AE-paper p.8–9; AE-p2 §3, §5
            "None of the 124 correct rules was flagged by the tests. The citation check did refuse 8 correct ones in the fourth round, because they named a file by its base name.", // src: AE-ES p.i; AE-p2 §3, §5
            "The DAIDALUS case shows why the code has to be run. The code divides the vertical gap by the vertical speed and compares the result with 15 s. For one input it gets **15.000000000000002 s** and gives no advisory. The AI rewrote the division as a product, equal on paper, which lands on exactly 15 and gives one. Only a hand-built input sitting exactly on the threshold exposed it.", // src: AE-paper p.9; AE-final s.24; AE-p2 §4
            "On ICAROUS, all 27 rules were correct and none was flagged. The same engine ran on it after adding only two registry lines. Apart from the rounding errors, no AI logic error on the NASA code reached the test step, so how well the tests catch those is not shown yet.", // src: AE-paper p.9; AE-port; AE-p2 §5
            "To compare ways of choosing inputs, I tested 1,610 deliberately broken rules. At 1,000 inputs, boundary inputs found the error 90% of the time on average against 64% for random ones (95% interval for the gap: 4 to 39 points), and 70% against 14% for errors turning ≥ into >. On ICAROUS the order reversed, with random at 91% and boundary at 66%, and on the real rounding errors random inputs found none.", // src: AE-paper p.10; AE-p2 §4; AE-script s.25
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
            "Bounded behavioral tests are not a formal proof of correctness. \"Not refuted\" holds only inside the inputs tested, and the method checks an explanation against the code, not that the code is right.", // src: AE-paper p.11; AE-gate §6, §9; owner-3
          ],
        },
        {
          type: "text",
          paragraphs: [
            "Where else it could apply, none of it tested yet. In software modernization, it could check the rules a team believes it is moving to a new system. For legacy code, it could give a new team a checked description of what the code does. In documenting business rules, the same test could back each written rule, though I have only extracted rules from simulation and avionics functions. For AI-assisted development, it could check what a coding agent assumes about a codebase before it acts. Reverse engineering is the one partly tested case, on function-level NASA C++.", // src: AE-p2 §7; AE-paper p.11-12; owner-3
          ],
        },
      ],
    },
  ],
  gallery: [{ id: "ae-ledger" }, { id: "ae-trace" }, { id: "ae-report" }],
  links: [],
  seo: {
    title: "Reliably understanding existing software | Anishan Sebanathan",
    description:
      "A workflow that tests what AI says existing code does, by running it beside the code. It caught 13 of 14 wrong explanations in tests that included NASA code.", // src: owner-3; AE-paper p.8–9
  },
};
