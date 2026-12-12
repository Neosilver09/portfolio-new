import type { Dictionary } from "./types";
import { engineeringStudio } from "./projects/fr/engineering-studio";
import { aiRuleChecking } from "./projects/fr/ai-rule-checking";
import { airFranceMl } from "./projects/fr/air-france-ml";
import { piloteat } from "./projects/fr/piloteat";
import { grandChallenges } from "./projects/fr/grand-challenges";

/*
 * Legende des sources (commentaires `// src:`), identique a en.ts.
 *   R-NV     CV NVIDIA Applied AI
 *   R-TT     CV TikTok MLE
 *   story.md GRA Project2, presentation/data/story.md (§ = section)
 *   RESULTS  GRA Project2, docs/RESULTS.md
 *   README   GRA Project2, README.md
 *   AE-ES    AE8900 Executive Summary
 *   AE-draft AE8900 Final Draft (p. = page)
 *   AE-script AE8900 speaker_script.md (s. = diapositive)
 *   AE-demo  AE8900 demo_video_narration.md
 *   EAB      WAARDEN_11_EAB_Presentation.pdf (p. = page)
 *   R-SE     CV Systems Engineering (même dossier)
 *   owner    Propos du propriétaire dans le brief éditorial, 2026-12-11 (motivations, parcours, usage de l'IA)
 * Typographie : " " = espace fine insecable (apres traitement), utilisee dans les
 * nombres, devant les unites et devant % : ? ! ;
 */

