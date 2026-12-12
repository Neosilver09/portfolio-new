import type { Project } from "../../types";

/* piloteat, English. Legend of the `// src:` comments: see ../../en.ts. */
export const piloteat: Project = {
  slug: "piloteat",
  title: "PilotEat: a connected system for independent restaurants",
  subtitle:
    "Each restaurant gets its own ordering site, with the kitchen screen, loyalty and back office behind it", // src: PE-site; R-NV
  kicker: "Full-stack project · live at piloteat.com",
  tagline:
    "Restaurant chains run orders, the kitchen, customer relations and loyalty as one connected system, which an independent restaurant rarely has the means to build. PilotEat gives each one its own ordering site with that system behind it, and one restaurant uses it today.", // src: R-NV; PE-site; owner-2
  size: "medium",
  steps: ["Taking the order…", "Ringing the kitchen…", "Order ready, customer notified"], // src: PE-site (/en/demo)
  cover: { kind: "media", media: { id: "pe-demo-en" } },
  cardMetrics: [
    {
      value: "1", // src: R-NV (a live restaurant); PE-site
      label: "Restaurant using the platform today, at piloteat.com",
    },
    {
      value: "825", // src: R-NV (740 + 85)
      label: "Automated tests on the platform: 740 unit and 85 end-to-end",
    },
  ],
  meta: {
    role: "Designed and shipped the full platform", // src: R-NV
    period: "Live now",
    stack: ["Angular", "TypeScript", "Supabase", "PostgreSQL", "Docker"], // src: R-NV, R-SE
  },
  heroMedia: { id: "pe-demo-en" },
  abstract:
    "Large restaurant chains have connected systems for orders, the kitchen, customer relations and loyalty. An independent restaurant usually has a showcase page, a separate ordering tool and marketplaces that own the customer relationship. I built PilotEat to give each restaurant its own site with the whole system behind it, and I used AI along the way to learn and build faster.", // src: R-NV; PE-site; owner-2
  summary: {
    problem:
      "Independent restaurants rarely have the connected ordering, kitchen and loyalty tools that chains run, so customers order elsewhere and the restaurant loses track of who comes back.", // src: PE-site; owner-2
    built:
      "One platform with a mobile ordering site per restaurant, a kitchen screen, loyalty and a back office, with access rules enforced on the server.", // src: R-NV; R-SE; PE-site
    result:
      "It is live at piloteat.com and one restaurant uses it. 740 unit tests and 85 end-to-end tests cover the code.", // src: R-NV
    outlook:
      "Promotions, campaigns, analytics, AI suggestions and more restaurants are goals. None of them is shipped.", // src: PE-site (checked 2026-12-08)
  },
  keyMetrics: [
    {
      value: "1", // src: R-NV (a live restaurant)
      label: "Restaurant using the platform today",
      source: "piloteat.com", // src: PE-site
    },
    {
      value: "740 + 85", // src: R-NV, R-SE
      label: "Unit tests and end-to-end tests of the platform",
      source: "Automated test suite", // src: R-NV, R-SE
    },
  ],
  parts: [
    {
      title: "The problem",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "A restaurant chain runs orders, the kitchen, customer relations and loyalty as one connected system: an order placed on a phone rings in the kitchen, and the points go to the customer's account. Independent restaurants rarely have that. They end up with a showcase page, a separate ordering tool, and marketplaces that own the customer relationship.", // src: PE-site; owner-2
            "Take a bistro that takes orders by phone. It has no record of who comes back, so it cannot reward a regular or notice that one has stopped coming.", // src: PE-site (Loyalty)
          ],
        },
      ],
    },
    {
      title: "The approach",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "The idea is that a restaurant keeps its own site and its own identity and still gets a chain's tools. Each choice answers one need.", // src: PE-site
          ],
        },
        {
          type: "list",
          items: [
            "One platform for many restaurants, each seeing only its own data, enforced by the database itself (multi-tenant, with row-level security).", // src: R-SE
            "Server-enforced roles (cook, manager, owner) and separate sign-in for customers, the kitchen and staff, so each person reaches only what their role allows.", // src: R-NV, R-SE
            "Ordering with no customer account, so a customer can order without signing up first.", // src: PE-site (Kitchen)
            "Real-time order tracking between the customer's phone and the kitchen, because the kitchen is where an order succeeds or is lost.", // src: R-NV
            "A large automated test suite, because a broken order flow during service means lost orders.", // src: R-SE
          ],
        },
      ],
    },
    {
      title: "What I built",
      blocks: [
        {
          type: "list",
          items: [
            "A mobile site per restaurant, with dishes, prices and hours it edits itself, and printable QR codes.", // src: PE-site (Your site)
            "Ordering with no customer account, payment on collection and collection time slots. Card payment through Stripe and table reservations come with the Premium plan.", // src: PE-site (Kitchen)
            "A kitchen screen: new orders ring, staff accept them and mark them ready in one tap (updating the customer's tracking), and a sold-out dish leaves the menu in one tap.", // src: PE-site (Kitchen)
            "Loyalty: points on every order, rewards such as a free dish, and a view of who comes back and who has stopped.", // src: PE-site (Loyalty)
            "A back office on phone or computer: daily overview, menu, QR codes, orders, customers, loyalty and sales.", // src: PE-site (Manager)
          ],
        },
        {
          type: "text",
          paragraphs: [
            "Under the hood: an Angular and TypeScript front end, a Supabase backend (PostgreSQL with row-level security), Docker for the local environment, and three roles in a strict hierarchy with three sign-in contexts (customers, the kitchen with a PIN, staff with PKCE-based account recovery). I designed the architecture and the testing and migration strategy.", // src: R-NV, R-SE
          ],
        },
      ],
    },
    {
      title: "How AI helped me build it",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "I used AI throughout the build to learn faster and to write code faster, partly to find out how far it could take one person toward a complete product that answers a real need. That describes how I worked. It is separate from the product: no AI feature ships in PilotEat today, and the AI suggestions among the goals are still only goals.", // src: owner-2; PE-site (checked 2026-12-08)
          ],
        },
      ],
    },
    {
      title: "Testing it",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "The test is a real restaurant. The platform is live and one restaurant uses it. The public demo walks through four steps: the customer orders on a phone, the kitchen accepts on a tablet, marks the order ready and hands it over.", // src: R-NV; PE-site (/en/demo)
            "On the code side, **740 unit tests and 85 end-to-end tests** run whole journeys from order to kitchen. Guardrails in the test setup block production and network access, so no test touches real data.", // src: R-NV, R-SE
          ],
        },
      ],
    },
    {
      title: "Where it stands",
      blocks: [
        {
          type: "scope",
          built: [
            "A mobile site per restaurant with QR codes.", // src: PE-site
            "Ordering with collection time slots.", // src: PE-site
            "A kitchen screen with real-time tracking.", // src: R-NV; PE-site
            "Loyalty and a back office.", // src: PE-site
            "Server-enforced roles.", // src: R-SE
          ],
          shown: [
            "One restaurant live at piloteat.com.", // src: R-NV; PE-site
            "740 unit tests and 85 end-to-end tests.", // src: R-NV, R-SE
          ],
          next: [
            "Promotions.", // src: PE-site (goal)
            "Campaigns.", // src: PE-site (goal)
            "Analytics.", // src: PE-site (goal)
            "AI suggestions.", // src: PE-site (goal)
            "More restaurants.",
          ],
        },
        {
          type: "list",
          items: [
            "One restaurant uses it, and I make no claim at larger scale. I have no figures on orders or customers to show.",
            "The test counts show what is covered, not that there are no bugs.", // src: R-NV
            "Promotions, campaigns, analytics and AI suggestions are not on the public pages, so I give no details or numbers for them.", // src: PE-site (checked 2026-12-08)
          ],
        },
        {
          type: "text",
          paragraphs: [
            "The same gap exists for other small independent businesses, such as bakeries, salons or small shops, which also lack the connected tools their larger competitors have. That is a perspective. I have built and tested the platform only for restaurants.", // src: owner-2 (perspective)
          ],
        },
      ],
    },
  ],
  links: [
    { label: "Try the live demo", href: "https://www.piloteat.com/en/demo" },
    { label: "Visit piloteat.com", href: "https://piloteat.com" },
  ],
  seo: {
    title: "PilotEat: a connected system for independent restaurants | Anishan Sebanathan",
    description:
      "PilotEat gives each independent restaurant its own ordering site with a kitchen screen, loyalty and a back office behind it. Live at piloteat.com, 825 automated tests.", // src: R-NV (740 + 85); PE-site
  },
};
