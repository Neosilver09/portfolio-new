import type { Dictionary } from "./types";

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
      "Ingénieur aérospatial et logiciel (M.S. Georgia Tech, GPA 4,0). Simulation, ingénierie système et IA appliquée, avec problèmes, chiffres et limites.", // src: R-NV (GPA 4.0)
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
    subline: "J'ai étudié l'informatique à l'ENSEEIHT, à Toulouse, puis l'ingénierie aérospatiale à Georgia Tech. Je travaille sur la simulation et les logiciels d'ingénierie.", // src: owner, R-NV
    facts: [
      "M.S. Georgia Tech · **GPA 4,0**", // src: R-NV
      "Disponible dès février 2027 · OPT américain (STEM, jusqu'à 3 ans)", // src: R-NV
      "Citoyen de l'UE",
    ],
    ctaWork: "Voir les projets",
    ctaContact: "Me contacter",
    media: { id: "es-hero" },
  },

  proof: [
    {
      value: "94 %", // src: story.md §2, §5 (349 523 N → 20 013 N = −94,3 %)
      label: "de charge en moins sur les pneus à l'atterrissage, en 4 essais",
      source: "Engineering Studio, modèle Roadster : 349,5 kN → 20,0 kN", // src: story.md §2, §5
    },
    {
      value: "93 %", // src: AE-draft p.11, AE-script s.27 (13 sur 14)
      label: "des explications fausses de l'IA détectées, sans fausse alerte", // src: AE-script s.27
      source: "13 règles fausses écrites par l'IA sur 14, étude AE 8900", // src: AE-draft p.11
    },
    {
      value: "100 k€", // src: R-NV, R-TT ; AF-report p.61, p.64 (environ 100 k€ de droits et taxes indûment facturés)
      label: "économisés dès le premier déploiement",
      source: "Air France Industries, premier déploiement, 2025", // src: AF-report p.61, R-NV
    },
    {
      value: "40 jours → 3 h", // src: R-NV, R-TT
      label: "de travail manuel mensuel, désormais automatisé",
      source: "40 jours-homme par mois → moins de 3 heures, Air France Industries", // src: R-NV, R-TT
    },
  ],

  work: {
    eyebrow: "Projets",
    title: "Ce sur quoi j'ai travaillé",
    intro:
      "Deux projets de recherche à Georgia Tech, un outil de ventilation des coûts pour Air France Industries, une plateforme pour les restaurants et deux challenges en équipe. Chacun part de son problème.",
    readMore: "Lire la suite",
  },

  projects: [
    /* ======================================================== engineering-studio */
    {
      slug: "engineering-studio",
      title: "Engineering Studio",
      kicker: "Recherche en master · Georgia Tech ASDL",
      tagline:
        "Explorer un design, c'est simuler, changer un paramètre et simuler de nouveau, avec chaque décision traçable. J'ai construit un outil où l'IA propose, l'ingénieur décide et du code classique vérifie les exigences : sur un modèle de voiture de cascade, la charge sur les pneus à l'atterrissage a baissé de **94 %** en quatre essais.", // src: story.md §2, §5
      size: "large",
      steps: ["Lecture des exigences…", "Simulation du design proposé…", "Charge pneus −94 %"], // src: story.md §2, §5
      cover: { kind: "media", media: { id: "es-clip-baseline" } },
      cardMetrics: [
        {
          value: "−94 %", // src: story.md §2, §5
          label: "Charge sur les pneus à l'atterrissage",
          source: "349,5 kN → 20,0 kN, limite 18 kN", // src: story.md §2, §5
        },
        {
          value: "9", // src: story.md §2 (9 exigences)
          label: "Exigences, vérifiées par du code seul",
          source: "Modèle de cascade Roadster",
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
          "Ollama (LLM locaux)",
          "Gemma 4 12B",
        ], // src: README, R-NV
      },
      abstract:
        "On explore un design en simulant, en changeant un paramètre et en simulant de nouveau, et chaque décision doit rester traçable. J'ai construit une boucle où l'IA propose, l'ingénieur décide et du code classique vérifie les exigences. Sur un modèle de voiture de cascade, la charge sur les pneus à l'atterrissage est passée de **349,5 kN à 20,0 kN** en quatre essais.", // src: story.md §2, §3, §5 ; ES-deck s.1, s.13
      summary: {
        problem:
          "Les paramètres interagissent : une correction peut casser une autre exigence, et chaque décision doit rester traçable jusqu'à une personne.", // src: story.md §3, §5 ; ES-deck s.1
        built:
          "L'IA propose un ou deux changements, l'ingénieur décide, PyChrono simule et du code classique vérifie 9 exigences.", // src: story.md §2, §6 ; ES-deck s.5
        result:
          "Charge sur les pneus en baisse de **94 %** et exigences respectées de 3 à 7 sur 9. Le dernier design en manque encore deux.", // src: story.md §2, §5, §7
      },
      keyMetrics: [
        {
          value: "−94 %", // src: story.md §2, §5
          label: "Pic de charge sur les pneus à l'atterrissage",
          source: "Essai 1 : 349,5 kN. Essai 4 : 20,0 kN. Limite : 18 kN", // src: story.md §2, §5
        },
        {
          value: "3 → 7 sur 9", // src: story.md §2, §5
          label: "Exigences respectées",
          source: "Essai 1 contre essai 4, modèle Roadster", // src: story.md §2, §5
        },
        {
          value: "1 013 kg", // src: story.md §7
          label: "de gaz pour 30 s de vol stationnaire. Le réservoir du modèle en contient 209 kg", // src: story.md §1, §7
          source: "Réservoir de 0,6 m³ à 38 MPa", // src: story.md §1
        },
      ],
      heroMedia: { id: "es-clip-model" },
      parts: [
        {
          title: "Le problème",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "On décrit un système dans un modèle : ses composants, leurs paramètres et les exigences que le design doit tenir, chacune avec sa limite (j'utilise SysML v2). Pour vérifier un design, on le simule, on compare chaque résultat à sa limite, on change un paramètre et on recommence, et comme les paramètres interagissent, corriger une exigence peut en casser une autre.", // src: story.md §3, §5
                "L'IA pourrait accélérer tout cela, mais l'ingénierie repose sur la traçabilité : il faut pouvoir dire qui a pris chaque décision, à partir de quelles informations et pourquoi. Un modèle de langage ne peut pas expliquer pourquoi il a choisi une valeur, et il peut se tromper en ayant l'air juste : aucun ingénieur ne peut signer un design que le modèle a déclaré conforme. Sans IA, en revanche, explorer demande du code de simulation et de nombreux outils reliés entre eux, ce qui n'est pas le travail de l'ingénieur.",
              ],
            },
          ],
        },
        {
          title: "Idée et méthode",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Je répartis le travail selon qui peut en répondre. L'IA écrit le code de simulation à partir du modèle, lit les résultats et propose de nouvelles valeurs pour un ou deux paramètres. L'ingénieur décide de ce qui est lancé, avec quelles valeurs, et quand s'arrêter. PyChrono, un moteur physique open source, simule le design et du code classique compare chaque résultat à sa limite : l'IA ne dit jamais si une exigence est respectée. Chaque essai est enregistré avec ses valeurs, son résultat et la décision, et chaque valeur renvoie à sa ligne dans le modèle.", // src: ES-deck s.1, s.5, s.7, s.9, s.13
              ],
            },
            {
              type: "diagram",
              id: "es-loop",
              caption:
                "L'IA propose, l'ingénieur décide de ce qui est lancé, le code rend le verdict.",
            },
            {
              type: "list",
              items: [
                "Au plus 2 valeurs changent par essai, donc on sait quel changement a produit le résultat, et le même design donne toujours les mêmes chiffres, donc n'importe qui peut relancer un verdict.", // src: story.md §0, §6
                "Les modèles locaux tournent avec Ollama, donc les données d'ingénierie peuvent rester sur site, et un modèle hébergé n'est utilisé que si l'ingénieur le choisit. Les workflows tournent sur LangGraph, avec une validation humaine avant chaque exécution.", // src: README, R-NV
              ],
            },
            {
              type: "text",
              paragraphs: [
                "Lors d'un test antérieur sur une réglementation américaine de sécurité automobile (49 CFR 571.126), avec le même modèle local (Qwen2.5-Coder 7B), un workflow encadré a lu correctement **27 paramètres sur 27**, chacun avec une citation de la source. Un prompt direct en a eu 25, 27 et 25 justes, a rendu deux fois des limites de lacet 100 fois trop laxistes, et aucun de ses 3 fichiers SysML n'était valide (56 à 112 erreurs de syntaxe chacun).", // src: RESULTS §4
              ],
            },
          ],
        },
        {
          title: "Cas d'essai et résultats",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Le cas d'essai est une voiture de cascade, un roadster, qui monte dans un demi-looping, reste à l'envers, quitte la boucle, reste en vol stationnaire sur des propulseurs à gaz froid, puis atterrit. À chaque essai, du code mesure neuf exigences, par exemple un temps de vol d'au moins 30 s, une charge sur les pneus à l'atterrissage d'au plus 18 kN et une déflexion des pneus d'au plus 0,060 m.", // src: story.md §2, §5 ; ES-deck s.6
                "À l'essai 1, avec les valeurs du modèle, 3 exigences sur 9 sont respectées. La voiture reste en vol stationnaire jusqu'à ce que le réservoir soit vide à 13,8 s, chute de 12,8 m et touche le sol à 15,7 m/s, soit une charge de **349,5 kN pour une limite de 18 kN** (la boucle elle-même culmine à 14,2 kN).", // src: story.md §2
              ],
            },
            {
              type: "figure",
              media: [
                {
                  id: "es-clip-baseline",
                  caption:
                    "Essai 1 : réservoir vide à 13,8 s, puis chute de 12,8 m. 349,5 kN pour 18 kN.", // src: story.md §2
                },
              ],
            },
            {
              type: "text",
              paragraphs: [
                "Dans la session enregistrée, l'IA a d'abord proposé un réservoir plus grand (0,6 → 1,5 m³) et une réserve de gaz de 50 kg, et l'ingénieur a validé. La voiture a pris 673 kg et a calé dans la boucle à 118° : **une seule** exigence sur 9 respectée, 7 impossibles à mesurer.", // src: story.md §3
              ],
            },
            {
              type: "figure",
              media: [
                {
                  id: "es-clip-stall",
                  caption:
                    "Essai 2 : la voiture de 2 942 kg cale à 118°, force motrice de 12 kN.", // src: story.md §3
                },
              ],
            },
            {
              type: "text",
              paragraphs: [
                "La deuxième proposition, validée elle aussi, revenait au réservoir d'origine et durcissait les pneus (280 → 350 kPa). Résultat : de nouveau 3 sur 9, avec 326,7 kN, parce qu'aucun gaz n'était gardé pour la descente. La troisième proposition a nommé cette cause et demandé une réserve d'atterrissage de 100 kg, que l'ingénieur a ramenée à 90 kg. La voiture se pose maintenant sur ses propulseurs à 2,2 m/s : la charge tombe à **20,0 kN, 94 % de moins qu'à l'essai 1**, et 7 exigences sur 9 sont respectées.", // src: story.md §4, §5
              ],
            },
            {
              type: "chart",
              id: "es-tire-load",
              caption:
                "Pic de charge par essai, face à la limite de 18 kN. L'essai 2 n'a jamais atterri.",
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
                    "Une proposition de l'IA en attente de l'ingénieur.",
                },
                {
                  id: "es-still-verification",
                  caption:
                    "Chaque exigence avec sa valeur mesurée, sa limite et son verdict.",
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
          ],
        },
        {
          title: "Ce que ça veut dire",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Le temps de vol n'est jamais tenu : 7,02 s à l'essai 1 et 4,19 s à l'essai 4, pour 30 s demandées. 30 s de vol stationnaire demandent environ 1 013 kg de gaz, pour 209 kg dans le réservoir du modèle, et la réserve qui règle l'atterrissage arrête plus tôt le vol stationnaire. Un réservoir plus grand ajoute une masse qui demande encore plus de gaz : à 1,5 m³ et 48 MPa, il contient 603 kg, la voiture de 3 023 kg cale dans la boucle, et le gaz tiendrait environ 13 s.", // src: story.md §1, §2, §5, §7
                "L'outil ne résout donc pas la cascade. Il montre, avec des chiffres que n'importe qui peut relancer, que **30 s de vol sont impossibles** avec les valeurs autorisées. Changer de concept ou revoir l'exigence reste alors une décision humaine.", // src: story.md §7 ; ES-deck s.12
              ],
            },
          ],
        },
        {
          title: "Limites",
          blocks: [
            {
              type: "list",
              items: [
                "La démo enregistrée rejoue des propositions issues d'une session antérieure avec Gemma 4 12B en local (23 oct. 2026), sur une version antérieure du modèle de véhicule, et son étape de simulation est un minuteur qui affiche les résultats stockés. Les simulations, les vérifications et les verdicts sont réels.", // src: story.md §0, §8
                "Aucun vrai modèle d'IA n'a encore réalisé toute la tâche de bout en bout (construire la simulation à partir du modèle SysML). Les exécutions utilisent un substitut scripté, signalé comme tel, sur un vrai PyChrono, et des tentatives réelles avec Gemma sont archivées, dont une qui a échoué à la recette.", // src: README
                "Le dernier design échoue encore sur [[2 exigences sur 9]] : la charge sur les pneus dépasse la limite de 2,0 kN et il manque 25,8 s de vol.", // src: story.md §5
                "L'ingénieur a ramené les 100 kg de l'IA à 90 kg. Les deux donnent 7 sur 9, et la raison n'est pas enregistrée.", // src: story.md §5
                "Un seul modèle de véhicule simulé : les 94 % le décrivent, pas une vraie voiture.", // src: story.md §2
                "Près d'une limite, les résultats dépendent du pas de temps : dans l'étude antérieure sur la réglementation, le premier échec s'est déplacé de 18 % entre des pas de 2 ms et de 1 ms, mais les verdicts ÉCHEC sont restés les mêmes.", // src: RESULTS §7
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
        title: "Engineering Studio : explorer un design avec l'IA en gardant la trace de chaque décision | Anishan Sebanathan",
        description:
          "L'IA propose, l'ingénieur décide, du code vérifie les exigences. Sur une voiture de cascade simulée, charge sur les pneus −94 % en 4 essais.", // src: story.md §5
      },
    },

    /* ========================================================== ai-rule-checking */
    {
      slug: "ai-rule-checking",
      title: "Vérifier les explications de l'IA sur du code de simulation",
      kicker: "Projet spécial AE 8900 · Georgia Tech",
      tagline:
        "Dans une simulation de feux de forêt, certains agents s'arrêtaient d'avancer et aucun document ne listait les règles en cause. J'ai confronté chaque explication de l'IA au code d'origine : **13 fausses sur 14** ont été détectées, dont une dans un logiciel de la NASA.", // src: AE-draft p.11 ; AE-PD ; AE-final s.5
      size: "large",
      steps: ["Lecture du code des agents…", "Comparaison avec les vraies décisions…", "13 fausses sur 14 détectées"], // src: AE-draft p.11
      cover: { kind: "media", media: { id: "ae-demo" } },
      cardMetrics: [
        {
          value: "93 %", // src: AE-draft p.11 (13 sur 14)
          label: "Explications fausses de l'IA détectées",
          source: "13 sur 14, trois bancs d'essai", // src: AE-draft p.11
        },
        {
          value: "0",
          label: "Fausse alerte",
          source: "Aucune règle correcte signalée", // src: AE-script s.27
        },
      ],
      meta: {
        role: "Recherche individuelle avec un encadrant. J'ai conçu la méthode, les tests et l'atelier de vérification.", // src: owner (recherche individuelle, encadrant Dr Balchanos)
        period: "Automne 2026",
        team: "Encadrant : Dr Michael Balchanos",
        stack: [
          "Python",
          "Harnais C++",
          "NASA DAIDALUS",
          "NASA ICAROUS",
          "Qwen2.5-Coder 7B (Ollama)",
          "Claude Sonnet",
        ], // src: R-NV, AE-script s.18, s.22, s.23
      },
      abstract:
        "Certains agents de notre simulation de feux de forêt s'arrêtaient d'avancer, et aucun document ne listait leurs règles. Une IA peut écrire chaque règle à partir du code, mais elle peut se tromper tout en paraissant sûre d'elle. J'exécute chaque règle de l'IA et le code d'origine sur les mêmes entrées et je compare leurs décisions, ce qui a détecté **13 règles fausses sur 14** sur trois bancs d'essai, sans fausse alerte.", // src: AE-PD ; AE-final s.5, s.6 ; AE-draft p.11, AE-script s.27
      summary: {
        problem:
          "Les règles d'une simulation sont dispersées dans le code et rarement documentées, et une explication fausse de l'IA paraît aussi sûre qu'une juste.",
        built:
          "Un banc de test qui exécute chaque règle écrite par l'IA et le code d'origine sur les mêmes états d'entrée et garde chaque écart comme contre-exemple.",
        result:
          "**13 règles fausses sur 14** détectées (93 %), aucune règle correcte signalée. Des états de test près des seuils ont trouvé les erreurs avec une probabilité de 0,90, des états aléatoires de 0,64.", // src: AE-draft p.11, AE-ES
      },
      keyMetrics: [
        {
          value: "13 sur 14", // src: AE-draft p.11
          label: "Règles fausses de l'IA détectées",
          source: "118 règles exécutées, 3 bancs d'essai", // src: AE-draft p.11
        },
        {
          value: "0,90 vs 0,64", // src: AE-ES
          label: "Erreur trouvée à 1 000 états : près des seuils contre aléatoire",
          source: "Erreurs introduites volontairement (mutants)", // src: AE-ES, AE-script s.19
        },
        {
          value: "70 % vs 14 %", // src: AE-script s.25
          label: "Erreurs qui changent ≥ en > : près des seuils contre aléatoire",
          source: "Mêmes mutants, 1 000 états", // src: AE-script s.25
        },
      ],
      heroMedia: { id: "ae-demo" },
      parts: [
        {
          title: "Le point de départ",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Dans WAARDEN, un projet d'équipe sur les feux de forêt, nous utilisions COLOSSUS, une simulation multi-agents où des drones observent le feu et où des moyens sont envoyés vers des cibles classées par une logique de commandement. Les drones aidaient (la surface brûlée baissait d'environ 26 % avec six drones par rapport à zéro), mais certains agents de lutte arrêtaient d'avancer et nous ne comprenions pas pourquoi.", // src: AE-final s.4, s.5 ; AE-script s.5
                "Chaque agent suit des règles codées en dur, du type « si la case suivante est occupée, attendre », et aucune n'était documentée. Trouver la cause demandait de lire le code, de trouver la règle en cause, puis celle avec laquelle elle interagit, et ainsi de suite, ce qui ne passe pas à l'échelle, pour cette simulation comme pour tout logiciel d'ingénierie existant qu'il faut comprendre avant de le réutiliser.", // src: AE-PD ; AE-final s.6 ; AE-script s.6 ; AE-ES
                "Une IA peut lire du code et en reconstruire les règles non documentées, avec des renvois aux lignes sources. Mais ses descriptions contiennent des erreurs : dans une étude publiée, trois modèles ont décrit les mêmes 100 fonctions et fait entre 28 et 55 affirmations fausses, comme une condition oubliée (le code ne fait avancer l'agent que si A et B sont vraies, l'IA dit que A suffit). Je voulais savoir dans quelle mesure exécuter la règle de l'IA face au code d'origine permet de repérer ces erreurs.", // src: AE-final s.7, s.8, s.9 (Bae et al., ACL 2026)
              ],
            },
          ],
        },
        {
          title: "Méthode",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "L'IA écrit chaque règle dans un format fixe que j'appelle une Rule Card : les conditions (SI), l'action (ALORS) et les lignes sources d'où elle vient. Je la traite comme une hypothèse : le code d'origine et la carte reçoivent le même état d'entrée et je compare leurs décisions. Un seul état ne suffit pas, car une carte peut coïncider dans un état et se tromper dans un autre, par exemple quand l'objectif est aussi loin à droite qu'en haut et que la carte écrit > là où le code écrit ≥. Je répète donc la comparaison sur de nombreux états valides et je garde chaque écart comme contre-exemple.", // src: AE-final s.10, s.11, s.12, s.13, s.29
              ],
            },
            {
              type: "diagram",
              id: "ae-method",
              caption:
                "Mêmes états d'entrée pour le code et la carte. Chaque écart est enregistré comme contre-exemple.",
            },
            {
              type: "text",
              paragraphs: [
                "Deux contrôles passent d'abord : la carte ne peut utiliser que des faits et des actions autorisés, et les lignes qu'elle cite doivent exister. Un test renvoie ensuite une décision fausse, un cas non couvert (le code applique la règle, la carte ne dit rien) ou aucune différence trouvée.", // src: AE-final s.17
                "Trois bancs d'essai partagent un même moteur : un simulateur en grille où des agents rejoignent des objectifs (7 règles), et le code C++ public de deux logiciels de la NASA, DAIDALUS (quand un drone est trop proche d'autres aéronefs) et ICAROUS (un cadre d'autonomie). Des harnais C++ appellent les fonctions d'origine, et l'IA ne voit que le code sélectionné, pas le nom des règles. Qwen2.5-Coder 7B (en local, avec Ollama) et Claude Sonnet ont écrit les cartes.", // src: AE-script s.18, s.21, s.22, s.23 ; AE-final s.18, s.21
              ],
            },
            {
              type: "figure",
              media: [
                { id: "ae-fig-testbed" },
                { id: "ae-side-by-side" },
              ],
              layout: "grid",
            },
          ],
        },
        {
          title: "Ce que j'ai mesuré",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "J'ai mesuré combien de règles fausses les tests détectent et s'ils signalent une règle correcte, puis dans quelle mesure différents états de test révèlent les erreurs. Pour cela, j'ai cassé volontairement des cartes correctes, avec un petit changement à chaque fois (≥ en >, une mauvaise variable, AVANCER en ATTENDRE), et compté combien de fois des valeurs aléatoires, des valeurs près des seuils et toutes les combinaisons de quelques valeurs par entrée trouvaient l'erreur.", // src: AE-final s.19, s.20
              ],
            },
          ],
        },
        {
          title: "Résultats",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Un pilote avec deux cartes sur la grille : la règle de déplacement a donné les mêmes décisions que le simulateur dans les 3 296 cas applicables, sur 989 scénarios, alors que la règle de conflit a donné une mauvaise position suivante dans **858 scénarios sur 1 536**. Dans 672 autres, les positions finales coïncidaient mais pas les décisions : comparer seulement les positions finales les aurait laissés passer.", // src: AE-script s.16
              ],
            },
            {
              type: "demo",
              id: "catch-wrong-rule",
              caption:
                "Comparez une Rule Card fausse avec le code d'origine et voyez où leurs décisions divergent.",
            },
            {
              type: "text",
              paragraphs: [
                "À pleine échelle, 129 tentatives d'extraction ont donné 125 Rule Cards, 7 ont été refusées par les contrôles et 118 ont été exécutées. 14 étaient fausses et les tests **en ont détecté 13**, sans signaler aucune carte correcte. Sur la grille, le modèle local de 7B a écrit chacune des 7 règles trois fois : six cartes ont été refusées et les douze cartes fausses ont toutes été mises en défaut (dix par une décision ou une position fausse, deux parce que la carte ne donnait aucune réponse). Les deux seules cartes fausses de Claude Sonnet portaient sur DAIDALUS.", // src: AE-draft p.11, AE-script s.22, s.23, s.27, AE-ES
              ],
            },
            {
              type: "text",
              paragraphs: [
                "Un cas DAIDALUS montre pourquoi exécuter vaut mieux que relire. Le code divise l'écart vertical par la vitesse verticale et compare le résultat à 15 s, et pour une entrée il obtient **15,000000000000002 s**, donc pas d'avis. L'IA a réécrit la division en multiplication, équivalente sur le papier, ce qui tombe pile sur 15 et déclenche un avis.", // src: AE-ES, AE-script s.24
              ],
            },
            {
              type: "text",
              paragraphs: [
                "Sur 1 698 cartes cassées, 1 610 ont été révélées par au moins un jeu d'états. Avec 1 000 états par carte, des états près des seuils ont trouvé l'erreur avec une probabilité de **0,90**, des états aléatoires de 0,64, et pour les erreurs qui changent ≥ en > c'était 70 % contre 14 %, car des états aléatoires tombent rarement pile sur une borne.", // src: AE-script s.19, s.25, AE-ES
              ],
            },
            {
              type: "chart",
              id: "ae-detection-curve",
              caption:
                "Chance de révéler une erreur selon le nombre d'états de test, pour une sélection aux frontières, systématique et aléatoire.",
            },
            {
              type: "text",
              paragraphs: [
                "L'avantage n'est pas universel : sur les règles principales d'ICAROUS, l'aléatoire a fait mieux, **91 % contre 66 %**. La plupart de ces erreurs se trouvent dans une fonction dont l'entrée est une liste de priorités écrite comme un nombre, que des états construits autour des seuils forment rarement, donc les deux méthodes marchent mieux ensemble.", // src: AE-script s.26
              ],
            },
          ],
        },
        {
          title: "Limites et suite",
          blocks: [
            {
              type: "list",
              items: [
                "Les tests portent sur des fonctions isolées, pas sur des scénarios de vol complets.", // src: AE-ES
                "Un test borné n'est pas une vérification formelle : « aucune différence trouvée » veut dire que la carte n'a pas été réfutée dans les états testés, pas qu'elle est correcte.",
                "La seule carte fausse que les tests ont manquée était une erreur d'arrondi qui n'apparaissait qu'avec des entrées supplémentaires.", // src: AE-script s.23
                "La comparaison des méthodes de sélection repose sur des erreurs que j'ai introduites, surtout une mauvaise variable : elle dit peu de chose des autres types.", // src: AE-script s.26
                "Sur les fonctions NASA les plus difficiles, l'IA n'a souvent pas réussi à écrire une carte valide.", // src: AE-script s.28
                "La démo de l'atelier rejoue une extraction enregistrée, donc aucun modèle n'est appelé en direct, et ses résultats pilotes ne valent que dans de petits espaces de test déclarés.", // src: AE-demo
                "Suite : des cartes pour les calculs longs (formules découpées en étapes nommées), de meilleurs états de test qui combinent valeurs près des seuils et valeurs aléatoires, et un retour aux agents de feux de forêt de WAARDEN.", // src: AE-final s.28
              ],
            },
          ],
        },
      ],
      gallery: [{ id: "ae-ledger" }, { id: "ae-trace" }, { id: "ae-report" }],
      links: [],
      seo: {
        title: "Vérifier les explications de l'IA sur du code de simulation | Anishan Sebanathan",
        description:
          "Exécuter chaque règle de simulation écrite par une IA face au code d'origine a détecté 13 règles fausses sur 14, sur un simulateur et deux logiciels NASA.", // src: AE-draft p.11
      },
    },

    /* ============================================================ air-france-ml */
    {
      slug: "air-france-ml",
      title: "Air France Industries : automatiser la ventilation des coûts de transport",
      kicker: "Industrie · Air France Industries, Paris",
      tagline:
        "Chaque mois, le contrôle de gestion ventile à la main les coûts de transport entre les business units, à partir de dix formats de fichiers et de règles jamais écrites. Des règles explicites règlent la plupart des lignes et le machine learning traite le reste : 40 jours-homme de travail mensuel tournent désormais en **moins de 3 heures**.", // src: R-NV, R-TT ; AF-sout s.4, s.10
      size: "medium",
      steps: ["Application des règles métier…", "Classification des lignes restantes…", "40 jours → 3 h"], // src: R-NV, R-TT
      cover: { kind: "chart", id: "af-before-after" },
      cardMetrics: [
        {
          value: "40 jours → 3 h", // src: R-NV, R-TT
          label: "Travail manuel mensuel",
          source: "40 jours-homme par mois → moins de 3 heures", // src: R-NV, R-TT
        },
        {
          value: "100 k€", // src: R-NV, R-TT ; AF-report p.61
          label: "économisés dès le premier déploiement",
          source: "Premier déploiement", // src: R-NV, AF-report p.61
        },
      ],
      meta: {
        role: "Stagiaire data scientist et ingénieur. Conception du système hybride, du pipeline et du tableau de bord.", // src: R-NV, R-TT
        period: "Mai 2025 – déc. 2025", // src: R-NV
        stack: ["Python", "scikit-learn", "pandas", "Streamlit"], // src: R-NV, R-TT
      },
      abstract:
        "Les transporteurs envoient chaque mois à Air France Industries un fichier de toutes leurs expéditions, et les coûts de transport doivent être imputés aux business units concernées. L'audit interne exige que chaque imputation soit expliquée : j'ai donc gardé des règles explicites pour les cas qu'elles couvrent et confié seulement les lignes restantes à deux classifieurs. Le premier déploiement a fait **économiser environ 100 k€** en repérant des droits et taxes facturés à tort par un fournisseur.", // src: AF-report p.7, p.8, p.61 ; AF-sout s.4, s.6 ; R-NV, R-TT
      summary: {
        problem:
          "Le contrôle de gestion ventilait les coûts à la main : **40 jours-homme par mois**, dix formats de fichiers, des règles jamais écrites, et un audit qui veut que chaque décision soit expliquée.", // src: R-NV, R-TT ; AF-sout s.4, s.6
        built:
          "Des règles métier explicites d'abord, puis deux forêts aléatoires pour les lignes non résolues, dans un pipeline Python avec un tableau de bord Streamlit.", // src: AF-sout s.8-s.14
        result:
          "Les règles traitent environ 80 % des lignes, le F1 est de 0,99 et 0,88 sur les deux cibles, et le premier déploiement a fait économiser environ 100 k€.", // src: AF-sout s.10 ; AF-report p.57, p.61 ; R-NV, R-TT
      },
      keyMetrics: [
        {
          value: "40 jours → 3 h", // src: R-NV, R-TT
          label: "Effort manuel par mois",
          source: "Avant : environ 4 jours par transporteur × 10 transporteurs", // src: AF-sout s.4 ; AF-report p.61
        },
        {
          value: "100 k€", // src: R-NV, R-TT ; AF-report p.61
          label: "économisés dès le premier déploiement",
          source: "Repérés lors du premier déploiement", // src: AF-report p.61, p.64 ; R-TT
        },
        {
          value: "0,99", // src: R-TT ; AF-report p.57
          label: "F1 sur la cible principale",
          source: "20 % de l'historique mis de côté pour le test", // src: R-TT
        },
        {
          value: "0,88", // src: R-TT ; AF-report p.57 (F1 pondéré)
          label: "F1 sur la cible la plus difficile, riche en classes rares",
          source: "20 % de l'historique mis de côté pour le test", // src: R-TT ; AF-report p.57
        },
      ],
      parts: [
        {
          title: "Contexte et idée",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Chaque mois, chaque transporteur envoie un fichier Excel de ses expéditions. Les contrôleurs de gestion imputaient à la main les coûts de transport aux business units, avec des filtres, des recherches de correspondances et une décision par ligne : environ 4 jours par transporteur pour 10 transporteurs. Un premier script couvrait deux transporteurs avec des règles codées en dur, mais chaque nouvelle règle demandait de modifier le code.", // src: AF-report p.7, p.11, p.61 ; AF-sout s.4
              ],
            },
            {
              type: "list",
              items: [
                "Dix transporteurs, dix formats de fichiers.", // src: AF-sout s.4
                "Des règles métier jamais formalisées.", // src: AF-sout s.4, s.5
                "L'audit interne exige que chaque imputation soit expliquée.", // src: AF-sout s.6
                "Les utilisateurs sont des contrôleurs de gestion, pas des développeurs, donc l'outil devait tourner en local.", // src: AF-sout s.6
              ],
            },
            {
              type: "text",
              paragraphs: [
                "Les règles seules laissent toujours des lignes sans réponse (une colonne absente, une valeur mal formatée, un cas nouveau), et un modèle seul est une boîte noire qui ne colle pas avec l'audit. Chaque outil va donc là où il convient : une règle est exacte et lisible, et environ 80 % des lignes relevaient de ce cas, tandis que pour les autres un classifieur apprend le schéma de milliers de décisions passées. Chaque ligne vient d'une règle ou d'une prédiction, et on sait laquelle.", // src: AF-report p.8, p.20, p.61 ; AF-sout s.10
              ],
            },
          ],
        },
        {
          title: "Méthode et vérifications",
          blocks: [
            {
              type: "diagram",
              id: "af-pipeline",
              caption:
                "Les règles métier d'abord, deux classifieurs pour le reste, un tableau de bord pour les résultats.",
            },
            {
              type: "text",
              paragraphs: [
                "Le pipeline ramène les dix formats à un seul (colonnes, dates, montants, devises, cohérence entre transporteurs). Des règles explicites imputent ensuite environ 80 % des lignes, et les lignes ambiguës sont marquées « indéterminées » plutôt que devinées.", // src: AF-sout s.9, s.10
                "Deux RandomForestClassifier (scikit-learn), un par cible, traitent le reste, entraînés sur plus de 350 000 lignes historiques couvrant plus de 87 M€ d'opérations, avec un découpage stratifié 80/20. J'ai comparé modèles linéaires, arbres simples, méthodes d'ensemble et réseaux de neurones, et retenu les forêts aléatoires : elles supportent mieux le bruit qu'un arbre seul, tournent vite et restent interprétables. Un tableau de bord Streamlit, livré avec son propre Python, a remplacé le processus manuel.", // src: R-NV, R-TT ; AF-report p.21, p.57 ; AF-sout s.14
                "J'ai mesuré le F1 sur les 20 % de l'historique mis de côté et lu les matrices de confusion, vérifié que les modèles s'appuient sur des variables qui ont un sens métier, et comparé les résultats à des ventilations déjà validées par le contrôle de gestion.", // src: R-TT ; AF-report p.61 ; AF-sout s.13
              ],
            },
          ],
        },
        {
          title: "Résultats",
          blocks: [
            {
              type: "chart",
              id: "af-before-after",
              caption:
                "Effort manuel par mois : 40 jours-homme avant, moins de 3 heures après.", // src: R-NV, R-TT
            },
            {
              type: "text",
              paragraphs: [
                "L'outil a tourné sur tous les transporteurs pour 18 mois de données, près de 90 M€ de coûts ventilés, et le contrôle de gestion l'utilise désormais en autonomie. Il a repéré des droits et taxes facturés à tort par un fournisseur, ce qui a fait **économiser environ 100 k€**.", // src: AF-report p.61, p.64 ; AF-sout s.17
              ],
            },
          ],
        },
        {
          title: "Limites et suite",
          blocks: [
            {
              type: "list",
              items: [
                "Les scores F1 viennent d'un découpage de données historiques, pas d'une comparaison en conditions réelles, et la cible la plus difficile, riche en classes rares, est la partie à surveiller.", // src: R-TT ; AF-report p.57
                "Les modèles dépendent de la qualité des ventilations passées.", // src: AF-sout s.16
                "La lecture et l'écriture des fichiers Excel prennent l'essentiel du temps de traitement, plus que les prédictions.", // src: AF-report p.60 ; AF-sout s.15
                "Les 100 k€ ont été économisés une fois, lors du premier déploiement, et ne sont pas un chiffre annuel.", // src: AF-report p.61 ; R-TT
                "Prévu : réentraîner les modèles depuis l'interface, noter la qualité des fichiers reçus et déployer l'outil sur un serveur interne.", // src: AF-sout s.16
                "Cette page ne montre aucune donnée de l'entreprise, seulement des totaux.",
              ],
            },
          ],
        },
      ],
      links: [],
      seo: {
        title: "Air France Industries : règles métier et machine learning pour ventiler les coûts | Anishan Sebanathan",
        description:
          "Règles métier d'abord, deux classifieurs pour le reste : 40 jours-homme par mois ramenés à moins de 3 heures, environ 100 k€ économisés.", // src: R-NV, R-TT ; AF-report p.61
      },
    },

    /* ================================================================= piloteat */
    {
      slug: "piloteat",
      title: "PilotEat : un site propre à chaque restaurant, avec tout le système derrière",
      kicker: "Projet full-stack · en ligne sur piloteat.com",
      tagline:
        "Un restaurant a en général un site vitrine et un site de commande à part, et aucun des deux ne fait revenir les clients comme le système d'une chaîne. PilotEat donne à chaque restaurant son propre site, avec la commande, la cuisine et la fidélité derrière : un restaurant l'utilise aujourd'hui, avec **740 tests unitaires et 85 tests de bout en bout**.", // src: R-NV ; PE-site ; owner
      size: "medium",
      steps: ["Prise de la commande…", "La cuisine sonne…", "740 unitaires · 85 E2E"], // src: R-NV ; PE-site
      cover: { kind: "media", media: { id: "pe-demo-fr" } },
      cardMetrics: [
        {
          value: "740", // src: R-NV
          label: "Tests unitaires",
        },
        {
          value: "85", // src: R-NV
          label: "Tests de bout en bout",
        },
      ],
      meta: {
        role: "Conception et mise en production de toute la plateforme",
        period: "En ligne",
        stack: ["Angular", "TypeScript", "Supabase", "PostgreSQL", "Docker"], // src: R-NV, R-SE
      },
      heroMedia: { id: "pe-demo-fr" },
      abstract:
        "La plupart des restaurants ont un site vitrine et, à part, un site de commande, et aucun des deux ne fait revenir les clients comme le système relié d'une chaîne. J'ai lancé PilotEat pour répondre à ce problème, et pour voir jusqu'où l'IA pouvait accélérer mon apprentissage et mon développement. La plateforme est en ligne sur piloteat.com et un vrai restaurant l'utilise.", // src: R-NV ; PE-site ; owner
      summary: {
        problem:
          "Les restaurants jonglent entre un site vitrine et un site de commande séparé, et aucun ne soutient la fidélité ni le parcours client.",
        built:
          "Une plateforme avec un site mobile par restaurant, la commande, un écran cuisine, la fidélité et un back-office.", // src: R-NV ; PE-site
        result:
          "En ligne sur piloteat.com et utilisée par un restaurant, avec **740 tests unitaires et 85 tests de bout en bout**.", // src: R-NV
      },
      keyMetrics: [
        {
          value: "740", // src: R-NV
          label: "Tests unitaires",
        },
        {
          value: "85", // src: R-NV
          label: "Tests de bout en bout",
        },
        {
          value: "1",
          label: "Restaurant qui l'utilise en production",
          source: "piloteat.com",
        },
      ],
      parts: [
        {
          title: "L'idée",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "L'idée est un site propre au restaurant, avec tout le système derrière, pour qu'il garde son identité et dispose des outils d'une chaîne. L'objectif couvre la cuisine, la fidélité et la création des menus, puis les offres promotionnelles, les campagnes, les analyses et des suggestions assistées par l'IA. Ces quatre derniers points restent des objectifs, et je ne les compte pas comme livrés.", // src: PE-site (vérifié le 2026-12-08)
              ],
            },
          ],
        },
        {
          title: "Ce qui est en ligne aujourd'hui",
          blocks: [
            {
              type: "list",
              items: [
                "Un site mobile par restaurant, avec les plats, les prix et les horaires qu'il modifie lui-même, et des QR codes prêts à imprimer.", // src: PE-site (Votre site)
                "La commande sans compte client, le paiement au retrait et des créneaux de retrait. Le paiement par carte via Stripe et la réservation de tables sont inclus dans l'offre Premium.", // src: PE-site (Kitchen)
                "Un écran cuisine : les nouvelles commandes sonnent, l'équipe les accepte et les marque prêtes d'un geste (le suivi côté client se met à jour), et un plat épuisé se retire de la carte d'un geste.", // src: PE-site (Kitchen)
                "La fidélité : des points à chaque commande, des récompenses comme un plat offert, et une vue de qui revient et de qui ne vient plus.", // src: PE-site (Fidélité)
                "Un back-office sur téléphone ou ordinateur : résumé de la journée, carte, QR codes, commandes, clients, fidélité et ventes.", // src: PE-site (Manager)
              ],
            },
          ],
        },
        {
          title: "Comment c'est construit",
          blocks: [
            {
              type: "list",
              items: [
                "Multi-tenant : une seule plateforme sert plusieurs restaurants, chacun ne voyant que ses propres données.",
                "Le contrôle d'accès est appliqué côté serveur : trois rôles (cuisinier, manager, propriétaire) en hiérarchie stricte, et trois contextes de connexion (clients, cuisine avec un code PIN, personnel avec récupération de compte fondée sur PKCE).", // src: R-NV, R-SE
                "Suivi des commandes en temps réel entre le téléphone du client et la cuisine.", // src: R-NV
                "Front-end en Angular et TypeScript, backend Supabase (PostgreSQL avec sécurité au niveau des lignes), Docker en local.", // src: R-NV, R-SE
              ],
            },
            {
              type: "text",
              paragraphs: [
                "Un parcours de commande cassé pendant le service, ce sont des commandes perdues : 740 tests unitaires et 85 tests de bout en bout couvrent donc le code, ces derniers suivant des parcours entiers, de la commande jusqu'à la cuisine. Les exécutions de test n'ont accès ni à la production ni au réseau, donc aucun test ne touche de vraies données.", // src: R-NV, R-SE
              ],
            },
          ],
        },
        {
          title: "Comment l'IA m'a aidé à le construire",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Je me suis servi de l'IA tout au long du développement pour apprendre et avancer plus vite, en partie pour voir jusqu'où elle pouvait me mener vers un vrai produit qui répond à de vrais besoins. C'est autre chose que les suggestions d'IA citées parmi les objectifs du produit.", // src: owner
              ],
            },
          ],
        },
        {
          title: "Résultats et limites",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "La plateforme est en ligne et un restaurant l'utilise aujourd'hui. La démo publique montre quatre étapes : le client commande sur son téléphone, la cuisine accepte sur la tablette, marque la commande prête, puis la remet.", // src: PE-site (/en/demo)
              ],
            },
            {
              type: "list",
              items: [
                "Un seul restaurant l'utilise, et je n'avance rien à plus grande échelle.",
                "Le nombre de tests montre ce qui est couvert, pas qu'il n'y a pas de bug.", // src: R-NV
                "Les offres promotionnelles, les campagnes et les suggestions de l'IA n'apparaissent pas sur les pages publiques, donc je n'en donne ni détail ni chiffre.", // src: PE-site (vérifié le 2026-12-08)
              ],
            },
          ],
        },
      ],
      links: [
        { label: "Essayer la démo", href: "https://www.piloteat.com/demo" },
        { label: "Visiter piloteat.com", href: "https://piloteat.com" },
      ],
      seo: {
        title: "PilotEat : un site propre à chaque restaurant, avec tout le système derrière | Anishan Sebanathan",
        description:
          "PilotEat donne à chaque restaurant son propre site avec commande, écran cuisine, fidélité et back-office. En ligne sur piloteat.com, 825 tests automatisés.", // src: R-NV (740 + 85) ; PE-site
      },
    },

    /* ========================================================= grand-challenges */
    {
      slug: "grand-challenges",
      title: "ASDL Grand Challenges : lutte contre les feux de forêt et navigation sans GPS",
      kicker: "Recherche en équipe · Georgia Tech ASDL",
      tagline:
        "Lutter contre un feu de forêt, c'est décider à partir d'une image du feu qui a toujours du retard. Dans une équipe de cinq, nous avons cherché en simulation si l'observation par drones aidait, sur **2 592 simulations**, et dans une deuxième équipe de cinq j'ai dirigé le module d'odométrie visuelle d'un bateau qui navigue sans GPS.", // src: R-NV, R-TT, EAB p.20, p.43-44
      size: "medium",
      steps: ["Construction des scénarios d'incendie…", "Lancement du plan d'expériences…", "2 592 simulations"], // src: R-NV, R-TT ; EAB p.43-44
      cover: { kind: "media", media: { id: "gc-waarden-1" } },
      cardMetrics: [
        {
          value: "2 592", // src: R-NV, R-TT ; EAB p.43-44 (162 × 16)
          label: "Simulations dans le plan d'expériences",
        },
        {
          value: "5", // src: R-NV, R-TT
          label: "Personnes par équipe",
          source: "Sponsors : SAAB et ONR",
        },
      ],
      meta: {
        role: "Feux de forêt : co-pilotage de l'équipe, observation par drones ajoutée à COLOSSUS, présentation au comité consultatif. Navigation : responsable du module ORB-SLAM.", // src: R-NV, R-TT
        period: "2026", // src: R-TT
        team: "5 personnes par projet. Encadrants : Pr Dimitri Mavris, Dr Michael Balchanos", // src: R-TT
        stack: ["Python", "COLOSSUS", "ROS2", "Gazebo", "ORB-SLAM", "LiDAR et caméras"], // src: R-NV, R-TT
      },
      abstract:
        "Les responsables d'un feu de forêt doivent envoyer des moyens alors que le feu avance encore et qu'on ne le voit qu'en partie. Notre équipe de cinq (SAAB) a cherché en simulation si l'observation par drones et la composition des moyens changent le résultat, sur **2 592 simulations**. Dans une seconde équipe de cinq (ONR), j'ai dirigé le module d'odométrie visuelle d'une pile ROS2 pour un bateau sans GPS.", // src: R-NV, R-TT, EAB p.21, p.43-44, p.50-54
      summary: {
        problem:
          "On envoie les moyens de lutte en fonction d'un feu qui se propage de façon imprévisible et qu'on n'observe qu'en partie. Une deuxième équipe s'est demandé comment un bateau peut naviguer sans GPS.",
        built:
          "Une simulation COLOSSUS de feux de forêt enrichie d'une observation par drones et un plan de 2 592 simulations, plus un module ORB-SLAM dans une pile ROS2.", // src: R-NV, R-TT
        result:
          "Avec six drones, la surface brûlée baisse d'environ **26 %** par rapport à zéro drone, et la composition des moyens compte fortement. Le module de navigation a été validé dans Gazebo.", // src: AE-final s.5 (d'après EAB p.50) ; EAB p.54 ; R-TT
      },
      keyMetrics: [
        {
          value: "2 592", // src: EAB p.43-44 (162 alternatives × 16 configurations de vent)
          label: "Simulations",
          source: "162 alternatives × 16 configurations de vent", // src: EAB p.43-44
        },
        {
          value: "≈26 %", // src: AE-final s.5 (d'après EAB p.50)
          label: "de surface brûlée en moins avec 6 drones qu'avec aucun",
          source: "Surface brûlée moyenne, résultats WAARDEN", // src: AE-final s.5
        },
        {
          value: "868,56 ha", // src: EAB p.41
          label: "Incendie réel pris comme cas d'étude",
          source: "Perdiguera, Espagne, juillet 2019", // src: EAB p.41
        },
      ],
      heroMedia: { id: "gc-waarden-1" },
      parts: [
        {
          title: "Contexte et question",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Les feux de forêt coûtent cher : rien qu'en Californie, ceux de 2018 ont causé environ 148,5 milliards de dollars de pertes, et la réponse dépend de ce qu'on sait du feu : où il est, sa taille, sa vitesse de propagation. WAARDEN, sponsorisé par SAAB, nous demandait de concevoir et simuler un cadre pour détecter les feux de forêt et déployer les moyens de lutte dans cette incertitude.", // src: EAB p.3, p.6 ; AE-final s.2
                "Le goulot d'étranglement est l'information : les satellites se mettent à jour lentement, les avions voient une zone étroite dans des conditions risquées et les équipes au sol sont lentes et exposées, si bien que l'image des décideurs a du retard sur le feu. Des drones pourraient surveiller en continu, avec peu de risque et à faible coût, mais savoir si cela aide, par rapport à l'envoi de moyens supplémentaires, ne se teste pas sur de vrais incendies. Nous avons cherché l'effet de l'observation par drones et du nombre et du type de moyens sur l'efficacité de la lutte.", // src: EAB p.20, p.21, p.22, p.46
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
                "Navigation : j'ai dirigé le module ORB-SLAM et intégré la perception LiDAR et caméra ainsi que la fusion de capteurs.", // src: R-NV, R-TT
              ],
            },
          ],
        },
        {
          title: "Méthode",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Nous avons choisi COLOSSUS, une boîte à outils multi-agents dont le modèle de feu réagit au vent et au relief, comme meilleur compromis entre réalisme, souplesse pour les agents, facilité de mise en œuvre et simulation dynamique. Le cas de référence est l'incendie de Perdiguera, en Espagne, en juillet 2019 (trois jours, 868,56 hectares).", // src: EAB p.33, p.35, p.41
                "Le plan croise 2 tactiques d'observation avec 81 configurations d'équipe (3 tailles pour chacun des 4 types de moyens : hélicoptères, avions amphibies, équipes au sol, bulldozers), soit 162 alternatives, chacune sous 16 configurations de vent (4 vitesses × 4 directions) : **162 × 16 = 2 592 simulations**. Chaque simulation relève la surface brûlée, les coûts d'exploitation et d'acquisition, la durée de mission et les émissions de CO₂.", // src: EAB p.40-44, p.47
              ],
            },
            {
              type: "chart",
              id: "gc-doe",
              caption:
                "2 tactiques × 81 configurations d'équipe × 16 configurations de vent = 2 592 simulations.", // src: EAB p.43-44
            },
          ],
        },
        {
          title: "Résultats",
          blocks: [
            {
              type: "list",
              items: [
                "L'observation par drones **améliore la lutte dans l'ensemble** : avec six drones, la surface brûlée moyenne baisse d'environ 26 % par rapport à zéro drone, un feu plus grand rend l'observation plus nécessaire, et le coût d'exploitation baisse de façon constante.", // src: EAB p.50, p.51 ; AE-final s.5
                "La composition des moyens a un **fort effet sur la surface brûlée** : bien la choisir réduit les dégâts.", // src: EAB p.54
                "Les deux tactiques d'observation donnent des surfaces brûlées proches, quels que soient la direction et la force du vent et la taille du feu.", // src: EAB p.52
                "La meilleure équipe n'est pas toujours la bonne, car elle peut coûter trop cher : notre tableau de bord classe les équipes pour qu'un décideur arbitre entre surface brûlée et coût.", // src: EAB p.56
              ],
            },
          ],
        },
        {
          title: "Navigation sans GPS",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Le second challenge, sponsorisé par l'ONR, portait sur la navigation d'un bateau autonome sans GPS. J'ai dirigé le module ORB-SLAM, qui estime le mouvement du bateau à partir des images de caméra, au sein d'une pile ROS2 avec perception LiDAR et caméra et fusion de capteurs. Il a été validé en simulation sous Gazebo et présenté au même comité consultatif.", // src: R-NV, R-TT
              ],
            },
            {
              type: "diagram",
              id: "gc-onr-pipeline",
              caption:
                "ORB-SLAM fournit une estimation d'état à partir de la caméra, qui alimente la navigation ROS2 sous Gazebo.",
            },
          ],
        },
        {
          title: "Limites et suite",
          blocks: [
            {
              type: "list",
              items: [
                "Les résultats ont été présentés comme préliminaires, sur un seul incendie de référence. Seules deux tactiques d'observation ont été testées, avec des résultats proches : la meilleure reste à déterminer.", // src: EAB p.41, p.49, p.52
                "Les drones du modèle n'ont pas encore de limite de batterie. La suite ajoute cette limite, d'autres tactiques, des opérations de nuit, d'autres reliefs, d'autres moyens et des feux à plusieurs foyers.", // src: EAB p.57
                "À part les 26 %, que les diapositives de l'équipe donnent en chiffre, les résultats viennent de graphiques : je les donne donc en mots.", // src: AE-final s.5
                "Certains agents de lutte arrêtaient d'avancer pour des raisons qu'on ne voyait pas dans le code, ce qui est devenu mon projet AE 8900.", // src: AE-final s.5, s.6
                "Le travail sur la navigation a été validé en simulation uniquement.", // src: R-NV, R-TT
              ],
            },
          ],
        },
      ],
      gallery: [{ id: "gc-waarden-2" }, { id: "gc-waarden-3" }, { id: "gc-waarden-4" }],
      links: [],
      seo: {
        title: "ASDL Grand Challenges : feux de forêt et navigation sans GPS | Anishan Sebanathan",
        description:
          "Des drones qui surveillent un feu aident-ils la lutte ? Un plan de 2 592 simulations et un module d'odométrie ORB-SLAM pour un bateau sans GPS.", // src: R-NV, R-TT
      },
    },
  ],

  also: {
    title: "Autres réalisations",
    items: [
      {
        title: "Bubblerob : localisation EKF/SLAM",
        text: "Un robot mobile sous ROS2. Un filtre de Kalman étendu fusionne odométrie, centrale inertielle et LiDAR en une seule estimation de position, et un front-end SLAM par recalage de scans construit la carte et reconnaît les lieux déjà visités.", // src: R-TT
      },
      {
        title: "Prototype de la réglementation à la simulation",
        text: "Mon premier test de l'idée derrière Engineering Studio : un LLM local lit une réglementation américaine de sécurité automobile (49 CFR 571.126), deux modèles SysML v2 sont générés et validés, PyChrono simule et du code rend les verdicts. Il a lu correctement **27 paramètres sur 27** et mené à bien 26 simulations sur 26.", // src: RESULTS §2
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
          "Engineering Studio : j'ai construit un outil où un LLM propose des modifications d'un design SysML v2, l'ingénieur les valide et du code vérifie les exigences.", // src: R-NV
          "AE 8900 : recherche individuelle sur la vérification des explications d'une IA sur du code de simulation, exécutées face au code d'origine (NASA DAIDALUS, ICAROUS).", // src: R-NV ; owner
          "Grand Challenges, équipes de 5 : j'ai co-piloté le projet sur les feux de forêt (SAAB) et dirigé le module ORB-SLAM d'une pile de navigation sans GPS (ONR).", // src: R-NV, R-TT
        ],
        metrics: [
          {
            value: "94 %", // src: story.md §2, §5
            label: "de charge en moins sur les pneus",
            source: "Engineering Studio, 4 essais", // src: story.md
          },
          {
            value: "93 %", // src: AE-draft p.11
            label: "des explications fausses de l'IA détectées",
            source: "13 sur 14, AE 8900", // src: AE-draft p.11
          },
        ],
      },
      {
        org: "Air France Industries",
        role: "Stagiaire data scientist et ingénieur",
        period: "Mai 2025 – déc. 2025", // src: R-NV
        place: "Paris, France",
        bullets: [
          "Ventilation des coûts : 40 jours-homme par mois à la main. Automatisée avec des règles métier d'abord et scikit-learn pour les lignes non résolues, afin de garder chaque imputation explicable.", // src: R-NV, R-TT ; AF-sout s.6
          "Entraînement sur plus de 350 000 lignes historiques couvrant plus de 87 M€ d'opérations. **F1 de 0,99** sur la cible principale et de 0,88 sur la plus difficile.", // src: R-NV, R-TT ; AF-report p.57
          "Le pipeline Python et le tableau de bord Streamlit tournent en **moins de 3 heures** par mois, et ont fait économiser environ 100 k€ dès le premier déploiement.", // src: R-NV ; AF-report p.61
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
          "Analyse de conformité de systèmes de vol critiques (ATA22 pilote automatique, ATA27 commandes de vol) automatisée en Python : 40 % de temps de traitement manuel en moins.", // src: R-NV
          "Des outils réutilisables de traitement de données et de traçabilité laissés à l'équipe de validation.", // src: R-NV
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
      "Depuis le début, je voulais travailler dans l'aérospatial. Ce qui m'attirait, c'est la façon dont tant de systèmes complexes, souvent issus de disciplines très différentes, arrivent à fonctionner ensemble vers un même objectif.",
      "J'ai choisi de commencer par l'informatique, à l'ENSEEIHT à Toulouse, avant de poursuivre en ingénierie aérospatiale à Georgia Tech. Je voulais maîtriser l'informatique avant de l'appliquer à l'ingénierie. L'aérospatial m'a ensuite apporté l'autre chose que je cherchais, une approche systémique : comprendre comment les composants interagissent, de quoi ils dépendent, ce qui les contraint et comment l'ensemble fonctionne. J'ai pensé ces deux formations comme un seul parcours.",
      "Ce que je préfère, ce sont les problèmes pour lesquels les solutions existantes ne suffisent pas, ou dont je ne connais pas encore la réponse. Je commence par me demander pourquoi le problème existe, pour remonter à sa cause, et quand quelque chose marche je veux comprendre pourquoi. Les meilleurs sont ceux qui m'obligent à apprendre et à revoir ce que je croyais avoir compris.",
      "Je pars du problème, puis je regarde quels outils peuvent aider. L'IA en fait souvent partie, parce qu'elle raccourcit le temps entre une idée et un résultat vérifié : j'apprends plus vite et j'essaie plus de pistes. PilotEat était en partie une façon de voir jusqu'où ça peut aller.",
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
    problem: "Problème",
    built: "Ce que j'ai construit",
    result: "Résultat",
    keyNumbers: "Chiffres clés",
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
