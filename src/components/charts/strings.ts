import type { Locale } from "@/content/types";
import type { Strategy } from "./data";

const S = " "; // narrow no-break space (French typography)

const en = {
  tire: {
    axis: "TIRE LOAD AT LANDING, kN",
    run: (n: number) => `Run ${n}`,
    limit: "limit 18 kN",
    stalled: ["stalled on", (deg: number) => `the loop at ${deg}°`, "not measured"] as [string, (deg: number) => string, string],
    drop: (pct: number) => `${pct}% vs run 1`,
    changes: {
      "RUN-0001": ["baseline"],
      "RUN-0002": ["bigger tank,", "+50 kg reserve"],
      "RUN-0003": ["model tank,", "stiffer tires"],
      "RUN-0004": ["reserve 90 kg"],
      "REF-R100": ["reserve 100 kg"],
    },
    aria: (runs: string) => `Bar chart, broken vertical axis. Tire load at landing by run; the limit is 18 kN. ${runs}`,
    ariaRun: (n: number, kn: string) => `Run ${n}: ${kn} kN.`,
    ariaStall: (n: number, deg: number) => `Run ${n}: the car stalled on the loop at ${deg}°, so the landing load was not measured.`,
  },
  curve: {
    yAxis: "AVERAGE CHANCE OF FINDING THE ERROR",
    xAxis: "Test states per Rule Card (log scale)",
    pct: "%",
    band: "Shaded: 95% interval",
    names: { BOUNDARY: "Boundary", SYSTEMATIC: "Systematic", RANDOM: "Random" } as Record<Strategy, string>,
    aria: (series: string) =>
      `Line chart: average chance of finding the error against the number of test states per Rule Card, from 10 to 10,000 on a log scale, with 95% intervals. ${series}`,
    ariaSeries: (name: string, from: string, to: string) => `${name}: ${from} at 10 states, ${to} at 10,000.`,
  },
  af: {
    before: "Before",
    after: "After",
    personDays: "person-days / month",
    underThree: "under 3 h",
    pipeline: "automated pipeline + dashboard",
    pct: "%",
    lessTime: "less time",
    note: (days: number, h: number, total: number) => `Assumes ${h}-hour days: ${days} person-days × ${h} h = ${total} h per month.`,
    savingsValue: (k: number) => `€${k}K`,
    savings: "of wrongly billed duties and taxes found",
    aria: "Before: a manual process of 40 person-days per month, about 320 hours at 8 hours a day. After: an automated pipeline and dashboard that runs in under 3 hours, about 99% less time. About €100K of wrongly billed duties and taxes found in the first deployment.",
  },
  doe: {
    teams: "Team configurations",
    size: "Team size",
    agents: { heli: "Helicopters", amphib: "Amphibian aircraft", squads: "Fire squads", dozers: "Bulldozers" },
    sizes: { small: "Small", medium: "Medium", large: "Large" },
    teamsNote: "Full factorial: each of the 4 agent types at one of 3 team sizes, 3⁴ = 81.",
    tactics: "Observation tactics",
    tacticNames: ["Ellipsoidal, circular", "Convex hull, circular"],
    tacticsNote: (alt: number) => `81 teams × 2 tactics = ${alt} alternatives`,
    wind: "Wind configurations",
    windNote: (s: number, d: number) => `${s} wind speeds × ${d} wind directions`,
    runs: "simulation runs",
    legend: (teams: number, winds: number) => `One square per run: ${teams} team configurations × ${winds} wind configurations, for each tactic.`,
    aria: "Design of experiments: 81 team configurations (4 agent types, each at 3 team sizes) times 2 observation tactics gives 162 alternatives; times 16 wind configurations (4 speeds by 4 directions) gives 2,592 simulation runs.",
  },
};

export type ChartStrings = typeof en;

