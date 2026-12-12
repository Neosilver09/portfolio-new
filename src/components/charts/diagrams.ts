import type { DiagramId } from "@/content/types";

export type NodeKind = "data" | "ai" | "human" | "code" | "pass" | "fail" | "focus";

type L<T> = { en: T; fr: T };

export interface NodeSpec {
  id: string;
  kind: NodeKind;
  label: L<string[]>;
  tag?: L<string>;
  /** Show PASS / FAIL chips (deterministic verdict). */
  chips?: boolean;
}

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Layout {
  w: number;
  h: number;
  boxes: Record<string, Box>;
  /** Loop-back connector: start point and the rest of the path (after M). */
  loop?: { start: [number, number]; rest: string; label?: { x: number; y: number; rotate?: number } };
}

export interface DiagramSpec {
  nodes: NodeSpec[];
  edges: [string, string][];
  /** Nodes the accent token travels through, in order. */
  route: string[];
  /** Loop: last node of the route back to `to`. */
  loop?: { to: string; label: L<string> };
  aria: L<string>;
  wide: Layout;
  narrow: Layout;
}

/* helpers for regular layouts */
const row = (ids: string[], x0: number, step: number, w: number, y: number, h: number) =>
  Object.fromEntries(ids.map((id, i) => [id, { x: x0 + i * step, y, w, h }]));
const col = (ids: string[], x: number, w: number, y0: number, step: number, h: number) =>
  Object.fromEntries(ids.map((id, i) => [id, { x, y: y0 + i * step, w, h }]));

const ES_IDS = ["model", "ai", "eng", "sim", "verdict", "trace"];
const AF_IDS = ["rows", "rules", "unresolved", "rf", "dash", "ctrl"];

