import type { Project } from "../../types";

/* air-france-ml, English. Legend of the `// src:` comments: see ../../en.ts. */
export const airFranceMl: Project = {
  slug: "air-france-ml",
  title: "Air France Industries: automating a monthly cost decision",
  subtitle:
    "Splitting transport costs between business units from ten carriers' files, with every line explainable", // src: AF-report p.7, p.8; AF-sout s.4
  kicker: "Industry · Air France Industries, Paris",
  tagline:
    "Each month, cost controllers at Air France Industries spent 40 person-days assigning transport costs by hand from ten carriers' files. Readable rules now settle most lines and two learned models handle the rest, so every allocation stays explainable and the work takes **under 3 hours**.", // src: R-NV, R-TT; AF-sout s.4, s.10
  size: "medium",
  steps: [
    "Reading ten carriers' files…",
    "Rules first, learned models for the open lines…",
    "40 person-days → under 3 h a month",
  ], // src: R-NV, R-TT
  cover: { kind: "chart", id: "af-before-after" },
  cardMetrics: [
    {
      value: "40 days → 3 h", // src: R-NV, R-TT
      label: "Monthly work to assign transport costs from ten carriers' files",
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
    "Each month, cost controllers at Air France Industries decided by hand which business unit pays for each transport cost, working from ten carriers' files. I wrote explicit rules for the lines they settle and trained two models for the lines they leave open, so each allocation can still be explained to an auditor. Their monthly work went from 40 person-days to under 3 hours, and the first deployment saved about **€100K**.", // src: AF-report p.7, p.8, p.61; AF-sout s.4, s.6; R-NV, R-TT; owner
  summary: {
    problem:
      "Controllers spent 40 person-days a month deciding by hand which business unit pays for each cost, from ten carriers' files in ten formats and rules nobody had written down, and an audit needs each decision explained.", // src: AF-sout s.4, s.5, s.6; R-NV, R-TT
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
            "Each month, ten carriers send Air France Industries an Excel file with tens of thousands of lines, each in its own layout. A team of cost controllers goes through them and decides which business unit pays for each cost. That takes about 4 days per carrier, 40 person-days a month in all, and much of the logic lives in the controllers' habits. An audit still needs every decision explained.", // src: AF-report p.7, p.10, p.11, p.61; AF-sout s.4, s.6; R-NV, R-TT
            "The obvious automations both fall short. Code with fixed rules breaks on every case nobody anticipated, and a learned model on its own is a black box that is hard to defend in front of an auditor. Think of a shared bill from ten shops, each with its own receipt layout, split line by line using rules nobody wrote down. Many companies face this kind of job: turning partners' heterogeneous records into a monthly business decision.", // src: AF-report p.8, p.11; AF-sout s.5, s.6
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
            "I started from how the controllers decide, and for each part of the job I asked which tool does it best. For most of it, that is plain code.", // src: AF-report p.11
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
            "Explicit business rules come first. A rule is exact, readable and auditable, and about 80% of lines are of that kind, so they need no learning at all.", // src: AF-report p.8, p.20; AF-sout s.10, s.11
            "The rules mark the other lines as undetermined instead of guessing. Those are the lines with a missing column, a bad format or a new case, and only for them two learned models (random forests) predict from past decisions.", // src: AF-report p.20, p.21; AF-sout s.10, s.11
            "Every line comes from a rule or from a prediction, and you can see which, so each allocation stays explainable. This is the reason the model is limited to the remainder.", // src: AF-sout s.6
            "The app runs locally on the controllers' machines, because the department could not use the cloud or a server, and it has a simple interface because the users are controllers who do not write code.", // src: AF-report p.12, p.18, p.26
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
            "I chose random forests from a comparison of options in the literature and documentation (tolerance to noise, non-linear patterns, readable feature importance), without running experiments across model families. Feature importance lets controllers check that the model relies on the columns they use themselves. My own experiments were three versions of the random forest approach, which raised the global F1 from 0.77 to 0.84 and then 0.89.", // src: AF-report p.21, p.22, p.59, p.68-71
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
            "To test the approach I ran it on the real monthly files. I measured F1 on the held-out 20% of the historical data, checked that the models rely on variables that make business sense, and compared results with allocations the controllers had already validated.", // src: R-TT; AF-report p.35, p.57, p.61; AF-sout s.13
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
            "Over 18 months of data, about €90M of allocated costs, the tool runs on all carriers and the controllers use it on their own. For them, the month's allocation is a matter of hours. In the first deployment it flagged abnormal duties and taxes paid to a supplier, and about **€100K was saved**. A reference file of about 49,000 lines, six months of one carrier, runs in about 450 seconds, more than half of it reading and writing Excel.", // src: AF-report p.59-61, p.64; AF-sout s.17; owner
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
            "Rules for about 80% of lines, and two models for the rest.", // src: AF-sout s.10; AF-report p.24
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
          ],
        },
        {
          type: "text",
          paragraphs: [
            "The pattern is to settle with explicit rules what can be settled and to use a model only where the rules stop. It could fit other recurring back-office decisions that need an audit trail, such as matching supplier invoices to orders or allocating insurance claims. These are perspectives. I have not tried the approach on them.", // src: AF-report p.64 (perspective)
          ],
        },
      ],
    },
  ],
  links: [],
  seo: {
    title: "Air France Industries: automating a monthly cost decision | Anishan Sebanathan",
    description:
      "Cost controllers spent 40 person-days a month allocating transport costs by hand. Rules first, two learned models for the rest: under 3 hours now.", // src: R-NV, R-TT
  },
};
