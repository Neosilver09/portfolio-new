import type { Project } from "../../types";

/* engineering-studio, French. Legend of the `// src:` comments: see ../../en.ts (same keys). */
export const engineeringStudio: Project = {
  slug: "engineering-studio",
  title: "Engineering Studio",
  subtitle: "Conception de véhicules assistée par l'IA, avec des exigences vérifiées par du code", // src: owner-2
  kicker: "Recherche en master · Georgia Tech ASDL",
  tagline:
    "Tester une idée d'ingénierie demande beaucoup de travail technique avant d'obtenir la moindre réponse. Engineering Studio confie ce travail à l'IA et laisse le jugement à l'ingénieur, chaque exigence étant vérifiée par du code classique.", // src: owner-2
  size: "large",
  steps: [
    "L'IA propose, l'ingénieur valide…",
    "Simulation, puis vérification de chaque exigence par le code…",
    "Exigences respectées : 3 → 7 sur 9",
  ], // src: story.md §2, §5
  cover: { kind: "media", media: { id: "es-still-proposal" } },
  cardMetrics: [
    {
      value: "27 sur 27", // src: RESULTS §4
      label: "Valeurs retrouvées dans une réglementation de sécurité, chacune avec sa citation",
      source: "49 CFR 571.126, 3 essais",
    },
    {
      value: "3 → 7", // src: story.md §2, §5
      label: "Exigences respectées dans le test de la voiture de cascade, sur 9 mesurées",
      source: "Essai 1 contre essai 4, en simulation",
    },
  ],
  meta: {
    role: "Graduate Research Assistant. Outil construit de bout en bout.",
    period: "Jan. 2026 – présent", // src: R-NV
    stack: [
      "Python",
      "SysML v2",
      "PyChrono",
      "LangGraph",
      "Ollama",
      "LLM locaux et hébergés",
    ], // src: README, R-NV, ES-live
  },
  abstract:
    "Tester une idée d'ingénierie oblige en général à écrire du code de simulation et à revérifier chaque exigence après chaque changement. Engineering Studio explore un autre partage de ce travail : l'ingénieur garde les objectifs, les exigences et les décisions, et l'IA prend en charge le travail technique. Les verdicts viennent de code classique, et chaque essai attend l'accord de l'ingénieur avant d'être lancé puis enregistré.", // src: owner-2 ; story.md §2
  summary: {
    problem:
      "Passer d'une question d'ingénierie à une réponse fondée sur la simulation coûte beaucoup de travail technique, et une réponse d'IA seule ne prouve rien pour un système physique.", // src: owner-2 ; RESULTS §4
    built:
      "Un workflow où l'IA propose des changements et écrit du code technique, l'ingénieur valide chaque essai, une simulation physique donne les résultats et du code vérifie les exigences. Chaque essai est enregistré.", // src: ES-deck s.5 ; ES-cap
    result:
      "Quatre tests, tous en simulation : **27 valeurs sur 27** retrouvées dans une réglementation de sécurité, exigences respectées de **3 à 7 sur 9** sur une voiture de cascade, un petit satellite et du code écrit par l'IA pour un coin de roue.", // src: RESULTS §4 ; story.md §5 ; ES-sat ; ES-live
    outlook:
      "Le même partage du travail pour d'autres types de véhicules et de systèmes physiques complexes. C'est un objectif : rien au-delà de ces cas n'est testé.", // src: owner-2 ; ES-cap
  },
  keyMetrics: [
    {
      value: "27 sur 27", // src: RESULTS §4
      label: "Valeurs retrouvées dans une réglementation de sécurité, chacune avec sa citation",
      source: "Workflow encadré, 3 essais. Un prompt direct en a trouvé 25, 27 et 25", // src: RESULTS §4
    },
    {
      value: "3 → 7 sur 9", // src: story.md §2, §5
      label: "Exigences respectées dans le test de la voiture de cascade",
      source: "Essai 1 contre essai 4, modèle Roadster simulé", // src: story.md §2, §5
    },
    {
      value: "349,5 → 20,0 kN", // src: story.md §2, §5
      label: "Pic de charge sur les pneus à l'atterrissage, dans ce même test",
      source: "Limite : 18 kN", // src: story.md §2, §5
    },
  ],
  heroMedia: {
    id: "es-clip-model",
    caption:
      "Le modèle du système (SysML v2) : les pièces du véhicule et ses exigences, chacune avec sa limite. Celle suivie plus bas est la charge des pneus à l'atterrissage, au plus 18 kN",
  },
  parts: [
    {
      title: "Le problème",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "Concevoir un véhicule, c'est réunir de nombreuses disciplines, comprendre comment ses sous-systèmes agissent les uns sur les autres et confronter chaque décision aux exigences. En pratique, il faut des outils spécialisés, du code de simulation écrit pour la question posée et beaucoup de travail d'intégration. Les ingénieurs système et les petites équipes sans spécialiste de la simulation passent une grande partie de leur temps à rendre une question exécutable, avant même de réfléchir à la réponse.", // src: owner-2 ; ES-deck s.1
            "Prenons une question simple : et si le réservoir de gaz était plus grand ? Il faut modifier le modèle du système, calculer l'effet sur la masse, mettre à jour le code de simulation, relancer, puis revérifier chaque exigence. Dans le cas de la voiture de cascade plus bas, le grand réservoir ajoutait 673 kg et la voiture ne pouvait plus monter dans la boucle.", // src: story.md §1, §3
            "Une IA écrit du code et suggère des changements très vite, mais pour un système physique sa réponse ne prouve rien. Dans l'un de mes tests, un fichier de modèle écrit par l'IA était syntaxiquement valide et contenait pourtant trois valeurs fausses. Il faut donc que quelque chose d'autre que l'IA vérifie ce qu'elle produit, et qu'une personne réponde de chaque décision.", // src: RESULTS §4, §6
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
            "Je répartis le travail selon ce dont chacun peut répondre. L'ingénieur garde ce qui demande de la compréhension et du jugement : les objectifs, les exigences, les hypothèses, la lecture des résultats, les compromis et les décisions. L'IA prend le travail technique : extraire des valeurs de documents, écrire le modèle du système et le code de simulation, proposer des changements. La rigueur vient de la façon dont les pièces sont reliées, et chaque choix répond à un besoin.", // src: owner-2
          ],
        },
        {
          type: "diagram",
          id: "es-loop",
          caption:
            "Modèle du système et exigences, l'IA propose, l'ingénieur décide, une simulation physique s'exécute, du code vérifie les exigences et chaque essai est enregistré.",
        },
        {
          type: "list",
          items: [
            "Un modèle du système avec ses exigences (SysML v2) rassemble toutes les valeurs et les limites au même endroit.", // src: RESULTS §3 ; ES-cap
            "L'IA propose au plus deux changements par essai, pour distinguer l'effet de chacun. Le code impose cette limite.", // src: story.md §6
            "Rien de modifié ne s'exécute avant l'accord de l'ingénieur.", // src: ES-deck s.9
            "Un moteur physique (PyChrono) produit les résultats et du code classique les compare aux limites. L'IA ne rend jamais de verdict.", // src: ES-cap
            "Le code de simulation écrit par l'IA doit passer une barrière statique et 12 contrôles physiques.", // src: ES-sim
            "Chaque essai est enregistré avec des empreintes (hash), donc n'importe qui peut relancer un verdict et voir qui a décidé quoi.", // src: ES-cap
            "Des modèles locaux (Ollama) permettent de garder les données sur site. Un modèle hébergé reste un choix explicite.", // src: README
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
            "Un code de workflow fixe (LangGraph) enchaîne les outils, avec une validation humaine avant toute exécution. L'IA ne les coordonne pas. Dans ce cadre, elle fait trois choses.", // src: ES-cap ; README
          ],
        },
        {
          type: "list",
          items: [
            "Elle retrouve des valeurs de test dans une réglementation, chacune avec une citation exacte, et écrit un fichier de modèle que l'analyseur officiel et un contrôle des valeurs examinent.", // src: RESULTS §2, §5, §6
            "Elle explique pourquoi une exigence échoue et propose au plus deux changements.", // src: ES-cap
            "Elle écrit du code de simulation, pour l'instant celui d'un seul coin de roue au contact avec le sol. Une barrière statique lit le code sans l'exécuter et refuse l'accès aux fichiers, au réseau et aux processus, le code dynamique et les nombres non déclarés. Les 12 contrôles physiques testent le code, pas le design : forces comparées à des lois de confiance, chute libre à g et convergence du pas de temps, entre autres.", // src: ES-sim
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
            "J'ai mené quatre tests. Le premier transforme la règle américaine de contrôle de stabilité, 49 CFR 571.126, en vérifications sur un camion militaire simulé (HMMWV). Le workflow encadré a retrouvé **27 paramètres sur 27**, chacun avec sa citation, sur 3 essais. Un prompt direct en a trouvé 25, 27 et 25, a donné deux fois des limites de lacet 100 fois trop laxistes, et aucun de ses 3 fichiers de modèle n'était valide (56 à 112 erreurs de syntaxe chacun). Un fichier valide contenait quand même de mauvaises valeurs, et le contrôle des valeurs l'a repéré. Ce sont donc les vérifications autour de l'IA qui ont rendu le résultat utilisable. Ce test porte sur un seul document, avec des valeurs de référence établies par moi.", // src: RESULTS §2, §4, §5, §6
          ],
        },
        {
          type: "text",
          paragraphs: [
            "Le deuxième est une question de conception sur une voiture de cascade qui monte dans un demi-looping, reste en vol stationnaire sur des propulseurs à gaz froid et atterrit. Le code mesure 9 des 10 exigences du modèle, par exemple un temps de vol d'au moins 30 s et une charge sur les pneus à l'atterrissage d'au plus 18 kN. À l'essai 1, 3 exigences sur 9 sont respectées : la voiture chute de 12,8 m après la fin du gaz et touche le sol avec **349,5 kN pour une limite de 18 kN**.", // src: story.md §2, §5 ; ES-deck s.6
          ],
        },
        {
          type: "figure",
          media: [
            {
              id: "es-clip-baseline",
              caption:
                "Essai 1 : réservoir vide à 13,8 s, puis chute de 12,8 m.", // src: story.md §2
            },
          ],
        },
        {
          type: "text",
          paragraphs: [
            "Les propositions de l'IA montrées ici ont été faites par un modèle local (Gemma 4 12B) lors d'une session antérieure, puis rejouées pour l'enregistrement, et la simulation de la voiture est elle-même écrite à la main. Un réservoir plus grand (0,6 → 1,5 m³) a ajouté 673 kg et la voiture a calé dans la boucle : 1 exigence sur 9 respectée, et l'essai a été signalé comme moins bon. Des pneus plus durs ont donné 326,7 kN, faute de gaz gardé pour la descente. La troisième proposition a nommé cette cause et demandé une réserve d'atterrissage de 100 kg, que l'ingénieur a ramenée à 90 kg, et cette modification est enregistrée. La voiture se pose alors à 2,2 m/s avec **20,0 kN, soit 94 % de moins qu'à l'essai 1**, et 7 exigences sur 9 sont respectées.", // src: story.md §3, §4, §5, §8
          ],
        },
        {
          type: "figure",
          media: [
            {
              id: "es-clip-stall",
              caption:
                "Essai 2 : la voiture de 2 942 kg cale à 118°.", // src: story.md §3
            },
          ],
        },
        {
          type: "chart",
          id: "es-tire-load",
          caption:
            "Pic de charge sur les pneus par essai, face à la limite de 18 kN. L'essai 2 n'a jamais atterri.",
        },
        {
          type: "figure",
          media: [
            {
              id: "es-clip-run4",
              caption:
                "Essai 4 : contact à 2,2 m/s, 20,0 kN.", // src: story.md §5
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
            "Le temps de vol n'est jamais tenu (4,19 s à l'essai 4, pour 30 s demandées). 30 s de vol stationnaire demandent environ 1 013 kg de gaz et le réservoir du modèle en contient 209 kg. Un plus grand réservoir ajoute une masse qui demande encore plus de gaz : à 1,5 m³ et 48 MPa, le gaz tiendrait environ 13 s. Les **30 s de vol sont donc hors d'atteinte** avec les valeurs autorisées. C'est une réponse d'ingénierie utile, et changer de concept ou d'exigence reste une décision humaine.", // src: story.md §1, §2, §5, §7 ; ES-deck s.12
          ],
        },
        {
          type: "text",
          paragraphs: [
            "Le troisième montre que le workflow n'est pas lié à un seul véhicule : sur un petit satellite (CubeSat), un modèle local a atteint les 8 exigences en 11 essais. Les actions de l'ingénieur étaient scriptées et les outils de simples calculs, sans moteur physique.", // src: ES-sat
            "Le quatrième teste du code écrit par l'IA pour un coin de roue. Sur 6 constructions en direct, les contrôles ont refusé le premier jet 4 fois, y compris des erreurs dans du code qu'un contrôle précédent avait laissé passer. Ce sont des comptes, pas un taux de fiabilité. Tous les modules qui ont passé venaient d'un modèle hébergé ; le modèle local n'en a pas encore produit.", // src: ES-live §2, §7 ; ES-next §3.4 ; ES-gemma §5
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
            "Un workflow piloté par le modèle, avec une étape de validation", // src: ES-cap
            "Des vérifications déterministes des exigences", // src: ES-cap
            "Des enregistrements d'essais avec empreintes", // src: ES-cap
            "L'extraction par l'IA de valeurs d'une réglementation, chacune avec sa citation", // src: RESULTS §5
            "Des propositions de l'IA limitées à deux changements", // src: story.md §6
            "Une barrière statique et 12 contrôles physiques pour le code écrit par l'IA", // src: ES-sim
          ],
          shown: [
            "Une réglementation transformée en vérifications : 27 valeurs sur 27 avec citation",
            "Une question de conception sur une voiture de cascade : 3 → 7 exigences sur 9",
            "Un petit satellite : 8 exigences sur 8 en 11 essais",
            "Du code écrit par l'IA pour un coin de roue : des erreurs repérées",
          ], // src: RESULTS §4 ; story.md §5 ; ES-sat ; ES-live
          next: [
            "Une simulation écrite par l'IA pour un véhicule entier", // src: ES-next §3.3
            "Un modèle local qui écrit du code de simulation passant tous les contrôles", // src: ES-live
            "Un ingénieur qui valide du code écrit par l'IA dans une vraie session", // src: ES-live
            "D'autres types de véhicules (voitures autonomes, drones, avions, robots mobiles), chacun demandant un adaptateur de simulation et ses propres contrôles", // src: ES-cap
            "Une validation sur des données d'essai réelles", // src: RESULTS §7, §8
            "Un optimiseur", // src: ES-cap
          ],
        },
        {
          type: "list",
          items: [
            "Le dernier design de cascade échoue encore sur [[2 exigences sur 9]] : la charge sur les pneus dépasse la limite de 2,0 kN et il manque 25,8 s de vol.", // src: story.md §5
            "Dans les constructions en direct de code d'IA, les actions de l'ingénieur étaient scriptées, et personne n'a encore validé de code écrit par l'IA.", // src: ES-live
            "Les modèles de véhicules ne sont pas validés sur des données d'essai, et près d'une limite les résultats dépendent du pas de temps (le premier échec s'est déplacé de 18 % entre des pas de 2 ms et de 1 ms).", // src: RESULTS §7, §8
          ],
        },
        {
          type: "text",
          paragraphs: [
            "L'ambition est le même partage du travail pour d'autres véhicules et des systèmes physiques complexes. Cela reste une perspective : rien au-delà des cas ci-dessus n'est testé, et l'outil ne certifie ni la sécurité ni la conformité.", // src: ES-next §4 ; ES-cap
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
    title: "Engineering Studio : un nouveau partage du travail d'ingénierie entre ingénieur et IA | Anishan Sebanathan",
    description:
      "L'ingénieur décide et l'IA fait le travail technique, tandis que du code vérifie chaque exigence et que chaque essai est enregistré. Testé en simulation sur une réglementation de sécurité, une voiture de cascade et un petit satellite.", // src: owner-2 ; RESULTS §4 ; story.md §5 ; ES-sat
  },
};
