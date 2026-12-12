import type { Project } from "../../types";

/* grand-challenges, French. Legend of the `// src:` comments: see ../../en.ts (same keys). */
export const grandChallenges: Project = {
  slug: "grand-challenges",
  title: "ASDL Grand Challenges : décider avec une information en retard, et naviguer sans GPS",
  subtitle:
    "Deux projets de recherche en équipes de cinq à Georgia Tech : la lutte contre les feux de forêt et un bateau sans GPS, étudiés en simulation", // src: R-NV, R-TT
  kicker: "Recherche en équipe · Georgia Tech ASDL",
  tagline:
    "Les commandants qui luttent contre un feu de forêt décident où envoyer leurs moyens à partir d'une image en retard et incomplète, et un bateau autonome doit continuer à fonctionner quand le GPS disparaît. En simulation, notre équipe a testé si des drones qui observent un feu aident la réponse, et j'ai dirigé l'estimation de position par caméra du bateau.", // src: R-NV, R-TT ; EAB p.20, p.21, p.50
  size: "medium",
  steps: [
    "Des drones observent le feu…",
    "Choix des moyens à envoyer…",
    "11 à 26 % de surface brûlée en moins (préliminaire)",
  ], // src: EAB p.50 (calculé d'après le graphique)
  cover: { kind: "media", media: { id: "gc-waarden-1" } },
  cardMetrics: [
    {
      value: "11–26 %", // src: EAB p.50 (graphique lu : 11,5 %, 25,6 %, 17,6 %)
      label: "de surface brûlée en moins avec 6 drones qu'avec 0, selon le temps de réponse (préliminaire, un seul feu simulé)",
    },
    {
      value: "2 592", // src: R-NV, R-TT ; EAB p.43-44 (162 × 16)
      label: "Simulations dans l'expérience sur les feux de forêt",
    },
  ],
  meta: {
    role: "Feux de forêt : co-pilotage de l'équipe, observation par drones ajoutée à COLOSSUS, présentation des diapositives 39 à 57 au comité consultatif externe de l'ASDL et explication du raisonnement derrière nos choix d'ingénierie. Navigation : responsable du module ORB-SLAM.", // src: R-NV, R-TT ; EAB p.1, p.39-57 ; owner-3
    period: "2026", // src: R-TT
    team: "5 personnes par projet. Encadrants : Pr Dimitri Mavris, Dr Michael Balchanos", // src: R-TT
    stack: ["Python", "COLOSSUS", "ROS2", "Gazebo", "ORB-SLAM", "LiDAR et caméras"], // src: R-NV, R-TT
  },
  abstract:
    "Deux problèmes qui partagent une même difficulté : agir au mieux quand une information importante est en retard, partielle ou absente. Les commandants envoient des moyens limités pendant que le feu continue de se propager, et notre équipe de cinq a cherché en simulation si l'observation par drones aide. Un bateau doit retrouver sa position sans GPS, et j'ai dirigé la partie fondée sur la caméra.", // src: EAB p.20, p.21, p.22 ; R-NV, R-TT ; owner-2
  summary: {
    problem:
      "Décider où envoyer des moyens limités alors que la situation change et que l'image est en retard et partielle, avec les feux de forêt comme application. Et garder un véhicule autonome quand le GPS est brouillé ou absent.", // src: EAB p.20, p.21 ; owner-2
    built:
      "Une simulation de feu de forêt étendue à l'observation par drones, avec une logique d'affectation des moyens en situation d'incertitude, testée dans une expérience de 2 592 simulations, et une estimation de position par caméra fusionnée avec le LiDAR dans une pile de navigation pour un bateau.", // src: R-NV, R-TT ; EAB p.43-44
    result:
      "Dans la simulation, six drones ont donné entre environ **11 et 26 %** de surface brûlée en moins qu'aucun, selon le temps de réponse. Ces résultats sont préliminaires, sur un seul feu de référence. La navigation a été validée en simulation seulement, sans chiffre de précision.", // src: EAB p.41, p.49, p.50 (calculé d'après le graphique) ; R-NV, R-TT
    outlook:
      "La logique de décision pourrait servir à d'autres interventions d'urgence, et la navigation sans GPS à des robots d'intérieur ou à des drones en zone brouillée. Rien de cela n'a été testé.", // src: brief (perspective)
  },
  keyMetrics: [
    {
      value: "2 592", // src: EAB p.43-44 (162 alternatives × 16 configurations de vent)
      label: "Simulations dans l'expérience sur les feux de forêt",
      source: "162 alternatives × 16 configurations de vent", // src: EAB p.43-44
    },
    {
      value: "11–26 %", // src: EAB p.50 (graphique : 11,5 %, 25,6 %, 17,6 %) ; AE-final s.5 (26 %)
      label: "de surface brûlée moyenne en moins avec 6 drones qu'avec 0, selon le temps de réponse",
      source: "Temps de réponse court, long et moyen : environ 11, 18 et 26 %. Préliminaire, un seul feu de référence", // src: EAB p.50, p.41, p.49
    },
    {
      value: "868,56 ha", // src: EAB p.41
      label: "Feu réel reproduit dans la simulation",
      source: "Perdiguera, Espagne, juillet 2019", // src: EAB p.41
    },
  ],
  heroMedia: { id: "gc-waarden-1" },
  parts: [
    {
      title: "Le problème",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "Le premier problème est celui des commandants face à un feu de forêt : décider où envoyer des moyens limités alors que le feu ne cesse d'évoluer. Les satellites se mettent à jour lentement, les avions voient une zone étroite dans des conditions risquées, et les équipes au sol sont lentes et exposées, donc les commandants agissent sur une image qui retarde sur le feu. C'est comme envoyer des ambulances après une inondation à partir d'une carte qui montre où était l'eau il y a une heure. L'enjeu est grand, puisque les feux de 2018 aux États-Unis ont causé environ 148,5 milliards de dollars de dégâts, et on ne peut pas tester des tactiques sur de vrais feux, donc la simulation est le moyen pratique de les comparer.", // src: EAB p.6, p.20, p.21, p.22
            "Le second problème est un véhicule qui doit continuer à fonctionner quand le GPS est brouillé, bloqué ou absent, par exemple un bateau en zone contestée. Estimer le mouvement avec les seules données de roues ou d'inertie dérive avec le temps, donc il faut une seconde source. Pensez à traverser un bâtiment sombre avec une lampe de poche : vous comptez vos pas et vous vous corrigez quand vous reconnaissez un repère. Une caméra fait la même chose pour un véhicule.", // src: R-NV, R-TT (cas) ; raisonnement général
          ],
        },
      ],
    },
    {
      title: "L'approche",
      blocks: [
        {
          type: "list",
          items: [
            "Feux de forêt : construire une simulation où des drones peuvent observer le feu, pour mesurer ce que vaut une meilleure image face à l'envoi de plus de moyens.", // src: EAB p.22
            "Nous avons choisi COLOSSUS, une boîte à outils à base d'agents, comme meilleur compromis entre réalisme, souplesse des agents, facilité de mise en œuvre et simulation dynamique, avec un modèle de feu qui se propage de cellule en cellule selon le vent et le relief.", // src: EAB p.33, p.34, p.35
            "Une expérience complète qui croise chaque composition d'équipe avec des vents variés, pour pouvoir mesurer l'effet de chaque facteur.", // src: EAB p.42-44
            "Navigation : estimer le mouvement du bateau à partir d'images de caméra (odométrie visuelle) et le combiner avec les mesures de distance d'un laser (LiDAR), L'intention de conception est que chaque capteur compense la faiblesse de l'autre.", // src: R-TT ; raisonnement général (intention de conception)
          ],
        },
      ],
    },
    {
      title: "Qui a fait quoi",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "Les deux projets ont été menés en équipes de cinq, avec des encadrants de l'ASDL. La conception de l'expérience et les résultats ci-dessous sont ceux de toute l'équipe.", // src: R-NV, R-TT
          ],
        },
        {
          type: "list",
          items: [
            "Feux de forêt : j'ai co-piloté l'équipe, ajouté l'observation par drones à COLOSSUS, codé la logique qui affecte les moyens en situation d'incertitude, et j'étais l'un des deux à présenter les résultats au comité consultatif externe de l'ASDL.", // src: R-NV, R-TT
            "Lors de la 34e revue du comité, en mai 2026, j'ai présenté les diapositives 39 à 57 à des responsables seniors de l'industrie : la démonstration, la conception de l'expérience, l'étude de cas, les résultats et les travaux futurs. J'ai aussi expliqué le raisonnement derrière les choix d'ingénierie de l'équipe.", // src: EAB p.1, p.39-57 ; owner-3
            "Navigation : j'ai dirigé le module ORB-SLAM et intégré la perception LiDAR et caméra ainsi que la fusion de capteurs.", // src: R-NV, R-TT
          ],
        },
      ],
    },
    {
      title: "Ce que nous avons construit",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "Pour les feux de forêt, le sponsor SAAB nous a demandé de construire et de simuler un cadre pour détecter les feux et déployer les moyens de lutte. Le cas de référence est le feu de Perdiguera, en Espagne, en juillet 2019 (trois jours, 868,56 hectares). L'expérience croise 2 tactiques d'observation avec 81 configurations d'équipe (3 tailles pour chacun de 4 types de moyens : hélicoptères, avions amphibies, équipes au sol, bulldozers), soit 162 alternatives, chacune sous 16 configurations de vent (4 vitesses × 4 directions) : **162 × 16 = 2 592 simulations**. Chaque simulation enregistre la surface brûlée, le coût, la durée de la mission et les émissions de CO₂, et un tableau de bord classe les équipes pour qu'un planificateur arbitre entre surface brûlée et coût.", // src: EAB p.3, p.40-44, p.47, p.56
          ],
        },
        {
          type: "chart",
          id: "gc-doe",
          caption:
            "2 tactiques × 81 configurations d'équipe × 16 configurations de vent = 2 592 simulations.", // src: EAB p.43-44
        },
        {
          type: "text",
          paragraphs: [
            "Pour la navigation, le sponsor ONR voulait un bateau autonome qui navigue sans GPS. La pile tourne sous ROS2 et est testée dans le simulateur Gazebo. Le module ORB-SLAM estime le mouvement du bateau à partir des images de la caméra, et la perception LiDAR et caméra ainsi que la fusion de capteurs complètent l'estimation d'état que la navigation utilise.", // src: R-NV, R-TT
          ],
        },
        {
          type: "diagram",
          id: "gc-onr-pipeline",
          caption:
            "ORB-SLAM donne une estimation d'état à partir de la caméra, qui alimente la navigation ROS2 dans Gazebo.",
        },
      ],
    },
    {
      title: "Le test",
      blocks: [
        {
          type: "list",
          items: [
            "L'observation par drones **améliore globalement la lutte**. Six drones ont donné une surface brûlée moyenne inférieure d'environ 11 à 26 % à celle sans drone, selon le temps de réponse (environ 11 % pour le temps de réponse court, 26 % pour le moyen et 18 % pour le long). Ces résultats sont préliminaires, sur un seul feu de référence. Le coût d'exploitation baisse aussi.", // src: EAB p.41, p.49, p.50, p.51 ; AE-final s.5 (26 %)
            "La composition des moyens a un **fort effet sur la surface brûlée**, donc la choisir avec soin réduit les dégâts.", // src: EAB p.54
            "Les deux tactiques d'observation ont donné une surface brûlée comparable selon la direction et la vitesse du vent et la taille du feu.", // src: EAB p.52
            "La meilleure équipe n'est pas toujours la bonne, car elle peut coûter trop cher.", // src: EAB p.56
            "Navigation : validée en simulation sous Gazebo et présentée au même comité consultatif. Aucune source ne donne d'erreur de dérive ou de trajectoire, donc je ne donne aucun chiffre.", // src: R-NV, R-TT
          ],
        },
      ],
    },
    {
      title: "Où en est le projet",
      blocks: [
        {
          type: "scope",
          built: [
            "Une simulation de feu de forêt avec observation par drones et affectation des moyens en situation d'incertitude.", // src: R-NV, R-TT
            "L'expérience de 2 592 simulations et un tableau de bord de classement des équipes.", // src: EAB p.43-44, p.56
            "Une pile de navigation ROS2 avec un module ORB-SLAM, la perception LiDAR et caméra et la fusion de capteurs.", // src: R-NV, R-TT
          ],
          shown: [
            "En simulation, six drones ont donné environ 11 à 26 % de surface brûlée en moins selon le temps de réponse, sur un seul feu de référence.", // src: EAB p.41, p.50
            "La composition des moyens agit fortement sur la surface brûlée.", // src: EAB p.54
            "La navigation fonctionne dans le simulateur Gazebo.", // src: R-NV, R-TT
          ],
          next: [
            "Limites de batterie des drones, davantage de tactiques, opérations de nuit, autres reliefs, autres moyens et feux à plusieurs départs.", // src: EAB p.57
            "Des tests sur de vrais feux ou sur le terrain.",
            "L'article AIAA SciTech sur les travaux feux de forêt, en préparation.", // src: owner-3
            "Des résultats chiffrés de navigation et des tests hors simulation.", // src: R-NV, R-TT
          ],
        },
        {
          type: "list",
          items: [
            "Les résultats sur les feux de forêt ont été présentés comme préliminaires, sur un seul feu de référence. Seules deux tactiques d'observation ont été testées, avec des résultats proches, donc la meilleure reste ouverte.", // src: EAB p.41, p.49, p.52
            "Certains agents de lutte ont cessé de progresser pour des raisons que nous ne voyions pas dans le code, ce qui est devenu mon projet AE 8900.", // src: AE-final s.5, s.6
            "Je prépare un article pour AIAA SciTech à partir des travaux sur les feux de forêt. Il est en préparation et n'est ni publié ni accepté.", // src: owner-3
            "Le travail de navigation a été validé en simulation seulement.", // src: R-NV, R-TT
          ],
        },
        {
          type: "text",
          paragraphs: [
            "En perspective, la logique de décision pourrait s'appliquer à d'autres interventions d'urgence, comme les inondations, la recherche et le sauvetage ou la répartition de secours, et la navigation sans GPS pourrait servir à des robots d'intérieur, des drones en zone brouillée ou des véhicules sous-marins. Rien de cela n'a été testé.", // src: brief (perspective)
          ],
        },
      ],
    },
  ],
  gallery: [{ id: "gc-waarden-2" }, { id: "gc-waarden-3" }, { id: "gc-waarden-4" }],
  links: [],
  seo: {
    title: "ASDL Grand Challenges : lutte contre les feux de forêt et navigation sans GPS | Anishan Sebanathan",
    description:
      "Les commandants de feux de forêt décident avec une image tardive et partielle : 2 592 simulations sur l'observation par drones. Et une estimation de position par caméra pour un bateau sans GPS.", // src: R-NV, R-TT ; EAB p.43-44
  },
};
