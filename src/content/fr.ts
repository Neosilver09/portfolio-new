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
      "Formé à l'informatique (ENSEEIHT) puis à l'ingénierie aérospatiale (M.S. Georgia Tech, GPA 4,0). Simulation, ingénierie système, logiciel et IA appliquée : pour chaque projet, le problème, le raisonnement, les chiffres et les limites.", // src: R-NV (GPA 4.0)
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
      "Deux projets de recherche à Georgia Tech, un outil de ventilation des coûts pour Air France Industries, une plateforme pour les restaurants et deux challenges en équipe. Chacun part du problème qu'il devait résoudre.",
    readMore: "Lire la suite",
  },

  projects: [
    /* ======================================================== engineering-studio */
    {
      slug: "engineering-studio",
      title: "Engineering Studio",
      kicker: "Recherche en master · Georgia Tech ASDL",
      tagline:
        "Explorer un design, c'est simuler, changer un paramètre et simuler de nouveau, et chaque décision en chemin doit rester traçable. J'ai construit un outil où l'IA propose des changements, l'ingénieur décide et du code classique vérifie les exigences. Sur un modèle de voiture de cascade, la charge sur les pneus à l'atterrissage a baissé de **94 %** en quatre essais.", // src: story.md §2, §5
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
          label: "Exigences, vérifiées par du code et jamais par l'IA",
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
        "On explore un design en changeant un paramètre, en simulant et en vérifiant les exigences, encore et encore. Les paramètres interagissent : un réservoir plus grand contient plus de gaz, mais il alourdit aussi la voiture, et une voiture plus lourde cale dans la boucle. En ingénierie système, chacune de ces décisions doit en plus être rattachée à une personne et à une raison, ce qu'on obtient mal d'un modèle de langage dont on ne peut pas inspecter le fonctionnement. J'ai construit une boucle sur un modèle SysML v2 où l'IA lit les résultats et propose des changements, l'ingénieur décide de ce qui est lancé, et du code classique vérifie chaque exigence. Sur un modèle de voiture de cascade, la charge sur les pneus à l'atterrissage est passée de **349,5 kN à 20,0 kN** en quatre essais, et les chiffres tracés ont montré pourquoi 30 s de vol sont hors d'atteinte.", // src: story.md §2, §3, §5, §7 ; ES-deck s.1, s.13
      summary: {
        problem:
          "Les paramètres interagissent : un changement peut corriger une exigence et en casser une autre. Chaque décision doit aussi rester traçable jusqu'à une personne, et explorer à la main demande du code de simulation et des outils qui ne sont pas vraiment le métier de l'ingénieur.", // src: story.md §3, §5 ; ES-deck s.1
        built:
          "Une boucle sur un modèle SysML v2. L'IA propose un ou deux changements, l'ingénieur les valide, les modifie ou les refuse, PyChrono simule, et du code vérifie 9 exigences. Chaque valeur renvoie à son auteur et à sa ligne dans le modèle.", // src: story.md §2, §6 ; ES-deck s.5
        result:
          "Charge sur les pneus à l'atterrissage en baisse de **94 %** (349,5 → 20,0 kN). Exigences respectées : de 3 sur 9 à 7 sur 9. Le dernier design en manque encore deux, et la boucle montre pourquoi.", // src: story.md §2, §5, §7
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
        {
          value: "0 sur 3", // src: RESULTS §4
          label: "prompts directs dont le SysML était valide (56 à 112 erreurs de syntaxe chacun)", // src: RESULTS §4
          source: "Test antérieur sur une réglementation américaine, même LLM local", // src: RESULTS §4
        },
      ],
      heroMedia: { id: "es-clip-model" },
      parts: [
        {
          title: "Contexte",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "En ingénierie système, on décrit un système dans un modèle : ses composants, leurs paramètres, et les exigences que le design doit tenir, chacune avec sa limite. J'utilise SysML v2, un langage standard pour écrire ces modèles. Pour vérifier un design, on transforme le modèle en simulation, on la lance, et on compare chaque résultat à sa limite. Puis on change un paramètre et on recommence. Répéter ça des dizaines de fois, c'est explorer l'espace de conception. La difficulté, c'est que les paramètres interagissent : un changement qui corrige une exigence peut en casser une autre.", // src: story.md §3, §5
              ],
            },
          ],
        },
        {
          title: "Le vrai problème",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "L'IA pourrait accélérer énormément cette boucle. Mais l'ingénierie, et surtout l'ingénierie système, repose sur la traçabilité : pour chaque décision, il faut pouvoir dire qui l'a prise, à partir de quelles informations, et pourquoi. Avec un modèle de langage, on ne contrôle pas ce qui se passe à l'intérieur, et on ne peut pas expliquer après coup pourquoi il a choisi une valeur plutôt qu'une autre. Il peut aussi se tromper tout en ayant l'air juste. Un ingénieur ne peut pas signer un design que l'IA a modifié puis déclaré conforme.",
                "Se passer de l'IA n'est pas une bonne réponse non plus. Explorer un espace de conception, c'est écrire du code de simulation, brancher plusieurs outils entre eux et tout relancer après chaque changement. Ça demande beaucoup de code et la maîtrise de nombreux outils, ce qui n'est pas vraiment le travail de l'ingénieur. La question que je me suis posée, c'est comment obtenir cette aide de l'IA sans perdre le contrôle d'une seule décision.",
              ],
            },
          ],
        },
        {
          title: "L'idée",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Répartir le travail selon qui peut en répondre. L'IA fait la partie fastidieuse : elle écrit le code de simulation à partir du modèle, lit les résultats, explique pourquoi une exigence n'est pas tenue et propose le changement suivant. L'ingénieur garde toutes les décisions : ce qui est lancé, avec quelles valeurs, et quand s'arrêter. Le code déterministe fait ce qui doit être exact : il calcule la physique et compare chaque résultat à sa limite. L'IA ne dit jamais si une exigence est respectée.", // src: ES-deck s.1, s.7, s.13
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
                "La boucle tourne par étapes. Après chaque essai, l'IA lit les résultats enregistrés, dit pourquoi une exigence n'est pas tenue et propose de nouvelles valeurs pour un ou deux paramètres. Rien n'est simulé tant que l'ingénieur n'a pas lancé la proposition, modifié ses valeurs ou refusé. PyChrono, un moteur physique open source, simule alors le design, et du code classique mesure chaque exigence. Chaque essai est enregistré avec ses valeurs, son résultat et la décision de l'ingénieur, et chaque valeur renvoie à sa ligne dans le modèle.", // src: ES-deck s.1, s.5, s.9
              ],
            },
            {
              type: "diagram",
              id: "es-loop",
              caption:
                "La boucle de conception. L'IA propose, l'ingénieur décide de ce qui est lancé, et le code rend le verdict.",
            },
            {
              type: "list",
              items: [
                "Au plus 2 valeurs changent par essai, et la plateforme refuse davantage. Avec un ou deux changements, on sait encore lequel a produit le résultat.", // src: story.md §6
                "Les verdicts viennent d'un code déterministe. Le même design donne toujours les mêmes chiffres, donc n'importe qui peut relancer un verdict et le retrouver.", // src: story.md §0 (solveur déterministe, relances identiques)
                "Les modèles locaux tournent avec Ollama, donc les données d'ingénierie peuvent rester sur site. Un modèle hébergé n'est utilisé que si l'ingénieur le choisit.", // src: README, R-NV
                "Les workflows tournent sur LangGraph, avec une validation humaine avant chaque exécution.", // src: README
              ],
            },
            {
              type: "text",
              paragraphs: [
                "Je ne me suis pas contenté d'envoyer un prompt au modèle. Avant ce projet, j'ai comparé un workflow encadré et un prompt direct sur une réglementation américaine de sécurité automobile (49 CFR 571.126), avec le même modèle local (Qwen2.5-Coder 7B) et le même texte. Le workflow encadré a lu correctement **27 paramètres sur 27**, chacun avec sa citation de la source. Un prompt direct en a eu 25, 27 et 25 justes en trois essais, et a deux fois rendu des limites de lacet 100 fois trop laxistes. Aucun de ses 3 fichiers SysML n'était valide, avec 56 à 112 erreurs de syntaxe chacun. Ce sont justement les erreurs que personne ne voit sans vérificateur : des unités fausses et un fichier de modèle illisible.", // src: RESULTS §4
              ],
            },
          ],
        },
        {
          title: "Cas d'essai et mesures",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Le cas d'essai est une voiture de cascade, un roadster. Elle monte dans un demi-looping, reste à l'envers, quitte la boucle, reste en vol stationnaire sur des propulseurs à gaz froid, puis atterrit. À chaque essai, du code mesure neuf exigences, par exemple un temps de vol d'au moins 30 s, une charge sur les pneus à l'atterrissage d'au plus 18 kN et une déflexion des pneus d'au plus 0,060 m.", // src: story.md §2, §5
                "J'en suis une en particulier sur toute la session : la charge sur les pneus à l'atterrissage. Si la voiture se pose trop fort, les pneus sont surchargés.", // src: ES-deck s.6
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
                "L'essai 1 utilise les valeurs du modèle. 3 exigences sur 9 sont respectées. La voiture sort de la boucle à l'envers, reste en vol stationnaire jusqu'à ce que le réservoir soit vide à 13,8 s, puis chute de 12,8 m et touche le sol à 15,7 m/s. La charge sur les pneus est de **349,5 kN pour une limite de 18 kN**. La boucle elle-même ne pose pas de problème : la charge maximale y est de 14,2 kN.", // src: story.md §2
              ],
            },
            {
              type: "figure",
              media: [
                {
                  id: "es-clip-baseline",
                  caption:
                    "Essai 1, valeurs du modèle. Le réservoir est vide à 13,8 s, puis la voiture chute de 12,8 m. Charge sur les pneus : 349,5 kN pour une limite de 18 kN.", // src: story.md §2
                },
              ],
            },
            {
              type: "text",
              paragraphs: [
                "Dans la session enregistrée, l'IA a d'abord proposé un réservoir plus grand (0,6 → 1,5 m³) et une réserve de gaz de 50 kg. L'ingénieur a validé. La voiture a pris 673 kg et a calé dans la boucle à 118°. Une seule exigence sur 9 était respectée, et 7 n'ont pas pu être mesurées.", // src: story.md §3
              ],
            },
            {
              type: "figure",
              media: [
                {
                  id: "es-clip-stall",
                  caption:
                    "Essai 2, réservoir agrandi. La voiture, plus lourde (2 942 kg), cale à 118° dans la boucle, avec une force motrice de 12 kN.", // src: story.md §3
                },
              ],
            },
            {
              type: "text",
              paragraphs: [
                "La deuxième proposition revenait au réservoir d'origine et durcissait les pneus (280 → 350 kPa). L'ingénieur a validé. Résultat : de nouveau 3 sur 9, avec une charge de 326,7 kN, parce que la cause n'avait pas été traitée : **aucun gaz n'était gardé pour la descente**.", // src: story.md §4
                "La troisième proposition a nommé cette cause et demandé une réserve d'atterrissage de 100 kg. L'ingénieur l'a ramenée à 90 kg et a validé. La voiture descend maintenant sur ses propulseurs et se pose à 2,2 m/s. La charge tombe à **20,0 kN, 94 % de moins qu'à l'essai 1**, et 7 exigences sur 9 sont respectées.", // src: story.md §5
              ],
            },
            {
              type: "chart",
              id: "es-tire-load",
              caption:
                "Pic de charge sur les pneus à l'atterrissage, essai par essai, face à la limite de 18 kN. L'essai 2 n'est jamais arrivé à l'atterrissage, il n'a donc pas de valeur.",
            },
            {
              type: "figure",
              media: [
                {
                  id: "es-clip-run4",
                  caption:
                    "Essai 4, réserve de 90 kg. Contact avec le sol à 2,2 m/s. Charge sur les pneus : 20,0 kN, encore au-dessus de la limite.", // src: story.md §5
                },
              ],
            },
            {
              type: "figure",
              media: [
                {
                  id: "es-still-proposal",
                  caption:
                    "Dans une autre session de l'outil : une proposition de l'IA en attente de l'ingénieur, avec le changement, la raison donnée par l'IA, et la décision laissée à une personne.",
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
          title: "Ce que ça veut dire",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Le temps de vol n'est jamais tenu : 7,02 s à l'essai 1 et 4,19 s à l'essai 4, pour 30 s demandées. La réserve qui règle l'atterrissage arrête le vol stationnaire plus tôt.", // src: story.md §2, §5
                "La cause, c'est la masse de gaz. 30 s de vol stationnaire demandent environ 1 013 kg de gaz, et le réservoir du modèle en contient 209 kg. Un réservoir plus grand alourdit la voiture, qui a alors besoin d'encore plus de gaz. À 1,5 m³ et 48 MPa, le réservoir contient 603 kg, la voiture de 3 023 kg cale dans la boucle, et le gaz tiendrait environ 13 s de vol stationnaire.", // src: story.md §1, §7
                "L'outil ne résout donc pas la cascade. Il montre, avec des chiffres que n'importe qui peut relancer, que **30 s de vol sont impossibles** avec les valeurs autorisées, et pourquoi. Pour un ingénieur, c'est une réponse utile : la suite consiste à changer de concept ou à revoir l'exigence, et cette décision reste à une personne.", // src: story.md §7 ; ES-deck s.12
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
                "Dans la démo enregistrée, les propositions de l'IA rejouent des appels d'outils enregistrés plus tôt lors d'une session avec Gemma 4 12B en local (23 oct. 2026), sur une version antérieure du modèle de véhicule. L'étape de simulation de la démo est un court minuteur qui affiche les résultats stockés. Les simulations, les vérifications et les verdicts sont réels et se relancent à l'identique.", // src: story.md §0, §8
                "Aucun vrai modèle d'IA n'a encore réalisé toute la tâche de bout en bout (construire la simulation à partir du modèle SysML). Les exécutions de bout en bout utilisent pour l'instant un substitut scripté, signalé comme tel, sur un vrai PyChrono. Des tentatives réelles avec Gemma sont archivées, dont une qui a échoué à la recette.", // src: README
                "Le dernier design échoue encore sur [[2 exigences sur 9]] : la charge sur les pneus dépasse la limite de 2,0 kN et il manque 25,8 s de vol.", // src: story.md §5
                "L'IA a proposé 100 kg et l'ingénieur a ramené la valeur à 90 kg. Les deux donnent 7 sur 9. La raison du choix de 90 kg n'est pas enregistrée.", // src: story.md §5
                "Un seul modèle de véhicule simulé. Les 94 % décrivent ce modèle, pas une vraie voiture.", // src: story.md §2
                "Près d'une limite, les résultats dépendent du pas de temps de la simulation. Dans l'étude antérieure sur la réglementation, le premier échec s'est déplacé de 18 % entre des pas de 2 ms et de 1 ms, mais les verdicts ÉCHEC sont restés les mêmes.", // src: RESULTS §7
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
          "Explorer un design, c'est beaucoup de simulations, et chaque décision en chemin doit rester traçable. Ici, l'IA propose des changements, l'ingénieur décide et le code vérifie chaque exigence. Sur un modèle de voiture de cascade, charge sur les pneus à l'atterrissage en baisse de 94 % en quatre essais.", // src: story.md §5
      },
    },

    /* ========================================================== ai-rule-checking */
    {
      slug: "ai-rule-checking",
      title: "Vérifier les explications de l'IA sur du code de simulation",
      kicker: "Projet spécial AE 8900 · Georgia Tech",
      tagline:
        "Dans une simulation de feux de forêt, certains agents s'arrêtaient d'avancer et aucun document ne listait les règles en cause. Une IA peut lire le code et expliquer une règle, mais elle peut se tromper avec aplomb. J'ai confronté chaque explication au code d'origine : **13 fausses sur 14** ont été détectées, dont une dans un logiciel de la NASA.", // src: AE-draft p.11 ; AE-PD ; AE-final s.5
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
        "Dans la simulation de feux de forêt d'un projet d'équipe, certains agents s'arrêtaient d'avancer sans que personne sache pourquoi. Chaque agent suit des règles écrites dans le code, aucun document ne les listait, et leur effet combiné est difficile à prévoir. Demander à une IA de lire le code et d'écrire chaque règle ferait gagner beaucoup de lecture, mais une explication d'IA peut être fausse tout en paraissant sûre d'elle. Je traite donc la règle de l'IA comme une hypothèse : je l'exécute avec le code d'origine sur les mêmes entrées et je compare leurs décisions. Sur un simulateur en grille et deux logiciels aéronautiques de la NASA, cela a détecté **13 règles fausses sur 14** sans signaler une seule règle correcte.", // src: AE-PD ; AE-final s.5, s.6 ; AE-draft p.11, AE-script s.27
      summary: {
        problem:
          "Les règles d'une simulation sont dispersées dans le code et rarement documentées. Une IA peut les expliquer, mais une explication fausse a l'air aussi sûre qu'une juste.",
        built:
          "Un banc de test qui fait tourner chaque règle écrite par l'IA et le code d'origine sur les mêmes états d'entrée, compare leurs décisions et garde chaque écart comme contre-exemple.",
        result:
          "**13 règles fausses sur 14** détectées (93 %) et aucune règle correcte signalée. À 1 000 états de test, des états choisis près des seuils du code ont trouvé les erreurs avec une probabilité de 0,90, contre 0,64 pour des états aléatoires.", // src: AE-draft p.11, AE-ES
      },
      keyMetrics: [
        {
          value: "13 sur 14", // src: AE-draft p.11
          label: "Règles fausses de l'IA détectées",
          source: "118 règles testées en les exécutant, 3 bancs d'essai", // src: AE-draft p.11
        },
        {
          value: "129 → 118", // src: AE-draft p.11
          label: "Extractions par l'IA → règles testées",
          source: "125 règles écrites, 7 refusées par les contrôles avant exécution", // src: AE-draft p.11
        },
        {
          value: "0,90 vs 0,64", // src: AE-ES
          label: "Chance de trouver une erreur à 1 000 états : près des seuils contre aléatoire",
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
                "Dans WAARDEN, un projet d'équipe sur les feux de forêt, on utilisait COLOSSUS, une simulation multi-agents. Des drones observent le feu, une logique de commandement classe les cibles, et on y envoie hélicoptères, avions, équipes au sol et bulldozers. Les drones aidaient : avec six drones, la surface brûlée baissait d'environ 26 % par rapport à zéro. Mais certains agents de lutte arrêtaient d'avancer, et on n'arrivait pas à comprendre pourquoi.", // src: AE-final s.4, s.5 ; AE-script s.5
                "Chaque agent agit selon des règles de décision écrites dans le code, du type « si la case suivante est occupée, attendre ». Ces règles étaient codées en dur et aucun document ne les listait. Pour trouver la cause, il fallait observer le comportement, lire le code, trouver la règle en cause, puis celle avec laquelle elle interagit, et ainsi de suite.", // src: AE-PD ; AE-script s.6
              ],
            },
          ],
        },
        {
          title: "Le vrai problème",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Lire le code, ça marche pour un petit système. Une vraie simulation a beaucoup d'agents et beaucoup de règles qui interagissent. Ces règles sont souvent mal documentées, et même documentées, leurs conséquences combinées restent difficiles à prévoir. Relire chaque règle à la main ne passe pas à l'échelle. Ce n'est pas propre à WAARDEN : c'est vrai de la plupart des simulations multi-agents, et de tout logiciel d'ingénierie existant qu'il faut comprendre avant de le réutiliser.", // src: AE-final s.6 ; AE-ES
              ],
            },
          ],
        },
        {
          title: "L'idée, et pourquoi elle ne suffit pas",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Des travaux récents montrent qu'une IA peut lire du code et en reconstruire les règles non documentées, avec des renvois aux lignes sources. Ça pourrait remplacer l'essentiel de la lecture à la main.", // src: AE-final s.7
                "Le problème, c'est que les descriptions de code produites par une IA contiennent des erreurs. Dans une étude publiée, trois modèles ont décrit les mêmes 100 fonctions et ont fait entre 28 et 55 affirmations fausses sur ce que fait le code. Une erreur typique est une condition oubliée : le code ne fait avancer l'agent que si A et B sont vraies, l'IA dit qu'il avance si A est vraie. Et une explication fausse a l'air exactement aussi sûre qu'une juste. Ma question de recherche était donc : dans quelle mesure exécuter la règle de l'IA face au code d'origine permet-il de repérer les fausses ?", // src: AE-final s.8, s.9 (Bae et al., ACL 2026)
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
                "Je traite la règle de l'IA comme une hypothèse, jamais comme un fait. L'IA l'écrit dans un format fixe, que j'appelle une Rule Card : les conditions (SI), l'action (ALORS) et les lignes sources d'où elle vient. Ensuite, le code d'origine et la carte reçoivent le même état d'entrée, et je compare leurs deux décisions.", // src: AE-final s.10, s.11, s.12
                "Un seul test ne suffit pas, parce qu'une décision dépend de la règle et de la situation. Une règle peut coïncider dans un état et se tromper dans un autre, par exemple quand l'objectif est aussi loin à droite qu'en haut et que la carte écrit > là où le code écrit ≥. Je répète donc la comparaison sur de nombreux états valides. Chaque écart est gardé comme contre-exemple, pour qu'un ingénieur l'examine.", // src: AE-final s.13, s.29
              ],
            },
            {
              type: "diagram",
              id: "ae-method",
              caption:
                "Le code et la Rule Card reçoivent les mêmes états d'entrée. Leurs décisions sont comparées. Chaque écart est enregistré comme contre-exemple.",
            },
            {
              type: "text",
              paragraphs: [
                "Après le pilote, j'ai ajouté deux contrôles avant toute exécution : la carte ne peut utiliser que des faits et des actions autorisés, et les lignes sources qu'elle cite doivent exister. Un test renvoie ensuite l'une de trois issues : une décision fausse, un cas non couvert (le code applique la règle mais la carte ne dit rien), ou aucune différence trouvée.", // src: AE-final s.17
                "Trois bancs d'essai partagent un même moteur, avec un petit adaptateur chacun. Le premier est un simulateur en grille où des agents rejoignent des objectifs, avec 7 règles. Les deux autres sont des logiciels de la NASA en C++ : DAIDALUS, qui décide quand un drone est trop proche d'autres aéronefs, et ICAROUS, un cadre d'autonomie. Je les ai choisis parce que leur code est public : chaque règle peut être vérifiée contre la vraie fonction. Des harnais C++ appellent les fonctions d'origine, et l'IA ne voit que le code sélectionné, pas le nom des règles. Deux modèles ont écrit les cartes : Qwen2.5-Coder 7B, en local avec Ollama, et Claude Sonnet.", // src: AE-script s.18, s.21, s.22, s.23 ; AE-final s.18, s.21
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
                "D'abord, combien de règles fausses écrites par l'IA les tests détectent, et s'ils signalent parfois une règle correcte.",
                "Ensuite, la qualité de mes états de test. Un test ne trouve une erreur que s'il atteint un état qui la révèle. Pour le mesurer, j'ai cassé volontairement des cartes correctes, avec un petit changement à chaque fois : ≥ en >, une mauvaise variable, AVANCER en ATTENDRE. Comme je sais où est chaque erreur, je peux compter combien de fois chaque façon de choisir les états la trouve. J'ai comparé des valeurs aléatoires, des valeurs sur ou près des seuils du code, et toutes les combinaisons de quelques valeurs par entrée.", // src: AE-final s.19, s.20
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
                "Un premier pilote a utilisé deux cartes sur la grille. La règle de déplacement a donné les mêmes décisions que le simulateur dans les 3 296 cas applicables, sur 989 scénarios. La règle de conflit a donné une mauvaise position suivante dans **858 scénarios sur 1 536**. Dans 672 autres, les positions finales coïncidaient mais pas les décisions : comparer seulement les positions finales les aurait laissés passer.", // src: AE-script s.16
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
                "À pleine échelle, 129 tentatives d'extraction ont donné 125 Rule Cards. 7 ont été refusées par les contrôles, donc 118 ont été testées en les exécutant. 14 étaient fausses et les tests **en ont détecté 13**. Aucune carte correcte n'a été signalée.", // src: AE-draft p.11, AE-script s.23, s.27
                "Sur la grille, le modèle local de 7B a écrit chacune des 7 règles trois fois. Six cartes ont été refusées avant exécution. Douze étaient fausses, et les douze ont été mises en défaut : dix par une décision ou une position fausse, deux parce que la carte ne donnait aucune réponse là où le code appliquait la règle. Claude Sonnet s'est beaucoup moins trompé. Ses deux seules cartes fausses portaient sur DAIDALUS.", // src: AE-script s.22, s.23, AE-ES
              ],
            },
            {
              type: "text",
              paragraphs: [
                "Un cas DAIDALUS montre pourquoi exécuter vaut mieux que relire. Le code d'origine divise l'écart vertical par la vitesse verticale et compare le temps obtenu à 15 s. Pour une entrée, il calcule **15,000000000000002 s**, juste au-dessus de la limite : pas d'avis de résolution. L'IA a réécrit la division en multiplication, ce qui revient au même sur le papier. Sa règle tombe pile sur 15 et déclenche un avis. La formule avait l'air juste, et la décision était différente.", // src: AE-ES, AE-script s.24
              ],
            },
            {
              type: "text",
              paragraphs: [
                "La façon de choisir les états de test compte. Sur 1 698 cartes cassées, 1 610 ont été révélées par au moins un jeu d'états. Avec 1 000 états par carte, des états près des seuils ont trouvé l'erreur avec une probabilité de **0,90**, des états aléatoires de 0,64. Pour les erreurs qui changent « supérieur ou égal » en « strictement supérieur », c'était 70 % contre 14 %, car des états aléatoires tombent rarement pile sur une borne.", // src: AE-script s.19, s.25, AE-ES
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
                "L'avantage n'est pas universel. Sur les règles principales d'ICAROUS, l'aléatoire a fait mieux, **91 % contre 66 %**. La plupart de ces erreurs se trouvent dans une fonction dont l'entrée est une liste de priorités écrite comme un nombre, et des états construits autour des seuils forment rarement une vraie liste. Les deux méthodes trouvent des erreurs différentes, elles marchent donc mieux ensemble.", // src: AE-script s.26
              ],
            },
          ],
        },
        {
          title: "Ce que ça montre, et ses limites",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Exécuter la règle de l'IA face au code attrape des erreurs que la relecture laisse passer, comme une formule juste sur le papier qui change quand même la décision. Et la façon de choisir les états de test compte autant que leur nombre.", // src: AE-final s.27
              ],
            },
            {
              type: "list",
              items: [
                "Les tests portent sur des fonctions isolées, pas sur des scénarios de vol complets.", // src: AE-ES
                "Un test borné n'est pas une vérification formelle. « Aucune différence trouvée » veut dire que la carte n'a pas été réfutée dans les états testés. Cela ne prouve pas qu'elle est correcte.",
                "La seule carte fausse que les tests ont manquée était une erreur d'arrondi qui n'apparaissait qu'avec des entrées supplémentaires.", // src: AE-script s.23
                "La comparaison des méthodes de sélection repose sur des erreurs que j'ai introduites, et la plupart utilisent une mauvaise variable. Elle dit peu de chose des autres types d'erreurs.", // src: AE-script s.26
                "Sur les fonctions NASA les plus difficiles, l'IA n'a souvent pas réussi à écrire une carte valide.", // src: AE-script s.28
                "La démo de l'atelier rejoue une extraction enregistrée : aucun modèle n'est appelé en direct. Ses résultats pilotes ne valent que dans de petits espaces de test déclarés.", // src: AE-demo
              ],
            },
          ],
        },
        {
          title: "Suite",
          blocks: [
            {
              type: "list",
              items: [
                "Des Rule Cards pour les calculs longs : découper les formules en étapes nommées, pour que l'IA puisse écrire une carte valide sur les fonctions NASA les plus difficiles.", // src: AE-final s.28
                "De meilleurs états de test : combiner états près des seuils et états aléatoires, et viser les valeurs proches d'une limite de décision, comme les 15 s de DAIDALUS.", // src: AE-final s.28
                "Retour à WAARDEN : appliquer la méthode aux agents de la simulation de feux de forêt, là où la question est née.", // src: AE-final s.28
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
          "Les règles d'une simulation sont rarement documentées, et l'explication qu'en donne une IA peut être fausse. Exécuter chaque règle écrite par l'IA face au code d'origine a détecté 13 règles fausses sur 14, sur un simulateur en grille et sur NASA DAIDALUS et ICAROUS, sans fausse alerte.", // src: AE-draft p.11
      },
    },

    /* ============================================================ air-france-ml */
    {
      slug: "air-france-ml",
      title: "Air France Industries : automatiser la ventilation des coûts de transport",
      kicker: "Industrie · Air France Industries, Paris",
      tagline:
        "Chaque mois, le contrôle de gestion ventilait à la main les coûts des transporteurs entre les business units, à partir de dix fichiers dans dix formats et avec des règles que personne n'avait écrites. Des règles explicites pouvaient régler la plupart des lignes, et le machine learning n'était utile que pour le reste. 40 jours-homme de travail mensuel tournent maintenant en **moins de 3 heures**.", // src: R-NV, R-TT ; AF-sout s.4, s.10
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
        "Chez Air France Industries, les transporteurs envoient chaque mois un fichier qui liste toutes les expéditions, et les coûts de transport doivent être imputés aux business units concernées. Le contrôle de gestion le faisait à la main, environ 4 jours par transporteur pour 10 transporteurs, avec des règles que personne n'avait écrites. Un modèle entraîné sur les décisions passées pouvait s'en charger, mais un modèle seul est une boîte noire, et l'audit interne exige que chaque imputation soit expliquée. J'ai donc gardé des règles explicites pour les cas qu'elles couvrent et confié seulement les lignes restantes à deux classifieurs. Le traitement mensuel prend moins de 3 heures au lieu de 40 jours-homme, et le premier déploiement a fait **économiser environ 100 k€** en repérant des droits et taxes facturés à tort par un fournisseur.", // src: AF-report p.7, p.8, p.61 ; AF-sout s.4, s.6 ; R-NV, R-TT
      summary: {
        problem:
          "La ventilation des coûts de transport se faisait à la main : **40 jours-homme par mois**, dix formats de fichiers, des règles jamais écrites, et un audit qui veut que chaque décision soit expliquée.", // src: R-NV, R-TT ; AF-sout s.4, s.6
        built:
          "Un pipeline Python qui harmonise les dix formats, applique d'abord des règles métier explicites, n'envoie que les lignes non résolues à deux forêts aléatoires, et affiche le résultat dans un tableau de bord Streamlit.", // src: AF-sout s.8-s.14
        result:
          "Les règles traitent environ 80 % des lignes. F1 de 0,99 sur la cible principale et de 0,88 sur la plus difficile. Le traitement mensuel prend moins de 3 heures et a fait économiser environ 100 k€ dès le premier déploiement, en repérant des droits et taxes facturés à tort par un fournisseur.", // src: AF-sout s.10 ; AF-report p.57, p.61 ; R-NV, R-TT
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
          title: "Contexte",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Air France Industries porte la maintenance et la logistique industrielle d'Air France. Chaque mois, chaque transporteur envoie un fichier Excel qui liste les expéditions qu'il a réalisées. Les coûts de transport de ces fichiers doivent être imputés à la bonne business unit, ce qui alimente le suivi budgétaire et les prévisions.", // src: AF-report p.7, p.61
                "Avant le projet, les contrôleurs de gestion le faisaient à la main : filtres, recherches de correspondances et une décision par ligne, souvent à partir de règles transmises par habitude. Cela prenait environ 4 jours par transporteur et par mois, pour 10 transporteurs. Un premier script couvrait déjà deux transporteurs avec des règles codées en dur, mais chaque nouvelle règle demandait de modifier le code.", // src: AF-report p.7, p.11, p.61 ; AF-sout s.4
              ],
            },
          ],
        },
        {
          title: "Pourquoi c'est difficile",
          blocks: [
            {
              type: "list",
              items: [
                "Dix transporteurs envoient dix formats de fichiers différents.", // src: AF-sout s.4
                "Les règles métier n'avaient jamais été formalisées.", // src: AF-sout s.4, s.5
                "L'audit interne exige que chaque imputation soit expliquée.", // src: AF-sout s.6
                "Les utilisateurs sont des contrôleurs de gestion, pas des développeurs, et l'outil devait tourner en local sur leurs postes.", // src: AF-sout s.6
              ],
            },
            {
              type: "text",
              paragraphs: [
                "Des règles codées à la main laissent toujours des lignes sans réponse : une colonne absente, une valeur mal formatée, un cas que personne n'avait prévu. Un modèle entraîné sur les décisions passées pourrait combler ces trous. Mais un modèle seul est une boîte noire, ce qui ne colle pas avec l'exigence d'audit.", // src: AF-report p.8, p.20
              ],
            },
          ],
        },
        {
          title: "L'idée",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Utiliser chaque outil là où il convient. Une règle fonctionne quand quelqu'un peut l'énoncer : elle est exacte, un auditeur peut la lire, et environ 80 % des lignes étaient dans ce cas. Les autres lignes n'avaient pas de règle applicable, à cause d'une colonne absente, d'une valeur mal formatée ou d'un cas nouveau, et la meilleure information qui restait était le schéma de milliers de décisions passées, ce qu'apprend un classifieur. Chaque ligne vient ainsi soit d'une règle explicite, soit d'une prédiction du modèle, et on sait toujours laquelle.", // src: AF-report p.8, p.20, p.61 ; AF-sout s.10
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
                "Les règles métier passent en premier. Les lignes qu'elles ne résolvent pas vont à deux classifieurs. Les résultats s'affichent dans un tableau de bord.",
            },
            {
              type: "text",
              paragraphs: [
                "D'abord, le pipeline ramène les dix formats à un seul : il repère les colonnes, nettoie les dates, les montants et les devises, et contrôle la cohérence entre transporteurs. Ensuite, des règles métier explicites imputent environ 80 % des lignes. Les lignes ambiguës sont marquées « indéterminées » plutôt que devinées.", // src: AF-sout s.9, s.10
                "Seules ces lignes arrivent aux modèles. J'ai entraîné deux RandomForestClassifier (scikit-learn), un par cible, sur plus de 350 000 lignes historiques couvrant plus de 87 M€ d'opérations, avec un découpage stratifié 80/20. J'ai comparé modèles linéaires, arbres de décision simples, méthodes d'ensemble et réseaux de neurones, et retenu les forêts aléatoires : elles supportent mieux le bruit qu'un arbre seul, tournent vite et restent interprétables.", // src: R-NV, R-TT ; AF-report p.21, p.57
                "Un tableau de bord Streamlit a remplacé le processus manuel. Il embarque son propre Python : les contrôleurs n'ont rien à installer.", // src: AF-sout s.14
              ],
            },
          ],
        },
        {
          title: "Comment je l'ai vérifié",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "J'ai mesuré le F1 sur 20 % de l'historique mis de côté et lu les matrices de confusion. J'ai aussi regardé sur quelles variables les modèles s'appuyaient et je les ai confrontées à la logique des contrôleurs, pour vérifier que les prédictions reposent sur des variables qui ont un sens métier. Enfin, les résultats ont été comparés à des ventilations manuelles déjà validées par le contrôle de gestion.", // src: R-TT ; AF-report p.61 ; AF-sout s.13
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
                  value: "0,99", // src: R-TT ; AF-report p.57
                  label: "F1, cible principale",
                },
                {
                  value: "0,88", // src: R-TT ; AF-report p.57
                  label: "F1, cible la plus difficile",
                },
                {
                  value: "< 3 h", // src: R-NV, R-TT
                  label: "Traitement mensuel, contre 40 jours-homme", // src: R-NV, R-TT
                },
                {
                  value: "100 k€", // src: R-NV, R-TT ; AF-report p.61
                  label: "économisés dès le premier déploiement",
                },
              ],
            },
            {
              type: "chart",
              id: "af-before-after",
              caption:
                "Effort manuel par mois, avant et après : 40 jours-homme contre moins de 3 heures.", // src: R-NV, R-TT
            },
            {
              type: "text",
              paragraphs: [
                "L'outil a tourné sur tous les transporteurs pour 18 mois de données, près de 90 M€ de coûts ventilés, et le contrôle de gestion l'utilise désormais en autonomie. Au passage, il a repéré des droits et taxes facturés à tort par un fournisseur, ce qui a fait **économiser environ 100 k€**.", // src: AF-report p.61, p.64 ; AF-sout s.17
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
                "Les scores F1 viennent d'un découpage de données historiques. Ce n'est pas une comparaison en conditions réelles.", // src: R-TT
                "La cible la plus difficile obtient un score plus bas (0,88 contre 0,99) parce qu'elle compte beaucoup de classes rares : c'est la partie à surveiller.", // src: R-TT ; AF-report p.57
                "Les modèles apprennent sur les ventilations passées, ils dépendent donc de la qualité de cet historique.", // src: AF-sout s.16
                "La lecture et l'écriture des fichiers Excel prennent l'essentiel du temps de traitement, plus que les prédictions.", // src: AF-report p.60 ; AF-sout s.15
                "Les 100 k€ ont été économisés une fois, lors du premier déploiement. Ce n'est pas un chiffre annuel.", // src: AF-report p.61 ; R-TT
                "Prévu ensuite : réentraîner les modèles depuis l'interface, noter la qualité des fichiers reçus, et déployer l'outil sur un serveur interne.", // src: AF-sout s.16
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
          "Des règles métier explicites d'abord, deux classifieurs seulement pour les lignes qu'elles ne savent pas traiter, et un tableau de bord. 40 jours-homme de travail manuel par mois tournent en moins de 3 heures, et l'outil a fait économiser environ 100 k€ dès son premier déploiement.", // src: R-NV, R-TT ; AF-report p.61
      },
    },

    /* ================================================================= piloteat */
    {
      slug: "piloteat",
      title: "PilotEat : un site propre à chaque restaurant, avec tout le système derrière",
      kicker: "Projet full-stack · en ligne sur piloteat.com",
      tagline:
        "Un restaurant a en général un site vitrine et un site de commande à part, et aucun des deux ne fait revenir les clients comme le système d'une grande chaîne de fast-food. J'ai construit PilotEat pour donner à chaque restaurant son propre site, avec la commande, la cuisine et la fidélité derrière. Un restaurant l'utilise aujourd'hui, et **740 tests unitaires et 85 tests de bout en bout** couvrent le code.", // src: R-NV ; PE-site ; owner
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
        "La plupart des restaurants ont un site vitrine et, à part, un site pour commander. Aucun des deux n'est construit autour du restaurant, et aucun n'aide à faire revenir les clients comme le système d'une grande chaîne de fast-food, où commande, cuisine et fidélité sont reliées. J'ai lancé PilotEat pour répondre à ce problème. C'était aussi l'occasion de voir jusqu'où l'IA pouvait accélérer mon apprentissage et mon développement. Aujourd'hui, la plateforme donne à un restaurant un site mobile, la commande sans compte, un écran cuisine, la fidélité et un back-office. Elle est en ligne sur piloteat.com, un vrai restaurant l'utilise, et **740 tests unitaires et 85 tests de bout en bout** couvrent le code. Les offres promotionnelles, les campagnes, les analyses et les suggestions d'IA sont l'objectif du produit, et je ne les compte pas comme livrées.", // src: R-NV ; PE-site ; owner
      summary: {
        problem:
          "Les restaurants jonglent entre un site vitrine et un site de commande séparé. Aucun n'est optimisé pour eux, et aucun n'aide la fidélité ni le parcours client comme le système d'une chaîne de fast-food.",
        built:
          "Une plateforme qui donne à chaque restaurant son site mobile, la commande en ligne, un écran cuisine, un programme de fidélité et un back-office. Angular, TypeScript, PostgreSQL, Docker.", // src: R-NV ; PE-site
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
          title: "Contexte",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "En ligne, un restaurant a en général deux choses séparées : un site vitrine avec la carte et les horaires, et un site où les clients commandent. Aucun des deux n'est pensé pour ce restaurant. Ils ne suivent pas un client d'une commande à l'autre, et ils n'aident pas à le faire revenir.",
                "Les grandes chaînes de fast-food ont réglé ça avec leur propre système, où la commande, la cuisine, la fidélité et les données clients sont reliées. Un restaurant seul n'a pas ça.",
              ],
            },
          ],
        },
        {
          title: "L'idée",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Donner à chaque restaurant un site à lui, avec tout le système derrière, pour qu'il garde son identité et dispose du même genre d'outils qu'une chaîne. L'objectif couvre la cuisine, la fidélité et la création des menus, puis les offres promotionnelles, les campagnes, les analyses et des suggestions assistées par l'IA. Ces quatre derniers points restent des objectifs ici, et la liste ci-dessous est ce qui est en ligne aujourd'hui.", // src: PE-site (vérifié le 2026-12-08)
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
                "Un site mobile pour chaque restaurant, avec les plats, les prix et les horaires que le restaurant modifie lui-même, et des QR codes prêts à imprimer.", // src: PE-site (Votre site)
                "La commande en ligne sans compte client, le paiement au retrait et des créneaux de retrait. Le paiement par carte via Stripe et la réservation de tables avec l'offre Premium.", // src: PE-site (Kitchen)
                "Un écran cuisine : les nouvelles commandes sonnent, l'équipe les accepte d'un geste et les marque prêtes, ce qui met à jour le suivi côté client. Un plat épuisé se retire de la carte d'un geste.", // src: PE-site (Kitchen)
                "Un programme de fidélité : des points à chaque commande, des récompenses comme un plat offert, et une vue de qui revient et de qui ne vient plus.", // src: PE-site (Fidélité)
                "Un back-office sur téléphone ou ordinateur, avec le résumé de la journée, la carte, les QR codes, les commandes, les clients, la fidélité et les ventes.", // src: PE-site (Manager)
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
                "Multi-tenant : une seule plateforme sert plusieurs restaurants, et chacun ne voit que ses propres données.",
                "Le contrôle d'accès est appliqué côté serveur : le navigateur n'est jamais le seul garde-fou. Trois rôles, cuisinier, manager et propriétaire, forment une hiérarchie stricte, et il y a trois contextes de connexion séparés : les clients, la cuisine avec un code PIN, et le personnel avec une récupération de compte fondée sur PKCE.", // src: R-NV, R-SE
                "Les commandes sont suivies en temps réel entre le téléphone du client et la cuisine.", // src: R-NV
                "Front-end en Angular et TypeScript, backend Supabase (PostgreSQL avec sécurité au niveau des lignes), Docker pour l'environnement local.", // src: R-NV, R-SE
              ],
            },
            {
              type: "text",
              paragraphs: [
                "Un restaurant l'utilise pendant le service, et là, un parcours de commande cassé, ce sont des commandes perdues. C'est pour ça que le code est couvert par **740 tests unitaires et 85 tests de bout en bout**, ces derniers suivant des parcours entiers, de la commande jusqu'à la cuisine. Les exécutions de test n'ont en outre pas accès à la production ni au réseau, donc un test ne peut pas toucher de vraies données.", // src: R-NV, R-SE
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
                "Je me suis servi de l'IA tout au long du développement, pour apprendre plus vite et pour avancer plus vite. Je voulais aussi voir jusqu'où ça pouvait me mener vers un vrai produit qui répond à de vrais besoins. C'est autre chose que les suggestions d'IA citées parmi les objectifs du produit, que je ne compte pas comme livrées.", // src: owner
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
                "La plateforme est en ligne sur piloteat.com et un restaurant l'utilise aujourd'hui. La démo publique montre le parcours d'une commande en quatre étapes : le client commande sur son téléphone, la cuisine accepte sur la tablette, marque la commande prête, puis la remet.", // src: PE-site (/en/demo)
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
                "Un seul restaurant l'utilise. Je n'avance rien sur des résultats à plus grande échelle.",
                "Le nombre de tests montre ce qui est couvert, pas que la plateforme est sans bug.", // src: R-NV
                "Les offres promotionnelles, les campagnes et les suggestions de l'IA font partie de l'objectif mais n'apparaissent pas sur les pages publiques, donc je ne donne ici ni détail ni chiffre à leur sujet.", // src: PE-site (vérifié le 2026-12-08)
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
          "Les restaurants ont un site vitrine et un site de commande séparé, et aucun ne fidélise. PilotEat donne à chacun son propre site avec commande, écran cuisine, fidélité et back-office. En ligne sur piloteat.com, 825 tests automatisés.", // src: R-NV (740 + 85) ; PE-site
      },
    },

    /* ========================================================= grand-challenges */
    {
      slug: "grand-challenges",
      title: "ASDL Grand Challenges : lutte contre les feux de forêt et navigation sans GPS",
      kicker: "Recherche en équipe · Georgia Tech ASDL",
      tagline:
        "Lutter contre un feu de forêt, c'est décider à partir d'une image du feu qui a toujours du retard. Dans une équipe de cinq, nous avons cherché en simulation si l'observation par drones aidait, sur **2 592 simulations**. Dans une deuxième équipe de cinq, j'ai dirigé le module d'odométrie visuelle d'un bateau qui navigue sans GPS.", // src: R-NV, R-TT, EAB p.20, p.43-44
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
        "Quand un feu de forêt démarre, il faut décider où envoyer hélicoptères, avions, équipes au sol et bulldozers alors que le feu avance encore et qu'on ne le voit qu'en partie. Les satellites se mettent à jour lentement et les avions ne voient qu'une zone étroite. Notre équipe de cinq, sponsorisée par SAAB, s'est donc demandé si des drones qui surveillent le feu, et la composition des moyens envoyés, changent le résultat. On y a répondu avec un plan d'expériences de **2 592 simulations** dans une simulation multi-agents de feux de forêt. J'ai co-piloté l'équipe, ajouté l'observation par drones à la simulation et présenté les résultats. Les drones ont réduit la surface brûlée et le coût d'exploitation, et la composition des équipes a beaucoup compté. Dans une seconde équipe de cinq, sponsorisée par l'ONR, j'ai dirigé le module d'odométrie visuelle d'une pile de navigation ROS2 pour un bateau sans GPS.", // src: R-NV, R-TT, EAB p.21, p.43-44, p.50-54
      summary: {
        problem:
          "On envoie les moyens de lutte en fonction d'un feu qui se propage de façon imprévisible et qu'on n'observe qu'en partie. Une deuxième équipe s'est demandé comment un bateau peut naviguer sans GPS.",
        built:
          "Une simulation COLOSSUS de feux de forêt enrichie d'une observation par drones, et un plan de 2 592 simulations. Une pile de navigation ROS2 avec un module d'odométrie visuelle ORB-SLAM.", // src: R-NV, R-TT
        result:
          "Avec six drones, la surface brûlée baisse d'environ **26 %** par rapport à zéro drone, et les drones réduisent toujours le coût d'exploitation. La composition des équipes change fortement la surface brûlée. Le module de navigation a été validé dans Gazebo.", // src: AE-final s.5 (d'après EAB p.50) ; EAB p.51, p.54 ; R-TT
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
          value: "81", // src: EAB p.42
          label: "Configurations d'équipe",
          source: "3 tailles d'équipe pour chacun des 4 types de moyens", // src: EAB p.42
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
          title: "Contexte",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Les feux de forêt coûtent cher : rien qu'en Californie, ceux de 2018 ont causé environ 148,5 milliards de dollars de pertes. Une grande partie de la réponse consiste à décider où et quand envoyer les moyens de lutte, et cela dépend de ce qu'on sait du feu : où il est, sa taille, sa vitesse de propagation.", // src: EAB p.6 ; AE-final s.2
                "WAARDEN, sponsorisé par SAAB, nous demandait de concevoir et simuler un cadre pour détecter les feux de forêt et déployer les moyens de lutte face à un feu incertain.", // src: EAB p.3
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
                "Les deux projets ont été menés en équipes de cinq, avec des encadrants de l'ASDL. Dans le projet sur les feux de forêt, j'ai co-piloté l'équipe, ajouté l'observation par drones à COLOSSUS, codé la logique qui affecte les moyens en situation d'incertitude, et fait partie des deux personnes qui ont présenté les résultats au comité consultatif externe de l'ASDL. L'équipe a conçu et lancé l'expérience ensemble, et les résultats ci-dessous sont ceux de l'équipe. Dans le projet de navigation, j'ai dirigé le module ORB-SLAM et intégré la perception LiDAR et caméra ainsi que la fusion de capteurs.", // src: R-NV, R-TT
              ],
            },
          ],
        },
        {
          title: "Le vrai problème",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Le goulot d'étranglement, c'est l'information. Le feu évolue plus vite que l'image qu'en ont les décideurs. Les satellites se mettent à jour lentement et avec du retard, les avions voient une zone étroite et volent dans des conditions risquées, et les équipes au sol sont lentes et exposées. Des drones pourraient surveiller le feu en continu, avec peu de risque et à faible coût. Mais savoir si cela améliore vraiment la lutte, et de combien par rapport au simple envoi de moyens supplémentaires, n'a rien d'évident, et on ne peut pas le tester sur de vrais incendies.", // src: EAB p.20, p.21
                "La question de l'équipe était donc : quel est l'effet de l'observation par drones, et du nombre et du type de moyens de lutte, sur l'efficacité de la lutte ? On y a répondu en simulation.", // src: EAB p.22, p.46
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
                "On a choisi COLOSSUS, une boîte à outils multi-agents dont le modèle de feu réagit au vent et au relief, comme meilleur compromis entre réalisme, souplesse pour les agents, facilité de mise en œuvre et simulation dynamique. Je l'ai enrichi d'une observation par drones et j'ai codé la logique de décision qui affecte les moyens en situation d'incertitude.", // src: R-NV, R-TT, EAB p.33, p.35
                "Le cas de référence est l'incendie de Perdiguera, en Espagne, en juillet 2019. Il a brûlé pendant trois jours sur 868,56 hectares.", // src: EAB p.41
                "Le plan croise 2 tactiques d'observation avec 81 configurations d'équipe : 3 tailles d'équipe pour chacun des 4 types de moyens (hélicoptères, avions amphibies, équipes au sol, bulldozers). Cela donne 162 alternatives. Chacune tourne sous 16 configurations de vent (4 vitesses × 4 directions), pour voir si un résultat tient quand la météo change. **162 × 16 = 2 592 simulations**. Pour chacune, on a relevé la surface brûlée, les coûts d'exploitation et d'acquisition, la durée de mission et les émissions de CO₂.", // src: EAB p.40-44, p.47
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
                "L'observation par drones **améliore la lutte contre le feu dans l'ensemble** : avec six drones, la surface brûlée moyenne baisse d'environ 26 % par rapport à zéro drone. Plus le feu est grand, plus elle devient nécessaire.", // src: EAB p.50 ; AE-final s.5
                "Intégrer des drones réduit toujours le coût d'exploitation.", // src: EAB p.51
                "La composition de l'équipe a un **fort effet sur la surface brûlée** : bien la choisir réduit les dégâts.", // src: EAB p.54
                "Les deux tactiques d'observation donnent des surfaces brûlées proches, quels que soient la direction du vent, sa force et la taille du feu.", // src: EAB p.52
                "La meilleure équipe n'est pas toujours la bonne, car elle peut coûter trop cher. Notre tableau de bord classe les équipes pour qu'un décideur puisse arbitrer entre surface brûlée et coût.", // src: EAB p.56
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
                "Le second challenge, sponsorisé par l'ONR, portait sur la navigation d'un bateau autonome sans GPS. J'ai dirigé le module ORB-SLAM, qui estime le mouvement du bateau à partir des images de caméra, au sein d'une pile ROS2. La perception LiDAR et caméra et la fusion de capteurs ferment la boucle. La pile a été validée en simulation sous Gazebo, et les résultats ont été présentés au même comité consultatif.", // src: R-NV, R-TT
              ],
            },
            {
              type: "diagram",
              id: "gc-onr-pipeline",
              caption:
                "De la caméra à la navigation : ORB-SLAM fournit une estimation d'état, qui alimente la navigation ROS2 sous Gazebo.",
            },
          ],
        },
        {
          title: "Limites et suite",
          blocks: [
            {
              type: "list",
              items: [
                "Les résultats sur les feux de forêt ont été présentés comme préliminaires, sur un seul incendie de référence.", // src: EAB p.41, p.49
                "Seules deux tactiques d'observation ont été testées, et elles donnent des résultats proches : la question de la meilleure tactique reste ouverte.", // src: EAB p.52
                "Les drones du modèle n'ont pas encore de limite de batterie. La suite prévue par l'équipe ajoute cette limite, d'autres tactiques, des opérations de nuit, d'autres reliefs, d'autres moyens et des feux à plusieurs foyers.", // src: EAB p.57
                "À part les 26 %, que les diapositives de l'équipe donnent en chiffre, les résultats viennent de graphiques : je les donne donc en mots.", // src: AE-final s.5
                "Pendant ces expériences, certains agents de lutte arrêtaient d'avancer pour des raisons qu'on ne voyait pas dans le code. Cette question est devenue mon projet AE 8900.", // src: AE-final s.5, s.6
                "Le travail sur la navigation a été validé en simulation (Gazebo).", // src: R-NV, R-TT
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
          "Des drones qui surveillent un feu améliorent-ils la lutte, et quel poids a la composition des équipes ? Un plan de 2 592 simulations de feux de forêt, et un module d'odométrie visuelle ORB-SLAM pour un bateau sans GPS.", // src: R-NV, R-TT
      },
    },
  ],

  also: {
    title: "Autres réalisations",
    items: [
      {
        title: "Bubblerob : localisation EKF/SLAM",
        text: "Un robot mobile sous ROS2. Un filtre de Kalman étendu fusionne odométrie, centrale inertielle et LiDAR en une seule estimation de la position du robot. Un front-end SLAM par recalage de scans construit la carte et repère quand le robot repasse par un endroit connu.", // src: R-TT
      },
      {
        title: "Prototype de la réglementation à la simulation",
        text: "Mon premier test de l'idée derrière Engineering Studio. Un LLM local lit une réglementation américaine de sécurité automobile (49 CFR 571.126), deux modèles SysML v2 sont générés et validés, PyChrono simule et du code rend les verdicts. Il a lu correctement **27 paramètres sur 27** et mené à bien 26 simulations sur 26.", // src: RESULTS §2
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
          "Encadrants : Pr Dimitri Mavris et Dr Michael Balchanos. Mes recherches portent sur l'usage de l'IA dans la conception et l'optimisation fondées sur les modèles (MBSE, MDAO).", // src: R-NV
          "Engineering Studio : j'ai construit, de bout en bout, un outil où un LLM propose des modifications de conception à partir d'un modèle SysML v2, l'ingénieur valide chacune, et du code vérifie les exigences, pour que chaque décision soit traçable.", // src: R-NV
          "AE 8900 : recherche individuelle sur la vérification des explications de code de simulation produites par une IA, en les exécutant face au code d'origine, appliquée à NASA DAIDALUS et ICAROUS.", // src: R-NV ; owner
          "Grand Challenges, en équipes de 5 : j'ai co-piloté le projet sur les feux de forêt (SAAB) et dirigé le module ORB-SLAM d'une pile de navigation sans GPS (ONR).", // src: R-NV, R-TT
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
          "Le contrôle de gestion ventilait à la main les coûts des transporteurs, 40 jours-homme par mois. J'ai automatisé ce travail avec des règles métier explicites d'abord, et du machine learning (scikit-learn) seulement pour les lignes que les règles ne résolvaient pas, parce que chaque imputation devait rester explicable.", // src: R-NV, R-TT ; AF-sout s.6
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
          "Automatisation en Python de l'analyse de conformité de systèmes de vol critiques (ATA22 pilote automatique, ATA27 commandes de vol), avec 40 % de temps de traitement manuel en moins.", // src: R-NV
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
      "J'ai choisi de commencer par l'informatique, à l'ENSEEIHT à Toulouse, avant de poursuivre en ingénierie aérospatiale à Georgia Tech. Il me semblait essentiel de comprendre et de maîtriser l'informatique avant de pouvoir en tirer pleinement parti dans les autres domaines de l'ingénierie. L'aérospatial m'a ensuite apporté l'autre chose que je cherchais, une approche systémique : comprendre comment les composants interagissent, de quoi ils dépendent, ce qui les contraint et comment l'ensemble fonctionne. J'ai pensé ces deux formations comme un seul parcours.",
      "Ce que je préfère, ce sont les problèmes pour lesquels les solutions existantes ne me satisfont pas, ou dont je ne connais pas encore la réponse. Je commence souvent par me demander pourquoi le problème existe, pour m'attaquer à sa cause et pas seulement à ses symptômes. Quand quelque chose marche, je veux comprendre pourquoi. Les problèmes qui me plaisent le plus sont ceux qui m'obligent à apprendre et à revoir ce que je croyais avoir compris.",
      "Je ne pars pas d'une technologie pour chercher ensuite un problème qui la justifie. Je pars du problème, puis je regarde quels outils peuvent vraiment aider. L'IA en fait souvent partie, parce qu'elle raccourcit le temps entre une idée et un résultat vérifié. J'apprends plus vite et je peux essayer plus de pistes. PilotEat était en partie une façon de voir jusqu'où ça peut aller.",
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
    text: "Je cherche un poste en développement logiciel, en aérospatial ou en R&D à partir de **février 2027**, et je peux travailler aux États-Unis sous OPT. Si vous travaillez sur un problème difficile, j'aimerais en discuter.", // src: R-NV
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
