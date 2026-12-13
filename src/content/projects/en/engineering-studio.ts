import type { Project } from "../../types";

/* engineering-studio, English. Legend of the `// src:` comments: see ../../en.ts. */
export const engineeringStudio: Project = {
  slug: "engineering-studio",
  title: "Engineering Studio",
  subtitle: "An environment where AI helps engineers design and evaluate vehicles with the simulation tools they already trust", // src: owner-3
  kicker: "Graduate research · Georgia Tech ASDL",
  tagline:
    "Engineers already trust their simulation tools, but those tools do not talk to each other or to AI, so much of an engineer's time goes into operating software. Engineering Studio lets AI do that operating work while the engineer keeps the questions and the decisions.", // src: owner-3
  size: "large",
  steps: [
    "Engineer asks a question, AI sets up the run…",
    "Engineer approves, code checks each requirement…",
    "Every run recorded, verdicts given by code",
  ], // src: owner-3; RESULTS §4
  cover: { kind: "media", media: { id: "es-still-proposal" } },
  cardMetrics: [
    {
      value: "27 of 27", // src: RESULTS §4
      label: "Values found in a safety regulation, each with a quote",
      source: "49 CFR 571.126, 3 runs",
    },
    {
      value: "8 of 8", // src: ES-sat
      label: "Requirements met on a small satellite, with a local model",
      source: "11 runs, simulated",
    },
  ],
  meta: {
    role: "Graduate Research Assistant. Built the tool end to end.",
    period: "Jan 2026 – present", // src: R-NV
    stack: [
      "Python",
      "SysML v2",
      "LangChain",
      "LangGraph",
      "PyChrono",
      "Ollama",
      "Local and hosted LLMs",
    ], // src: README, R-NV, ES-live, owner-3
  },
  abstract:
    "Turning an engineering idea into a simulation experiment still means writing code, connecting tools and preparing models by hand. Engineering Studio is an environment where AI takes on that work while the engineer keeps the understanding, the trade-offs and the decisions. The engineer's own tools stay, code gives every verdict and each run needs approval.", // src: owner-3
  summary: {
    problem:
      "Engineers spend much of their time operating software instead of understanding the system and deciding, because their trusted tools do not work with each other or with AI.", // src: owner-3
    built:
      "A workflow where AI prepares models and simulation code around the existing tools, with fixed steps and human checkpoints. Code checks every requirement and every run is recorded.", // src: owner-3; ES-cap
    result:
      "Four tests in simulation: **27 of 27** values found in a safety regulation, **8 of 8** requirements met on a small satellite, **3 to 7 of 9** on a stunt car, and AI-written code for one wheel corner.", // src: RESULTS §4; ES-sat; story.md §5; ES-live
    outlook:
      "The goal is to design and evaluate many vehicle types this way. After I presented it to my lab, several industry professionals contacted the lab to explore the approach. Only these cases are tested.", // src: owner-3; ES-cap
  },
  keyMetrics: [
    {
      value: "27 of 27", // src: RESULTS §4
      label: "Values found in a safety regulation, each with a quote",
      source: "3 runs. A direct prompt found 25, 27 and 25", // src: RESULTS §4
    },
    {
      value: "8 of 8", // src: ES-sat
      label: "Requirements met on a small satellite",
      source: "11 runs, local model, scripted engineer", // src: ES-sat
    },
    {
      value: "3 → 7 of 9", // src: story.md §2, §5
      label: "Requirements met in the stunt-car test",
      source: "Run 1 vs run 4, simulated Roadster model", // src: story.md §2, §5
    },
  ],
  heroMedia: {
    id: "es-clip-model",
    caption: "The system model (SysML v2): the vehicle's parts and its requirements, each with a limit. The one followed below is tire load at landing, at most 18 kN",
  },
  parts: [
    {
      title: "The problem",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "Engineers who design vehicles already rely on specialized tools, some of them certified. Those tools do not work with each other or with AI. So before anyone can ask whether a design meets its requirements, someone writes simulation code, connects the tools, prepares the models and runs the analyses. In design space exploration, where many variants face the same requirements, this repeats for every change. The time goes into operating software, and little is left for understanding the system, forming hypotheses, reading results and deciding.", // src: owner-3; ES-deck s.1
            "Take a simple question: what if the gas tank were bigger? You change the model, work out the effect on mass, update the simulation code, run it and recheck every requirement. In the stunt-car test below, the bigger tank added 673 kg and the car could no longer climb the loop.", // src: story.md §1, §3
            "I looked at the engineer's workflow and asked where AI could help inside it. An AI writes code quickly, but for a physical system its answer is not evidence: in one test, a model file the AI wrote parsed perfectly while carrying three wrong values. So the aim is to shorten the path from an engineering idea to a concrete experiment, with the engineers' tools doing the engineering and something other than the AI checking the output.", // src: owner-3; RESULTS §4, §6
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
            "Each technical decision answers one need of that problem.",
          ],
        },
        {
          type: "diagram",
          id: "es-loop",
          caption:
            "A shared system model (SysML v2) holds the parts and requirements. The AI proposes a change, the engineer decides, an existing physics tool runs it, code checks each requirement and every run is recorded.",
        },
        {
          type: "list",
          items: [
            "Engineers, AI agents and simulation tools need the same description of the system. I chose a standard language for system models (SysML v2), which keeps parts, values and requirements in one readable place, so every change traces to a line.", // src: owner-3; RESULTS §3; ES-cap
            "The engineers' tools should stay. A modular agent harness (LangChain and LangGraph) orchestrates the existing simulation tools and does not replace them. Its steps are fixed and it stops for human decisions, so it is clear where, when and why AI intervenes. The workflow decides when each tool runs, and the AI does not.", // src: owner-3; ES-cap; README
            "An engineer has to be able to trust a verdict. A physics engine (PyChrono) produces the results and plain code compares them with the limits. Reruns are bit-identical, and the AI never gives a verdict.", // src: owner-3; ES-cap; ARCHITECTURE.md
            "Decisions must trace to a person. Nothing changed runs until the engineer approves it, and every run is saved with hashes, so anyone can re-run a verdict and see who decided what.", // src: owner-3; ES-deck s.9; ES-cap
            "Effects must be readable. The AI proposes at most two changes per run, enforced in code, so each effect can be told apart.", // src: story.md §6
          ],
        },
        {
          type: "text",
          paragraphs: [
            "AI is used where it saves the most time: extracting values from documents with a quote for each, writing model files and simulation code under checks, and explaining why a requirement fails and proposing changes. It is deliberately not used for verdicts, for the order in which tools run or for the physics. A fixed procedure and a solver are more reliable there, so those steps are plain code. Local or hosted models are an explicit choice.", // src: owner-3; ES-cap
          ],
        },
      ],
    },
    {
      title: "What I built",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "Inside that workflow, the AI does three jobs.", // src: ES-cap; README
          ],
        },
        {
          type: "list",
          items: [
            "It finds test values in a regulation, each with a verbatim quote, and writes a system-model file that the official parser and a value check test.", // src: RESULTS §2, §5, §6
            "It explains why a requirement fails and proposes at most two changes.", // src: ES-cap
            "It writes simulation code, so far for one wheel corner at touchdown. A static gate reads the code without running it and refuses file, network and process access, dynamic code and undeclared numbers. Then 12 physics checks test the code: forces against trusted laws, free fall at g and step convergence, among others.", // src: ES-sim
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
            "I ran four tests in simulation, each on a different part of the approach. The first turns the US stability-control rule, 49 CFR 571.126, into checks on a simulated military truck (HMMWV). The guarded workflow found **27 of 27 parameters**, each with a quote, over 3 runs. A direct prompt found 25, 27 and 25, twice gave yaw limits 100 times too lax, and none of its 3 model files parsed. A file that did parse still carried wrong values, and the value check caught it. So the checks around the AI made the output usable. This was one document, with reference values I made.", // src: RESULTS §2, §4, §5, §6
          ],
        },
        {
          type: "text",
          paragraphs: [
            "The second asks whether decisions stay traceable and whether the checks flag a worse design. A stunt car climbs a half loop, hovers on cold-gas thrusters and lands, and code measures 9 of the model's 10 requirements, such as tire load at landing of at most 18 kN. In run 1, 3 of 9 are met and the car lands with **349.5 kN against that limit**.", // src: story.md §2, §5; ES-deck s.6
          ],
        },
        {
          type: "figure",
          media: [
            {
              id: "es-clip-baseline",
              caption:
                "Run 1: tank empty at 13.8 s, then a 12.8 m fall.", // src: story.md §2
            },
          ],
        },
        {
          type: "text",
          paragraphs: [
            "The AI proposals come from a local model (Gemma 4 12B) in an earlier session, replayed for the recording, and the simulation is hand-written. A bigger tank (0.6 → 1.5 m³) made the car stall on the loop, and the run was flagged as worse. The third proposal named the cause, no gas kept for the descent, and asked for a 100 kg landing reserve. The engineer edited it to 90 kg, and the edit is recorded. The car then lands with **20.0 kN, 94% below run 1**, and 7 of 9 requirements are met.", // src: story.md §3, §4, §5, §8
          ],
        },
        {
          type: "figure",
          media: [
            {
              id: "es-clip-stall",
              caption:
                "Run 2: the 2,942 kg car stalls at 118°.", // src: story.md §3
            },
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
                "A proposal waits for the engineer: run, change the values or do not run.",
            },
            {
              id: "es-still-verification",
              caption:
                "Each requirement with its measured value, limit and verdict, given by code.",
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
        {
          type: "text",
          paragraphs: [
            "Airtime never passes (4.19 s in run 4, against 30 s). A 30 s hover needs about 1,013 kg of gas and the model tank holds 209 kg, so **30 s of airtime cannot be reached** within the allowed values. That is a useful engineering answer, and changing the concept or the requirement is a human decision.", // src: story.md §1, §2, §5, §7; ES-deck s.12
          ],
        },
        {
          type: "text",
          paragraphs: [
            "The third shows the workflow is not tied to one vehicle. On a small satellite (CubeSat), a local model reached all 8 requirements in 11 runs. The engineer's actions were scripted and the tools were simple calculations, with no physics engine.", // src: ES-sat
            "The fourth tests AI-written code for one wheel corner. In 6 live builds the checks refused the first draft 4 times, including errors in code an earlier check had passed. These are counts and not a reliability rate. Every passing module came from a hosted model.", // src: ES-live §2, §7; ES-next §3.4; ES-gemma §5
          ],
        },
      ],
    },
    {
      title: "Where it stands",
      blocks: [
        {
          type: "scope",
          built: [
            "A SysML v2 workflow with an approval gate", // src: ES-cap; owner-3
            "Requirement checks by code, run records with hashes", // src: ES-cap
            "AI extraction of regulation values, each with a quote", // src: RESULTS §5
            "AI proposals limited to two changes", // src: story.md §6
            "A static gate and 12 physics checks for AI-written code", // src: ES-sim
          ],
          shown: [
            "A regulation: 27 of 27 values with quotes",
            "A stunt car: 3 → 7 of 9 requirements met",
            "A small satellite: 8 of 8 requirements",
            "AI-written code for one wheel corner: errors caught",
          ], // src: RESULTS §4; story.md §5; ES-sat; ES-live
          next: [
            "AI-written simulation for a whole vehicle", // src: ES-next §3.3
            "A local model that writes code passing every check", // src: ES-live
            "An engineer signing off on AI code in a real session", // src: ES-live
            "Autonomous cars, drones, aircraft and mobile robots, each needing a simulation adapter and its own checks", // src: ES-cap; owner-3
            "Validation against real test data, an optimizer", // src: RESULTS §7, §8; ES-cap
          ],
        },
        {
          type: "list",
          items: [
            "The final stunt design still misses [[2 of 9 requirements]]: tire load is 2.0 kN over the limit and airtime is 25.8 s short.", // src: story.md §5
            "In the live builds the engineer's actions were scripted, so no person has signed off on AI-written code.", // src: ES-live
            "The vehicle models are not validated against test data, and near a limit results depend on the time step (18% shift in the first failure between 2 ms and 1 ms).", // src: RESULTS §7, §8
          ],
        },
        {
          type: "text",
          paragraphs: [
            "After I presented the tool and the systems thinking behind its architecture to my lab, several industry professionals contacted the lab to explore the approach further.", // src: owner-3
            "The goal is an environment for designing and evaluating cars, autonomous vehicles, drones, aircraft and mobile robots with AI assistance. Only the cases above are tested, and the tool does not certify safety or compliance.", // src: owner-3; ES-next §4; ES-cap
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
    title: "Engineering Studio: AI-assisted vehicle design with the tools engineers trust | Anishan Sebanathan",
    description:
      "AI does the setup work around trusted simulation tools and code checks every requirement. Tested in simulation on a regulation, a stunt car and a satellite.", // src: owner-3; RESULTS §4; ES-sat
  },
};
