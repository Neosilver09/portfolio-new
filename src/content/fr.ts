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
 *   owner-3  Troisième brief du propriétaire et ses réponses écrites de candidature, 2026-12-12 (cadrage d'Engineering Studio, intérêt de l'industrie, résultats de PilotEat, présentation à l'EAB, article SciTech en préparation)
 * Typographie : " " = espace fine insecable (apres traitement), utilisee dans les
 * nombres, devant les unites et devant % : ? ! ;
 */

export const fr: Dictionary = {
  meta: {
    title: "Anishan Sebanathan, ingénieur aérospatial et logiciel",
    description:
      "Informatique, puis ingénierie aérospatiale (M.S. Georgia Tech). Je conçois des outils qui rendent du temps aux ingénieurs et vérifient ce que l'IA dit du code.", // src: R-NV ; owner-3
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
      { text: "Comment décide-t-il où l'IA a sa place ?", href: "/work/engineering-studio" },
      { text: "Est-il disponible en 2027 ?", href: "#contact" },
    ],
    askLabel: "Voir la réponse",
    headline: "J'aime travailler sur des **problèmes** que je ne sais pas encore résoudre.", // src: owner
    subline: "J'ai étudié l'informatique à Toulouse, puis l'ingénierie aérospatiale à Georgia Tech. Je pars de la façon dont les gens travaillent et de ce qui les freine, de l'ingénieur aérospatial au restaurateur, puis je construis ce qui les aide, avec l'IA quand c'est le bon outil.", // src: owner, owner-3, R-NV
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
      "Pour chaque projet, je pars des personnes qui ont le problème et de ce qui les freine. Je montre ensuite ce que j'ai construit et pourquoi, puis les tests, avec leurs résultats et leurs limites.",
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
          "Engineering Studio : les ingénieurs font déjà confiance à leurs outils de simulation, mais ils passent trop de temps à les manipuler : écrire du code, relier les outils, préparer les modèles. J'ai pris SysML v2 comme langage commun entre les ingénieurs, les agents IA et les outils de simulation, et construit avec LangChain et LangGraph un cadre d'agents modulaire qui orchestre les outils existants, avec des vérifications déterministes et une validation humaine. Après l'avoir présenté au laboratoire, avec la démarche de systems thinking qui le sous-tend, plusieurs professionnels de l'industrie ont contacté le laboratoire pour approfondir l'approche.", // src: R-NV ; owner-3 ; ES-cap
          "Recherche sur la vérification des explications d'une IA sur un logiciel existant (AE 8900) : avant de modifier ou de moderniser un logiciel, une entreprise doit savoir ce qu'il fait réellement, et une explication fausse propage ses erreurs dans les changements suivants. Je transforme l'explication en règle, je l'exécute à côté du vrai code sur les mêmes entrées (differential testing) et je liste chaque désaccord. Dans mon évaluation, qui incluait le logiciel d'évitement de collisions de la NASA, la méthode a détecté 13 des 14 explications fausses (93 %).", // src: AE-paper p.8–9 ; owner-3
          "Grand Challenges, équipes de 5 avec des encadrants de l'ASDL. Feux de forêt (SAAB) : j'ai co-piloté l'équipe, ajouté l'observation par drones à la simulation et écrit la logique d'affectation des ressources sous incertitude. J'ai présenté ce travail à des dirigeants de l'industrie à l'External Advisory Board de l'ASDL en mai 2026, et je prépare un article pour AIAA SciTech (en préparation, non publié). Navigation sans GPS (ONR) : j'ai dirigé le module ORB-SLAM et intégré la perception LiDAR et caméra ainsi que la fusion de capteurs.", // src: R-NV, R-TT ; owner-2 ; EAB p.1 ; owner-3
        ],
        metrics: [
          {
            value: "27 sur 27", // src: RESULTS §2, §5
            label: "Valeurs trouvées par un modèle local dans une réglementation de sécurité, chacune avec une citation",
            source: "Engineering Studio, un test sur une réglementation", // src: RESULTS §2
          },
          {
            value: "13 sur 14", // src: AE-draft p.11
            label: "Explications fausses de l'IA détectées lors des trois premières séries, sur une simulation sur grille et des logiciels de la NASA",
            source: "Évaluation AE 8900", // src: AE-draft p.11 ; AE-paper p.8–9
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
          "J'ai écrit un seul pipeline Python pour les dix formats, avec des règles explicites qui règlent environ 80 % des lignes, si bien que chacune de ces imputations s'explique ligne par ligne. Deux random forests ne traitent que les lignes que les règles laissent ouvertes. J'ai choisi le type de modèle après avoir comparé les options dans la littérature.", // src: AF-sout s.10 ; AF-report p.21-22, p.24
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
          "Démontrer qu'un système de vol respecte ses exigences prend beaucoup de temps d'analyse manuelle. J'ai automatisé en Python l'analyse de conformité de deux systèmes, ATA 22 (pilote automatique) et ATA 27 (commandes de vol), ce qui a réduit de 40 % le temps de traitement manuel.", // src: R-NV ; R-SE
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
      "J'aime découvrir de nouveaux domaines et comprendre comment les gens qui y travaillent réfléchissent et s'organisent. Ce qui m'intéresse le plus, c'est ce qui empêche une personne ou un système d'être plus efficace : deux outils qui ne se parlent pas, une tâche refaite à la main chaque mois, une étape que personne ne peut vérifier.", // src: owner-3
      "L'aérospatial me fait rêver depuis le début, parce que je voulais comprendre comment autant de systèmes complexes peuvent fonctionner ensemble vers un même objectif. J'ai choisi de maîtriser d'abord l'informatique, à l'ENSEEIHT à Toulouse, puis j'ai étudié l'ingénierie aérospatiale à Georgia Tech pour acquérir la vision des systèmes : comment les éléments interagissent et ce qui limite leur conception.", // src: owner, owner-3
      "Avant de choisir un outil, j'essaie de comprendre le problème et ses causes. À l'ASDL, j'ai regardé comment les ingénieurs travaillent vraiment avant de décider où l'IA pouvait intervenir, et j'en ai tiré un workflow où ils gardent les décisions. Chez Air France, les règles simples sont passées avant le machine learning, et les modèles ne traitent que les lignes que les règles laissent ouvertes. PilotEat est un produit que j'ai fondé pour les restaurants indépendants, en travaillant directement avec mon premier client. J'ai présenté Engineering Studio à mon laboratoire, et notre travail sur les feux de forêt à des dirigeants de l'industrie, membres de l'External Advisory Board de l'ASDL.", // src: owner-3 ; AF-sout s.10 ; EAB p.1
      "Je vois l'IA comme un levier. Nous décidons où nous voulons aller, d'un point A à un point B, et l'IA nous aide à y arriver plus vite et avec moins de ressources, pour que chacun passe son temps là où son expertise et son jugement comptent. Si une tâche se fait mieux et plus sûrement sans IA, je ne vois aucune raison d'en ajouter.", // src: owner, owner-3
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
    text: "Je cherche un poste en développement logiciel, en aérospatial ou en R&D à partir de **février 2027**, et je peux travailler aux États-Unis sous OPT. J'aime m'asseoir avec les gens pour comprendre ce qui les freine : si vous avez un problème de ce genre, j'aimerais en discuter.", // src: R-NV
    email: "anishan.sebanathan@outlook.com",
    linkedin: "https://www.linkedin.com/in/anishan-sebanathan",
    github: "https://github.com/Neosilver09",
    copy: "Copier l'e-mail",
    copied: "Copié",
    write: "Écrire à Anishan…",
    writeLabel: "Écrire un e-mail à Anishan",
    suggestions: ["Parler d'un problème qui ralentit votre équipe", "Poser une question sur Engineering Studio", "Prendre un café à Atlanta"],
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
