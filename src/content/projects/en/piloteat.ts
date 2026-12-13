import type { Project } from "../../types";

/* piloteat, English. Legend of the `// src:` comments: see ../../en.ts. */
export const piloteat: Project = {
  slug: "piloteat",
  title: "PilotEat: ordering and kitchen tools for independent restaurants",
  subtitle:
    "A platform I founded so an independent restaurant has its own ordering site, kitchen screen, loyalty and back office", // src: owner-3; PE-site
  kicker: "SaaS I founded · live at piloteat.com",
  tagline:
    "Restaurant chains connect ordering, the kitchen and loyalty in one system, while an independent restaurant usually juggles separate tools. I founded PilotEat to give independents that connected system, and I built it with my first customer around how their service actually runs.", // src: owner-3; PE-site
  size: "medium",
  steps: [
    "Customer orders, no account needed…", // src: PE-site (Kitchen)
    "Kitchen accepts, customer follows live…", // src: PE-site (Kitchen); R-NV
    "First customer: revenue up 60%+ in month one", // src: owner-3
  ],
  cover: { kind: "media", media: { id: "pe-demo-en" } },
  cardMetrics: [
    {
      value: "+60%", // src: owner-3
      label: "Revenue rise a first customer restaurant observed in its first month on PilotEat",
    },
  ],
  meta: {
    role: "Founder. Designed and shipped the platform", // src: owner-3; R-NV
    period: "Live now",
    stack: ["Angular", "TypeScript", "Supabase", "PostgreSQL", "Docker"], // src: R-NV, R-SE
  },
  heroMedia: { id: "pe-demo-en" },
  abstract:
    "Independent restaurants rarely have the connected ordering, kitchen and loyalty tools that chains run. I founded PilotEat to give each restaurant its own ordering site with the tools behind it, and I worked directly with my first customer to fit it to how they work. They saw their revenue rise by more than 60% in their first month, and other potential customers are now showing interest.", // src: owner-3
  summary: {
    problem:
      "A chain connects ordering, the kitchen and loyalty. An independent restaurant usually has scattered tools, so orders, the kitchen and regulars are not linked.", // src: owner-3; PE-site
    built:
      "A platform with a mobile ordering site for each restaurant, a kitchen screen, loyalty and a back office, shaped around the first restaurant's way of working.", // src: owner-3; R-NV; PE-site
    result:
      "My first customer saw revenue rise by more than 60% in their first month. This is what the restaurant observed, and I do not claim PilotEat alone caused it.", // src: owner-3
    outlook:
      "Promotions, campaigns, analytics and AI suggestions are goals. None of them is shipped.", // src: PE-site (checked 2026-12-08)
  },
  keyMetrics: [
    {
      value: "+60%", // src: owner-3
      label: "Revenue rise a first customer restaurant observed in its first month on PilotEat",
      source: "Reported by the restaurant", // src: owner-3
    },
    {
      value: "740 + 85", // src: R-NV, R-SE
      label: "Unit tests and end-to-end tests that protect the order flow",
      source: "Automated test suite", // src: R-NV, R-SE
    },
  ],
  parts: [
    {
      title: "How an independent restaurant works",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "A restaurant chain connects its systems. An order placed on a phone rings in the kitchen, and the loyalty points go to the customer's account. An independent restaurant usually has none of that linked: a showcase page, a separate ordering tool, and marketplaces that own the customer relationship.", // src: owner-3; PE-site
            "Take a bistro that takes orders by phone. It has no record of who comes back, so it cannot reward a regular or notice that one has stopped coming.", // src: PE-site (Loyalty)
            "That gap is why I founded PilotEat: a platform designed around what independent restaurants need to run day to day, so each one can have its own site and its own identity with the tools a chain has.", // src: owner-3
          ],
        },
      ],
    },
    {
      title: "Working with my first customer",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "I worked directly with my first customer, a restaurant. I wanted to understand their business challenges before deciding what to build, and I adapted the platform to the way they run their service.", // src: owner-3
            "The platform now covers what a service needs. Customers order on a phone with no account, pay on collection and pick a collection time slot. The kitchen screen rings for each new order, and staff accept it and mark it ready in one tap, which updates the customer's tracking. A sold-out dish leaves the menu in one tap. Points on every order show who comes back, and a back office on phone or computer shows the day, the menu, orders and sales. The restaurant edits its own dishes, prices and hours and prints QR codes for its tables.", // src: owner-3; PE-site (Your site, Kitchen, Loyalty, Manager)
            "In the first month of using PilotEat, the restaurant's revenue rose by more than 60%. That is what the restaurant observed. Other factors may have played a part, so I do not attribute it to PilotEat alone. I am now receiving interest from other potential customers.", // src: owner-3
          ],
        },
      ],
    },
    {
      title: "How I used AI to build it",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "I used AI to learn faster and to build a complete product. It is a way of working, and no AI feature ships in PilotEat. I did not go looking for an AI use case inside the product.", // src: owner-3
            "I first worked out what the restaurant needed, then used AI where it saved me time getting there.", // src: owner-3; PE-site (checked 2026-12-08)
          ],
        },
      ],
    },
    {
      title: "Architecture and quality",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "Each technical choice protects something the restaurant depends on. The stack is Angular and TypeScript for the front end, Supabase (PostgreSQL) for the backend, and Docker for the local environment.", // src: R-NV, R-SE
          ],
        },
        {
          type: "list",
          items: [
            "One platform serves many restaurants, and the database itself makes sure each restaurant sees only its own data (multi-tenant, with row-level security). A restaurant's orders and customers stay its own.", // src: R-SE
            "Three roles (cook, manager, owner) and three sign-in contexts: customers, the kitchen with a PIN, and staff with PKCE-based account recovery. A cook can run the kitchen screen without reaching the back office.", // src: R-NV, R-SE
            "Real-time order tracking between the customer's phone and the kitchen, so the kitchen sees every order as it arrives and the customer knows when to come.", // src: R-NV
            "740 unit tests and 85 end-to-end tests that replay whole journeys from order to kitchen. A broken order flow during service loses orders, so I test it before it ships.", // src: R-NV, R-SE
            "Guardrails in the test setup block production and network access, so a test cannot touch real orders.", // src: R-SE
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
            "Ordering without an account, with collection time slots.", // src: PE-site
            "A kitchen screen with real-time order tracking.", // src: R-NV; PE-site
            "Loyalty and a back office.", // src: PE-site
            "Server-enforced roles.", // src: R-SE
          ],
          shown: [
            "One first customer, a restaurant, whose revenue rose by more than 60% in its first month.", // src: owner-3
            "740 unit tests and 85 end-to-end tests.", // src: R-NV, R-SE
          ],
          next: [
            "Promotions, campaigns, analytics and AI suggestions.", // src: PE-site (goal)
            "More restaurants.",
          ],
        },
        {
          type: "list",
          items: [
            "The result comes from one restaurant over one month. I make no claim at larger scale.", // src: owner-3
            "The test counts show what is covered, not that there are no bugs.", // src: R-NV
          ],
        },
        {
          type: "text",
          paragraphs: [
            "Other small independent businesses, such as bakeries, salons or small shops, may lack the connected tools their larger competitors have. That is a perspective. I have built and tested the platform only for restaurants.", // src: owner-2 (perspective)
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
    title: "PilotEat: ordering and kitchen tools for independent restaurants | Anishan Sebanathan",
    description:
      "I founded PilotEat, a SaaS for independent restaurants: ordering, kitchen screen, loyalty, back office. A first customer's revenue rose over 60% in month one.", // src: owner-3
  },
};
