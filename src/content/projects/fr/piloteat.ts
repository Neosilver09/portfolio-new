import type { Project } from "../../types";

/* piloteat, French. Legend of the `// src:` comments: see ../../en.ts (same keys). */
export const piloteat: Project = {
  slug: "piloteat",
  title: "PilotEat : un système connecté pour les restaurants indépendants",
  subtitle:
    "Chaque restaurant a son propre site de commande, avec derrière lui l'écran cuisine, la fidélité et l'espace de gestion", // src: PE-site ; R-NV
  kicker: "Projet full-stack · en ligne sur piloteat.com",
  tagline:
    "Les chaînes de restaurants font tourner commandes, cuisine, relation client et fidélité comme un seul système connecté, qu'un restaurant indépendant a rarement les moyens de construire. PilotEat donne à chacun son propre site de commande avec ce système derrière, et un restaurant l'utilise aujourd'hui.", // src: R-NV ; PE-site ; owner-2
  size: "medium",
  steps: ["Prise de la commande…", "Appel en cuisine…", "Commande prête, client prévenu"], // src: PE-site (/demo)
  cover: { kind: "media", media: { id: "pe-demo-fr" } },
  cardMetrics: [
    {
      value: "1", // src: R-NV (a live restaurant) ; PE-site
      label: "Restaurant qui utilise la plateforme aujourd'hui, sur piloteat.com",
    },
    {
      value: "825", // src: R-NV (740 + 85)
      label: "Tests automatisés de la plateforme : 740 unitaires et 85 de bout en bout",
    },
  ],
  meta: {
    role: "Conception et mise en ligne de toute la plateforme", // src: R-NV
    period: "En ligne",
    stack: ["Angular", "TypeScript", "Supabase", "PostgreSQL", "Docker"], // src: R-NV, R-SE
  },
  heroMedia: { id: "pe-demo-fr" },
  abstract:
    "Les grandes chaînes de restaurants ont des systèmes connectés pour les commandes, la cuisine, la relation client et la fidélité. Un restaurant indépendant a le plus souvent une page vitrine, un outil de commande à part et des plateformes qui gardent la relation avec le client. J'ai construit PilotEat pour donner à chaque restaurant son propre site avec tout le système derrière, et j'ai utilisé l'IA en route pour apprendre et construire plus vite.", // src: R-NV ; PE-site ; owner-2
  summary: {
    problem:
      "Les restaurants indépendants n'ont que rarement les outils connectés de commande, de cuisine et de fidélité que les chaînes utilisent, si bien que les clients commandent ailleurs et que le restaurant ne sait plus qui revient.", // src: PE-site ; owner-2
    built:
      "Une plateforme avec un site mobile de commande par restaurant, un écran cuisine, la fidélité et un espace de gestion, avec des droits d'accès appliqués côté serveur.", // src: R-NV ; R-SE ; PE-site
    result:
      "Elle est en ligne sur piloteat.com et un restaurant l'utilise. 740 tests unitaires et 85 tests de bout en bout couvrent le code.", // src: R-NV
    outlook:
      "Les promotions, les campagnes, les statistiques, les suggestions par IA et d'autres restaurants sont des objectifs. Aucun n'est livré.", // src: PE-site (checked 2026-12-08)
  },
  keyMetrics: [
    {
      value: "1", // src: R-NV (a live restaurant)
      label: "Restaurant qui utilise la plateforme aujourd'hui",
      source: "piloteat.com", // src: PE-site
    },
    {
      value: "740 + 85", // src: R-NV, R-SE
      label: "Tests unitaires et tests de bout en bout de la plateforme",
      source: "Suite de tests automatisés", // src: R-NV, R-SE
    },
  ],
  parts: [
    {
      title: "Le problème",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "Une chaîne de restaurants fait tourner commandes, cuisine, relation client et fidélité comme un seul système connecté : une commande passée sur un téléphone sonne en cuisine, et les points arrivent sur le compte du client. Les restaurants indépendants en disposent rarement. Ils se retrouvent avec une page vitrine, un outil de commande séparé, et des plateformes qui gardent la relation avec le client.", // src: PE-site ; owner-2
            "Prenez un bistrot qui prend ses commandes par téléphone. Il ne sait pas qui revient, donc il ne peut ni récompenser un habitué ni remarquer qu'un client ne vient plus.", // src: PE-site (Loyalty)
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
            "L'idée est qu'un restaurant garde son site et son identité tout en recevant les outils d'une chaîne. Chaque choix répond à un besoin.", // src: PE-site
          ],
        },
        {
          type: "list",
          items: [
            "Une plateforme pour plusieurs restaurants, chacun ne voyant que ses propres données, ce que la base de données elle-même impose (multi-tenant, avec sécurité au niveau des lignes).", // src: R-SE
            "Des rôles appliqués côté serveur (cuisinier, gérant, propriétaire) et des connexions séparées pour les clients, la cuisine et le personnel, pour que chacun n'atteigne que ce que son rôle permet.", // src: R-NV, R-SE
            "Une commande sans compte client, pour qu'un client puisse commander sans s'inscrire d'abord.", // src: PE-site (Kitchen)
            "Un suivi des commandes en temps réel entre le téléphone du client et la cuisine, parce que c'est en cuisine qu'une commande réussit ou se perd.", // src: R-NV
            "Une large suite de tests automatisés, parce qu'un parcours de commande cassé pendant le service fait perdre des commandes.", // src: R-SE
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
            "Un site mobile par restaurant, avec des plats, des prix et des horaires qu'il modifie lui-même, et des QR codes imprimables.", // src: PE-site (Your site)
            "La commande sans compte client, le paiement au retrait et des créneaux de retrait. Le paiement par carte via Stripe et la réservation de tables sont dans l'offre Premium.", // src: PE-site (Kitchen)
            "Un écran cuisine : les nouvelles commandes sonnent, l'équipe les accepte et les marque prêtes en un geste (ce qui met à jour le suivi du client), et un plat épuisé quitte le menu en un geste.", // src: PE-site (Kitchen)
            "La fidélité : des points à chaque commande, des récompenses comme un plat offert, et une vue de ceux qui reviennent et de ceux qui ne viennent plus.", // src: PE-site (Loyalty)
            "Un espace de gestion sur téléphone ou ordinateur : vue du jour, menu, QR codes, commandes, clients, fidélité et ventes.", // src: PE-site (Manager)
          ],
        },
        {
          type: "text",
          paragraphs: [
            "Sous le capot : un front Angular et TypeScript, un back Supabase (PostgreSQL avec sécurité au niveau des lignes), Docker pour l'environnement local, et trois rôles en hiérarchie stricte avec trois contextes de connexion (clients, cuisine avec un code PIN, personnel avec récupération de compte par PKCE). J'ai conçu l'architecture ainsi que la stratégie de tests et de migration.", // src: R-NV, R-SE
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
            "J'ai utilisé l'IA tout au long de la construction pour apprendre plus vite et écrire du code plus vite, en partie pour voir jusqu'où elle pouvait mener une seule personne vers un produit complet qui répond à un vrai besoin. Cela décrit ma façon de travailler. C'est distinct du produit : aucune fonction d'IA n'est livrée dans PilotEat aujourd'hui, et les suggestions par IA parmi les objectifs n'en sont encore qu'au stade d'objectif.", // src: owner-2 ; PE-site (checked 2026-12-08)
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
            "Le test, c'est un vrai restaurant. La plateforme est en ligne et un restaurant l'utilise. La démo publique déroule quatre étapes : le client commande sur un téléphone, la cuisine accepte sur une tablette, marque la commande prête et la remet.", // src: R-NV ; PE-site (/demo)
            "Côté code, **740 tests unitaires et 85 tests de bout en bout** rejouent des parcours complets, de la commande à la cuisine. Des garde-fous dans la configuration des tests bloquent l'accès à la production et au réseau, si bien qu'aucun test ne touche de vraies données.", // src: R-NV, R-SE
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
            "Un site mobile par restaurant avec des QR codes.", // src: PE-site
            "La commande avec des créneaux de retrait.", // src: PE-site
            "Un écran cuisine avec suivi en temps réel.", // src: R-NV ; PE-site
            "La fidélité et un espace de gestion.", // src: PE-site
            "Des rôles appliqués côté serveur.", // src: R-SE
          ],
          shown: [
            "Un restaurant en ligne sur piloteat.com.", // src: R-NV ; PE-site
            "740 tests unitaires et 85 tests de bout en bout.", // src: R-NV, R-SE
          ],
          next: [
            "Les promotions.", // src: PE-site (goal)
            "Les campagnes.", // src: PE-site (goal)
            "Les statistiques.", // src: PE-site (goal)
            "Les suggestions par IA.", // src: PE-site (goal)
            "D'autres restaurants.",
          ],
        },
        {
          type: "list",
          items: [
            "Un restaurant l'utilise, et je ne revendique rien à plus grande échelle. Je n'ai pas de chiffres de commandes ou de clients à montrer.",
            "Le nombre de tests montre ce qui est couvert, pas l'absence de bugs.", // src: R-NV
            "Les promotions, les campagnes, les statistiques et les suggestions par IA ne figurent pas sur les pages publiques, donc je n'en donne ni détails ni chiffres.", // src: PE-site (checked 2026-12-08)
          ],
        },
        {
          type: "text",
          paragraphs: [
            "Le même manque existe pour d'autres petits commerces indépendants, comme des boulangeries, des salons ou de petites boutiques, qui n'ont pas non plus les outils connectés de leurs grands concurrents. C'est une perspective : je n'ai construit et testé la plateforme que pour des restaurants.", // src: owner-2 (perspective)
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
    title: "PilotEat : un système connecté pour les restaurants indépendants | Anishan Sebanathan",
    description:
      "PilotEat donne à chaque restaurant indépendant son propre site de commande, avec écran cuisine, fidélité et espace de gestion. En ligne sur piloteat.com, 825 tests automatisés.", // src: R-NV (740 + 85) ; PE-site
  },
};
