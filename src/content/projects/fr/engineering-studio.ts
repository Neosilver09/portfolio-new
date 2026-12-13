import type { Project } from "../../types";

/* engineering-studio, French. Legend of the `// src:` comments: see ../../en.ts (same keys). */
export const engineeringStudio: Project = {
  slug: "engineering-studio",
  title: "Engineering Studio",
  subtitle: "Un environnement où l'IA aide les ingénieurs à concevoir et évaluer des véhicules avec les outils de simulation auxquels ils font déjà confiance", // src: owner-3
  kicker: "Recherche en master · Georgia Tech ASDL",
  tagline:
    "Les ingénieurs font déjà confiance à leurs outils de simulation, mais ces outils ne dialoguent ni entre eux ni avec l'IA, et une grande part du temps passe à faire fonctionner des logiciels. Engineering Studio confie ce travail à l'IA, pendant que l'ingénieur garde les questions et les décisions.", // src: owner-3
  size: "large",
  steps: [
    "L'ingénieur pose une question, l'IA prépare l'essai…",
    "L'ingénieur valide, le code vérifie chaque exigence…",
    "Chaque essai enregistré, verdicts rendus par le code",
  ], // src: owner-3 ; RESULTS §4
  cover: { kind: "media", media: { id: "es-still-proposal" } },
  cardMetrics: [
    {
      value: "27 sur 27", // src: RESULTS §4
      label: "Valeurs retrouvées dans une réglementation de sécurité, chacune avec sa citation",
      source: "49 CFR 571.126, 3 essais",
    },
    {
      value: "8 sur 8", // src: ES-sat
      label: "Exigences respectées sur un petit satellite, avec un modèle local",
      source: "11 essais, en simulation",
    },
  ],
  meta: {
    role: "Graduate Research Assistant. Outil construit de bout en bout.",
    period: "Jan. 2026 – présent", // src: R-NV
    stack: [
      "Python",
      "SysML v2",
      "LangChain",
      "LangGraph",
      "PyChrono",
      "Ollama",
      "LLM locaux et hébergés",
    ], // src: README, R-NV, ES-live, owner-3
  },
  abstract:
    "Transformer une idée d'ingénierie en expérience de simulation oblige encore à écrire du code, relier des outils et préparer des modèles à la main. Engineering Studio est un environnement où l'IA prend en charge ce travail, tandis que l'ingénieur garde la compréhension, les compromis et les décisions. Les outils de l'ingénieur restent en place, du code rend chaque verdict et chaque essai demande son accord.", // src: owner-3
  summary: {
    problem:
      "Les ingénieurs passent beaucoup de temps à faire fonctionner des logiciels plutôt qu'à comprendre le système et à décider, parce que leurs outils de confiance ne dialoguent ni entre eux ni avec l'IA.", // src: owner-3
    built:
      "Un workflow où l'IA prépare modèles et code de simulation autour des outils existants, avec des étapes fixes et des points de contrôle humains. Du code vérifie chaque exigence et chaque essai est enregistré.", // src: owner-3 ; ES-cap
    result:
      "Quatre tests en simulation : **27 valeurs sur 27** retrouvées dans une réglementation de sécurité, **8 exigences sur 8** respectées sur un petit satellite, **3 à 7 sur 9** sur une voiture de cascade, et du code écrit par l'IA pour un coin de roue.", // src: RESULTS §4 ; ES-sat ; story.md §5 ; ES-live
    outlook:
      "L'objectif est de concevoir et d'évaluer ainsi de nombreux types de véhicules. Après ma présentation au laboratoire, plusieurs professionnels de l'industrie l'ont contacté pour explorer l'approche. Seuls ces cas sont testés.", // src: owner-3 ; ES-cap
  },
  keyMetrics: [
    {
      value: "27 sur 27", // src: RESULTS §4
      label: "Valeurs retrouvées dans une réglementation de sécurité, chacune avec sa citation",
      source: "3 essais. Un prompt direct en a trouvé 25, 27 et 25", // src: RESULTS §4
    },
    {
      value: "8 sur 8", // src: ES-sat
      label: "Exigences respectées sur un petit satellite",
      source: "11 essais, modèle local, ingénieur scripté", // src: ES-sat
    },
    {
      value: "3 → 7 sur 9", // src: story.md §2, §5
      label: "Exigences respectées dans le test de la voiture de cascade",
      source: "Essai 1 contre essai 4, modèle Roadster simulé", // src: story.md §2, §5
    },
  ],
  heroMedia: {
    id: "es-clip-model",
    caption:
      "Le modèle du système (SysML v2) : les pièces du véhicule et ses exigences, chacune avec sa limite. Celle suivie plus bas est la charge des pneus à l'atterrissage, au plus 18 kN",
  },
  parts: [
    {
      title: "Le problème",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "Les ingénieurs qui conçoivent des véhicules s'appuient déjà sur des outils spécialisés, certains certifiés. Ces outils ne dialoguent ni entre eux ni avec l'IA. Avant de savoir si un design respecte ses exigences, quelqu'un doit donc écrire du code de simulation, relier les outils, préparer les modèles et lancer les analyses. Dans l'exploration de l'espace de conception, où l'on essaie de nombreuses variantes face aux mêmes exigences, tout recommence à chaque changement. Le temps part dans l'utilisation des logiciels, et il en reste peu pour comprendre le système, formuler des hypothèses, lire les résultats et décider.", // src: owner-3 ; ES-deck s.1
            "Prenons une question simple : et si le réservoir de gaz était plus grand ? Il faut modifier le modèle, calculer l'effet sur la masse, mettre à jour le code de simulation, relancer, puis revérifier chaque exigence. Dans le test de la voiture de cascade plus bas, le grand réservoir ajoutait 673 kg et la voiture ne pouvait plus monter dans la boucle.", // src: story.md §1, §3
            "J'ai regardé le travail de l'ingénieur et je me suis demandé où l'IA pouvait l'aider à l'intérieur de ce travail. Une IA écrit du code très vite, mais pour un système physique sa réponse ne prouve rien : lors d'un test, un fichier de modèle écrit par l'IA était syntaxiquement valide et contenait pourtant trois valeurs fausses. Le but est donc de raccourcir le chemin entre une idée d'ingénierie et une expérience concrète, avec les outils de l'ingénieur pour l'ingénierie et quelque chose d'autre que l'IA pour vérifier ce qu'elle produit.", // src: owner-3 ; RESULTS §4, §6
          ],
        },
      ],
    },
    {
      title: "L'approche",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "Chaque choix technique répond à un besoin de ce problème.",
          ],
        },
        {
          type: "diagram",
          id: "es-loop",
          caption:
            "Un modèle partagé du système (SysML v2) contient les pièces et les exigences. L'IA propose un changement, l'ingénieur décide, un outil de simulation physique existant l'exécute, du code vérifie chaque exigence et chaque essai est enregistré.",
        },
        {
          type: "list",
          items: [
            "Ingénieurs, agents d'IA et outils de simulation ont besoin de la même description du système. J'ai choisi un langage standard de modélisation de systèmes (SysML v2), qui garde pièces, valeurs et exigences au même endroit, lisibles, de sorte que chaque changement se rattache à une ligne.", // src: owner-3 ; RESULTS §3 ; ES-cap
            "Les outils des ingénieurs doivent rester en place. Un harnais d'agents modulaire (LangChain et LangGraph) orchestre les outils de simulation existants au lieu de les remplacer. Ses étapes sont fixes et il s'arrête pour les décisions humaines, donc on voit où, quand et pourquoi l'IA intervient. C'est le workflow qui décide quand chaque outil s'exécute, pas l'IA.", // src: owner-3 ; ES-cap ; README
            "Un ingénieur doit pouvoir se fier à un verdict. Un moteur physique (PyChrono) produit les résultats et du code classique les compare aux limites. Les relances donnent des résultats identiques au bit près, et l'IA ne rend jamais de verdict.", // src: owner-3 ; ES-cap ; ARCHITECTURE.md
            "Les décisions doivent se rattacher à une personne. Rien de modifié ne s'exécute avant l'accord de l'ingénieur, et chaque essai est enregistré avec des empreintes (hash) : n'importe qui peut relancer un verdict et voir qui a décidé quoi.", // src: owner-3 ; ES-deck s.9 ; ES-cap
            "Les effets doivent rester lisibles. L'IA propose au plus deux changements par essai, ce que le code impose, pour que l'effet de chacun se distingue.", // src: story.md §6
          ],
        },
        {
          type: "text",
          paragraphs: [
            "J'utilise l'IA là où elle fait gagner le plus de temps : extraire des valeurs de documents avec une citation pour chacune, écrire des fichiers de modèle et du code de simulation soumis à des contrôles, expliquer pourquoi une exigence échoue et proposer des changements. Je ne l'utilise volontairement ni pour les verdicts, ni pour l'ordre d'exécution des outils, ni pour la physique. Une procédure fixe et un solveur y sont plus fiables, donc ces étapes sont du code classique. Le choix d'un modèle local ou hébergé est explicite.", // src: owner-3 ; ES-cap
          ],
        },
      ],
    },
    {
      title: "Ce que j'ai construit",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "Dans ce workflow, l'IA fait trois choses.", // src: ES-cap ; README
          ],
        },
        {
          type: "list",
          items: [
            "Elle retrouve des valeurs de test dans une réglementation, chacune avec une citation exacte, et écrit un fichier de modèle que l'analyseur officiel et un contrôle des valeurs examinent.", // src: RESULTS §2, §5, §6
            "Elle explique pourquoi une exigence échoue et propose au plus deux changements.", // src: ES-cap
            "Elle écrit du code de simulation, pour l'instant celui d'un seul coin de roue au contact avec le sol. Une barrière statique lit le code sans l'exécuter et refuse l'accès aux fichiers, au réseau et aux processus, le code dynamique et les nombres non déclarés. Puis 12 contrôles physiques testent le code : forces comparées à des lois de confiance, chute libre à g et convergence du pas de temps, entre autres.", // src: ES-sim
          ],
        },
      ],
    },
    {
      title: "Les tests",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "J'ai mené quatre tests en simulation, chacun sur une partie différente de l'approche. Le premier transforme la règle américaine de contrôle de stabilité, 49 CFR 571.126, en vérifications sur un camion militaire simulé (HMMWV). Le workflow encadré a retrouvé **27 paramètres sur 27**, chacun avec sa citation, sur 3 essais. Un prompt direct en a trouvé 25, 27 et 25, a donné deux fois des limites de lacet 100 fois trop laxistes, et aucun de ses 3 fichiers de modèle n'était valide. Un fichier valide contenait quand même de mauvaises valeurs, et le contrôle des valeurs l'a repéré. Ce sont donc les vérifications autour de l'IA qui ont rendu le résultat utilisable. Ce test porte sur un seul document, avec des valeurs de référence que j'ai établies.", // src: RESULTS §2, §4, §5, §6
          ],
        },
        {
          type: "text",
          paragraphs: [
            "Le deuxième demande si les décisions restent traçables et si les vérifications signalent un design moins bon. Une voiture de cascade monte dans un demi-looping, reste en vol stationnaire sur des propulseurs à gaz froid et atterrit, et le code mesure 9 des 10 exigences du modèle, par exemple une charge sur les pneus à l'atterrissage d'au plus 18 kN. À l'essai 1, 3 exigences sur 9 sont respectées et la voiture touche le sol avec **349,5 kN pour cette limite**.", // src: story.md §2, §5 ; ES-deck s.6
          ],
        },
        {
          type: "figure",
          media: [
            {
              id: "es-clip-baseline",
              caption:
                "Essai 1 : réservoir vide à 13,8 s, puis chute de 12,8 m.", // src: story.md §2
            },
          ],
        },
        {
          type: "text",
          paragraphs: [
            "Les propositions de l'IA viennent d'un modèle local (Gemma 4 12B) lors d'une session antérieure, rejouées pour l'enregistrement, et la simulation est écrite à la main. Un réservoir plus grand (0,6 → 1,5 m³) a fait caler la voiture dans la boucle, et l'essai a été signalé comme moins bon. La troisième proposition a nommé la cause, l'absence de gaz gardé pour la descente, et demandé une réserve d'atterrissage de 100 kg. L'ingénieur l'a ramenée à 90 kg, et cette modification est enregistrée. La voiture se pose alors avec **20,0 kN, soit 94 % de moins qu'à l'essai 1**, et 7 exigences sur 9 sont respectées.", // src: story.md §3, §4, §5, §8
          ],
        },
        {
          type: "figure",
          media: [
            {
              id: "es-clip-stall",
              caption:
                "Essai 2 : la voiture de 2 942 kg cale à 118°.", // src: story.md §3
            },
          ],
        },
        {
          type: "chart",
          id: "es-tire-load",
          caption:
            "Pic de charge sur les pneus par essai, face à la limite de 18 kN. L'essai 2 n'a jamais atterri.",
        },
        {
          type: "figure",
          media: [
            {
              id: "es-clip-run4",
              caption:
                "Essai 4 : contact à 2,2 m/s, 20,0 kN.", // src: story.md §5
            },
          ],
        },
        {
          type: "figure",
          media: [
            {
              id: "es-still-proposal",
              caption:
                "Une proposition attend l'ingénieur : lancer, modifier les valeurs ou ne pas lancer.",
            },
            {
              id: "es-still-verification",
              caption:
                "Chaque exigence avec sa valeur mesurée, sa limite et son verdict, rendu par le code.",
            },
          ],
          layout: "grid",
        },
        {
          type: "demo",
          id: "design-loop",
          caption:
            "Parcourez les quatre essais.", // src: story.md §0
        },
        {
          type: "text",
          paragraphs: [
            "Le temps de vol n'est jamais tenu (4,19 s à l'essai 4, pour 30 s demandées). 30 s de vol stationnaire demandent environ 1 013 kg de gaz et le réservoir du modèle en contient 209 kg : les **30 s de vol sont hors d'atteinte** avec les valeurs autorisées. C'est une réponse d'ingénierie utile, et changer de concept ou d'exigence reste une décision humaine.", // src: story.md §1, §2, §5, §7 ; ES-deck s.12
          ],
        },
        {
          type: "text",
          paragraphs: [
            "Le troisième montre que le workflow n'est pas lié à un seul véhicule. Sur un petit satellite (CubeSat), un modèle local a atteint les 8 exigences en 11 essais. Les actions de l'ingénieur étaient scriptées et les outils de simples calculs, sans moteur physique.", // src: ES-sat
            "Le quatrième teste du code écrit par l'IA pour un coin de roue. Sur 6 constructions en direct, les contrôles ont refusé le premier jet 4 fois, y compris des erreurs dans du code qu'un contrôle précédent avait laissé passer. Ce sont des comptes et non un taux de fiabilité. Tous les modules qui ont passé venaient d'un modèle hébergé.", // src: ES-live §2, §7 ; ES-next §3.4 ; ES-gemma §5
          ],
        },
      ],
    },
    {
      title: "Où j'en suis",
      blocks: [
        {
          type: "scope",
          built: [
            "Un workflow SysML v2 avec une étape de validation", // src: ES-cap ; owner-3
            "Des exigences vérifiées par du code, des essais enregistrés avec empreintes", // src: ES-cap
            "L'extraction par l'IA de valeurs d'une réglementation, chacune avec sa citation", // src: RESULTS §5
            "Des propositions de l'IA limitées à deux changements", // src: story.md §6
            "Une barrière statique et 12 contrôles physiques pour le code écrit par l'IA", // src: ES-sim
          ],
          shown: [
            "Une réglementation : 27 valeurs sur 27 avec citation",
            "Une voiture de cascade : 3 → 7 exigences sur 9",
            "Un petit satellite : 8 exigences sur 8",
            "Du code écrit par l'IA pour un coin de roue : des erreurs repérées",
          ], // src: RESULTS §4 ; story.md §5 ; ES-sat ; ES-live
          next: [
            "Une simulation écrite par l'IA pour un véhicule entier", // src: ES-next §3.3
            "Un modèle local qui écrit du code passant tous les contrôles", // src: ES-live
            "Un ingénieur qui valide du code écrit par l'IA dans une vraie session", // src: ES-live
            "Voitures autonomes, drones, avions et robots mobiles, chacun demandant un adaptateur de simulation et ses propres contrôles", // src: ES-cap ; owner-3
            "Une validation sur des données d'essai réelles, un optimiseur", // src: RESULTS §7, §8 ; ES-cap
          ],
        },
        {
          type: "list",
          items: [
            "Le dernier design de cascade échoue encore sur [[2 exigences sur 9]] : la charge sur les pneus dépasse la limite de 2,0 kN et il manque 25,8 s de vol.", // src: story.md §5
            "Dans les constructions en direct, les actions de l'ingénieur étaient scriptées : personne n'a encore validé de code écrit par l'IA.", // src: ES-live
            "Les modèles de véhicules ne sont pas validés sur des données d'essai, et près d'une limite les résultats dépendent du pas de temps (le premier échec s'est déplacé de 18 % entre des pas de 2 ms et de 1 ms).", // src: RESULTS §7, §8
          ],
        },
        {
          type: "text",
          paragraphs: [
            "Après que j'ai présenté l'outil et la réflexion de systems thinking derrière son architecture à mon laboratoire, plusieurs professionnels de l'industrie ont contacté le laboratoire pour explorer cette approche plus avant.", // src: owner-3
            "L'objectif est un environnement pour concevoir et évaluer des voitures, des véhicules autonomes, des drones, des avions et des robots mobiles avec l'aide de l'IA. Seuls les cas ci-dessus sont testés, et l'outil ne certifie ni la sécurité ni la conformité.", // src: owner-3 ; ES-next §4 ; ES-cap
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
    title: "Engineering Studio : la conception de véhicules assistée par l'IA, avec les outils des ingénieurs | Anishan Sebanathan",
    description:
      "L'IA prépare le travail autour d'outils de simulation fiables et du code vérifie les exigences. Testé sur une réglementation, une voiture et un satellite.", // src: owner-3 ; RESULTS §4 ; ES-sat
  },
};
