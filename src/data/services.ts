export interface ServiceItem {
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
  stack: string[];
}

export const WEB_DEV_SERVICES: ServiceItem[] = [
  {
    index: "01",
    title: "Web Development",
    summary:
      "End-to-end engineering of modern business websites, event platforms, and custom web applications tailored to brand positioning and conversion goals.",
    deliverables: [
      "Custom Next.js & React multi-page architectures",
      "Clean semantic HTML5 & accessible DOM structure",
      "SEO-ready metadata, sitemaps, and schema foundations",
      "Performance-focused asset loading and Core Web Vitals tuning",
    ],
    stack: ["Next.js", "React", "TypeScript", "HTML", "CSS"],
  },
  {
    index: "02",
    title: "Frontend Development",
    summary:
      "Precision frontend engineering focused on editorial typography, fluid grid systems, micro-interactions, and responsive behavior across every device.",
    deliverables: [
      "Component-driven design systems in React & Tailwind CSS",
      "Purposeful motion choreography with Framer Motion",
      "Cross-browser & mobile-first responsive engineering",
      "Interactive forms, filtering, and state management",
    ],
    stack: ["React", "JavaScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    index: "03",
    title: "WordPress Development",
    summary:
      "Flexible, manageable WordPress websites engineered with custom PHP templates, structured content workflows, and clean editorial control.",
    deliverables: [
      "Custom WordPress theme architecture & PHP templating",
      "Editorial CMS setup for teams managing news, events, and portfolios",
      "Landing page systems built for marketing agility",
      "Security hygiene, caching configuration, and SEO plugin integration",
    ],
    stack: ["WordPress", "PHP", "HTML", "CSS", "JavaScript"],
  },
  {
    index: "04",
    title: "UI/UX Design",
    summary:
      "Strategic interface design that pairs minimalist visual clarity with conversion-oriented user flows—avoiding clutter and generic templates.",
    deliverables: [
      "User flow mapping & information hierarchy",
      "Editorial layout systems & typographic scales",
      "Interactive wireframes & design-to-code handoff",
      "Accessible contrast, navigation, and interaction states",
    ],
    stack: ["UI Architecture", "Design Systems", "Wireframing", "Accessibility"],
  },
];

export const MARKETING_SERVICES: ServiceItem[] = [
  {
    index: "01",
    title: "Digital Marketing Strategy",
    summary:
      "Holistic acquisition and brand-growth roadmaps connecting website experience, content channels, paid media, and analytics into one coherent system.",
    deliverables: [
      "Full-funnel campaign planning & audience mapping",
      "Channel prioritization across search, social, and paid ads",
      "Landing page messaging & conversion alignment",
      "Launch timelines for brands and major public events",
    ],
    stack: ["Strategy", "Funnel Architecture", "Campaign Planning"],
  },
  {
    index: "02",
    title: "SEO Optimization",
    summary:
      "Technical and editorial search optimization designed to improve crawlability, page relevance, and sustainable organic visibility.",
    deliverables: [
      "Technical SEO & semantic HTML structure audits",
      "Keyword intent mapping & on-page content structure",
      "Metadata, canonicals, and clean URL architectures",
      "Speed and mobile usability alignment",
    ],
    stack: ["Technical SEO", "On-Page SEO", "Search Intent"],
  },
  {
    index: "03",
    title: "Meta Ads & Digital Advertising",
    summary:
      "Structured paid social campaigns across Facebook and Instagram built around clear audience segmentation, creative testing, and conversion tracking.",
    deliverables: [
      "Campaign structure (awareness, consideration, conversion)",
      "Creative messaging angles & visual direction",
      "Meta Pixel & conversion event verification",
      "Ongoing budget pacing & audience refinement",
    ],
    stack: ["Meta Ads", "Meta Pixel", "Audience Targeting"],
  },
  {
    index: "04",
    title: "Social Media Management & Content Strategy",
    summary:
      "Cohesive editorial calendars and brand storytelling that sustain engagement, build trust, and amplify launches across social channels.",
    deliverables: [
      "Editorial content pillars & monthly publishing calendars",
      "Copywriting & campaign narrative frameworks",
      "Community management & audience responsiveness",
      "Cross-platform brand tone consistency",
    ],
    stack: ["Social Media Management", "Content Strategy", "Editorial Planning"],
  },
  {
    index: "05",
    title: "Web Analytics",
    summary:
      "Reliable measurement architectures using Google Analytics and Google Tag Manager so every marketing decision is grounded in clean behavioral data.",
    deliverables: [
      "Google Tag Manager container & dataLayer planning",
      "Google Analytics 4 event & goal configuration",
      "UTM taxonomy & campaign attribution tracking",
      "Actionable performance reporting templates",
    ],
    stack: ["Google Analytics", "Google Tag Manager", "Attribution"],
  },
  {
    index: "06",
    title: "Event Digital Communication",
    summary:
      "Specialized digital communication for live shows, festivals, and large-scale events—synchronizing anticipation, ticket/visitor journeys, and live coverage.",
    deliverables: [
      "Pre-event teaser, lineup & countdown campaign rollout",
      "Event landing pages & registration/info flows",
      "Paid amplification & targeted local/regional reach",
      "Real-time social coverage & post-event recap strategy",
    ],
    stack: ["Event Communication", "Digital Campaigns", "Meta Ads", "Social Media"],
  },
];
