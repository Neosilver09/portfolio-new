import type { Project } from "../../types";

/* piloteat, French. Legend of the `// src:` comments: see ../../en.ts (same keys). */
export const piloteat: Project = {
  slug: "piloteat",
  title: "PilotEat : commande et cuisine pour les restaurants indépendants",
  subtitle:
    "Une plateforme que j'ai fondée pour qu'un restaurant indépendant ait son propre site de commande, son écran cuisine, sa fidélité et son espace de gestion", // src: owner-3 ; PE-site
  kicker: "SaaS que j'ai fondé · en ligne sur piloteat.com",
  tagline:
    "Les chaînes de restaurants relient commande, cuisine et fidélité dans un même système, alors qu'un restaurant indépendant jongle le plus souvent entre des outils séparés. J'ai fondé PilotEat pour lui donner ce système relié, et je l'ai construit avec mon premier client à partir de la façon dont son service se déroule vraiment.", // src: owner-3 ; PE-site
  size: "medium",
  steps: [
    "Le client commande, sans compte…", // src: PE-site (Kitchen)
    "La cuisine accepte, le client suit en direct…", // src: PE-site (Kitchen) ; R-NV
    "Premier client : CA en hausse de plus de 60 % le premier mois", // src: owner-3
  ],
  cover: { kind: "media", media: { id: "pe-demo-fr" } },
  cardMetrics: [
    {
      value: "+60 %", // src: owner-3
      label: "Hausse de chiffre d'affaires observée par un premier restaurant client durant son premier mois sur PilotEat",
    },
  ],
  meta: {
    role: "Fondateur. Conception et mise en ligne de la plateforme", // src: owner-3 ; R-NV
    period: "En ligne",
    stack: ["Angular", "TypeScript", "Supabase", "PostgreSQL", "Docker"], // src: R-NV, R-SE
  },
  heroMedia: { id: "pe-demo-fr" },
  abstract:
    "Les restaurants indépendants ont rarement les outils connectés de commande, de cuisine et de fidélité que les chaînes font tourner. J'ai fondé PilotEat pour donner à chaque restaurant son propre site de commande avec les outils derrière, et j'ai travaillé directement avec mon premier client pour l'adapter à sa façon de travailler. Son chiffre d'affaires a augmenté de plus de 60 % durant son premier mois, et d'autres clients potentiels s'y intéressent désormais.", // src: owner-3
  summary: {
    problem:
      "Une chaîne relie commande, cuisine et fidélité. Un restaurant indépendant a le plus souvent des outils dispersés, si bien que les commandes, la cuisine et les habitués ne sont pas reliés.", // src: owner-3 ; PE-site
    built:
      "Une plateforme avec un site mobile de commande par restaurant, un écran cuisine, la fidélité et un espace de gestion, façonnée autour de la façon de travailler du premier restaurant.", // src: owner-3 ; R-NV ; PE-site
    result:
      "Mon premier client a vu son chiffre d'affaires augmenter de plus de 60 % durant son premier mois. C'est ce que le restaurant a observé, et je ne prétends pas que PilotEat seul en soit la cause.", // src: owner-3
    outlook:
      "Les promotions, les campagnes, les statistiques et les suggestions par IA sont des objectifs. Aucun n'est livré.", // src: PE-site (checked 2026-12-08)
  },
  keyMetrics: [
    {
      value: "+60 %", // src: owner-3
      label: "Hausse de chiffre d'affaires observée par un premier restaurant client durant son premier mois sur PilotEat",
      source: "Rapporté par le restaurant", // src: owner-3
    },
    {
      value: "740 + 85", // src: R-NV, R-SE
      label: "Tests unitaires et tests de bout en bout qui protègent le parcours de commande",
      source: "Suite de tests automatisés", // src: R-NV, R-SE
    },
  ],
  parts: [
    {
      title: "Comment fonctionne un restaurant indépendant",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "Une chaîne de restaurants relie ses systèmes. Une commande passée sur un téléphone sonne en cuisine, et les points de fidélité arrivent sur le compte du client. Un restaurant indépendant n'a généralement rien de tout cela de relié : une page vitrine, un outil de commande séparé, et des plateformes qui gardent la relation avec le client.", // src: owner-3 ; PE-site
            "Prenez un bistrot qui prend ses commandes par téléphone. Il ne sait pas qui revient, donc il ne peut ni récompenser un habitué ni remarquer qu'un client ne vient plus.", // src: PE-site (Loyalty)
            "C'est cet écart qui m'a poussé à fonder PilotEat : une plateforme pensée autour de ce dont les restaurants indépendants ont besoin au quotidien, pour que chacun ait son site et son identité avec les outils d'une chaîne.", // src: owner-3
          ],
        },
      ],
    },
    {
      title: "Travailler avec mon premier client",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "J'ai travaillé directement avec mon premier client, un restaurant. Je voulais comprendre les difficultés de son activité avant de décider quoi construire, et j'ai adapté la plateforme à la façon dont il mène son service.", // src: owner-3
            "La plateforme couvre aujourd'hui ce dont un service a besoin. Les clients commandent sur leur téléphone sans compte, paient au retrait et choisissent un créneau de retrait. L'écran cuisine sonne à chaque nouvelle commande, et l'équipe l'accepte et la marque prête en un geste, ce qui met à jour le suivi du client. Un plat épuisé quitte le menu en un geste. Des points à chaque commande montrent qui revient, et un espace de gestion sur téléphone ou ordinateur montre la journée, le menu, les commandes et les ventes. Le restaurant modifie lui-même ses plats, ses prix et ses horaires, et imprime des QR codes pour ses tables.", // src: owner-3 ; PE-site (Your site, Kitchen, Loyalty, Manager)
            "Durant le premier mois d'utilisation de PilotEat, le chiffre d'affaires du restaurant a augmenté de plus de 60 %. C'est ce que le restaurant a observé. D'autres facteurs ont pu jouer, donc je ne l'attribue pas à PilotEat seul. Je reçois maintenant de l'intérêt de la part d'autres clients potentiels.", // src: owner-3
          ],
        },
      ],
    },
    {
      title: "Comment j'ai utilisé l'IA pour le construire",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "J'ai utilisé l'IA pour apprendre plus vite et pour construire un produit complet. C'est une façon de travailler, et aucune fonction d'IA n'est livrée dans PilotEat. Je n'ai pas cherché de cas d'usage de l'IA à l'intérieur du produit.", // src: owner-3
            "J'ai d'abord déterminé ce dont le restaurant avait besoin, puis j'ai utilisé l'IA là où elle me faisait gagner du temps pour y arriver.", // src: owner-3 ; PE-site (checked 2026-12-08)
          ],
        },
      ],
    },
    {
      title: "Architecture et qualité",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "Chaque choix technique protège quelque chose dont le restaurant dépend. La pile est Angular et TypeScript pour le front, Supabase (PostgreSQL) pour le back et Docker pour l'environnement local.", // src: R-NV, R-SE
          ],
        },
        {
          type: "list",
          items: [
            "Une plateforme sert plusieurs restaurants, et la base de données elle-même garantit que chacun ne voit que ses propres données (multi-tenant, avec sécurité au niveau des lignes). Les commandes et les clients d'un restaurant restent les siens.", // src: R-SE
            "Trois rôles (cuisinier, gérant, propriétaire) et trois contextes de connexion : les clients, la cuisine avec un code PIN, et le personnel avec récupération de compte par PKCE. Un cuisinier peut utiliser l'écran cuisine sans accéder à l'espace de gestion.", // src: R-NV, R-SE
            "Un suivi des commandes en temps réel entre le téléphone du client et la cuisine, pour que la cuisine voie chaque commande dès son arrivée et que le client sache quand venir.", // src: R-NV
            "740 tests unitaires et 85 tests de bout en bout qui rejouent des parcours complets, de la commande à la cuisine. Un parcours de commande cassé pendant le service fait perdre des commandes, donc je le teste avant la mise en ligne.", // src: R-NV, R-SE
            "Des garde-fous dans la configuration des tests bloquent l'accès à la production et au réseau, pour qu'un test ne puisse pas toucher de vraies commandes.", // src: R-SE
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
            "La commande sans compte, avec des créneaux de retrait.", // src: PE-site
            "Un écran cuisine avec suivi des commandes en temps réel.", // src: R-NV ; PE-site
            "La fidélité et un espace de gestion.", // src: PE-site
            "Des rôles appliqués côté serveur.", // src: R-SE
          ],
          shown: [
            "Un premier client, un restaurant, dont le chiffre d'affaires a augmenté de plus de 60 % durant son premier mois.", // src: owner-3
            "740 tests unitaires et 85 tests de bout en bout.", // src: R-NV, R-SE
          ],
          next: [
            "Les promotions, les campagnes, les statistiques et les suggestions par IA.", // src: PE-site (goal)
            "D'autres restaurants.",
          ],
        },
        {
          type: "list",
          items: [
            "Le résultat vient d'un seul restaurant sur un seul mois. Je ne revendique rien à plus grande échelle.", // src: owner-3
            "Le nombre de tests montre ce qui est couvert, pas l'absence de bugs.", // src: R-NV
          ],
        },
        {
          type: "text",
          paragraphs: [
            "D'autres petits commerces indépendants, comme des boulangeries, des salons ou de petites boutiques, n'ont peut-être pas non plus les outils connectés de leurs grands concurrents. C'est une perspective : je n'ai construit et testé la plateforme que pour des restaurants.", // src: owner-2 (perspective)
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
    title: "PilotEat : commande et cuisine pour les restaurants indépendants | Anishan Sebanathan",
    description:
      "J'ai fondé PilotEat, un SaaS pour restaurants indépendants : commande, cuisine, fidélité. Le CA d'un client a gagné plus de 60 %.", // src: owner-3
  },
};
