/**
 * Every number shown by the charts and demos, with its source.
 * G = the GRA Project2 repository, A = the AE 8900 project folder.
 * Nothing here is estimated or read off an image.
 */

/* ------------------------------------------------ Engineering Studio (GRA) */

export type RoadsterRunId = "RUN-0001" | "RUN-0002" | "RUN-0003" | "RUN-0004" | "REF-R100";

export interface RoadsterRun {
  id: RoadsterRunId;
  /** Run number shown in the UI (REF-R100 is the unedited P3, shown as run 4). */
  n: number;
  /** Peak tire load at landing, N (RR-REQ-3, limit 18 000 N). null = not measured (the car never lands). */
  tireLoadN: number | null;
  /** Airtime, s (RR-REQ-1, limit >= 30 s). */
  airtimeS: number;
  /** Requirements met, of 9. */
  met: number;
  /** Largest loop angle reached, deg (only shown for the stall). */
  stallDeg?: number;
}

/**
 * Source: G/presentation/data/story.md sections 2-5 and
 * G/presentation/data/runs/<id>/result.json (measurements peak_tire_load, flight_duration;
 * scalars.max_track_angle). Requirements met: story.md table in section 0 and section 5.
 */
export const ROADSTER_RUNS: Record<RoadsterRunId, RoadsterRun> = {
  "RUN-0001": { id: "RUN-0001", n: 1, tireLoadN: 349523, airtimeS: 7.023, met: 3 },
  "RUN-0002": { id: "RUN-0002", n: 2, tireLoadN: null, airtimeS: 0, met: 1, stallDeg: 118 },
  "RUN-0003": { id: "RUN-0003", n: 3, tireLoadN: 326728, airtimeS: 7.0348, met: 3 },
  "RUN-0004": { id: "RUN-0004", n: 4, tireLoadN: 20013, airtimeS: 4.187, met: 7 },
  "REF-R100": { id: "REF-R100", n: 4, tireLoadN: 20503, airtimeS: 4.026, met: 7 },
};

/** RR-REQ-3 limit, N; RR-REQ-1 limit, s. Source: story.md section 2 table. */
export const TIRE_LIMIT_N = 18000;
export const AIRTIME_LIMIT_S = 30;
export const REQUIREMENTS_TOTAL = 9;

/** story.md section 7 and section 1: gas needed for a 30 s hover vs gas in the model tank. */
export const GAS_NEEDED_30S_KG = 1013;
export const GAS_IN_TANK_KG = 209;

/* ------------------------------------------------------ AE 8900 detection curve */

export type Strategy = "BOUNDARY" | "SYSTEMATIC" | "RANDOM";

export interface CurvePoint {
  n: number;
  mean: number;
  lo: number;
  hi: number;
}

/**
 * Source: A/Project/output/experiments/state-selection-v1/constructed.json,
 * analysis["constructed/pooled"].curves[S].curve[n] -> mean_detection, ci95.
 * The same values make A/Final_Presentation_figures/curve.png (charts.py, section D).
 */
export const DETECTION_CURVES: Record<Strategy, CurvePoint[]> = {
  BOUNDARY: [
    { n: 10, mean: 0.4053, lo: 0.333, hi: 0.5192 },
    { n: 30, mean: 0.5878, lo: 0.4976, hi: 0.7013 },
    { n: 100, mean: 0.7391, lo: 0.6376, hi: 0.8474 },
    { n: 300, mean: 0.8353, lo: 0.7279, hi: 0.9129 },
    { n: 1000, mean: 0.9046, lo: 0.8065, hi: 0.9618 },
    { n: 3000, mean: 0.9405, lo: 0.8687, hi: 0.9849 },
    { n: 10000, mean: 0.9547, lo: 0.9015, hi: 0.9934 },
  ],
  SYSTEMATIC: [
    { n: 10, mean: 0.4441, lo: 0.3512, hi: 0.5699 },
    { n: 30, mean: 0.6471, lo: 0.5198, hi: 0.7754 },
    { n: 100, mean: 0.7766, lo: 0.6247, hi: 0.9078 },
    { n: 300, mean: 0.8185, lo: 0.6615, hi: 0.9563 },
    { n: 1000, mean: 0.8434, lo: 0.6923, hi: 0.9727 },
    { n: 3000, mean: 0.8606, lo: 0.7233, hi: 0.9775 },
    { n: 10000, mean: 0.8683, lo: 0.7292, hi: 0.9796 },
  ],
  RANDOM: [
    { n: 10, mean: 0.3035, lo: 0.1913, hi: 0.4972 },
    { n: 30, mean: 0.3957, lo: 0.2504, hi: 0.6183 },
    { n: 100, mean: 0.4742, lo: 0.3223, hi: 0.7237 },
    { n: 300, mean: 0.5489, lo: 0.4146, hi: 0.7774 },
    { n: 1000, mean: 0.6422, lo: 0.5442, hi: 0.8148 },
    { n: 3000, mean: 0.7259, lo: 0.6497, hi: 0.8408 },
    { n: 10000, mean: 0.7503, lo: 0.6679, hi: 0.8684 },
  ],
};

/* ------------------------------------------------------------- Air France */

/**
 * Source: resume, TikTok MLE version (PDF)
 * ("40 person-days/month ... under 3 hours (~99% reduction)", "€100K in savings")
 * and the NVIDIA Applied AI version ("€100K in savings in the first deployment").
 * The 8 h person-day is a display assumption, stated in the chart.
 */
export const AF = {
  personDaysPerMonth: 40,
  hoursPerDay: 8,
  afterHoursUpperBound: 3,
  savingsKEur: 100,
};

/* ------------------------------------------------------- WAARDEN DOE (GC) */

/**
 * Source: A/Project/pptx/WAARDEN_11_EAB_Presentation.pdf
 * p.40 "2 Observations Tactics" (Ellipsoidal / Convex Hull, both Circular) and
 *      "4 Types of Suppression Agents";
 * p.42 team-size table and "Full Factorial (3 team sizes, 4 asset types) = 81 team configurations";
 * p.43 "2 observation tactics × 81 team configurations = 162 alternatives";
 * p.44 "4 wind speeds, 4 wind directions -> 16 wind configurations".
 * 2,592 runs: resumes ("2,592-run Design of Experiments"); 162 × 16 = 2,592.
 */
export const DOE = {
  agents: [
    { key: "heli", small: 0, medium: 2, large: 3 },
    { key: "amphib", small: 0, medium: 1, large: 2 },
    { key: "squads", small: 5, medium: 9, large: 18 },
    { key: "dozers", small: 1, medium: 3, large: 6 },
  ] as const,
  teamConfigs: 81,
  tactics: 2,
  alternatives: 162,
  windSpeeds: 4,
  windDirections: 4,
  windConfigs: 16,
  runs: 2592,
};