const fr: ChartStrings = {
  tire: {
    axis: "CHARGE PNEU À L’ATTERRISSAGE, kN",
    run: (n) => `Essai ${n}`,
    limit: "limite 18 kN",
    stalled: ["calée dans", (deg) => `la boucle à ${deg}°`, "non mesurée"],
    drop: (pct) => `${pct}${S}% vs essai 1`,
    changes: {
      "RUN-0001": ["référence"],
      "RUN-0002": ["réservoir agrandi,", "+50 kg de réserve"],
      "RUN-0003": ["réservoir d’origine,", "pneus plus durs"],
      "RUN-0004": ["réserve 90 kg"],
      "REF-R100": ["réserve 100 kg"],
    },
    aria: (runs) => `Diagramme en barres, axe vertical interrompu. Charge pneu à l’atterrissage par essai ; la limite est de 18 kN. ${runs}`,
    ariaRun: (n, kn) => `Essai ${n} : ${kn} kN.`,
    ariaStall: (n, deg) => `Essai ${n} : la voiture a calé dans la boucle à ${deg}°, la charge à l’atterrissage n’a donc pas été mesurée.`,
  },
  curve: {
    yAxis: "CHANCE MOYENNE DE TROUVER L’ERREUR",
    xAxis: "États de test par Rule Card (échelle log)",
    pct: `${S}%`,
    band: `Zone : intervalle à 95${S}%`,
    names: { BOUNDARY: "Frontières", SYSTEMATIC: "Systématique", RANDOM: "Aléatoire" },
    aria: (series) =>
      `Courbes : chance moyenne de trouver l’erreur selon le nombre d’états de test par Rule Card, de 10 à 10${S}000 en échelle log, avec intervalles à 95${S}%. ${series}`,
    ariaSeries: (name, from, to) => `${name} : ${from} à 10 états, ${to} à 10${S}000.`,
  },
  af: {
    before: "Avant",
    after: "Après",
    personDays: "jours-homme / mois",
    underThree: "moins de 3 h",
    pipeline: "pipeline automatisé + tableau de bord",
    pct: `${S}%`,
    lessTime: "de temps en moins",
    note: (days, h, total) => `Hypothèse de journées de ${h} h : ${days} jours-homme × ${h} h = ${total} h par mois.`,
    savingsValue: (k) => `${k}${S}k€`,
    savings: "de droits et taxes facturés à tort, repérés",
    aria: `Avant : un processus manuel de 40 jours-homme par mois, soit environ 320 heures à 8 heures par jour. Après : un pipeline automatisé et un tableau de bord qui tournent en moins de 3 heures, environ 99${S}% de temps en moins. Environ 100${S}k€ de droits et taxes facturés à tort, repérés au premier déploiement.`,
  },
  doe: {
    teams: "Configurations d’équipe",
    size: "Taille d’équipe",
    agents: { heli: "Hélicoptères", amphib: "Avions amphibies", squads: "Équipes au sol", dozers: "Bulldozers" },
    sizes: { small: "Petite", medium: "Moyenne", large: "Grande" },
    teamsNote: "Plan factoriel complet : chacun des 4 types d’agents à l’une des 3 tailles, 3⁴ = 81.",
    tactics: "Tactiques d’observation",
    tacticNames: ["Ellipsoïdale, circulaire", "Enveloppe convexe, circulaire"],
    tacticsNote: (alt) => `81 équipes × 2 tactiques = ${alt} alternatives`,
    wind: "Configurations de vent",
    windNote: (s, d) => `${s} vitesses × ${d} directions de vent`,
    runs: "simulations",
    legend: (teams, winds) => `Un carré par simulation : ${teams} configurations d’équipe × ${winds} configurations de vent, pour chaque tactique.`,
    aria: `Plan d’expériences : 81 configurations d’équipe (4 types d’agents, chacun à 3 tailles) fois 2 tactiques d’observation donnent 162 alternatives ; fois 16 configurations de vent (4 vitesses par 4 directions) donnent 2${S}592 simulations.`,
  },
};

export const CHART_STRINGS: Record<Locale, ChartStrings> = { en, fr };
