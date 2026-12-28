export interface SkillItem {
  name: string;
  focus: string;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  skills: SkillItem[];
}

export interface MethodologyPhase {
  step: string;
  title: string;
  discipline: "Discovery" | "Engineering & UX" | "Marketing & Launch" | "Measurement";
  description: string;
  outputs: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "development",
    index: "01",
    title: "Development",
    subtitle:
      "Modern frontend engineering, CMS architecture, and responsive web systems built for clarity, accessibility, and speed.",
    skills: [
      {
        name: "HTML",
        focus: "Semantic document structure, accessible landmarks, and clean SEO-ready markup.",
      },
      {
        name: "CSS",
        focus: "Modern layout systems (Grid, Flexbox), editorial typography, and fluid design tokens.",
      },
      {
        name: "JavaScript",
        focus: "Interactive client experiences, asynchronous data flows, and clean modular logic.",
      },
      {
        name: "React",
        focus: "Component-driven UI architecture, reusable state patterns, and dynamic interfaces.",
      },
      {
        name: "Next.js",
        focus: "App Router applications, structured metadata, server/client boundaries, and optimized rendering.",
      },
      {
        name: "WordPress",
        focus: "Custom themes, structured content models, editorial workflows, and scalable business websites.",
      },
      {
        name: "PHP",
        focus: "Server-side templating, WordPress hooks and custom post types, and form/API integrations.",
      },
      {
        name: "Responsive Development",
        focus: "Mobile-first fluid layouts tested across viewports, touch targets, and adaptive navigation.",
      },
    ],
  },
  {
    id: "digital-marketing",
    index: "02",
    title: "Digital Marketing",
    subtitle:
      "Strategic audience growth, paid acquisition, search visibility, and end-to-end analytics instrumentation.",
    skills: [
      {
        name: "SEO",
        focus: "Technical site health, semantic heading hierarchy, on-page optimization, and search intent mapping.",
      },
      {
        name: "Meta Ads",
        focus: "Full-funnel Facebook & Instagram campaign architecture, audience segmentation, and creative testing.",
      },
      {
        name: "Google Analytics",
        focus: "Conversion attribution, user journey reporting, and acquisition performance monitoring.",
      },
      {
        name: "Google Tag Manager",
        focus: "Clean event tracking layers, Pixel/GA4 tag governance, and custom conversion triggers.",
      },
      {
        name: "Social Media Management",
        focus: "Editorial calendars, community engagement, brand voice consistency, and event coverage.",
      },
      {
        name: "Content Strategy",
        focus: "Messaging frameworks, landing page storytelling, and multi-channel campaign narratives.",
      },
      {
        name: "Digital Campaigns",
        focus: "Integrated launch planning combining landing pages, paid media, organic content, and analytics.",
      },
    ],
  },
];

export const METHODOLOGY_PHASES: MethodologyPhase[] = [
  {
    step: "01",
    title: "Audit & Strategic Alignment",
    discipline: "Discovery",
    description:
      "Every engagement begins by mapping business objectives, audience behavior, competitive positioning, and existing technical or campaign bottlenecks.",
    outputs: ["Audience & Positioning Brief", "Technical & SEO Audit", "Conversion Architecture"],
  },
  {
    step: "02",
    title: "UX Structure & Interface Design",
    discipline: "Engineering & UX",
    description:
      "Designing minimalist, high-trust user journeys where editorial hierarchy guides attention cleanly toward action across desktop and mobile.",
    outputs: ["Information Architecture", "UI/UX Wireframes & Prototypes", "Visual Design System"],
  },
  {
    step: "03",
    title: "Full-Stack Build & Tagging",
    discipline: "Engineering & UX",
    description:
      "Developing fast, semantic Next.js or WordPress websites with integrated Google Tag Manager events, structured SEO metadata, and pixel tracking.",
    outputs: ["Production Web Platform", "Responsive QA", "GA4 & GTM Event Layer"],
  },
  {
    step: "04",
    title: "Campaign Launch & Optimization",
    discipline: "Measurement",
    description:
      "Activating Meta Ads, social media calendars, and content distribution while continuously refining creatives, funnels, and page performance.",
    outputs: ["Meta Ads & Content Rollout", "Event Communication Execution", "Analytics Reporting"],
  },
];
