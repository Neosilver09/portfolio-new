import type { Project } from "../../types";

/* air-france-ml, English. Legend of the `// src:` comments: see ../../en.ts. */
export const airFranceMl: Project = {
  slug: "air-france-ml",
  title: "Air France Industries: automating a monthly cost decision",
  subtitle:
    "Splitting transport costs between business units from ten carriers' files, with every line explainable", // src: AF-report p.7, p.8; AF-sout s.4
  kicker: "Industry · Air France Industries, Paris",
  tagline:
    "A decision made by hand every month from partner files in different formats is slow, and each line still has to be explained to auditors. I built a pipeline where readable rules settle most lines and two learned models handle the rest, which took 40 person-days of work down to **under 3 hours**.", // src: R-NV, R-TT; AF-sout s.4, s.10
  size: "medium",
  steps: [
    "Reading each partner's file…",
    "Applying the rules, then learning the rest…",
    "40 days → 3 h",
  ], // src: R-NV, R-TT
  cover: { kind: "chart", id: "af-before-after" },
  cardMetrics: [
    {
      value: "40 days → 3 h", // src: R-NV, R-TT
      label: "Monthly work on transport cost allocation, ten carriers",
      source: "40 person-days per month → under 3 hours", // src: R-NV, R-TT
    },
    {
      value: "€100K", // src: R-NV, R-TT; AF-report p.61; owner (confirmed as saved)
      label: "Saved in the first deployment",
      source: "First deployment", // src: R-NV, AF-report p.61; owner
    },
  ],
  meta: {
    role: "Data Scientist & Engineer Intern. Built on my supervisor's two-carrier notebook: the pipeline for ten carriers, the rules, the two models and the app.", // src: R-NV, R-TT; AF-report p.13, p.32
    period: "May 2025 – Dec 2025", // src: R-NV
    team: "Only intern on the build; the supervisor's notebook and the controllers' business knowledge came first", // src: AF-report p.7, p.13
    stack: ["Python", "scikit-learn", "pandas", "Streamlit"], // src: R-NV, R-TT
  },
  abstract:
    "Some business decisions are made by hand every month from files that partners send in their own formats, and each decision has to stay explainable. At Air France Industries that decision is which unit pays for each transport cost. I built readable rules for the lines they cover and two learned models for the rest, and the first deployment saved about **€100K**.", // src: AF-report p.7, p.8, p.61; AF-sout s.4, s.6; R-NV, R-TT; owner
  summary: {
    problem:
      "Controllers decided by hand which business unit pays for each cost, from ten carriers' files in ten formats and rules nobody had written down, and an audit needs each decision explained.", // src: AF-sout s.4, s.5, s.6
    built:
      "One pipeline that reads all ten formats, explicit rules for most lines, two learned models only for the lines the rules leave open, and a local app the controllers use themselves.", // src: AF-sout s.8-s.14
    result:
      "Rules settle about 80% of lines, the models score F1 0.99 and 0.88 on held-out data, and monthly work fell from 40 person-days to under 3 hours.", // src: AF-sout s.10; AF-report p.57; R-NV, R-TT
    outlook:
      "The same rules-first pattern could serve other recurring back-office decisions that need an audit trail, such as matching supplier invoices or allocating insurance claims. I have not tested it on any of them.", // src: AF-report p.64 (extension is a perspective)
  },
  keyMetrics: [
    {
      value: "40 days → 3 h", // src: R-NV, R-TT
      label: "Manual effort per month for the ten carriers",
      source: "Before: about 4 days per carrier × 10 carriers", // src: AF-sout s.4; AF-report p.61
    },
    {
      value: "€100K", // src: R-NV, R-TT; AF-report p.61; owner
      label: "Saved in the first deployment",
      source: "Abnormal duties and taxes found by the tool", // src: AF-report p.61, p.64; owner
    },
    {
      value: "0.99 / 0.88", // src: R-TT; AF-report p.57
      label: "F1 of the two models, on the main and the harder target",
      source: "Held-out 20% of 350K+ historical rows", // src: R-TT; AF-report p.33, p.35, p.57
    },
  ],
  parts: [
    {
      title: "The problem",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "Many companies turn partners' records into a business decision every month: who pays, what to approve, where to book it. The knowledge sits in people's habits, and the partners each send their files in their own layout. Code with fixed rules breaks on every new case, and a learned model alone is a black box that is hard to defend in front of an auditor.", // src: AF-report p.8, p.11; AF-sout s.5, s.6
            "Think of a shared bill from ten shops, each with its own receipt layout. Someone goes through it line by line and decides who owes what, using rules nobody wrote down. That was the job here. Each month ten carriers send Air France Industries Excel files with tens of thousands of lines, and controllers charge each cost to a business unit by hand, about 4 days per carrier.", // src: AF-report p.7, p.10, p.11, p.61; AF-sout s.4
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
            "I started by understanding how the controllers decide, then let each tool do what it is good at.", // src: AF-report p.11
          ],
        },
        {
          type: "diagram",
          id: "af-pipeline",
          caption:
            "Business rules first, two learned models for the lines left open, a dashboard for the results.",
        },
        {
          type: "list",
          items: [
            "One pipeline reads all ten formats and brings them to one common table, so the rest of the work happens once.", // src: AF-sout s.9
            "Explicit rules come first, because a rule is exact, readable and auditable, and about 80% of lines are of that kind.", // src: AF-report p.8, p.20; AF-sout s.10, s.11
            "Two learned models handle only the lines the rules cannot settle (a missing column, a bad format, a new case). They learn from past decisions and add to the rules.", // src: AF-report p.20, p.21; AF-sout s.11
            "Every line comes from a rule or from a prediction, and you can see which, so each allocation stays explainable.", // src: AF-sout s.6
            "The app runs locally, because the department could not use the cloud or a server, and it has a simple interface because the users are controllers who do not write code.", // src: AF-report p.12, p.18, p.26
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
            "I was the only intern on this build. Before I arrived my supervisor had started a Jupyter notebook that covered two carriers with hand-coded rules, and the controllers supplied the business knowledge. I built on that notebook, and the work listed below is mine.", // src: AF-report p.7, p.13, p.32
          ],
        },
        {
          type: "list",
          items: [
            "A modular Python pipeline for all ten carriers, with a configuration per carrier, automatic column detection, and cleaning of dates, amounts and currencies with consistency checks.", // src: AF-report p.17-20, p.32; AF-sout s.9
            "The rules that settle about 80% of lines and mark the others undetermined instead of guessing.", // src: AF-sout s.10
            "Two random forest classifiers (scikit-learn), one per target, applied only to the undetermined lines. They train on 350K+ historical rows covering €87M+ of operations, with a stratified 80/20 split.", // src: R-NV, R-TT; AF-report p.24, p.33, p.35, p.57
            "A Streamlit app with three tabs (carrier processing, multi-carrier merge, dashboard), packaged with its own Python so it runs without installation.", // src: AF-report p.26, p.36, p.61-62; AF-sout s.14
          ],
        },
        {
          type: "text",
          paragraphs: [
            "I chose random forests from a comparison of options in the literature and documentation (tolerance to noise, non-linear patterns, readable feature importance). I did not run experiments across model families. Feature importance lets controllers check that the model relies on the columns they themselves use. My own experiments were three versions of the random forest approach, which raised the global F1 from 0.77 to 0.84 and then 0.89.", // src: AF-report p.21, p.22, p.59, p.68-71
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
            "To test the approach I ran it on the real monthly files. I measured F1 on the held-out 20% of the historical data, read the confusion matrices, checked that the models rely on variables that make business sense, and compared results with allocations the controllers had already validated.", // src: R-TT; AF-report p.35, p.57, p.61; AF-sout s.13
          ],
        },
        {
          type: "chart",
          id: "af-before-after",
          caption:
            "Manual effort per month: 40 person-days before, under 3 hours after.", // src: R-NV, R-TT
        },
        {
          type: "text",
          paragraphs: [
            "Over 18 months of data, about €90M of allocated costs, the tool runs on all carriers and controllers use it on their own. In the first deployment it flagged abnormal duties and taxes paid to a supplier, and about **€100K was saved**. One reference file of about 49,000 lines, six months of one carrier, runs in about 450 seconds, and reading and writing Excel takes more than half of that.", // src: AF-report p.59-61, p.64; AF-sout s.17; owner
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
            "The pipeline for ten carriers with per-carrier configuration.", // src: AF-report p.32
            "Rules for about 80% of lines.", // src: AF-sout s.10
            "Two models for the remaining lines.", // src: AF-report p.24
            "A local app that controllers run themselves.", // src: AF-report p.61-62
          ],
          shown: [
            "F1 of 0.99 and 0.88 on held-out historical data.", // src: R-TT; AF-report p.57
            "40 person-days a month down to under 3 hours.", // src: R-NV, R-TT
            "About €100K saved in the first deployment.", // src: R-NV, R-TT; owner
          ],
          next: [
            "Retraining from the interface.", // src: AF-sout s.16
            "A quality score for incoming files.", // src: AF-sout s.16
            "Deployment on an internal server.", // src: AF-report p.64
            "Other back-office decisions with an audit trail, as a perspective only.",
          ],
        },
        {
          type: "list",
          items: [
            "The F1 scores come from a random split of historical data, not from a live comparison. The harder target has many rare classes, and its errors fall on costs that are assigned by hand in SAP.", // src: R-TT; AF-report p.35, p.57, p.58
            "The models depend on the quality of past allocations and of the source files.", // src: AF-sout s.16; AF-report p.64
            "The €100K was saved once, in the first deployment, and is not a yearly figure.", // src: AF-report p.61; R-TT; owner
            "This page shows no company data, only totals.",
          ],
        },
        {
          type: "text",
          paragraphs: [
            "The pattern is to settle with explicit rules what can be settled, and to let a model learn only the remainder from past decisions. It could fit other recurring back-office decisions that need an audit trail, such as matching supplier invoices to orders or allocating insurance claims. These are perspectives. I have not tried the approach on them.", // src: AF-report p.64 (perspective)
          ],
        },
      ],
    },
  ],
  links: [],
  seo: {
    title: "Air France Industries: automating a monthly cost decision | Anishan Sebanathan",
    description:
      "Automating transport cost allocation from ten carriers' files: readable rules first, two learned models for the rest. 40 person-days of monthly work now run in under 3 hours.", // src: R-NV, R-TT
  },
};
