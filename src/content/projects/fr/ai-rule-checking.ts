import type { Project } from "../../types";

/* ai-rule-checking, French. Legend of the `// src:` comments: see ../../en.ts (same keys). */
export const aiRuleChecking: Project = {
  slug: "ai-rule-checking",
  title: "Comprendre un logiciel existant avec l'IA",
  subtitle: "L'IA explique ce que fait le code, puis le code d'origine est exécuté pour mettre cette explication à l'épreuve.", // src: owner-2
  kicker: "Projet spécial AE 8900 · Georgia Tech",
  tagline:
    "Avant de modifier ou de réutiliser un logiciel, il faut savoir ce qu'il fait vraiment, et une explication de l'IA peut sembler juste et être fausse. J'ai conçu une méthode qui exécute cette explication à côté du code d'origine sur les mêmes entrées et liste chaque désaccord.", // src: owner-2 ; AE-ES p.i
  size: "large",
  steps: [
    "Lecture du code…",
    "Exécution du code et de l'explication côte à côte…",
    "Désaccord trouvé, avec l'entrée",
  ], // src: owner-2
  cover: { kind: "media", media: { id: "ae-demo" } },
  cardMetrics: [
    {
      value: "13 sur 14", // src: AE-paper p.8–9
      label: "Explications fausses de l'IA détectées lors des trois premières séries de tests",
      source: "Une simulation en grille et deux programmes de la NASA", // src: AE-paper p.8–9
    },
    {
      value: "0 sur 124", // src: AE-ES p.i ; AE-p2 §5
      label: "Explications correctes signalées à tort",
      source: "Par les tests qui exécutent le code", // src: AE-p2 §5
    },
  ],
  meta: {
    role: "Recherche individuelle avec un encadrant. J'ai conçu la méthode, les tests et l'atelier de démonstration.", // src: owner (recherche individuelle, encadrant Dr Balchanos)
    period: "Automne 2026",
    team: "Encadrant : Dr Michael Balchanos",
    stack: [
      "Python",
      "Sondes C++",
      "NASA DAIDALUS",
      "NASA ICAROUS",
      "Qwen2.5-Coder 7B (Ollama)",
      "Modèles Claude",
    ], // src: R-NV, AE-paper p.7 ; AE-p2 §1
  },
  abstract:
    "Avant de modifier, migrer ou réutiliser un logiciel, il faut savoir ce qu'il fait vraiment, et ses règles sont souvent dispersées dans le code sans avoir jamais été écrites. Une IA peut les mettre par écrit rapidement, mais son explication peut être fausse tout en paraissant juste. Ma méthode transforme l'explication en une règle qu'un programme peut exécuter, la fait tourner avec le code d'origine sur les mêmes entrées et signale chaque désaccord avec l'entrée qui le montre.", // src: AE-ES p.i ; owner-2
  summary: {
    problem:
      "Avant de modifier ou de réutiliser un logiciel, il faut savoir ce qu'il fait vraiment, et une explication de code par l'IA peut être fausse tout en paraissant juste.", // src: AE-ES p.i
    built:
      "Une méthode et un banc de test qui transforment l'explication de l'IA en règle exécutable, la font tourner avec le code d'origine sur les mêmes entrées et gardent chaque désaccord comme exemple.", // src: AE-paper p.3–5
    result:
      "Lors des trois premières séries de tests, 13 explications fausses sur 14 ont été détectées et aucune des 124 explications correctes n'a été signalée. Avec une quatrième série plus difficile, on obtient 13 sur 17. Testé sur des fonctions isolées, avec des extraits de code choisis par une personne.", // src: AE-paper p.8–9 ; AE-p2 §5 ; AE-port
    outlook:
      "L'objectif est d'aider les équipes qui maintiennent, migrent ou réutilisent un logiciel à le comprendre avant de le modifier. Aucune migration ni modernisation n'a encore été testée.", // src: owner-2 ; AE-paper p.11
  },
  keyMetrics: [
    {
      value: "13 sur 14", // src: AE-paper p.8–9
      label: "Explications fausses de l'IA détectées, trois premières séries de tests",
      source: "118 explications exécutées. Avec la quatrième série, plus difficile : 13 sur 17", // src: AE-paper p.8–9 ; AE-p2 §5
    },
    {
      value: "0 sur 124", // src: AE-ES p.i ; AE-p2 §5
      label: "Explications correctes signalées à tort par les tests",
      source: "104 des séries 1 à 3, 20 de la série 4. Le contrôle des citations en a refusé 8 correctes", // src: AE-p2 §3, §5
    },
    {
      value: "90 % vs 64 %", // src: AE-paper p.10
      label: "Erreur introduite trouvée avec 1 000 entrées de test : entrées aux bornes contre aléatoires",
      source: "1 610 règles volontairement cassées. Inversé sur ICAROUS : 66 % vs 91 %", // src: AE-paper p.10 ; AE-p2 §4
    },
  ],
  heroMedia: { id: "ae-demo" },
  parts: [
    {
      title: "Le problème",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "Avant de modifier, de migrer ou de réutiliser un logiciel, il faut savoir ce qu'il fait réellement. Dans les programmes anciens ou mal documentés, les règles de décision sont souvent dispersées dans plusieurs fonctions et n'ont jamais été écrites, et les personnes qui les connaissaient sont parfois parties.", // src: AE-ES p.i ; AE-paper p.1 ; owner-2
            "Une IA peut lire le code et mettre ces règles par écrit, ce qui fait gagner beaucoup de temps. Le risque est que son explication soit fausse tout en se lisant bien. Imaginons qu'un résumé de l'IA dise « approuver si le montant dépasse la limite » alors que le code approuve à partir de la limite. Un système migré sur la base de ce résumé rejetterait toutes les demandes qui tombent exactement sur la limite. Dans une étude publiée, trois modèles d'IA ont décrit les mêmes 100 fonctions et fait entre 28 et 55 affirmations fausses.", // src: AE-paper p.2 ; AE-final s.8 (Bae et al., ACL 2026)
            "J'ai rencontré ce problème dans une simulation d'équipe sur les feux de forêt, où certains agents de lutte simulés cessaient d'avancer sans que personne puisse dire quelles règles codées en dur en étaient la cause.", // src: AE-PD ; AE-paper p.1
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
            "Je traite l'explication de l'IA comme une hypothèse que je confronte au code. L'IA écrit la règle qu'elle voit dans un extrait choisi, dans un format fixe : une condition, l'action qui en découle et les lignes sources qu'elle cite. Un programme peut exécuter ce format. Le code d'origine et la règle reçoivent ensuite les mêmes entrées de test et je compare leurs décisions. Chaque entrée où ils divergent est enregistrée comme contre-exemple. Si aucune n'apparaît, la règle n'est pas réfutée sur les entrées testées, ce qui est plus faible qu'une preuve.", // src: AE-paper p.3–5
          ],
        },
        {
          type: "diagram",
          id: "ae-method",
          caption:
            "Le code existant et l'explication de l'IA, écrite comme une règle, reçoivent les mêmes entrées de test et leurs décisions sont comparées. Si elles coïncident, la règle n'est pas réfutée sur ces entrées. Sinon, la différence devient un contre-exemple dans le rapport.",
        },
        {
          type: "list",
          items: [
            "J'exécute le code au lieu de demander à l'IA de se contrôler elle-même, car elle peut se tromper avec assurance et le code sert de référence.", // src: AE-script s.10 ; AE-port
            "La règle a un format testable parce qu'une phrase ne s'exécute pas. En écrivant les règles ainsi, j'en ai repéré une dont le texte disait « plus proche » alors que l'expression disait « strictement supérieur ».", // src: AE-paper p.5
            "Je teste beaucoup d'entrées, car une règle peut coïncider sur une entrée et se tromper sur une autre.", // src: AE-script s.13
            "Je place des entrées aux seuils, car les erreurs d'arrondi n'apparaissent que là.", // src: AE-p2 §4
            "Deux contrôles peu coûteux passent d'abord : la règle ne peut utiliser que des faits et des actions autorisés, et les lignes qu'elle cite doivent exister. Ils ont arrêté 7 règles fausses avant toute exécution.", // src: AE-gate §5
          ],
        },
      ],
    },
    {
      title: "Ce que j'ai construit",
      blocks: [
        {
          type: "list",
          items: [
            "Un format de règle avec un petit langage d'expressions : des faits typés, un jeu fixe d'opérateurs, aucun code généré. La confiance affichée par l'IA ne sert jamais à accepter une règle.", // src: AE-paper p.4 ; AE-port
            "Un moteur de comparaison avec des adaptateurs : Python pour le simulateur en grille, et de petites sondes C++ qui appellent les fonctions NASA non modifiées et notent quelle branche s'est exécutée.", // src: AE-port
            "Six façons de choisir les entrées de test : aléatoire, aux bornes, systématique, par scénario, guidée par la règle, et bornes plus règle.", // src: AE-paper p.7–8 ; AE-p2 §4
            "Des tests par erreurs introduites : je casse volontairement des règles correctes pour mesurer dans quelle mesure chaque façon de choisir les entrées trouve les erreurs.", // src: AE-gate §6
            "Une application Workbench en lecture seule qui rejoue des cas enregistrés (deux sur la grille, cinq sur du code NASA) en cinq étapes et contrôle chaque nombre affiché par rapport à son fichier. Elle n'appelle aucun modèle.", // src: AE-wb ; AE-demo
          ],
        },
      ],
    },
    {
      title: "La mise à l'épreuve",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "Pour tester la méthode, j'ai utilisé une simulation en grille où des agents rejoignent des objectifs, et le code C++ public de deux programmes de la NASA. DAIDALUS est un logiciel de la NASA qui avertit un drone quand un autre aéronef s'approche trop. ICAROUS est un logiciel de la NASA qui fait voler des drones de façon autonome : il planifie les trajets, évite le trafic et les garde dans les zones autorisées. Une personne a choisi les extraits de code, et l'IA ne voyait que l'extrait, pas le nom des règles.", // src: AE-paper p.7 ; AE-port ; AE-gate §1
            "Sur la grille, la règle de déplacement a donné les mêmes décisions que le code dans les 3 296 cas où elle s'applique, sur 989 scénarios, alors que la règle de conflit a donné une mauvaise position suivante dans 858 scénarios sur 1 536.", // src: AE-paper p.6, p.8 ; AE-script s.16
          ],
        },
        {
          type: "demo",
          id: "catch-wrong-rule",
          caption:
            "Comparez une règle fausse avec le code d'origine et voyez quelles entrées font diverger leurs décisions.",
        },
        {
          type: "text",
          paragraphs: [
            "Sur les trois premières séries, avec la grille et les deux programmes NASA, 129 tentatives ont donné 125 règles. Les contrôles en ont refusé 7 et 118 ont été exécutées. 14 étaient fausses et les tests en ont détecté 13. Douze de ces 13 venaient du petit modèle local sur la grille, et la treizième est le cas DAIDALUS ci-dessous. Une quatrième série plus difficile, sur des fonctions NASA, a ajouté 3 règles fausses que les tests ont manquées, car leurs erreurs n'apparaissent qu'autour de 1e-300 m/s, ce qui donne 13 sur 17 au total.", // src: AE-paper p.8–9 ; AE-p2 §3, §5
            "Aucune des 124 règles correctes n'a été signalée par les tests. Le contrôle des citations en a refusé 8 correctes dans la quatrième série, parce qu'elles désignaient un fichier par son nom de base.", // src: AE-ES p.i ; AE-p2 §3, §5
            "Le cas DAIDALUS montre pourquoi il faut exécuter le code. Le code divise l'écart vertical par la vitesse verticale et compare le résultat à 15 s. Pour une entrée, il obtient **15,000000000000002 s** et ne donne aucun avis. L'IA a réécrit la division en produit, équivalent sur le papier, ce qui tombe exactement sur 15 et déclenche un avis. Seule une entrée construite à la main, posée pile sur le seuil, l'a révélé.", // src: AE-paper p.9 ; AE-final s.24 ; AE-p2 §4
            "Sur ICAROUS, les 27 règles étaient correctes et aucune n'a été signalée. Le même moteur y a tourné après l'ajout de deux lignes de registre seulement : on peut donc le porter vers un nouveau code avec peu de travail. Hors erreurs d'arrondi, aucune erreur de logique de l'IA sur le code NASA n'a atteint l'étape de test, donc la capacité à les détecter n'est pas encore démontrée.", // src: AE-paper p.9 ; AE-port ; AE-p2 §5
            "Pour comparer les façons de choisir les entrées, j'ai testé 1 610 règles volontairement cassées. Avec 1 000 entrées, les entrées aux bornes ont trouvé l'erreur dans 90 % des cas en moyenne contre 64 % pour les entrées aléatoires (intervalle à 95 % de l'écart : 4 à 39 points), et 70 % contre 14 % pour les erreurs qui changent ≥ en >. Sur ICAROUS, l'ordre s'inverse, avec 91 % pour l'aléatoire et 66 % pour les bornes. Sur les vraies erreurs d'arrondi, les entrées aléatoires n'en ont trouvé aucune.", // src: AE-paper p.10 ; AE-p2 §4 ; AE-script s.25
          ],
        },
        {
          type: "chart",
          id: "ae-detection-curve",
          caption:
            "Chance de révéler une erreur introduite selon le nombre d'entrées de test, pour une sélection aux bornes, systématique et aléatoire.",
        },
        {
          type: "figure",
          media: [{ id: "ae-fig-testbed" }, { id: "ae-side-by-side" }],
          layout: "grid",
        },
      ],
    },
    {
      title: "Où j'en suis",
      blocks: [
        {
          type: "scope",
          built: [
            "Un format de règle avec deux contrôles avant toute exécution",
            "Un moteur de comparaison avec des adaptateurs Python et C++",
            "Six façons de choisir les entrées de test, et des tests par erreurs introduites",
            "Une application Workbench en lecture seule qui rejoue des cas enregistrés",
          ], // src: AE-port ; AE-wb ; AE-p2 §4
          shown: [
            "Trois premières séries : 13 explications fausses sur 14 détectées. Avec la quatrième série, plus difficile : 13 sur 17",
            "0 explication correcte sur 124 signalée par les tests",
            "Les entrées aux bornes battent les entrées aléatoires sur les erreurs introduites, sauf sur ICAROUS",
            "Le même moteur a tourné sur du C++ NASA avec deux lignes de registre",
          ], // src: AE-paper p.8–10 ; AE-p2 §5 ; AE-port
          next: [
            "Des règles réparties sur plusieurs fonctions",
            "Du code localisé par l'IA au lieu d'être choisi par une personne",
            "D'autres langages",
            "Un audit humain des étiquettes de justesse",
            "Une étude avec des ingénieurs",
            "Un retour aux agents de feux de forêt",
          ], // src: AE-paper p.11 ; AE-port ; AE-p2 §6–7
        },
        {
          type: "list",
          items: [
            "L'échantillon d'erreurs réelles est petit : 14, dont 12 viennent d'un seul petit modèle local (Qwen2.5-Coder 7B) sur une grille jouet.", // src: AE-paper p.9
            "« Fausse » veut dire qu'un contrôle automatique ultérieur contre le code a trouvé une différence. Les étiquettes ont été posées par une IA et attendent un audit humain.", // src: AE-p2 §2, §6–7
            "Seules des fonctions isolées ont été testées. Une personne a choisi les extraits et le vocabulaire, et les règles doivent tenir dans un petit langage d'expressions sans boucles.", // src: AE-paper p.11 ; AE-port ; AE-gate §4
            "Les deux bases de code C++ sont apparentées, puisque ICAROUS embarque une copie de DAIDALUS.", // src: AE-gate §7
            "« Non réfutée » ne vaut que pour les entrées testées, et une règle vraie mais plus large que demandé passe inaperçue.", // src: AE-gate §6, §9
            "La méthode vérifie qu'une explication correspond au code, pas que le code est juste. Ce n'est pas de la vérification formelle.", // src: AE-paper p.11
          ],
        },
        {
          type: "text",
          paragraphs: [
            "Là où cela pourrait servir, sans que ce soit encore testé : les équipes qui maintiennent, modernisent ou migrent des logiciels bancaires, industriels ou aéronautiques, et qui doivent connaître les règles que leur code applique vraiment avant d'y toucher. Tester une migration demande une vraie base de code ancienne, dans un autre langage. Un refactoring pourrait être contrôlé en lançant les mêmes entrées avant et après la modification. Les règles métier restent à tester, car je n'ai extrait des règles que de fonctions de simulation et d'avionique. Le même test pourrait aussi contrôler ce qu'un agent IA croit qu'un code fait, avant qu'il agisse.", // src: AE-p2 §7; AE-paper p.11-12; owner-2
          ],
        },
      ],
    },
  ],
  gallery: [{ id: "ae-ledger" }, { id: "ae-trace" }, { id: "ae-report" }],
  links: [],
  seo: {
    title: "Comprendre un logiciel existant avec l'IA | Anishan Sebanathan",
    description:
      "Comment tester ce que l'IA dit d'un code existant : exécuter les deux sur les mêmes entrées et lister les désaccords. Testé sur une simulation et deux programmes de la NASA.", // src: AE-paper p.8–9
  },
};