export const fr: Dictionary = {
  meta: {
    title: "Anishan Sebanathan, ingénieur aérospatial et logiciel",
    description:
      "Ingénieur aérospatial et logiciel (M.S. Georgia Tech, GPA 4,0) : systèmes complexes et IA utile à l'ingénierie. Chaque projet présente le problème, ce que j'ai construit, comment je l'ai testé et ses limites.", // src: R-NV (GPA 4.0) ; owner-2
  },

  nav: {
    work: "Projets",
    experience: "Parcours",
    about: "À propos",
    contact: "Contact",
    menu: "Menu",
    close: "Fermer",
    switchLabel: "Read in English",
  },

  hero: {
    prompt: "Quels problèmes intéressent Anishan ?",
    thinking: "Réflexion…",
    questions: [
      { text: "Pourquoi l'informatique avant l'aérospatial ?", href: "#about" },
      { text: "Montre-moi une démo qui tourne", href: "/work/engineering-studio#demo-design-loop" },
      { text: "Qu'a-t-il livré chez Air France ?", href: "/work/air-france-ml" },
      { text: "Est-il disponible en 2027 ?", href: "#contact" },
    ],
    askLabel: "Voir la réponse",
    headline: "J'aime travailler sur des **problèmes** que je ne sais pas encore résoudre.", // src: owner
    subline: "J'ai étudié l'informatique à l'ENSEEIHT, à Toulouse, puis l'ingénierie aérospatiale à Georgia Tech. Je travaille sur la conception de systèmes complexes, comme les véhicules, et sur la compréhension des logiciels existants, avec l'IA là où elle aide vraiment.", // src: owner, owner-2, R-NV
    facts: [
      "M.S. Georgia Tech · **GPA 4,0**", // src: R-NV
      "Disponible dès février 2027 · OPT américain (STEM, jusqu'à 3 ans)", // src: R-NV
      "Citoyen de l'UE",
    ],
    ctaWork: "Voir les projets",
    ctaContact: "Me contacter",
    media: { id: "es-hero" },
  },


  work: {
    eyebrow: "Projets",
    title: "Ce sur quoi j'ai travaillé",
    intro:
      "Chaque projet part d'un problème général que beaucoup rencontrent aujourd'hui. J'explique ce que j'ai construit pour y répondre, puis le cas d'étude qui m'a servi à le tester, avec ses résultats et ses limites.",
    readMore: "Lire la suite",
  },

  projects: [engineeringStudio, aiRuleChecking, airFranceMl, piloteat, grandChallenges],

  also: {
    title: "Autres réalisations",
    items: [
      {
        title: "Bubblerob : localisation EKF/SLAM",
        text: "Un robot mobile sous ROS2. Un filtre de Kalman étendu fusionne odométrie, centrale inertielle et LiDAR en une seule estimation de position, et un front-end SLAM par recalage de scans construit la carte et reconnaît les lieux déjà visités.", // src: R-TT
      },
      {
        title: "Prototype de la réglementation à la simulation",
        text: "C'est devenu le premier test d'Engineering Studio. Un modèle de langage local lit une réglementation américaine sur le contrôle de stabilité (49 CFR 571.126), deux modèles SysML v2 sont générés et validés, PyChrono simule et du code rend les verdicts. En une exécution, il a trouvé **les 27 paramètres**, chacun avec une citation du texte, et les 26 simulations sont allées à leur terme.", // src: RESULTS §2
      },
    ],
  },

  experience: {
    eyebrow: "Parcours",
    title: "Recherche et industrie",
    jobs: [
      {
        org: "Georgia Tech · Aerospace Systems Design Laboratory (ASDL)",
        role: "Graduate Research Assistant",
        period: "Jan. 2026 – présent", // src: R-NV
        place: "Atlanta, GA",
        bullets: [
          "Encadrants : Pr Dimitri Mavris et Dr Michael Balchanos. Mes recherches portent sur l'IA dans la conception et l'optimisation fondées sur les modèles (MBSE, MDAO).", // src: R-NV
          "Engineering Studio : tester une idée d'ingénierie demande beaucoup de travail technique avant d'avoir une réponse. Je construis un workflow où l'IA fait les étapes techniques, comme extraire des valeurs d'une réglementation et proposer des modifications de conception, tandis que l'ingénieur fixe les objectifs et valide chaque modification. Du code vérifie chaque exigence.", // src: R-NV ; owner-2 ; ES-cap
          "Comprendre un logiciel existant avec l'IA (AE 8900) : avant de modifier ou de migrer un logiciel, il faut savoir ce qu'il fait. Ma méthode transforme l'explication d'une IA en règle, exécute le code d'origine et la règle sur les mêmes entrées, et liste chaque désaccord. Testée sur une simulation sur grille et sur DAIDALUS et ICAROUS de la NASA.", // src: R-NV ; owner-2 ; AE-paper
          "Grand Challenges, équipes de 5 avec des encadrants de l'ASDL. Feux de forêt (SAAB) : j'ai co-piloté l'équipe, ajouté l'observation par drones à la simulation et écrit la logique d'affectation des ressources sous incertitude. Navigation sans GPS (ONR) : j'ai dirigé le module ORB-SLAM et intégré la perception LiDAR et caméra ainsi que la fusion de capteurs.", // src: R-NV, R-TT ; owner-2
        ],
        metrics: [
          {
            value: "27 sur 27", // src: RESULTS §2, §5
            label: "Valeurs trouvées par l'IA dans une réglementation de sécurité, chacune avec une citation",
            source: "Engineering Studio, test sur la réglementation", // src: RESULTS §2
          },
          {
            value: "13 sur 14", // src: AE-draft p.11
            label: "Explications fausses de l'IA détectées lors des trois premières séries de tests",
            source: "AE 8900", // src: AE-draft p.11
          },
        ],
      },
      {
        org: "Air France Industries",
        role: "Stagiaire data scientist et ingénieur",
        period: "Mai 2025 – déc. 2025", // src: R-NV
        place: "Paris, France",
        bullets: [
          "Chaque mois, les contrôleurs imputaient à la main les coûts de transport aux unités, à partir des fichiers de dix transporteurs en dix formats : 40 jours-homme par mois. Je suis parti d'un notebook que mon tuteur avait commencé pour deux transporteurs.", // src: R-NV, R-TT ; AF-report p.7, p.13
          "J'ai écrit un seul pipeline Python pour les dix formats, avec des règles explicites qui règlent environ 80 % des lignes. Deux random forests ne traitent que les lignes que les règles laissent ouvertes, ce qui garde chaque imputation explicable. Le choix du modèle vient d'une comparaison dans la littérature.", // src: AF-sout s.10 ; AF-report p.21-22, p.24
          "Entraînement sur plus de 350 000 lignes historiques couvrant plus de 87 M€ d'opérations : **F1 de 0,99** sur la cible principale et de 0,88 sur la plus difficile. Une application Streamlit locale fait le travail mensuel en **moins de 3 heures**, et le premier déploiement a fait économiser environ 100 k€.", // src: R-NV, R-TT ; AF-report p.57, p.61
        ],
        metrics: [
          {
            value: "40 jours → 3 h", // src: R-NV
            label: "Travail manuel mensuel",
          },
          {
            value: "100 k€", // src: R-NV ; AF-report p.61
            label: "économisés dès le premier déploiement",
          },
        ],
      },
      {
        org: "Airbus",
        role: "Stagiaire en validation des systèmes de vol",
        period: "Juin 2024 – août 2024", // src: R-NV
        place: "Toulouse, France",
        bullets: [
          "Démontrer qu'un système de vol respecte ses exigences demande beaucoup d'analyse manuelle. J'ai automatisé en Python l'analyse de conformité de deux systèmes, ATA 22 (pilote automatique) et ATA 27 (commandes de vol), ce qui a réduit de 40 % le temps de traitement manuel.", // src: R-NV ; R-SE
          "J'ai laissé à l'équipe de validation des outils réutilisables de traitement de données et de traçabilité.", // src: R-NV
        ],
        metrics: [
          {
            value: "−40 %", // src: R-NV
            label: "de temps de traitement manuel",
          },
        ],
      },
    ],
    educationTitle: "Formation",
    education: [
      {
        name: "Georgia Institute of Technology",
        degree: "M.S. Aerospace Engineering",
        period: "Jan. 2025 – déc. 2026", // src: R-NV
        detail:
          "**GPA 4,0/4,0**. Atlanta, GA. Machine learning, optimisation des systèmes d'ingénierie, ingénierie des systèmes de systèmes.", // src: R-NV
      },
      {
        name: "INP-ENSEEIHT",
        degree: "M.S. Informatique / Sciences du numérique",
        period: "Sept. 2022 – jan. 2025", // src: R-NV
        detail: "Toulouse, France. Génie logiciel, traitement du big data, machine learning.",
      },
    ],
  },

  skills: {
    eyebrow: "Compétences",
    title: "Les outils avec lesquels je travaille",
    groups: [
      {
        name: "Programmation",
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
        name: "Ingénierie",
        items: [
          "MBSE",
          "SysML v2",
          "MDAO (OpenMDAO)",
          "Vérification des exigences",
          "Simulation",
          "Plans d'expériences",
        ], // src: R-NV
      },
      {
        name: "Infrastructure et outils",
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
        name: "IA et agents",
        items: [
          "Harnais LLM (skills, tests)",
          "Évaluation des sorties d'IA",
          "LangGraph",
          "LangChain",
          "Ollama",
          "Claude Code",
          "Codex",
        ], // src: R-NV
      },
    ],
  },

  about: {
    eyebrow: "À propos",
    title: "L'informatique d'abord, puis l'aérospatial",
    paragraphs: [
      "L'aérospatial me fait rêver depuis le début. J'étais fasciné de voir des systèmes très complexes interagir et fonctionner ensemble vers un même objectif.",
      "J'ai commencé par l'informatique, à l'ENSEEIHT à Toulouse, parce que je voulais la maîtriser avant de l'appliquer à l'ingénierie. J'ai ensuite étudié l'ingénierie aérospatiale à Georgia Tech pour comprendre les systèmes : comment leurs éléments interagissent et ce qui contraint leur conception. J'ai pensé ces deux formations comme un seul parcours.",
      "J'aime réfléchir de façon structurée, guidé par la curiosité. Face à un problème, je cherche sa source, je me demande pourquoi il existe, je repère les interactions qui le provoquent et j'essaie plusieurs façons de le résoudre. Les problèmes difficiles m'attirent, surtout ceux pour lesquels les solutions existantes ne suffisent pas.",
      "Je vois l'IA comme un moyen d'étendre ce que les gens savent faire : elle accélère l'apprentissage, la compréhension, l'expérimentation et le développement. Je pars d'un vrai problème, puis je regarde quelles technologies peuvent aider. Engineering Studio applique cette idée au travail d'ingénierie, et PilotEat m'a en partie servi à tester jusqu'où l'IA peut accélérer mon propre apprentissage et mon développement.",
    ],
    languagesTitle: "Langues",
    languages: [
      { name: "Anglais", level: "Courant" },
      { name: "Français", level: "Langue maternelle" },
      { name: "Tamoul", level: "Langue maternelle" },
      { name: "Allemand", level: "B1" }, // src: R-NV
      { name: "Japonais", level: "B2" }, // src: R-NV
    ],
  },

  contact: {
    eyebrow: "Contact",
    title: "Parlons-en",
    text: "Je cherche un poste en développement logiciel, en aérospatial ou en R&D à partir de **février 2027**, et je peux travailler aux États-Unis sous OPT. Si vous avez un problème difficile, j'aimerais en discuter.", // src: R-NV
    email: "anishan.sebanathan@outlook.com",
    linkedin: "https://www.linkedin.com/in/anishan-sebanathan",
    github: "https://github.com/Neosilver09",
    copy: "Copier l'e-mail",
    copied: "Copié",
    write: "Écrire à Anishan…",
    writeLabel: "Écrire un e-mail à Anishan",
    suggestions: ["Parler d'un problème difficile", "Poser une question sur Engineering Studio", "Prendre un café à Atlanta"],
  },

  footer: { line: "Anishan Sebanathan · Informatique et ingénierie aérospatiale" },

  ui: {
    abstract: "Résumé",
    summarizing: "Synthèse en cours…",
    overview: "Vue d'ensemble",
    readDetails: "Lire le détail",
    problem: "Le problème",
    built: "Ce que j'ai construit",
    result: "Ce que montrent les essais",
    outlook: "La suite",
    keyNumbers: "Résultats mesurés",
    scopeBuilt: "Construit et fonctionnel",
    scopeShown: "Montré par les expériences",
    scopeNext: "Pas encore fait",
    orgs: "Là où j'ai travaillé",
    source: "Source",
    figure: "Fig.",
    role: "Rôle",
    period: "Période",
    team: "Équipe",
    stack: "Stack",
    links: "Liens",
    gallery: "Galerie",
    nextProject: "Projet suivant",
    backToWork: "Retour aux projets",
    play: "Lecture",
    pause: "Pause",
    close: "Fermer",
    notFoundTitle: "Page introuvable",
    notFoundText: "Cette page n'existe pas. Les projets sont sur la page d'accueil.",
    home: "Accueil",
    mainNav: "Navigation principale",
    email: "E-mail",
    skipToContent: "Aller au contenu",
    previous: "Précédent",
    next: "Suivant",
  },
};
