import type { Project } from "../../types";

/* engineering-studio, English. Legend of the `// src:` comments: see ../../en.ts. */
export const engineeringStudio: Project = {
  slug: "engineering-studio",
  title: "Engineering Studio",
  subtitle: "AI-assisted vehicle design, with requirements checked by code", // src: owner-2
  kicker: "Graduate research · Georgia Tech ASDL",
  tagline:
    "Testing an engineering idea takes a lot of technical work before any answer comes back. Engineering Studio hands that work to AI and leaves the judgment to the engineer, with every requirement checked by plain code.", // src: owner-2
  size: "large",
  steps: [
    "AI proposes a change, the engineer approves…",
    "Simulating, then code checks each requirement…",
    "3 → 7 of 9 requirements met",
  ], // src: story.md §2, §5
  cover: { kind: "media", media: { id: "es-still-proposal" } },
  cardMetrics: [
    {
      value: "27 of 27", // src: RESULTS §4
      label: "Values found in a safety regulation, each with a quote",
      source: "49 CFR 571.126, 3 runs",
    },
    {
      value: "3 → 7", // src: story.md §2, §5
      label: "Requirements met in the stunt-car test, out of 9 measured",
      source: "Run 1 vs run 4, simulation",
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
      "Ollama",
      "Local and hosted LLMs",
    ], // src: README, R-NV, ES-live
  },
  abstract:
    "Testing an engineering idea usually means writing simulation code and re-checking every requirement after each change. Engineering Studio explores a different split of that work: the engineer keeps the goals, requirements and decisions, and the AI does the technical work. Requirement verdicts come from plain code, and every run waits for the engineer's approval and is recorded.", // src: owner-2; story.md §2
  summary: {
    problem:
      "Getting from an engineering question to an answer grounded in simulation costs a lot of technical work, and an AI answer alone is not evidence for a physical system.", // src: owner-2; RESULTS §4
    built:
      "A workflow where the AI proposes changes and writes technical code, the engineer approves each run, a physics simulation gives the results and code checks the requirements. Every run is recorded.", // src: ES-deck s.5; ES-cap
    result:
      "Four tests, all in simulation: **27 of 27** values found in a safety regulation, requirements met on a stunt car up from **3 to 7 of 9**, a small satellite and AI-written code for one wheel corner.", // src: RESULTS §4; story.md §5; ES-sat; ES-live
    outlook:
      "The same split of work for other vehicle types and complex physical systems. This is a goal: nothing beyond these cases is tested.", // src: owner-2; ES-cap
  },
  keyMetrics: [
    {
      value: "27 of 27", // src: RESULTS §4
      label: "Values found in a safety regulation, each with a quote",
      source: "Guarded workflow, 3 runs. A direct prompt found 25, 27 and 25", // src: RESULTS §4
    },
    {
      value: "3 → 7 of 9", // src: story.md §2, §5
      label: "Requirements met in the stunt-car test",
      source: "Run 1 vs run 4, simulated Roadster model", // src: story.md §2, §5
    },
    {
      value: "349.5 → 20.0 kN", // src: story.md §2, §5
      label: "Peak tire load at landing, in the same test",
      source: "Limit: 18 kN", // src: story.md §2, §5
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
            "Designing a vehicle means bringing many disciplines together, understanding how its subsystems affect each other and checking each decision against the requirements. In practice that takes specialized tools, simulation code written for the question at hand and a lot of integration work. Systems engineers and small teams without a simulation specialist spend much of their time making a question runnable, before anyone thinks about the answer.", // src: owner-2; ES-deck s.1
            "Take a simple question: what if the gas tank were bigger? You change the system model, work out the effect on mass, update the simulation code, run it and check every requirement again. In the stunt-car case below, the bigger tank added 673 kg and the car could no longer climb the loop.", // src: story.md §1, §3
            "An AI can write the code and suggest changes quickly, but for a physical system its answer is not evidence. In one of my tests a model file the AI wrote parsed perfectly while carrying three wrong values. So something other than the AI has to check the output, and a person has to answer for each decision.", // src: RESULTS §4, §6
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
            "I split the work by what each side can answer for. The engineer keeps what needs understanding and judgment: goals, requirements, hypotheses, reading results, trade-offs and decisions. The AI takes the technical work: extracting values from documents, writing the system model and simulation code, and proposing changes. Rigor comes from how the pieces are tied together, and each choice answers one need.", // src: owner-2
          ],
        },
        {
          type: "diagram",
          id: "es-loop",
          caption:
            "System model and requirements, the AI proposes, the engineer decides, a physics simulation runs, code checks the requirements, and every run is recorded.",
        },
        {
          type: "list",
          items: [
            "A system model with requirements (SysML v2) holds every value and limit in one place.", // src: RESULTS §3; ES-cap
            "The AI proposes at most two changes per run, so the effect of each can be told apart. The limit is enforced in code.", // src: story.md §6
            "Nothing changed runs until the engineer approves it.", // src: ES-deck s.9
            "A physics engine (PyChrono) produces the results and plain code compares them with the limits. The AI never gives a verdict.", // src: ES-cap
            "AI-written simulation code must pass a static gate and 12 physics checks.", // src: ES-sim
            "Every run is saved with hashes, so anyone can re-run a verdict and see who decided what.", // src: ES-cap
            "Local models (Ollama) let data stay on site. A hosted model is an explicit choice.", // src: README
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
            "Fixed workflow code (LangGraph) chains the tools, with a human approval gate before anything runs. The AI does not coordinate them. The AI does three things inside that frame.", // src: ES-cap; README
          ],
        },
        {
          type: "list",
          items: [
            "It finds test values in a regulation, each with a verbatim quote, and writes a system-model file that the official parser and a value check test.", // src: RESULTS §2, §5, §6
            "It explains why a requirement fails and proposes at most two changes.", // src: ES-cap
            "It writes simulation code, so far for one wheel corner at touchdown. A static gate reads the code without running it and refuses file, network and process access, dynamic code and undeclared numbers. The 12 physics checks test the code, not the design: forces against trusted laws, free fall at g and step convergence, among others.", // src: ES-sim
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
            "I ran four tests. The first turns the US stability-control rule, 49 CFR 571.126, into checks on a simulated military truck (HMMWV). The guarded workflow found **27 of 27 parameters**, each with a quote, over 3 runs. A direct prompt found 25, 27 and 25, twice gave yaw limits 100 times too lax, and none of its 3 model files parsed (56 to 112 syntax errors each). A file that did parse still carried wrong values, and the value check caught it. So the checks around the AI made the output usable. This was one document, with reference values made by me.", // src: RESULTS §2, §4, §5, §6
          ],
        },
        {
          type: "text",
          paragraphs: [
            "The second is a design question on a stunt car that climbs a half loop, hovers on cold-gas thrusters and lands. Code measures 9 of the model's 10 requirements, such as airtime of at least 30 s and tire load at landing of at most 18 kN. In run 1, 3 of 9 are met: the car falls 12.8 m after the tank empties and lands with **349.5 kN against an 18 kN limit**.", // src: story.md §2, §5; ES-deck s.6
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
            "The AI proposals shown here were made by a local model (Gemma 4 12B) in an earlier session and replayed for the recording, and the stunt-car simulation itself is hand-written. A bigger tank (0.6 → 1.5 m³) added 673 kg and the car stalled on the loop: 1 of 9 requirements met, and the run was flagged as worse. A stiffer tire gave 326.7 kN, because no gas was kept for the descent. The third proposal named that cause and asked for a 100 kg landing reserve, which the engineer edited to 90 kg, and the edit is recorded. The car then lands at 2.2 m/s with **20.0 kN, 94% below run 1**, and 7 of 9 requirements are met.", // src: story.md §3, §4, §5, §8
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
            "Airtime never passes (4.19 s in run 4, against 30 s). A 30 s hover needs about 1,013 kg of gas and the model tank holds 209 kg. A bigger tank adds mass that needs more gas: at 1.5 m³ and 48 MPa the gas would last about 13 s. So **30 s of airtime cannot be reached** within the allowed values. That is a useful engineering answer, and changing the concept or the requirement is a human decision.", // src: story.md §1, §2, §5, §7; ES-deck s.12
          ],
        },
        {
          type: "text",
          paragraphs: [
            "The third shows the workflow is not tied to one vehicle: on a small satellite (CubeSat), a local model reached all 8 requirements in 11 runs. The engineer's actions were scripted and the tools were simple calculations, with no physics engine.", // src: ES-sat
            "The fourth tests AI-written code for one wheel corner. In 6 live builds the checks refused the first draft 4 times, including errors in code an earlier check had passed. These are counts, not a reliability rate. Every module that passed came from a hosted model; the local model has not produced a passing one yet.", // src: ES-live §2, §7; ES-next §3.4; ES-gemma §5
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
            "A model-driven workflow with an approval gate", // src: ES-cap
            "Deterministic requirement checks", // src: ES-cap
            "Run records with hashes", // src: ES-cap
            "AI extraction of values from a regulation, each with a quote", // src: RESULTS §5
            "AI design proposals limited to two changes", // src: story.md §6
            "A static gate and 12 physics checks for AI-written code", // src: ES-sim
          ],
          shown: [
            "A regulation turned into checks: 27 of 27 values with quotes",
            "A stunt-car design question: 3 → 7 of 9 requirements met",
            "A small satellite: 8 of 8 requirements in 11 runs",
            "AI-written code for one wheel corner: errors caught",
          ], // src: RESULTS §4; story.md §5; ES-sat; ES-live
          next: [
            "AI-written simulation for a whole vehicle", // src: ES-next §3.3
            "A local model that writes simulation code passing every check", // src: ES-live
            "An engineer signing off on AI code in a real session", // src: ES-live
            "Other vehicle types (autonomous cars, drones, aircraft, mobile robots), each needing a simulation adapter and its own checks", // src: ES-cap
            "Validation against real test data", // src: RESULTS §7, §8
            "An optimizer", // src: ES-cap
          ],
        },
        {
          type: "list",
          items: [
            "The final stunt design still misses [[2 of 9 requirements]]: tire load is 2.0 kN over the limit and airtime is 25.8 s short.", // src: story.md §5
            "In the live builds of AI code the engineer's actions were scripted, and no person has signed off on AI-written code.", // src: ES-live
            "The vehicle models are not validated against test data, and near a limit results depend on the time step (the first failure moved by 18% between 2 ms and 1 ms steps).", // src: RESULTS §7, §8
          ],
        },
        {
          type: "text",
          paragraphs: [
            "The aim is the same split of work for other vehicles and complex physical systems. This remains a perspective: nothing beyond the cases above is tested, and the tool does not certify safety or compliance.", // src: ES-next §4; ES-cap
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
    title: "Engineering Studio: a new split of engineering work between engineer and AI | Anishan Sebanathan",
    description:
      "The engineer decides and the AI does the technical work, while code checks every requirement and every run is recorded. Tested in simulation on a safety regulation, a stunt car and a small satellite.", // src: owner-2; RESULTS §4; story.md §5; ES-sat
  },
};
