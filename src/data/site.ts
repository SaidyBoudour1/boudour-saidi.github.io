export interface NavItem {
  label: string;
  href: string;
  shortLabel?: string;
}

export interface SocialLink {
  name: string;
  handle: string;
  href: string;
}

export const SITE_CONFIG = {
  name: "Saidi Boudour",
  monogram: "SB",
  role: "Web Developer & Digital Marketing Manager",
  heroGreeting: "Hello, I'm Saidi Boudour.",
  heroTitle: "Web Developer & Digital Marketing Manager",
  heroTagline: "Building digital experiences. Growing brands. Creating impact.",
  heroIntro:
    "Combining modern frontend engineering, WordPress architecture, and UI/UX craft with data-driven digital marketing, SEO, and event communication.",
  shortBio:
    "I bridge two disciplines that rarely speak the same language: clean, high-performing web engineering and measurable digital marketing strategy. From interactive Next.js and WordPress platforms to SEO, Meta Ads, analytics instrumentation, and large-scale event digital communication, every build is designed to perform both technically and commercially.",
  location: "Tunisia · Available for Remote & International Collaborations",
  availability: "Open to select Web Development & Digital Marketing engagements",
  contact: {
    email: "saidi_boudour@outlook.com",
    emailNote: "Direct email inquiries welcome",
    linkedin: "https://tn.linkedin.com/in/boudour-saidy",
    linkedinLabel: "tn.linkedin.com/in/boudour-saidy",
  },
  socialLinks: [
    {
      name: "Facebook",
      handle: "/saidyy.boudour",
      href: "https://www.facebook.com/saidyy.boudour",
    },
    {
      name: "LinkedIn",
      handle: "/in/boudour-saidy",
      href: "https://tn.linkedin.com/in/boudour-saidy",
    },
    {
      name: "GitHub",
      handle: "@SaidyBoudour1",
      href: "https://github.com/SaidyBoudour1",
    },
  ] satisfies SocialLink[],
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Me", href: "/about", shortLabel: "About" },
  { label: "Web Development", href: "/web-development", shortLabel: "Web Dev" },
  { label: "Digital Marketing", href: "/digital-marketing", shortLabel: "Marketing" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export const MARQUEE_ITEMS = [
  "Web Development",
  "Frontend Engineering",
  "WordPress Architecture",
  "UI/UX Design",
  "Digital Marketing Strategy",
  "SEO Optimization",
  "Meta Ads & Paid Media",
  "Web Analytics & GTM",
  "Content Strategy",
  "Event Digital Communication",
] as const;