export const DIAGRAMS: Record<DiagramId, DiagramSpec> = {
  "es-loop": {
    nodes: [
      { id: "model", kind: "data", tag: { en: "SysML v2", fr: "SysML v2" }, label: { en: ["Shared model,", "requirements"], fr: ["Modèle partagé,", "exigences"] } },
      { id: "ai", kind: "ai", tag: { en: "AI", fr: "IA" }, label: { en: ["AI proposes", "a change"], fr: ["L’IA propose", "un changement"] } },
      { id: "eng", kind: "human", tag: { en: "Engineer", fr: "Ingénieur" }, label: { en: ["Engineer", "decides"], fr: ["L’ingénieur", "décide"] } },
      { id: "sim", kind: "data", tag: { en: "Existing tool", fr: "Outil existant" }, label: { en: ["Physics", "simulation"], fr: ["Simulation", "physique"] } },
      { id: "verdict", kind: "code", tag: { en: "Code", fr: "Code" }, label: { en: ["Code checks", "requirements"], fr: ["Le code vérifie", "les exigences"] }, chips: true },
      { id: "trace", kind: "data", tag: { en: "Record", fr: "Trace" }, label: { en: ["Every run", "recorded"], fr: ["Chaque essai", "enregistré"] } },
    ],
    edges: [
      ["model", "ai"],
      ["ai", "eng"],
      ["eng", "sim"],
      ["sim", "verdict"],
      ["verdict", "trace"],
    ],
    route: ES_IDS.slice(1),
    loop: { to: "ai", label: { en: "next proposal", fr: "proposition suivante" } },
    aria: {
      en: "Design loop, run by a fixed workflow that stops for the engineer: a shared system model (SysML v2) holds the parts and the requirements; the AI reads it and proposes a change; the engineer decides whether it runs; an existing physics simulation tool runs it; plain code checks each requirement against its limit and gives pass or fail; every run is recorded with who decided what, and the loop starts again with the next proposal.",
      fr: "Boucle de conception, conduite par un workflow fixe qui s’arrête pour l’ingénieur : un modèle partagé du système (SysML v2) contient les pièces et les exigences ; l’IA le lit et propose un changement ; l’ingénieur décide s’il est lancé ; un outil de simulation physique existant l’exécute ; du code simple compare chaque exigence à sa limite et rend un verdict réussi ou échoué ; chaque essai est enregistré avec qui a décidé quoi, puis la boucle reprend avec la proposition suivante.",
    },
    wide: {
      w: 960,
      h: 214,
      boxes: row(ES_IDS, 8, 158, 136, 26, 96),
      loop: {
        start: [790 + 76, 122],
        rest: "C866 172 852 186 822 186 L270 186 C240 186 234 172 234 122",
        label: { x: 548, y: 186 },
      },
    },
    narrow: {
      w: 360,
      h: 548,
      boxes: col(ES_IDS, 22, 262, 10, 90, 64),
      loop: {
        start: [284, 492],
        rest: "C326 492 338 480 338 460 L338 164 C338 144 326 132 284 132",
        label: { x: 338, y: 312, rotate: -90 },
      },
    },
  },

  "ae-method": {
    nodes: [
      { id: "code", kind: "code", tag: { en: "Code", fr: "Code" }, label: { en: ["Existing", "code"], fr: ["Code", "existant"] } },
      { id: "card", kind: "ai", tag: { en: "AI", fr: "IA" }, label: { en: ["Rule written", "by the AI"], fr: ["Règle écrite", "par l’IA"] } },
      { id: "states", kind: "data", tag: { en: "Tests", fr: "Tests" }, label: { en: ["Same test", "inputs"], fr: ["Mêmes entrées", "de test"] } },
      { id: "compare", kind: "code", tag: { en: "Code", fr: "Code" }, label: { en: ["Compare", "decisions"], fr: ["Comparer les", "décisions"] } },
      { id: "match", kind: "pass", label: { en: ["Match ✓"], fr: ["Accord ✓"] } },
      { id: "cex", kind: "fail", label: { en: ["Counter-", "example ✗"], fr: ["Contre-", "exemple ✗"] } },
      { id: "report", kind: "data", tag: { en: "Report", fr: "Rapport" }, label: { en: ["Report with", "examples"], fr: ["Rapport avec", "exemples"] } },
    ],
    edges: [
      ["code", "states"],
      ["card", "states"],
      ["states", "compare"],
      ["compare", "match"],
      ["compare", "cex"],
      ["match", "report"],
      ["cex", "report"],
    ],
    route: ["card", "states", "compare", "cex", "report"],
    aria: {
      en: "Method: the existing code and the rule the AI wrote from it receive the same test inputs; their decisions are compared; where they agree, the rule is not refuted on those inputs; where they differ, the input is kept as a counterexample; both go into a report.",
      fr: "Méthode : le code existant et la règle que l’IA en a tirée reçoivent les mêmes entrées de test ; leurs décisions sont comparées ; là où elles concordent, la règle n’est pas réfutée sur ces entrées ; là où elles divergent, l’entrée est gardée comme contre-exemple ; les deux vont dans un rapport.",
    },
    wide: {
      w: 960,
      h: 250,
      boxes: {
        code: { x: 8, y: 16, w: 150, h: 88 },
        card: { x: 8, y: 146, w: 150, h: 88 },
        states: { x: 206, y: 81, w: 150, h: 88 },
        compare: { x: 404, y: 81, w: 150, h: 88 },
        match: { x: 602, y: 16, w: 150, h: 88 },
        cex: { x: 602, y: 146, w: 150, h: 88 },
        report: { x: 802, y: 81, w: 150, h: 88 },
      },
    },
    narrow: {
      w: 360,
      h: 500,
      boxes: {
        code: { x: 14, y: 10, w: 158, h: 72 },
        card: { x: 188, y: 10, w: 158, h: 72 },
        states: { x: 55, y: 118, w: 250, h: 64 },
        compare: { x: 55, y: 218, w: 250, h: 64 },
        match: { x: 14, y: 318, w: 158, h: 64 },
        cex: { x: 188, y: 318, w: 158, h: 64 },
        report: { x: 55, y: 424, w: 250, h: 64 },
      },
    },
  },

  "af-pipeline": {
    nodes: [
      { id: "rows", kind: "data", tag: { en: "Data", fr: "Données" }, label: { en: ["Cost-allocation", "rows"], fr: ["Lignes", "d’imputation"] } },
      { id: "rules", kind: "code", tag: { en: "Rules", fr: "Règles" }, label: { en: ["Business", "rules"], fr: ["Règles", "métier"] } },
      { id: "unresolved", kind: "data", tag: { en: "Left over", fr: "Reste" }, label: { en: ["Unresolved", "rows"], fr: ["Lignes non", "résolues"] } },
      { id: "rf", kind: "ai", tag: { en: "ML", fr: "ML" }, label: { en: ["2 random-forest", "classifiers"], fr: ["2 classifieurs", "random forest"] } },
      { id: "dash", kind: "data", tag: { en: "App", fr: "App" }, label: { en: ["Streamlit", "dashboard"], fr: ["Tableau de bord", "Streamlit"] } },
      { id: "ctrl", kind: "human", tag: { en: "Decision", fr: "Décision" }, label: { en: ["Controllers"], fr: ["Contrôleurs", "de gestion"] } },
    ],
    edges: [
      ["rows", "rules"],
      ["rules", "unresolved"],
      ["unresolved", "rf"],
      ["rf", "dash"],
      ["dash", "ctrl"],
    ],
    route: AF_IDS,
    aria: {
      en: "Pipeline: cost-allocation rows go through the business rules; the rows they cannot resolve go to two random-forest classifiers; results appear in a Streamlit dashboard used by the controllers.",
      fr: "Chaîne : les lignes d’imputation passent par les règles métier ; les lignes non résolues vont à deux classifieurs random forest ; les résultats s’affichent dans un tableau de bord Streamlit utilisé par les contrôleurs de gestion.",
    },
    wide: { w: 960, h: 150, boxes: row(AF_IDS, 8, 158, 136, 26, 96) },
    narrow: { w: 360, h: 548, boxes: col(AF_IDS, 49, 262, 10, 90, 64) },
  },

  "gc-onr-pipeline": {
    nodes: [
      { id: "cam", kind: "data", tag: { en: "Sensor", fr: "Capteur" }, label: { en: ["Camera"], fr: ["Caméra"] } },
      { id: "lidar", kind: "data", tag: { en: "Sensor", fr: "Capteur" }, label: { en: ["LiDAR"], fr: ["LiDAR"] } },
      { id: "orb", kind: "focus", tag: { en: "My module", fr: "Mon module" }, label: { en: ["ORB-SLAM visual", "odometry"], fr: ["Odométrie visuelle", "ORB-SLAM"] } },
      { id: "fusion", kind: "data", tag: { en: "Estimation", fr: "Estimation" }, label: { en: ["State estimate,", "sensor fusion"], fr: ["Estimation d’état,", "fusion capteurs"] } },
      { id: "nav", kind: "data", tag: { en: "Planning", fr: "Planification" }, label: { en: ["ROS2", "navigation"], fr: ["Navigation", "ROS2"] } },
      { id: "boat", kind: "data", tag: { en: "Simulation", fr: "Simulation" }, label: { en: ["Boat in", "Gazebo"], fr: ["Bateau dans", "Gazebo"] } },
    ],
    edges: [
      ["cam", "orb"],
      ["orb", "fusion"],
      ["lidar", "fusion"],
      ["fusion", "nav"],
      ["nav", "boat"],
    ],
    route: ["cam", "orb", "fusion", "nav", "boat"],
    loop: { to: "cam", label: { en: "closed loop", fr: "boucle fermée" } },
    aria: {
      en: "Navigation stack: camera images go to ORB-SLAM visual odometry; its output and the LiDAR feed the state estimate through sensor fusion; ROS2 navigation steers the boat in the Gazebo simulation, which closes the loop back to the sensors.",
      fr: "Chaîne de navigation : les images de la caméra vont à l’odométrie visuelle ORB-SLAM ; sa sortie et le LiDAR alimentent l’estimation d’état par fusion de capteurs ; la navigation ROS2 pilote le bateau dans la simulation Gazebo, ce qui referme la boucle vers les capteurs.",
    },
    wide: {
      w: 960,
      h: 284,
      boxes: {
        cam: { x: 30, y: 18, w: 146, h: 84 },
        lidar: { x: 30, y: 152, w: 146, h: 84 },
        orb: { x: 222, y: 18, w: 160, h: 84 },
        fusion: { x: 426, y: 85, w: 160, h: 84 },
        nav: { x: 620, y: 85, w: 146, h: 84 },
        boat: { x: 806, y: 85, w: 146, h: 84 },
      },
      loop: {
        start: [879, 169],
        rest: "C879 240 866 266 836 266 L36 266 C16 266 10 254 10 236 L10 80 C10 66 16 60 30 60",
        label: { x: 458, y: 266 },
      },
    },
    narrow: {
      w: 360,
      h: 500,
      boxes: {
        cam: { x: 24, y: 10, w: 150, h: 66 },
        lidar: { x: 192, y: 10, w: 150, h: 66 },
        orb: { x: 24, y: 112, w: 150, h: 72 },
        fusion: { x: 60, y: 222, w: 250, h: 64 },
        nav: { x: 60, y: 322, w: 250, h: 64 },
        boat: { x: 60, y: 422, w: 250, h: 64 },
      },
      loop: {
        start: [60, 454],
        rest: "C22 454 8 442 8 420 L8 62 C8 48 14 43 24 43",
      },
    },
  },
};
