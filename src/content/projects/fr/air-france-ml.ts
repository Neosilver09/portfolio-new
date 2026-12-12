import type { Project } from "../../types";

/* air-france-ml, French. Legend of the `// src:` comments: see ../../en.ts (same keys). */
export const airFranceMl: Project = {
  slug: "air-france-ml",
  title: "Air France Industries : automatiser une décision mensuelle de gestion",
  subtitle:
    "Répartir les coûts de transport entre business units à partir des fichiers de dix transporteurs, avec chaque ligne explicable", // src: AF-report p.7, p.8 ; AF-sout s.4
  kicker: "Industrie · Air France Industries, Paris",
  tagline:
    "Chaque mois, les contrôleurs de gestion d'Air France Industries passaient 40 jours-homme à imputer à la main les coûts de transport à partir des fichiers de dix transporteurs. Des règles lisibles tranchent désormais la plupart des lignes et deux modèles appris traitent le reste, donc chaque imputation reste explicable et le travail prend **moins de 3 heures**.", // src: R-NV, R-TT ; AF-sout s.4, s.10
  size: "medium",
  steps: [
    "Lecture des fichiers de dix transporteurs…",
    "Règles d'abord, modèles appris pour les lignes ouvertes…",
    "40 jours-homme → moins de 3 h par mois",
  ], // src: R-NV, R-TT
  cover: { kind: "chart", id: "af-before-after" },
  cardMetrics: [
    {
      value: "40 jours → 3 h", // src: R-NV, R-TT
      label: "Travail mensuel d'imputation des coûts de transport à partir des fichiers de dix transporteurs",
      source: "40 jours-homme par mois → moins de 3 heures", // src: R-NV, R-TT
    },
    {
      value: "100 k€", // src: R-NV, R-TT ; AF-report p.61 ; owner (confirmé comme économisé)
      label: "économisés dès le premier déploiement",
      source: "Premier déploiement", // src: R-NV, AF-report p.61 ; owner
    },
  ],
  meta: {
    role: "Stagiaire data scientist et ingénieur. Travail construit sur le notebook de mon tuteur pour deux transporteurs : pipeline pour dix transporteurs, règles, deux modèles et application.", // src: R-NV, R-TT ; AF-report p.13, p.32
    period: "Mai 2025 – déc. 2025", // src: R-NV
    team: "Seul stagiaire sur la réalisation ; le notebook du tuteur et la connaissance métier des contrôleurs existaient avant", // src: AF-report p.7, p.13
    stack: ["Python", "scikit-learn", "pandas", "Streamlit"], // src: R-NV, R-TT
  },
  abstract:
    "Chaque mois, les contrôleurs de gestion d'Air France Industries décidaient à la main quelle business unit paie chaque coût de transport, à partir des fichiers de dix transporteurs. J'ai écrit des règles explicites pour les lignes qu'elles tranchent et entraîné deux modèles pour celles qu'elles laissent ouvertes, afin que chaque imputation reste explicable devant un auditeur. Leur travail mensuel est passé de 40 jours-homme à moins de 3 heures, et le premier déploiement a fait économiser environ **100 k€**.", // src: AF-report p.7, p.8, p.61 ; AF-sout s.4, s.6 ; R-NV, R-TT ; owner
  summary: {
    problem:
      "Les contrôleurs passaient 40 jours-homme par mois à décider à la main quelle business unit paie chaque coût, à partir des fichiers de dix transporteurs en dix formats et de règles que personne n'avait écrites, et l'audit exige que chaque décision soit expliquée.", // src: AF-sout s.4, s.5, s.6 ; R-NV, R-TT
    built:
      "Un pipeline qui lit les dix formats, des règles explicites pour la plupart des lignes, deux modèles appris pour les seules lignes que les règles laissent ouvertes, et une application locale que les contrôleurs utilisent eux-mêmes.", // src: AF-sout s.8-s.14
    result:
      "Les règles tranchent environ 80 % des lignes, les modèles obtiennent un F1 de 0,99 et 0,88 sur des données mises de côté, et le travail mensuel est passé de 40 jours-homme à moins de 3 heures.", // src: AF-sout s.10 ; AF-report p.57 ; R-NV, R-TT
    outlook:
      "Le même principe, des règles d'abord, pourrait servir à d'autres décisions récurrentes de gestion qui exigent une piste d'audit, comme le rapprochement de factures fournisseurs ou la répartition de sinistres. Je ne l'ai testé sur aucune d'elles.", // src: AF-report p.64 (extension = perspective)
  },
  keyMetrics: [
    {
      value: "40 jours → 3 h", // src: R-NV, R-TT
      label: "Effort manuel par mois pour les dix transporteurs",
      source: "Avant : environ 4 jours par transporteur × 10 transporteurs", // src: AF-sout s.4 ; AF-report p.61
    },
    {
      value: "100 k€", // src: R-NV, R-TT ; AF-report p.61 ; owner
      label: "économisés dès le premier déploiement",
      source: "Droits et taxes anormaux repérés par l'outil", // src: AF-report p.61, p.64 ; owner
    },
    {
      value: "0,99 / 0,88", // src: R-TT ; AF-report p.57
      label: "F1 des deux modèles, sur la cible principale et sur la plus difficile",
      source: "20 % mis de côté de plus de 350 000 lignes d'historique", // src: R-TT ; AF-report p.33, p.35, p.57
    },
  ],
  parts: [
    {
      title: "Le problème",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "Chaque mois, dix transporteurs envoient à Air France Industries un fichier Excel de plusieurs dizaines de milliers de lignes, chacun avec sa propre mise en page. Une équipe de contrôleurs de gestion les parcourt et décide quelle business unit paie chaque coût. Cela prend environ 4 jours par transporteur, soit 40 jours-homme par mois, et une grande partie de la logique vit dans les habitudes des contrôleurs. Un audit exige pourtant que chaque décision soit expliquée.", // src: AF-report p.7, p.10, p.11, p.61 ; AF-sout s.4, s.6 ; R-NV, R-TT
            "Les deux automatisations évidentes ont chacune leur limite. Un code à règles fixes casse à chaque cas imprévu, et un modèle appris seul est une boîte noire difficile à défendre face à un auditeur. Imaginez une facture commune à dix magasins, chacun avec son ticket, qu'on répartit ligne par ligne avec des règles que personne n'a écrites. Beaucoup d'entreprises ont ce genre de travail : transformer chaque mois les relevés hétérogènes de leurs partenaires en décision de gestion.", // src: AF-report p.8, p.11 ; AF-sout s.5, s.6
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
            "Je suis parti de la façon dont les contrôleurs décident, et pour chaque partie du travail je me suis demandé quel outil la fait le mieux. Pour l'essentiel, c'est du code simple.", // src: AF-report p.11
          ],
        },
        {
          type: "diagram",
          id: "af-pipeline",
          caption:
            "Les règles métier d'abord, deux modèles appris pour les lignes restantes, un tableau de bord pour les résultats.",
        },
        {
          type: "list",
          items: [
            "Un seul pipeline lit les dix formats et les ramène à une table commune, pour que le reste du travail ne soit fait qu'une fois.", // src: AF-sout s.9
            "Les règles métier explicites passent en premier. Une règle est exacte, lisible et auditable, et environ 80 % des lignes sont de ce type, donc elles n'ont besoin d'aucun apprentissage.", // src: AF-report p.8, p.20 ; AF-sout s.10, s.11
            "Les règles marquent les autres lignes « indéterminées » au lieu de deviner. Ce sont les lignes avec une colonne absente, un format incorrect ou un cas nouveau, et seulement pour elles deux modèles appris (des forêts aléatoires) prédisent à partir des décisions passées.", // src: AF-report p.20, p.21 ; AF-sout s.10, s.11
            "Chaque ligne vient d'une règle ou d'une prédiction, et on voit laquelle, donc chaque imputation reste explicable. C'est la raison pour laquelle le modèle est limité au reste.", // src: AF-sout s.6
            "L'application tourne en local, sur les postes des contrôleurs, car le service ne pouvait utiliser ni le cloud ni un serveur, et son interface est simple parce que les utilisateurs sont des contrôleurs qui n'écrivent pas de code.", // src: AF-report p.12, p.18, p.26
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
            "J'étais le seul stagiaire sur cette réalisation. Avant mon arrivée, mon tuteur avait commencé un notebook Jupyter qui couvrait deux transporteurs avec des règles codées à la main, et les contrôleurs apportaient la connaissance métier. Je suis parti de ce notebook, et ce qui suit est mon travail.", // src: AF-report p.7, p.13, p.32
          ],
        },
        {
          type: "list",
          items: [
            "Un pipeline Python modulaire pour les dix transporteurs, avec une configuration par transporteur, une détection automatique des colonnes, et le nettoyage des dates, des montants et des devises avec des contrôles de cohérence.", // src: AF-report p.17-20, p.32 ; AF-sout s.9
            "Les règles qui tranchent environ 80 % des lignes et marquent les autres « indéterminées » au lieu de deviner.", // src: AF-sout s.10
            "Deux classifieurs forêts aléatoires (scikit-learn), un par cible, appliqués aux seules lignes indéterminées. Ils s'entraînent sur plus de 350 000 lignes d'historique couvrant plus de 87 M€ d'opérations, avec une séparation 80/20 stratifiée.", // src: R-NV, R-TT ; AF-report p.24, p.33, p.35, p.57
            "Une application Streamlit à trois onglets (traitement par transporteur, fusion multi-transporteurs, tableau de bord), livrée avec son propre Python pour fonctionner sans installation.", // src: AF-report p.26, p.36, p.61-62 ; AF-sout s.14
          ],
        },
        {
          type: "text",
          paragraphs: [
            "J'ai retenu les forêts aléatoires d'après une comparaison des options dans la littérature et la documentation (tolérance au bruit, relations non linéaires, importance des variables lisible), sans expériences entre familles de modèles. L'importance des variables permet aux contrôleurs de vérifier que le modèle s'appuie sur les colonnes qu'ils utilisent eux-mêmes. Mes propres expériences ont porté sur trois versions de l'approche par forêts aléatoires, qui ont fait passer le F1 global de 0,77 à 0,84 puis 0,89.", // src: AF-report p.21, p.22, p.59, p.68-71
          ],
        },
      ],
    },
    {
      title: "Le test",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "Pour tester l'approche, je l'ai appliquée aux vrais fichiers mensuels. J'ai mesuré le F1 sur les 20 % d'historique mis de côté, vérifié que les modèles s'appuient sur des variables qui ont un sens métier, et comparé les résultats à des imputations que les contrôleurs avaient déjà validées.", // src: R-TT ; AF-report p.35, p.57, p.61 ; AF-sout s.13
          ],
        },
        {
          type: "chart",
          id: "af-before-after",
          caption:
            "Effort manuel par mois : 40 jours-homme avant, moins de 3 heures après.", // src: R-NV, R-TT
        },
        {
          type: "text",
          paragraphs: [
            "Sur 18 mois de données, soit environ 90 M€ de coûts imputés, l'outil tourne sur tous les transporteurs et les contrôleurs l'utilisent seuls. Pour eux, l'imputation du mois se compte en heures. Lors du premier déploiement, il a signalé des droits et taxes anormaux payés à un fournisseur, et environ **100 k€ ont été économisés**. Un fichier de référence d'environ 49 000 lignes, six mois d'un transporteur, passe en 450 secondes environ, dont plus de la moitié à lire et écrire l'Excel.", // src: AF-report p.59-61, p.64 ; AF-sout s.17 ; owner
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
            "Le pipeline pour dix transporteurs, configuré par transporteur.", // src: AF-report p.32
            "Des règles pour environ 80 % des lignes, et deux modèles pour le reste.", // src: AF-sout s.10 ; AF-report p.24
            "Une application locale que les contrôleurs utilisent eux-mêmes.", // src: AF-report p.61-62
          ],
          shown: [
            "Un F1 de 0,99 et 0,88 sur des données d'historique mises de côté.", // src: R-TT ; AF-report p.57
            "De 40 jours-homme par mois à moins de 3 heures.", // src: R-NV, R-TT
            "Environ 100 k€ économisés lors du premier déploiement.", // src: R-NV, R-TT ; owner
          ],
          next: [
            "Le réentraînement depuis l'interface.", // src: AF-sout s.16
            "Un score de qualité des fichiers entrants.", // src: AF-sout s.16
            "Un déploiement sur un serveur interne.", // src: AF-report p.64
            "D'autres décisions de gestion avec piste d'audit, en perspective seulement.",
          ],
        },
        {
          type: "list",
          items: [
            "Les scores F1 viennent d'une séparation aléatoire de l'historique, pas d'une comparaison en conditions réelles. La cible la plus difficile compte beaucoup de classes rares, et ses erreurs touchent des coûts qui sont imputés à la main dans SAP.", // src: R-TT ; AF-report p.35, p.57, p.58
            "Les modèles dépendent de la qualité des imputations passées et des fichiers sources.", // src: AF-sout s.16 ; AF-report p.64
            "Les 100 k€ ont été économisés une fois, lors du premier déploiement, et ne sont pas un chiffre annuel.", // src: AF-report p.61 ; R-TT ; owner
          ],
        },
        {
          type: "text",
          paragraphs: [
            "Le principe est de régler par des règles explicites ce qui peut l'être et de n'utiliser un modèle que là où les règles s'arrêtent. Il pourrait convenir à d'autres décisions récurrentes de gestion qui exigent une piste d'audit, comme le rapprochement de factures fournisseurs et de commandes ou la répartition de sinistres d'assurance. Ce sont des perspectives, je n'ai pas essayé l'approche sur ces cas.", // src: AF-report p.64 (perspective)
          ],
        },
      ],
    },
  ],
  links: [],
  seo: {
    title: "Air France Industries : automatiser une décision mensuelle de gestion | Anishan Sebanathan",
    description:
      "Des contrôleurs passaient 40 jours-homme par mois à imputer des coûts de transport à la main. Des règles d'abord, deux modèles appris pour le reste : moins de 3 heures.", // src: R-NV, R-TT
  },
};
