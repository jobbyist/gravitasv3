import type { StatusKey } from "@/lib/status";

/**
 * Public architecture after the Studio / Origin split.
 * Studio is the media, content and visuals engine.
 * Origin is the upcoming AI coding tool and the umbrella for AI products
 * and Client Digital Systems.
 */

export interface StudioIp {
  slug: string;
  name: string;
  kicker: string;
  status: StatusKey;
  summary: string;
  points: string[];
  url?: string;
  linkLabel?: string;
}

export const studioIp: StudioIp[] = [
  {
    slug: "broke-park",
    name: "Broke Park",
    kicker: "Animated series",
    status: "in-development",
    summary:
      "Gravitas Studio’s animated series. Original characters, worlds and episodes produced as in-house media IP.",
    points: ["Animated series", "Original IP", "Studio production"],
  },
  {
    slug: "mindflo",
    name: "MindFlo",
    kicker: "Home of Flotjie’s Collection",
    status: "in-development",
    summary:
      "MindFlo is the home of Flotjie’s Collection: AI micro-series, self-published books and audio narration.",
    points: ["AI micro-series", "Self-published books", "Audio narration"],
    url: "https://www.amazon.com/Before-Knew-My-Name-Flotjie-ebook/dp/B0HJXW93ZV",
    linkLabel: "Before I Knew My Name, Volume 1",
  },
];

export const studioVisuals = {
  number: "01",
  title: "High-Fidelity Visuals, Graphics & Marketing Assets",
  desc: "Brand identity, campaign and ad creative, product mockups, editorial artwork and presentation design.",
  points: [
    "Brand identity",
    "Campaign and ad creative",
    "Product mockups",
    "Editorial artwork",
    "Presentation design",
  ],
} as const;

export const clientDigitalSystems = [
  {
    number: "01",
    title: "Workflow Management Systems & Automation",
    desc: "Internal workflow tools, approvals, document processing, CRM and API integrations, automated reporting.",
  },
  {
    number: "02",
    title: "Website & Application Design and Development",
    desc: "Websites, SaaS products, progressive web apps, MVPs and prototypes. UX/UI, front end, back end and deployment.",
  },
  {
    number: "03",
    title: "Custom Digital Dashboards",
    desc: "Internal and customer-facing dashboards, admin portals, analytics, reporting and data visualisation.",
  },
  {
    number: "04",
    title: "Automated Multi-Channel Marketing Engines",
    desc: "Email, SMS and WhatsApp automation, lifecycle journeys, segmentation and transactional notifications.",
  },
  {
    number: "05",
    title: "AI Voice Receptionists & Sales Chatbots",
    desc: "Website and WhatsApp assistants, lead qualification and booking, grounded in your own business knowledge.",
  },
  {
    number: "06",
    title: "Editorial-Grade Content Generation & Marketing",
    desc: "AI-assisted editorial workflows, SEO content, newsletters, social and podcast production pipelines.",
  },
] as const;

export const originCodingTool = {
  title: "ORIGIN",
  status: "coming-soon" as const,
  launch: "Coming January 2027",
  summary:
    "An arena.ai-style AI coding tool from Gravitas. Describe what you want to build, work with frontier models in one workspace, and ship websites and apps. The coding tool isn’t available yet; we’ll announce it on Dispatch when there’s something real to try.",
} as const;

export const originPage = {
  lede: "Origin is the umbrella for our AI-powered products and Client Digital Systems. The arena.ai-style coding tool arrives January 2027. Client systems are available now.",
  description:
    "ORIGIN is Gravitas’s umbrella for AI-powered products and Client Digital Systems, plus an upcoming arena.ai-style AI coding tool arriving January 2027.",
} as const;
