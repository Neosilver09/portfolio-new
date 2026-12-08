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
 * Typographie : " " = espace fine insecable (apres traitement), utilisee dans les
 * nombres, devant les unites et devant % : ? ! ;
 */

export const fr: Dictionary = {
  meta: {
    title: "Anishan Sebanathan — des outils d'IA auxquels les ingénieurs peuvent se fier",
    description:
      "Ingénieur aérospatial (M.S. Georgia Tech, GPA 4,0) : agents LLM pour les outils d'ingénierie, la simulation et le test logiciel. Études de cas avec chiffres, sources et limites.", // src: R-NV (GPA 4.0)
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
    prompt: "Que construit Anishan ?",
    thinking: "Réflexion…",
    questions: [
      { text: "Montre-moi une démo qui tourne", href: "/work/engineering-studio#demo-design-loop" },
      { text: "Qu'a-t-il livré chez Air France ?", href: "/work/air-france-ml" },
      { text: "Est-il disponible en 2027 ?", href: "#contact" },
    ],
    askLabel: "Voir la réponse",
    headline: "Je construis des outils d'IA auxquels les ingénieurs peuvent **se fier**.",
    subline: "Agents LLM pour les outils d'ingénierie, la simulation et le test logiciel.",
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
      label: "des explications d'IA fausses détectées, avec 0 fausse alerte", // src: AE-script s.27
      source: "13 Rule Cards fausses sur 14, étude AE 8900", // src: AE-draft p.11
    },
    {
      value: "100 k€", // src: R-NV, R-TT
      label: "économisés dès le premier déploiement",
      source: "Air France Industries, 2025",
    },
    {
      value: "40 jours → 3 h", // src: R-NV, R-TT
      label: "de travail manuel mensuel automatisés",
      source: "40 jours-homme par mois → moins de 3 heures, Air France Industries", // src: R-NV, R-TT
    },
  ],

  work: {
    eyebrow: "Projets choisis",
    title: "Cinq projets, chacun avec ses chiffres",
    intro:
      "Des travaux de recherche sur une IA qui travaille avec des modèles d'ingénierie, et un système industriel qui a **économisé 100 k€**. Chaque étude de cas se lit comme un court article : problème, méthode, résultats, limites.", // src: R-NV (100 k€)
    readMore: "Lire l'étude de cas",
  },

  projects: [
    /* ======================================================== engineering-studio */
    {
      slug: "engineering-studio",
      title: "Engineering Studio",
      kicker: "Recherche en master · Georgia Tech ASDL",
      tagline:
        "Un LLM propose des modifications de conception à partir d'un modèle SysML v2, un ingénieur valide, un code de physique simule, et [[un code ordinaire rend le verdict]]. Sur une voiture de cascade, la charge sur les pneus à l'atterrissage a baissé de **94 %** en quatre essais.", // src: story.md §2, §5
      size: "large",
      steps: ["Lecture du modèle SysML…", "Simulation en cours…", "Charge pneus −94 %"], // src: story.md §2, §5
      cover: { kind: "media", media: { id: "es-clip-baseline" } },
      cardMetrics: [
        {
          value: "−94 %", // src: story.md §2, §5
          label: "Charge sur les pneus à l'atterrissage",
          source: "349,5 kN → 20,0 kN, limite 18 kN", // src: story.md §2, §5
        },
        {
          value: "9", // src: story.md §2 (9 exigences)
          label: "Exigences, toutes vérifiées par du code, pas par l'IA",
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
        "Une IA qui suggère des modifications de conception n'est utile que si un ingénieur peut la contrôler. Ici, un LLM lit un modèle SysML v2 et propose des changements. Un ingénieur nommé valide chaque simulation, PyChrono calcule la physique, et [[du code ordinaire, pas l'IA]], déclare chaque exigence respectée ou non. Sur un modèle de voiture de cascade, la charge sur les pneus à l'atterrissage est passée de **349,5 kN à 20,0 kN** en quatre essais, et la boucle a montré pourquoi 30 s de vol sont hors d'atteinte.", // src: story.md §2, §5, §7
      summary: {
        problem:
          "Une IA peut suggérer des modifications de conception, mais personne ne devrait la croire sur parole quand elle dit qu'une exigence est respectée.",
        built:
          "Une boucle où l'IA propose, un ingénieur valide, PyChrono simule et [[le code vérifie 9 exigences]], chaque valeur étant reliée à sa ligne dans le modèle.", // src: story.md §2
        result:
          "Charge sur les pneus à l'atterrissage en baisse de **94 %** (349,5 → 20,0 kN). Exigences respectées : **3 sur 9 → 7 sur 9**. Le dernier design en manque encore deux.", // src: story.md §2, §5
      },
      keyMetrics: [
        {
          value: "−94 %", // src: story.md §2, §5
          label: "Pic de charge sur les pneus à l'atterrissage",
          source: "Essai 1 : 349,5 kN. Essai 4 : 20,0 kN. Limite : 18 kN", // src: story.md §2, §5
        },
        {
          value: "3 → 7 sur 9", // src: story.md §2, §5
          label: "Exigences respectées",
          source: "Essai 1 contre essai 4, modèle Roadster", // src: story.md §2, §5
        },
        {
          value: "1 013 kg", // src: story.md §7
          label: "de gaz pour 30 s de vol stationnaire. Le réservoir du modèle en contient 209 kg", // src: story.md §1, §7
          source: "Réservoir de 0,6 m³ à 38 MPa", // src: story.md §1
        },
        {
          value: "0 sur 3", // src: RESULTS §4
          label: "prompts directs ayant donné du SysML valide (56 à 112 erreurs de syntaxe chacun)", // src: RESULTS §4
          source: "Test antérieur sur une réglementation américaine, même LLM local", // src: RESULTS §4
        },
      ],
      heroMedia: { id: "es-clip-model" },
      parts: [
        {
          title: "Problème",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Les ingénieurs décrivent un système et ses exigences dans un modèle SysML v2. Vérifier un design revient à lancer des simulations et à lire les résultats à la main. Un LLM pourrait accélérer cette boucle. Mais un modèle de langage peut se tromper, et [[il ne doit pas décider qu'une exigence est respectée]].",
                "Le cas d'essai est une voiture de cascade, un roadster. Elle monte dans un demi-looping, reste à l'envers, quitte la boucle, reste en vol stationnaire sur des propulseurs à gaz froid, puis atterrit. [[Neuf exigences]] sont vérifiées, par exemple un temps de vol d'au moins 30 s, une charge sur les pneus à l'atterrissage d'au plus 18 kN et une déflexion des pneus d'au plus 0,060 m.", // src: story.md §2, §5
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
                "La boucle tourne par étapes. L'IA lit le modèle et, après chaque simulation, propose de changer une valeur. [[Un ingénieur nommé valide, modifie ou refuse]]. PyChrono calcule la physique. Un code ordinaire mesure chaque exigence et dit respectée ou non respectée. Chaque simulation, valeur et décision est reliée à son auteur et à sa ligne dans le modèle.",
              ],
            },
            {
              type: "diagram",
              id: "es-loop",
              caption:
                "La boucle de conception. L'IA propose, l'ingénieur décide de ce qui est lancé, et le code, pas l'IA, rend le verdict.",
            },
            {
              type: "list",
              items: [
                "**Au plus 2 valeurs** changent par simulation. La plateforme refuse davantage.", // src: story.md §6
                "Les verdicts viennent d'un [[code déterministe]]. L'IA explique les échecs et propose des changements. Elle ne tranche pas sur les exigences.",
                "Les modèles locaux tournent avec Ollama : [[les données d'ingénierie peuvent rester sur site]]. Un modèle hébergé n'est possible que si l'ingénieur le choisit.", // src: README, R-NV
                "Les workflows tournent sur LangGraph, avec des [[points de validation humaine]].", // src: README
              ],
            },
            {
              type: "text",
              paragraphs: [
                "Pourquoi ces garde-fous : un test antérieur sur une réglementation américaine (49 CFR 571.126), avec le même LLM local (Qwen2.5-Coder 7B) et le même texte. Le workflow encadré a lu correctement **27 paramètres sur 27**, chacun avec une citation de la source. Un prompt direct en a réussi 25, 27 et 25 en trois essais, et a rendu deux fois des limites de lacet [[100 fois trop souples]]. [[Aucun de ses 3 fichiers SysML ne passait l'analyse syntaxique]], avec 56 à 112 erreurs de syntaxe chacun.", // src: RESULTS §4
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
                "L'essai 1 utilise les valeurs du modèle. 3 exigences sur 9 sont respectées. La voiture quitte la boucle à l'envers, reste en stationnaire jusqu'à ce que le réservoir de gaz soit vide à 13,8 s, puis tombe de 12,8 m et touche le sol à 15,7 m/s. La charge sur les pneus est de **349,5 kN pour une limite de 18 kN**. La boucle elle-même n'est pas en cause : sa plus forte charge sur les pneus est de 14,2 kN.", // src: story.md §2
              ],
            },
            {
              type: "figure",
              media: [
                {
                  id: "es-clip-baseline",
                  caption:
                    "Essai 1, valeurs du modèle. Le réservoir est vide à 13,8 s, puis la voiture tombe de 12,8 m. Charge sur les pneus : 349,5 kN pour une limite de 18 kN.", // src: story.md §2
                },
              ],
            },
            {
              type: "text",
              paragraphs: [
                "Dans la session enregistrée, l'IA a proposé un réservoir plus gros (0,6 → 1,5 m³) et une réserve de gaz de 50 kg. L'ingénieur a validé. La voiture a pris 673 kg et [[a calé dans la boucle à 118°]]. **Une seule exigence sur 9** était respectée, et 7 n'ont pas pu être mesurées.", // src: story.md §3
              ],
            },
            {
              type: "figure",
              media: [
                {
                  id: "es-clip-stall",
                  caption:
                    "Essai 2, réservoir plus gros. La voiture alourdie (2 942 kg) cale à 118° dans la boucle, avec une force motrice de 12 kN.", // src: story.md §3
                },
              ],
            },
            {
              type: "text",
              paragraphs: [
                "La deuxième proposition est revenue au réservoir d'origine et a ajouté des pneus plus rigides (280 → 350 kPa). L'ingénieur a validé. Résultat : de nouveau 3 sur 9, avec [[326,7 kN]] sur les pneus, car la cause restait intacte : **aucun gaz n'était gardé pour la descente**.", // src: story.md §4
                "La troisième proposition enregistrée a visé cette cause : une réserve d'atterrissage de 100 kg. L'ingénieur l'a changée en 90 kg et a validé. La voiture descend désormais sur ses propulseurs et touche le sol à 2,2 m/s. La charge sur les pneus tombe à **20,0 kN, soit 94 % de moins que l'essai 1**. [[Sept exigences sur 9]] sont respectées.", // src: story.md §5
              ],
            },
            {
              type: "chart",
              id: "es-tire-load",
              caption:
                "Pic de charge sur les pneus à l'atterrissage, essai par essai, face à la limite de 18 kN. L'essai 2 n'a jamais atteint l'atterrissage : il n'a donc pas de valeur.",
            },
            {
              type: "figure",
              media: [
                {
                  id: "es-clip-run4",
                  caption:
                    "Essai 4, réserve de 90 kg. Contact avec le sol à 2,2 m/s. Charge sur les pneus : 20,0 kN, encore au-dessus de la limite.", // src: story.md §5
                },
              ],
            },
            {
              type: "figure",
              media: [
                {
                  id: "es-still-proposal",
                  caption:
                    "Extrait d'une autre session de l'outil : une proposition de l'IA en attente de l'ingénieur, avec le changement, la raison donnée par l'IA et la décision qui revient à une personne.",
                },
                {
                  id: "es-still-verification",
                  caption:
                    "Le panneau de vérification : chaque exigence avec sa valeur mesurée, sa limite et son verdict, rendu par du code.",
                },
              ],
              layout: "grid",
            },
            {
              type: "demo",
              id: "design-loop",
              caption:
                "Parcourez les quatre essais. Chaque étape montre qui a proposé le changement, ce que l'ingénieur a décidé et ce que les vérifications ont trouvé.", // src: story.md §0
            },
          ],
        },
        {
          title: "Ce que la boucle a révélé",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "[[Le temps de vol ne passe jamais]]. Il est de 7,02 s à l'essai 1 et de 4,19 s à l'essai 4, pour 30 s demandées. La réserve qui règle l'atterrissage coupe le vol stationnaire plus tôt.", // src: story.md §2, §5
                "La cause est la masse de gaz. 30 s de vol stationnaire demandent **environ 1 013 kg de gaz**, et le réservoir du modèle en contient [[209 kg]]. Un réservoir plus gros alourdit la voiture, qui exige alors encore plus de gaz. À 1,5 m³ et 48 MPa, le réservoir contient 603 kg, la voiture de 3 023 kg cale dans la boucle, et le gaz ne tiendrait qu'environ 13 s de stationnaire.", // src: story.md §1, §7
                "L'outil ne résout donc pas la cascade. Il montre, chiffres tracés à l'appui, que **30 s de vol sont hors d'atteinte** avec les valeurs autorisées, et pourquoi.", // src: story.md §7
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
                "Dans la démo enregistrée, les propositions de l'IA sont un rejeu d'appels d'outils enregistrés plus tôt avec Gemma 4 12B en local (23 oct. 2026), sur une version antérieure du modèle du véhicule. Dans la démo, l'étape de simulation est une courte minuterie qui affiche les résultats stockés. Les simulations, les vérifications et les verdicts sont réels et redonnent les mêmes valeurs.", // src: story.md §0, §8
                "Aucun vrai modèle d'IA n'a encore mené toute la tâche de bout en bout (construire la simulation à partir du modèle SysML). Les exécutions complètes actuelles utilisent un substitut scripté, signalé comme tel, sur le vrai PyChrono. Des essais en direct plus anciens avec Gemma sont documentés, dont un qui a échoué à la recette.", // src: README
                "Le dernier design échoue encore sur [[2 exigences sur 9]] : la charge sur les pneus dépasse la limite de 2,0 kN et il manque 25,8 s de vol.", // src: story.md §5
                "L'IA a proposé 100 kg et l'ingénieur l'a changé en 90 kg. Les deux donnent 7 sur 9. La raison du choix de 90 kg n'est pas enregistrée.", // src: story.md §5
                "Un seul modèle de véhicule simulé. Les 94 % décrivent ce modèle, [[pas une vraie voiture]].", // src: story.md §2
                "Près d'une limite, les résultats dépendent du pas de temps de la simulation. Dans l'étude antérieure sur la réglementation, le premier échec s'est déplacé de 18 % entre des pas de 2 ms et de 1 ms, alors que les verdicts d'échec tenaient.", // src: RESULTS §7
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
        title: "Engineering Studio : une boucle de conception par IA avec vérifications déterministes | Anishan Sebanathan",
        description:
          "Un LLM propose des changements à un modèle SysML v2, un ingénieur valide, PyChrono simule, du code rend le verdict. Charge sur les pneus à l'atterrissage en baisse de 94 % en quatre essais.", // src: story.md §5
      },
    },

    /* ========================================================== ai-rule-checking */
    {
      slug: "ai-rule-checking",
      title: "Vérifier les explications d'IA sur du code de simulation",
      kicker: "Projet spécial AE 8900 · Georgia Tech",
      tagline:
        "Un LLM peut transformer du code en règle et se tromper. Exécuter chaque règle face au code d'origine a permis d'en repérer **13 fausses sur 14**, dont un arrondi qui change l'alerte d'un [[logiciel d'évitement de collision de la NASA]].", // src: AE-draft p.11
      size: "large",
      steps: ["Écriture des Rule Cards…", "Test face au code…", "13 fausses sur 14 repérées"], // src: AE-draft p.11
      cover: { kind: "media", media: { id: "ae-demo" } },
      cardMetrics: [
        {
          value: "93 %", // src: AE-draft p.11 (13 sur 14)
          label: "Explications d'IA fausses détectées",
          source: "13 sur 14, trois bancs d'essai", // src: AE-draft p.11
        },
        {
          value: "0",
          label: "Fausse alerte",
          source: "Aucune carte correcte signalée", // src: AE-script s.27
        },
      ],
      meta: {
        role: "Chercheur. A conçu la méthode, les tests et le workbench.",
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
        "Un LLM peut lire du code de simulation et écrire sa règle de décision sous une forme structurée, une Rule Card. La carte peut quand même être fausse : une condition oubliée, un calcul modifié. Cette étude exécute la carte et le code d'origine sur les mêmes entrées et compare leurs décisions. Sur un simulateur en grille et deux logiciels aéronautiques de la NASA, elle a repéré **13 cartes fausses sur 14** et [[n'a signalé aucune carte correcte]].", // src: AE-draft p.11, AE-script s.27
      summary: {
        problem:
          "L'explication d'un LLM sonne aussi sûre quand elle est fausse. Les ingénieurs ont besoin d'un moyen de faire la différence.",
        built:
          "Une méthode qui teste chaque règle écrite par l'IA face au code d'origine, sur les mêmes états d'entrée, et [[garde chaque différence comme contre-exemple]].",
        result:
          "**13 règles fausses sur 14** repérées (93 %), aucune règle correcte signalée. Des états de test ciblés sur les bornes trouvent une erreur avec une probabilité de [[0,90, contre 0,64]] pour des états aléatoires, à 1 000 états.", // src: AE-draft p.11, AE-ES
      },
      keyMetrics: [
        {
          value: "13 sur 14", // src: AE-draft p.11
          label: "Rule Cards fausses repérées",
          source: "118 cartes testées par exécution, 3 bancs d'essai", // src: AE-draft p.11
        },
        {
          value: "129 → 118", // src: AE-draft p.11
          label: "Tentatives d'extraction → cartes testées",
          source: "125 cartes produites, 7 refusées avant exécution", // src: AE-draft p.11
        },
        {
          value: "0,90 contre 0,64", // src: AE-ES
          label: "Chance de trouver une erreur à 1 000 états de test : bornes contre aléatoire",
          source: "Erreurs introduites volontairement (mutants)", // src: AE-ES, AE-script s.19
        },
        {
          value: "70 % contre 14 %", // src: AE-script s.25
          label: "Erreurs qui changent ≥ en > : bornes contre aléatoire",
          source: "Même ensemble de mutants, 1 000 états", // src: AE-script s.25
        },
      ],
      heroMedia: { id: "ae-demo" },
      parts: [
        {
          title: "Problème",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Un logiciel de simulation cache ses règles de décision dans le code. Un ingénieur qui veut le réutiliser doit d'abord le comprendre. Un LLM peut lire une fonction et écrire sa règle sous une forme structurée, une Rule Card. Mais il peut oublier une condition, mal lire un opérateur ou changer l'ordre d'un calcul. [[Une carte fausse se lit avec autant d'assurance qu'une carte juste.]]",
                "La question est née d'une simulation de feux de forêt sur laquelle j'ai travaillé : certains agents ne progressaient plus, et la raison se cachait dans des règles dispersées dans le code.", // src: AE-script s.5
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
                "Les deux côtés reçoivent le même état d'entrée. La fonction d'origine donne sa décision. La Rule Card donne la décision prédite. [[Toute différence est conservée comme contre-exemple]] pour qu'un ingénieur la relise. Avant tout test, une carte doit passer deux contrôles : elle n'utilise que des faits et des actions autorisés, et les lignes de source qu'elle cite existent bien.",
              ],
            },
            {
              type: "diagram",
              id: "ae-method",
              caption:
                "Le code et la Rule Card reçoivent les mêmes états d'entrée. Leurs décisions sont comparées. Toute différence est enregistrée comme contre-exemple.",
            },
            {
              type: "text",
              paragraphs: [
                "Trois bancs d'essai partagent le même moteur, avec un petit adaptateur chacun. Le premier est un simulateur en grille où des agents rejoignent des objectifs, avec 7 règles. Les deux autres sont des logiciels de la NASA en C++ : DAIDALUS, qui décide quand un drone est trop près d'autres aéronefs, et ICAROUS, un cadre d'autonomie. Des harnais C++ appellent les fonctions d'origine : [[la référence est donc le vrai code]]. Deux modèles ont écrit les cartes : Qwen2.5-Coder 7B, exécuté en local avec Ollama, et Claude Sonnet.", // src: AE-script s.18, s.21, s.22, s.23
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
          title: "Résultats",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Un premier pilote a utilisé deux cartes sur la grille. La règle de déplacement a coïncidé avec les 3 296 décisions applicables du simulateur sur 989 scénarios. La règle de résolution de conflits a donné une mauvaise position suivante dans **858 scénarios sur 1 536**. Dans [[672 autres]], les positions finales coïncidaient mais les décisions différaient : comparer seulement les positions d'arrivée les aurait manqués.", // src: AE-script s.16
              ],
            },
            {
              type: "demo",
              id: "catch-wrong-rule",
              caption:
                "Comparez une Rule Card fausse au code d'origine et voyez où leurs décisions diffèrent.",
            },
            {
              type: "text",
              paragraphs: [
                "À pleine échelle, 129 tentatives d'extraction ont donné 125 Rule Cards. 7 ont été refusées par les contrôles structurels, donc 118 ont été testées par exécution. 14 étaient fausses et les tests **en ont repéré 13**. [[Aucune carte correcte n'a été signalée]].", // src: AE-draft p.11, AE-script s.23, s.27
                "Sur la grille, le LLM local de 7B a écrit chacune des 7 règles trois fois. Six cartes ont été refusées avant exécution. Douze étaient fausses, et [[les douze ont été mises en défaut]] : dix avec une mauvaise décision ou position, deux parce que la carte ne donnait aucune réponse là où le code appliquait la règle. Claude Sonnet s'est bien moins trompé. Ses deux seules cartes fausses portaient sur DAIDALUS.", // src: AE-script s.22, s.23, AE-ES
              ],
            },
            {
              type: "text",
              paragraphs: [
                "Un cas DAIDALUS montre pourquoi exécuter vaut mieux que relire. Le code d'origine divise la séparation verticale par la vitesse verticale et compare le temps à 15 s. Pour une entrée, il calcule **15,000000000000002 s**, juste au-dessus du seuil : pas d'avis de résolution. L'IA a réécrit la division en multiplication, équivalente sur le papier. Sa règle tombe sur exactement 15 et émet un avis. [[La formule semblait juste et la décision était différente.]]", // src: AE-ES, AE-script s.24
              ],
            },
            {
              type: "text",
              paragraphs: [
                "Le choix des états de test compte. Pour comparer les méthodes, j'ai cassé des cartes correctes volontairement : 1 698 mutants, dont 1 610 mis en évidence par au moins un jeu d'états. Avec 1 000 états par carte, l'échantillonnage ciblé sur les bornes a trouvé l'erreur avec une probabilité de **0,90**, l'échantillonnage aléatoire de 0,64. Pour les erreurs qui changent « supérieur ou égal » en « strictement supérieur », c'était [[70 % contre 14 %]], car des états aléatoires tombent rarement pile sur une borne.", // src: AE-script s.19, s.25, AE-ES
              ],
            },
            {
              type: "chart",
              id: "ae-detection-curve",
              caption:
                "Chance de mettre une erreur en évidence selon le nombre d'états de test, pour une sélection par les bornes, systématique ou aléatoire.",
            },
            {
              type: "text",
              paragraphs: [
                "L'avantage n'est pas universel. Sur les règles principales d'ICAROUS, l'aléatoire l'emporte : **91 % contre 66 %**. La plupart de ces erreurs se trouvent dans une fonction dont l'entrée est une liste de priorités écrite sous forme de nombre. Les états aux bornes en construisent rarement une vraie. En pratique, les deux méthodes marchent mieux ensemble.", // src: AE-script s.26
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
                "Les tests portent sur des fonctions isolées, pas sur des scénarios de vol complets.",
                "[[Un test borné n'est pas une vérification formelle]]. « Aucune différence trouvée » veut dire que la carte n'a pas été réfutée dans les états testés. Cela ne prouve pas qu'elle est correcte.",
                "La seule carte fausse que les tests ont manquée était une erreur d'arrondi, qui n'est apparue qu'après l'ajout d'entrées supplémentaires.", // src: AE-script s.23
                "La comparaison des méthodes de sélection utilise des erreurs que j'ai introduites, et la plupart utilisent une mauvaise variable. Elle dit peu de chose sur d'autres types d'erreurs.", // src: AE-script s.26
                "Sur les fonctions NASA plus difficiles, l'IA n'a souvent pas pu écrire de carte valide. Découper les longues formules en étapes nommées est la prochaine étape.", // src: AE-script s.28
                "La démo du workbench rejoue une extraction enregistrée : aucun modèle n'est appelé en direct. Ses résultats pilotes ne valent que dans de petits espaces de test déclarés.", // src: AE-demo
              ],
            },
          ],
        },
      ],
      gallery: [{ id: "ae-ledger" }, { id: "ae-trace" }, { id: "ae-report" }],
      links: [],
      seo: {
        title: "Vérifier les explications d'IA sur du code de simulation | Anishan Sebanathan",
        description:
          "Exécuter des règles écrites par une IA face au code d'origine a permis d'en repérer 13 fausses sur 14, sur un simulateur en grille et sur DAIDALUS et ICAROUS de la NASA, sans fausse alerte.", // src: AE-draft p.11
      },
    },

    /* ============================================================ air-france-ml */
    {
      slug: "air-france-ml",
      title: "Air France Industries : allocation des coûts par règles et machine learning",
      kicker: "Industrie · Air France Industries, Paris",
      tagline:
        "Les règles métier laissaient de nombreuses lignes d'allocation de coûts non résolues. Deux classifieurs et un dashboard ont remplacé [[40 jours-homme]] de travail manuel par mois et fait économiser **100 k€** dès le premier déploiement.", // src: R-NV, R-TT
      size: "medium",
      steps: ["Application des règles métier…", "Classement des lignes…", "100 k€ économisés"], // src: R-NV, R-TT
      cover: { kind: "chart", id: "af-before-after" },
      cardMetrics: [
        {
          value: "100 k€", // src: R-NV, R-TT
          label: "Économisés dès le premier déploiement",
        },
        {
          value: "40 jours → 3 h", // src: R-NV, R-TT
          label: "Travail manuel mensuel",
          source: "40 jours-homme par mois → moins de 3 heures", // src: R-NV, R-TT
        },
      ],
      meta: {
        role: "Stagiaire Data Scientist & Engineer",
        period: "Mai 2025 – déc. 2025", // src: R-NV
        stack: ["Python", "scikit-learn", "pandas", "Streamlit"], // src: R-NV, R-TT
      },
      abstract:
        "Des règles métier codées à la main ne résolvaient pas une partie des données d'allocation de coûts, et des personnes comblaient l'écart à la main pendant 40 jours-homme par mois. Un système hybride garde les règles et n'envoie que les lignes non résolues à deux classifieurs, avec un dashboard par-dessus. Il tourne en [[moins de 3 heures]] et a fait économiser **100 k€** dès le premier déploiement.", // src: R-NV, R-TT
      summary: {
        problem:
          "Les règles métier laissaient des lignes d'allocation de coûts non résolues. Un processus manuel de **40 jours-homme par mois** les traitait.", // src: R-NV, R-TT
        built:
          "Un pipeline Python : [[les règles d'abord]], puis deux random forests pour les lignes non résolues, puis un dashboard Streamlit.",
        result:
          "**F1 de 0,99** sur la cible principale et de 0,88 sur une classe rare. Le traitement mensuel prend moins de 3 heures. **100 k€ économisés** dès le premier déploiement.", // src: R-TT
      },
      keyMetrics: [
        {
          value: "100 k€", // src: R-NV, R-TT
          label: "Économisés",
          source: "Première phase de déploiement", // src: R-TT
        },
        {
          value: "40 jours → 3 h", // src: R-NV, R-TT
          label: "Effort manuel par mois",
          source: "Environ 99 % de moins", // src: R-TT
        },
        {
          value: "0,99", // src: R-TT
          label: "F1 sur la cible principale",
          source: "20 % de l'historique mis de côté", // src: R-TT
        },
        {
          value: "0,88", // src: R-TT
          label: "F1 sur une classe rare",
          source: "20 % de l'historique mis de côté", // src: R-TT
        },
      ],
      parts: [
        {
          title: "Problème",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Les libellés d'allocation de coûts étaient attribués par des règles métier écrites à la main. Ces règles ne résolvaient pas toutes les lignes. Un processus manuel de [[40 jours-homme par mois]] traitait le reste.", // src: R-NV, R-TT
                "L'historique était volumineux : **plus de 350 K lignes** couvrant **plus de 87 M€** d'opérations. C'est assez pour apprendre, à condition que le système reste dans ce que les règles font déjà bien.", // src: R-NV, R-TT
              ],
            },
          ],
        },
        {
          title: "Méthode",
          blocks: [
            {
              type: "diagram",
              id: "af-pipeline",
              caption:
                "Les règles métier passent d'abord. Les lignes qu'elles ne résolvent pas vont à deux classifieurs. Les résultats apparaissent dans un dashboard.",
            },
            {
              type: "text",
              paragraphs: [
                "Les règles gardent la main là où elles fonctionnent. [[Seules les lignes non résolues atteignent les modèles]]. Deux modèles RandomForestClassifier indépendants (scikit-learn) classent du texte sur les libellés d'allocation. Ils ont été entraînés sur plus de 350 K lignes d'historique, avec un découpage 80/20 stratifié. Un dashboard Streamlit a remplacé le processus manuel.", // src: R-TT
                "Les contrôles ont utilisé des matrices de confusion et une analyse de l'importance des variables, lues à la lumière de la logique métier des contrôleurs de gestion.", // src: R-TT
              ],
            },
          ],
        },
        {
          title: "Résultats",
          blocks: [
            {
              type: "metrics",
              items: [
                {
                  value: "0,99", // src: R-TT
                  label: "F1, cible principale",
                },
                {
                  value: "0,88", // src: R-TT
                  label: "F1, classe rare",
                },
                {
                  value: "< 3 h", // src: R-NV, R-TT
                  label: "Traitement mensuel, contre 40 jours-homme", // src: R-NV, R-TT
                },
                {
                  value: "100 k€", // src: R-NV, R-TT
                  label: "Économisés dès le premier déploiement",
                },
              ],
            },
            {
              type: "chart",
              id: "af-before-after",
              caption:
                "Effort manuel par mois, avant et après : 40 jours-homme contre moins de 3 heures.", // src: R-NV, R-TT
            },
          ],
        },
        {
          title: "Limites",
          blocks: [
            {
              type: "list",
              items: [
                "Les scores F1 viennent d'un découpage de l'historique. Ce n'est pas une comparaison en conditions réelles.", // src: R-TT
                "La classe rare score moins bien ([[0,88 contre 0,99]]) : c'est la partie à surveiller.", // src: R-TT
                "Les 100 k€ ne couvrent que la [[phase de déploiement initiale]].", // src: R-TT
                "Cette page ne montre aucune donnée de l'entreprise, seulement des totaux.",
              ],
            },
          ],
        },
      ],
      links: [],
      seo: {
        title: "Air France Industries : règles et ML pour l'allocation des coûts | Anishan Sebanathan",
        description:
          "Un pipeline hybride règles et machine learning avec un dashboard a remplacé 40 jours-homme de travail manuel par mois et fait économiser 100 k€ dès le premier déploiement.", // src: R-NV, R-TT
      },
    },

    /* ================================================================= piloteat */
    {
      slug: "piloteat",
      title: "PilotEat : un SaaS multi-tenant pour les restaurants",
      kicker: "Projet full-stack · en ligne sur piloteat.com",
      tagline:
        "Une plateforme web qu'un restaurant utilise aujourd'hui, avec suivi des commandes en temps réel et contrôle d'accès côté serveur, couverte par **740 tests unitaires et 85 tests de bout en bout**.", // src: R-NV
      size: "medium",
      steps: ["Contrôle d'accès côté serveur…", "Exécution des tests…", "740 unitaires · 85 E2E"], // src: R-NV
      cover: { kind: "media", media: { id: "pe-desktop" } },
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
        role: "A conçu et mis en ligne toute la plateforme",
        period: "En ligne",
        stack: ["Angular", "TypeScript", "PostgreSQL", "Docker"], // src: R-NV
      },
      abstract:
        "PilotEat est une plateforme web multi-tenant pour les restaurants. Elle est [[en ligne sur piloteat.com]] et utilisée par un vrai restaurant. Le contrôle d'accès est appliqué côté serveur, les commandes sont suivies en temps réel, et le code est couvert par **740 tests unitaires et 85 tests de bout en bout**.", // src: R-NV
      summary: {
        problem:
          "Un restaurant a besoin d'un seul endroit pour prendre les commandes et les suivre en direct. Plusieurs restaurants doivent pouvoir partager une plateforme sans voir les données des autres.",
        built:
          "Une plateforme full-stack en Angular et TypeScript, avec une base PostgreSQL, packagée avec Docker.", // src: R-NV
        result:
          "En ligne sur piloteat.com et utilisée par un restaurant réel, avec **740 tests unitaires et 85 tests de bout en bout**.", // src: R-NV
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
          label: "Restaurant réel qui l'utilise",
          source: "piloteat.com",
        },
      ],
      parts: [
        {
          title: "Problème",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Un restaurant doit prendre des commandes et suivre chacune pendant son passage en cuisine. Une plateforme partagée par plusieurs restaurants ajoute un second besoin : [[chaque restaurant ne doit voir que ses propres données]].",
              ],
            },
          ],
        },
        {
          title: "Méthode",
          blocks: [
            {
              type: "list",
              items: [
                "Conception multi-tenant : une plateforme, plusieurs restaurants.",
                "Contrôle d'accès [[appliqué côté serveur]], pas seulement dans le navigateur.",
                "Suivi des commandes en temps réel.",
                "Front-end Angular et TypeScript, base PostgreSQL, Docker pour le packaging.", // src: R-NV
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
                "La plateforme est en ligne sur piloteat.com et utilisée par un restaurant réel. Elle est couverte par **740 tests unitaires et 85 tests de bout en bout**.", // src: R-NV
              ],
            },
            {
              type: "figure",
              media: [
                { id: "pe-desktop", caption: "piloteat.com sur un écran d'ordinateur." },
                { id: "pe-mobile", caption: "Le même site sur un téléphone." },
              ],
              layout: "grid",
            },
          ],
        },
        {
          title: "Limites",
          blocks: [
            {
              type: "list",
              items: [
                "Un seul restaurant réel l'utilise. Cette page ne revendique aucun résultat à plus grande échelle.",
                "Le nombre de tests dit ce qui est couvert, pas que la plateforme est sans bug.", // src: R-NV
              ],
            },
          ],
        },
      ],
      links: [{ label: "Visiter piloteat.com", href: "https://piloteat.com" }],
      seo: {
        title: "PilotEat : SaaS multi-tenant pour restaurants | Anishan Sebanathan",
        description:
          "Une plateforme full-stack multi-tenant pour les restaurants, en ligne sur piloteat.com, avec contrôle d'accès côté serveur, suivi des commandes en temps réel et 825 tests automatisés.", // src: R-NV (740 + 85)
      },
    },

    /* ========================================================= grand-challenges */
    {
      slug: "grand-challenges",
      title: "ASDL Grand Challenges : réponse aux feux de forêt et navigation sans GPS",
      kicker: "Recherche en équipe · Georgia Tech ASDL",
      tagline:
        "Deux projets d'équipe de cinq personnes : une étude de **2 592 simulations** sur les drones et les équipes de lutte contre les feux de forêt, et un module d'odométrie visuelle pour un bateau autonome.", // src: R-NV, R-TT, EAB p.43-44
      size: "medium",
      steps: ["Préparation des scénarios d'incendie…", "Plan d'expériences en cours…", "2 592 simulations"], // src: R-NV, R-TT ; EAB p.43-44
      cover: { kind: "media", media: { id: "gc-waarden-1" } },
      cardMetrics: [
        {
          value: "2 592", // src: R-NV, R-TT ; EAB p.43-44 (162 × 16)
          label: "Simulations dans le plan d'expériences",
        },
        {
          value: "5", // src: R-NV, R-TT
          label: "Personnes par équipe",
          source: "Commanditaires : SAAB et ONR",
        },
      ],
      meta: {
        role: "Feux de forêt : co-responsable de l'équipe, a construit l'observation par UAV, a présenté au comité consultatif. Navigation : responsable du module ORB-SLAM.", // src: R-NV, R-TT
        period: "2026", // src: R-TT
        team: "5 personnes par projet. Encadrants : Prof. Dimitri Mavris, Dr Michael Balchanos", // src: R-TT
        stack: ["Python", "COLOSSUS", "ROS2", "Gazebo", "ORB-SLAM", "LiDAR et caméras"], // src: R-NV, R-TT
      },
      abstract:
        "Feux de forêt : comment l'observation par drones et la composition des moyens de lutte changent-elles la suppression dans un feu simulé ? Un plan d'expériences de **2 592 simulations** a apporté des réponses. Navigation : un module d'odométrie visuelle dans une pile ROS2 pour bateau, testé dans Gazebo. Les deux ont été présentés au [[comité consultatif externe]] du laboratoire.", // src: R-NV, R-TT, EAB p.43-44
      summary: {
        problem:
          "La propagation du feu est incertaine, et le lieu et le moment où envoyer les moyens de lutte aussi. Une seconde équipe a cherché comment un bateau navigue sans GPS.",
        built:
          "Une simulation de feux COLOSSUS étendue avec l'observation par UAV et un plan de **2 592 simulations**. Une pile de navigation ROS2 avec un module d'odométrie visuelle ORB-SLAM.", // src: R-NV, R-TT
        result:
          "L'observation par drones **améliore la suppression et baisse le coût d'exploitation**. La composition des moyens change fortement la surface brûlée. Le module de navigation a été validé dans Gazebo.", // src: EAB p.50-54, R-TT
      },
      keyMetrics: [
        {
          value: "2 592", // src: EAB p.43-44 (162 alternatives × 16 configurations de vent)
          label: "Simulations",
          source: "162 alternatives × 16 configurations de vent", // src: EAB p.43-44
        },
        {
          value: "81", // src: EAB p.42
          label: "Configurations d'équipe",
          source: "3 tailles d'équipe pour chacun des 4 types de moyens", // src: EAB p.42
        },
        {
          value: "16", // src: EAB p.44
          label: "Configurations de vent",
          source: "4 vitesses × 4 directions de vent", // src: EAB p.44
        },
        {
          value: "868,56 ha", // src: EAB p.41
          label: "Feu réel utilisé comme cas d'étude",
          source: "Perdiguera, Espagne, juillet 2019", // src: EAB p.41
        },
      ],
      heroMedia: { id: "gc-waarden-1" },
      parts: [
        {
          title: "Problème",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "WAARDEN, commandité par SAAB, demande comment détecter les feux de forêt et déployer des moyens de lutte quand la propagation du feu est incertaine. L'équipe voulait savoir comment l'observation par drones, ainsi que le nombre et le type d'agents de suppression, changent la performance de suppression dans une simulation à base d'agents.",
                "Le cas de référence est l'incendie de Perdiguera, en Espagne, en juillet 2019. Il a brûlé pendant trois jours sur **868,56 hectares**.", // src: EAB p.41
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
                "L'équipe a utilisé COLOSSUS, une boîte à outils de simulation de feux à base d'agents, avec un modèle de feu par automates cellulaires sensible au vent et au relief. [[Je l'ai étendue avec l'observation par UAV]] et j'ai implémenté la logique de décision qui affecte les ressources sous incertitude.", // src: R-NV, R-TT, EAB p.33
                "L'expérience croise 2 tactiques d'observation avec 81 configurations d'équipe : 3 tailles d'équipe pour chacun des 4 types de moyens (hélicoptères, avions amphibies, équipes au sol, bulldozers). Cela donne 162 alternatives. Chacune est simulée sous 16 configurations de vent (4 vitesses × 4 directions). **162 × 16 = 2 592 simulations**.", // src: EAB p.40-44
              ],
            },
            {
              type: "chart",
              id: "gc-doe",
              caption:
                "Le plan d'expériences : 2 tactiques d'observation × 81 configurations d'équipe × 16 configurations de vent = 2 592 simulations.", // src: EAB p.43-44
            },
          ],
        },
        {
          title: "Résultats",
          blocks: [
            {
              type: "list",
              items: [
                "L'observation par drones **améliore globalement la suppression du feu**, et les feux plus grands en augmentent le besoin.", // src: EAB p.50
                "L'intégration de drones **baisse de façon constante le coût d'exploitation**.", // src: EAB p.51
                "La composition de l'équipe a un **fort effet sur la surface brûlée** : bien la choisir réduit les dégâts.", // src: EAB p.54
                "Les deux tactiques d'observation ont donné des surfaces brûlées similaires, quels que soient la direction et la vitesse du vent et la taille du feu.", // src: EAB p.52
                "La meilleure équipe n'est pas toujours la bonne, car elle peut coûter trop cher. Le dashboard classe les équipes pour qu'un planificateur [[arbitre entre surface brûlée et coût]].", // src: EAB p.56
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
                "Le second défi, commandité par l'ONR, portait sur la navigation d'un bateau autonome sans GPS. [[J'ai dirigé le module ORB-SLAM]], qui estime le mouvement du bateau à partir d'images de caméra, dans une pile ROS2. La perception LiDAR et caméra et la fusion de capteurs ferment la boucle. La pile a été validée en simulation Gazebo, et les résultats ont été présentés au même comité consultatif.", // src: R-NV, R-TT
              ],
            },
            {
              type: "diagram",
              id: "gc-onr-pipeline",
              caption:
                "De la caméra à la navigation : ORB-SLAM donne une estimation d'état, qui alimente la navigation ROS2 dans Gazebo.",
            },
          ],
        },
        {
          title: "Limites",
          blocks: [
            {
              type: "list",
              items: [
                "Les résultats sur les feux de forêt ont été présentés comme [[préliminaires]], sur un seul feu de référence.", // src: EAB p.41, p.49
                "Seules deux tactiques d'observation ont été testées. Les prochaines étapes de l'équipe incluent d'autres tactiques, les limites de batterie des drones, d'autres terrains et les opérations de nuit.", // src: EAB p.52, p.57
                "Cette page donne les résultats sur les feux en mots. Elle ne cite aucune valeur que les sources n'indiquent pas sous forme de nombre.",
                "Le travail de navigation a été validé en simulation (Gazebo).", // src: R-NV, R-TT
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
          "Un plan d'expériences de 2 592 simulations sur les drones et les équipes de lutte dans une simulation de feux de forêt, et un module d'odométrie visuelle ORB-SLAM pour un bateau autonome sous ROS2 et Gazebo.", // src: R-NV, R-TT
      },
    },
  ],

  also: {
    title: "Aussi construit",
    items: [
      {
        title: "Bubblerob — localisation EKF/SLAM",
        text: "Un robot mobile ROS2. Un filtre de Kalman étendu [[fusionne odométrie, IMU et LiDAR]] en une seule estimation de pose. Un front-end SLAM par scan matching construit la carte et détecte les fermetures de boucle.", // src: R-TT
      },
      {
        title: "Prototype réglementation vers simulation",
        text: "Un LLM local lit une réglementation américaine de sécurité (49 CFR 571.126), deux modèles SysML v2 sont générés et validés, PyChrono simule, et du code rend les verdicts. **27 paramètres sur 27** ont été lus correctement et **26 simulations sur 26** sont allées au bout.", // src: RESULTS §2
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
        period: "Jan. 2026 – aujourd'hui", // src: R-NV
        place: "Atlanta, GA",
        bullets: [
          "Encadrants : Prof. Dimitri Mavris et Dr Michael Balchanos. Thème : [[MDAO fondée sur le MBSE et assistée par l'IA]].",
          "Engineering Studio (prototype de recherche) : un harnais qui guide un LLM pour proposer des changements de simulation PyChrono à partir d'un modèle SysML v2 ; **l'ingénieur valide chaque changement**.",
          "AE 8900 : une méthode qui détecte les erreurs dans les explications de code par un LLM en les exécutant face au code d'origine. Appliquée à **DAIDALUS et ICAROUS de la NASA**.",
          "Grand Challenges : réponse aux feux de forêt (SAAB) et navigation sans GPS (ONR), en équipes de 5.", // src: R-TT
        ],
        metrics: [
          {
            value: "94 %", // src: story.md §2, §5
            label: "de charge en moins sur les pneus",
            source: "Engineering Studio, 4 essais", // src: story.md
          },
          {
            value: "93 %", // src: AE-draft p.11
            label: "des explications d'IA fausses détectées",
            source: "13 sur 14, AE 8900", // src: AE-draft p.11
          },
        ],
      },
      {
        org: "Air France Industries",
        role: "Stagiaire Data Scientist & Engineer",
        period: "Mai 2025 – déc. 2025", // src: R-NV
        place: "Paris, France",
        bullets: [
          "Conception d'un [[système hybride règles et machine learning]] (scikit-learn) pour des données d'allocation de coûts que les règles métier ne résolvaient pas.",
          "Entraîné sur plus de **350 K lignes d'historique** couvrant plus de 87 M€ d'opérations. **F1 de 0,99** sur la cible principale et de 0,88 sur une classe rare.", // src: R-NV, R-TT
          "Remplacement d'un processus manuel de [[40 jours-homme]] par mois par un pipeline Python et un dashboard Streamlit qui tourne en **moins de 3 heures**.", // src: R-NV
        ],
        metrics: [
          {
            value: "100 k€", // src: R-NV
            label: "Économisés dès le premier déploiement",
          },
          {
            value: "40 jours → 3 h", // src: R-NV
            label: "Travail manuel mensuel",
          },
        ],
      },
      {
        org: "Airbus",
        role: "Stagiaire Flight Systems Validation",
        period: "Juin 2024 – août 2024", // src: R-NV
        place: "Toulouse, France",
        bullets: [
          "Automatisation en Python de l'analyse de conformité de [[systèmes de vol critiques pour la sécurité]] (ATA22 pilotage automatique, ATA27 commandes de vol).",
          "Livraison d'outils réutilisables de traitement de données et de traçabilité pour l'équipe de validation.", // src: R-NV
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
          "**GPA 4,0/4,0**. Atlanta, GA. Machine Learning, Optimisation des systèmes d'ingénierie, Ingénierie des systèmes de systèmes.", // src: R-NV
      },
      {
        name: "INP-ENSEEIHT",
        degree: "M.S. Informatique / Sciences du numérique",
        period: "Sept. 2022 – janv. 2025", // src: R-NV
        detail: "Toulouse, France. Génie logiciel, Traitement de données massives, Machine Learning.",
      },
    ],
  },

  skills: {
    eyebrow: "Compétences",
    title: "Les outils que j'utilise",
    groups: [
      {
        name: "IA & Agents",
        items: [
          "Harnais de LLM (skills, tests)",
          "Évaluation des sorties d'IA",
          "LangGraph",
          "LangChain",
          "Ollama",
          "Claude Code",
          "Codex",
        ], // src: R-NV
      },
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
        name: "Infrastructure & Outils",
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
        name: "Domaine ingénierie",
        items: [
          "MBSE",
          "SysML v2",
          "MDAO (OpenMDAO)",
          "Vérification des exigences",
          "Simulation",
          "Plans d'expériences (DOE)",
        ], // src: R-NV
      },
    ],
  },

  about: {
    eyebrow: "À propos",
    title: "Ingénieur d'abord, développeur ensuite",
    paragraphs: [
      "J'ai étudié l'informatique à Toulouse, puis [[l'ingénierie aérospatiale à Georgia Tech]]. J'ai travaillé sur la validation de systèmes de vol chez Airbus, sur le machine learning chez Air France Industries, et en recherche à l'Aerospace Systems Design Laboratory de Georgia Tech.",
      "Les ingénieurs n'utiliseront l'IA pour concevoir et tester que s'ils peuvent la contrôler. Je construis donc des outils où l'IA propose et **une personne décide**, et où [[du code ordinaire, pas l'IA, rend le verdict]]. Chaque affirmation de ce site vient avec son chiffre, sa source et ses limites.",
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
    text: "Je cherche un poste autour des agents LLM pour les outils d'ingénierie, la simulation et le test logiciel. Je suis **disponible dès février 2027** et je peux travailler aux États-Unis sous OPT.", // src: R-NV
    email: "anishan.sebanathan@outlook.com",
    linkedin: "https://www.linkedin.com/in/anishan-sebanathan",
    github: "https://github.com/Neosilver09",
    copy: "Copier l'e-mail",
    copied: "Copié",
    write: "Écrire à Anishan…",
    writeLabel: "Écrire un e-mail à Anishan",
    suggestions: ["Parler d'un poste en IA appliquée", "Poser une question sur Engineering Studio", "Prendre un café à Atlanta"],
  },

  footer: { line: "Anishan Sebanathan · Ingénierie aérospatiale, Georgia Tech" },

  ui: {
    abstract: "Résumé",
    summarizing: "Synthèse en cours…",
    overview: "Vue d'ensemble",
    readDetails: "Lire le détail",
    problem: "Problème",
    built: "Ce que j'ai construit",
    result: "Résultat",
    keyNumbers: "Chiffres clés",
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
