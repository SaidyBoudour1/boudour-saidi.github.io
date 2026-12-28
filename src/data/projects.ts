export type ProjectFilterTag =
  | "All"
  | "Web Development"
  | "Digital Marketing"
  | "Event Communication";

export interface ProjectGalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  aspectLabel: string;
}

export interface EditableResultField {
  id: string;
  label: string;
  value: string;
  placeholder: string;
  unit: string;
  notes: string;
}

export interface ProjectCaseStudy {
  slug: string;
  index: string;
  title: string;
  category: string;
  liveUrl?: string;
  filterTags: Exclude<ProjectFilterTag, "All">[];
  shortDescription: string;
  overview: string;
  responsibilities: string[];
  technologiesAndTools: string[];
  gallery: ProjectGalleryItem[];
  resultFields: EditableResultField[];
}

export const PROJECT_FILTER_TABS: ProjectFilterTag[] = [
  "All",
  "Web Development",
  "Digital Marketing",
  "Event Communication",
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "carthage-event-shows-tunisia-2026",
    index: "01",
    title: "Carthage Event Shows Tunisia 2026",
    category: "WordPress Website · Social Media Management · Event Communication",
    filterTags: ["Web Development", "Digital Marketing", "Event Communication"],
    shortDescription:
      "Official WordPress website development, social media management, and event digital communication for Carthage Event Shows Tunisia 2026.",
    overview:
      "I developed the official Carthage Event Shows Tunisia 2026 website using WordPress and manage its social media channels and event digital communication—connecting festival experiences, regional dates, sponsors and partners, bilingual FR/EN navigation, and forum registration with ongoing audience growth.",
    responsibilities: [
      "Developed the official Carthage Event Shows Tunisia 2026 website using WordPress, custom PHP templates, and responsive frontend styling.",
      "Structured festival experience sections, regional itinerary presentation, sponsor & partner showcases, press pages, and registration flows.",
      "Managed social media channels, editorial content calendars, and community engagement across promotional phases.",
      "Configured Meta Ads campaign structure and web analytics tracking layers via Google Tag Manager and Google Analytics.",
    ],
    technologiesAndTools: [
      "WordPress",
      "PHP",
      "HTML",
      "CSS",
      "JavaScript",
      "Social Media Management",
      "Meta Ads",
      "Google Analytics",
      "Google Tag Manager",
      "Event Digital Communication",
    ],
    gallery: [
      {
        id: "carthage-hero-ui",
        src: "/images/carthage-event-shows-2026.webp",
        alt: "Carthage Event Shows Tunisia 2026 — Official WordPress website showcase",
        caption: "Official WordPress website & digital event production showcase",
        aspectLabel: "WordPress Website",
      },
      {
        id: "carthage-campaign",
        src: "/images/carthage-02.svg",
        alt: "Carthage Event Shows Tunisia 2026 — Campaign rollout visual placeholder",
        caption: "Multi-phase social & Meta Ads creative grid placeholder",
        aspectLabel: "16:10 · Campaign System",
      },
      {
        id: "carthage-mobile",
        src: "/images/carthage-03.svg",
        alt: "Carthage Event Shows Tunisia 2026 — Mobile attendee journey placeholder",
        caption: "Responsive mobile schedule & analytics funnel placeholder",
        aspectLabel: "16:10 · Mobile & Tracking",
      },
    ],
    resultFields: [
      {
        id: "carthage-reach",
        label: "Campaign Reach / Impressions",
        value: "",
        placeholder: "Enter verified reach",
        unit: "Verified metric",
        notes: "Populate from Meta Ads Manager / platform insights.",
      },
      {
        id: "carthage-traffic",
        label: "Event Website Sessions",
        value: "",
        placeholder: "Enter GA4 sessions",
        unit: "Google Analytics",
        notes: "Populate from GA4 acquisition report.",
      },
      {
        id: "carthage-engagement",
        label: "Engagement / Conversion Rate",
        value: "",
        placeholder: "Enter verified rate",
        unit: "%",
        notes: "Add verified CTR, ticket clicks, or form completions.",
      },
      {
        id: "carthage-outcome",
        label: "Qualitative Campaign Outcome",
        value: "",
        placeholder: "Enter verified summary",
        unit: "Executive note",
        notes: "Summarize verified stakeholder or attendance impact.",
      },
    ],
  },
  {
    slug: "balloons-event-show-tunisia",
    index: "02",
    title: "Balloons Event Show Tunisia 2025",
    category: "WordPress Website · Social Media Management · Meta Ads",
    filterTags: ["Web Development", "Digital Marketing", "Event Communication"],
    shortDescription:
      "Official WordPress website development, social media management, and paid Meta Ads campaigns for Balloons Event Show Tunisia 2025 (Djerba · Douz · Tozeur).",
    overview:
      "I developed the official Balloons Event Show Tunisia 2025 website using WordPress and managed its social media channels and digital communication across Djerba, Douz, and Tozeur—presenting festival programming, partner showcases, flight experiences, and registration journeys while sustaining paid and organic momentum.",
    responsibilities: [
      "Developed the official Balloons Event Show Tunisia 2025 website using WordPress, custom PHP templates, and responsive layouts.",
      "Structured event experience pages, partner & sponsor visibility blocks, press sections, and online registration flows.",
      "Managed social media channels, editorial publishing calendars, community interaction, and event countdown storytelling.",
      "Structured targeted Meta Ads campaigns and monitored landing engagement via Google Tag Manager and Google Analytics.",
    ],
    technologiesAndTools: [
      "WordPress",
      "PHP",
      "HTML",
      "CSS",
      "JavaScript",
      "Responsive Development",
      "Social Media Management",
      "Meta Ads",
      "Event Digital Communication",
      "Google Analytics",
      "Google Tag Manager",
    ],
    gallery: [
      {
        id: "balloons-social",
        src: "/images/balloons-event-show-2025.webp",
        alt: "Balloons Event Show Tunisia 2025 — Official WordPress website and event media showcase",
        caption: "Official WordPress website & 2025 event communication showcase",
        aspectLabel: "WordPress Website",
      },
      {
        id: "balloons-ads",
        src: "/images/balloons-02.svg",
        alt: "Balloons Event Show Tunisia 2025 — Meta Ads funnel architecture placeholder",
        caption: "Meta Ads audience segmentation & creative test grid placeholder",
        aspectLabel: "16:10 · Paid Media",
      },
      {
        id: "balloons-live",
        src: "/images/balloons-03.svg",
        alt: "Balloons Event Show Tunisia 2025 — Event day digital coverage placeholder",
        caption: "Live event communication & recap timeline placeholder",
        aspectLabel: "16:10 · Live Coverage",
      },
    ],
    resultFields: [
      {
        id: "balloons-reach",
        label: "Total Audience Reach",
        value: "",
        placeholder: "Enter verified reach",
        unit: "Accounts reached",
        notes: "Populate from Meta Business Suite verified reporting.",
      },
      {
        id: "balloons-cpc",
        label: "Campaign Efficiency (CPC / CPM)",
        value: "",
        placeholder: "Enter verified cost",
        unit: "Cost metric",
        notes: "Add verified ad cost efficiency from Meta Ads Manager.",
      },
      {
        id: "balloons-engagement",
        label: "Social Engagement Volume",
        value: "",
        placeholder: "Enter verified interactions",
        unit: "Interactions",
        notes: "Likes, shares, saves, and comments over campaign window.",
      },
      {
        id: "balloons-notes",
        label: "Verified Event Outcome",
        value: "",
        placeholder: "Enter verified outcome",
        unit: "Executive note",
        notes: "Capture verified turnout or partner feedback.",
      },
    ],
  },
  {
    slug: "nadas-group",
    index: "03",
    title: "Nadas Group",
    category: "WordPress Website · Social Media Management · Corporate SEO",
    liveUrl: "https://nadas-group.com/",
    filterTags: ["Web Development", "Digital Marketing"],
    shortDescription:
      "Corporate WordPress website development (nadas-group.com), ongoing social media management, and search-aligned digital positioning for Nadas Group.",
    overview:
      "I developed the Nadas Group website using WordPress (nadas-group.com) and manage its social media presence—building a refined corporate platform that organizes multi-sector activities clearly while maintaining consistent brand communication across social channels.",
    responsibilities: [
      "Developed the corporate WordPress website at nadas-group.com with responsive layouts, clean PHP templating, and intuitive service navigation.",
      "Managed Nadas Group's social media channels, content strategy, and corporate brand publishing.",
      "Structured on-page SEO fundamentals, metadata architecture, and mobile usability standards.",
      "Set up web analytics measurement to monitor corporate site traffic and inbound inquiries.",
    ],
    technologiesAndTools: [
      "WordPress",
      "PHP",
      "HTML",
      "CSS",
      "JavaScript",
      "Responsive Development",
      "Social Media Management",
      "Content Strategy",
      "SEO",
      "Google Analytics",
    ],
    gallery: [
      {
        id: "nadas-corporate",
        src: "/images/nadas-group-cover.svg",
        alt: "Nadas Group — Corporate WordPress website and social media showcase",
        caption: "Corporate WordPress website & digital showcase",
        aspectLabel: "WordPress Website",
      },
      {
        id: "nadas-cms",
        src: "/images/nadas-02.svg",
        alt: "Nadas Group — Modular CMS & responsive layout placeholder",
        caption: "Modular service grid & responsive breakpoint placeholder",
        aspectLabel: "16:10 · System Design",
      },
      {
        id: "nadas-seo",
        src: "/images/nadas-03.svg",
        alt: "Nadas Group — Social media & technical SEO structure placeholder",
        caption: "On-page SEO & social communication alignment placeholder",
        aspectLabel: "16:10 · SEO & Social",
      },
    ],
    resultFields: [
      {
        id: "nadas-lighthouse",
        label: "Performance / Core Web Vitals",
        value: "",
        placeholder: "Enter Lighthouse score",
        unit: "Score / 100",
        notes: "Record verified Lighthouse desktop & mobile audit results.",
      },
      {
        id: "nadas-organic",
        label: "Organic & Social Reach",
        value: "",
        placeholder: "Enter verified reach",
        unit: "GA4 / Social",
        notes: "Populate from Google Search Console & social insights.",
      },
      {
        id: "nadas-leads",
        label: "Inbound Inquiries",
        value: "",
        placeholder: "Enter verified count",
        unit: "Submissions",
        notes: "Track verified contact or quote form submissions.",
      },
      {
        id: "nadas-summary",
        label: "Project Impact Note",
        value: "",
        placeholder: "Enter verified outcome",
        unit: "Summary",
        notes: "Document confirmed client feedback or operational gains.",
      },
    ],
  },
  {
    slug: "nadas-events",
    index: "04",
    title: "Nadas Events",
    category: "Social Media Management · Digital Marketing · Event Communication",
    filterTags: ["Digital Marketing", "Event Communication"],
    shortDescription:
      "End-to-end social media management, content strategy, and event digital communication for Nadas Events.",
    overview:
      "I manage the social media channels and digital marketing communication for Nadas Events—shaping brand storytelling, visual content calendars, audience engagement, and promotional Meta Ads campaigns across event announcements and live productions.",
    responsibilities: [
      "Managed Nadas Events' social media accounts with consistent visual identity, editorial calendars, and audience engagement.",
      "Developed content strategy covering event announcements, behind-the-scenes storytelling, partner highlights, and post-event recaps.",
      "Planned and executed Meta Ads promotional campaigns tailored to target event audiences.",
      "Monitored campaign reach, engagement metrics, and audience growth trends.",
    ],
    technologiesAndTools: [
      "Social Media Management",
      "Content Strategy",
      "Meta Ads",
      "Digital Campaigns",
      "Event Digital Communication",
      "Google Analytics",
    ],
    gallery: [
      {
        id: "nadas-events-01",
        src: "/images/nadas-events-cover.svg",
        alt: "Nadas Events — Social media management and live productions showcase",
        caption: "Social media management & event digital showcase",
        aspectLabel: "Social Media & Events",
      },
      {
        id: "nadas-events-02",
        src: "/images/nadas-events-02.svg",
        alt: "Nadas Events — Event digital communication placeholder",
        caption: "Event rollout & visual storytelling sequence placeholder",
        aspectLabel: "16:10 · Event Comms",
      },
      {
        id: "nadas-events-03",
        src: "/images/nadas-events-03.svg",
        alt: "Nadas Events — Meta Ads & engagement matrix placeholder",
        caption: "Paid promotion & community engagement tracking placeholder",
        aspectLabel: "16:10 · Meta Ads",
      },
    ],
    resultFields: [
      {
        id: "nadas-events-reach",
        label: "Social Reach & Impressions",
        value: "",
        placeholder: "Enter verified reach",
        unit: "Accounts reached",
        notes: "Populate from Meta Business Suite insights.",
      },
      {
        id: "nadas-events-engagement",
        label: "Engagement Volume",
        value: "",
        placeholder: "Enter verified interactions",
        unit: "Interactions",
        notes: "Likes, comments, shares, and saves across active campaigns.",
      },
      {
        id: "nadas-events-growth",
        label: "Follower / Community Growth",
        value: "",
        placeholder: "Enter verified growth",
        unit: "Followers",
        notes: "Track net audience growth across managed channels.",
      },
      {
        id: "nadas-events-summary",
        label: "Campaign Outcome Note",
        value: "",
        placeholder: "Enter verified outcome",
        unit: "Summary",
        notes: "Document confirmed event promotion results.",
      },
    ],
  },
  {
    slug: "tunisia-go-travel",
    index: "05",
    title: "Tunisia Go Travel",
    category: "Social Media Management · Web Platform · SEO & Digital Marketing",
    filterTags: ["Digital Marketing", "Web Development"],
    shortDescription:
      "Social media management, destination-focused web experience, and SEO-driven travel digital marketing for Tunisia Go Travel.",
    overview:
      "I manage Tunisia Go Travel's social media presence alongside its web and SEO architecture—crafting inspiring travel storytelling, showcasing curated Tunisian destinations and tours, and aligning search and social channels to drive booking inquiries.",
    responsibilities: [
      "Managed Tunisia Go Travel's social media channels, destination content calendars, and audience engagement.",
      "Designed and developed responsive web templates showcasing destinations, travel packages, and clear inquiry paths.",
      "Implemented SEO-friendly page structures, clean heading hierarchies, and destination-focused content architecture.",
      "Crafted Meta Ads and digital marketing strategies aimed at high-intent travel discovery and inquiry conversions.",
    ],
    technologiesAndTools: [
      "Social Media Management",
      "Content Strategy",
      "Meta Ads",
      "SEO",
      "WordPress",
      "PHP",
      "UI/UX Design",
      "Google Analytics",
    ],
    gallery: [
      {
        id: "tunisiagotravel-home",
        src: "/images/tunisia-go-travel-cover.svg",
        alt: "Tunisia Go Travel — Travel platform and social media showcase",
        caption: "Destination discovery platform & social showcase",
        aspectLabel: "Travel & Social Media",
      },
      {
        id: "tunisiagotravel-ux",
        src: "/images/travel-02.svg",
        alt: "Tunisia Go Travel — Tour package & inquiry flow placeholder",
        caption: "Responsive itinerary cards & inquiry conversion flow placeholder",
        aspectLabel: "16:10 · UX & Conversion",
      },
      {
        id: "tunisiagotravel-seo",
        src: "/images/travel-03.svg",
        alt: "Tunisia Go Travel — Social media & travel SEO matrix placeholder",
        caption: "Social media storytelling & search-intent matrix placeholder",
        aspectLabel: "16:10 · Social & SEO",
      },
    ],
    resultFields: [
      {
        id: "travel-organic",
        label: "Organic & Social Traffic",
        value: "",
        placeholder: "Enter verified sessions",
        unit: "GA4 / GSC",
        notes: "Populate from Google Analytics & Search Console.",
      },
      {
        id: "travel-social",
        label: "Social Audience Reach",
        value: "",
        placeholder: "Enter verified reach",
        unit: "Meta Insights",
        notes: "Record verified reach and engagement on social posts.",
      },
      {
        id: "travel-inquiries",
        label: "Booking / Quote Inquiries",
        value: "",
        placeholder: "Enter verified leads",
        unit: "Conversions",
        notes: "Populate from tracked form and WhatsApp/email events.",
      },
      {
        id: "travel-summary",
        label: "Verified Outcome Summary",
        value: "",
        placeholder: "Enter verified outcome",
        unit: "Summary",
        notes: "Document confirmed commercial or seasonal campaign results.",
      },
    ],
  },
  {
    slug: "afmt-tunisia",
    index: "06",
    title: "AFMT — Tourism Training Agency",
    category: "WordPress Web Development · Institutional Portal · UI/UX",
    filterTags: ["Web Development"],
    shortDescription:
      "Official WordPress website development for AFMT (Agence de Formation dans les Métiers du Tourisme), showcasing hospitality training programs and institutional updates.",
    overview:
      "I developed the official WordPress website for AFMT (Agence de Formation dans les Métiers du Tourisme) to modernize its institutional presence across desktop and mobile—organizing training pathways in hospitality, catering, tourism, and reception alongside dynamic news updates and contact journeys.",
    responsibilities: [
      "Developed the institutional WordPress website with custom PHP templates, structured navigation, and responsive desktop/mobile layouts.",
      "Organized training program directories across Hospitality (Hôtellerie), Catering (Restauration), Tourism (Tourisme), and Reception (Accueil).",
      "Built dynamic news and announcements modules so the agency team can publish institutional updates seamlessly.",
      "Implemented accessible typography, RTL/multilingual layout support, and clean SEO-ready page structure.",
    ],
    technologiesAndTools: [
      "WordPress",
      "PHP",
      "HTML",
      "CSS",
      "JavaScript",
      "Responsive Development",
      "UI/UX Design",
      "SEO",
    ],
    gallery: [
      {
        id: "afmt-cover",
        src: "/images/afmt-wordpress.webp",
        alt: "AFMT — Official WordPress website on desktop and mobile devices",
        caption: "Official AFMT WordPress website across desktop and mobile",
        aspectLabel: "WordPress Website",
      },
      {
        id: "afmt-programs",
        src: "/images/afmt-02.svg",
        alt: "AFMT — Training programs and institutional CMS placeholder",
        caption: "Training programs & institutional CMS structure placeholder",
        aspectLabel: "16:10 · CMS Architecture",
      },
      {
        id: "afmt-mobile",
        src: "/images/afmt-03.svg",
        alt: "AFMT — Responsive mobile and news portal placeholder",
        caption: "Responsive mobile & announcements flow placeholder",
        aspectLabel: "16:10 · Mobile & News",
      },
    ],
    resultFields: [
      {
        id: "afmt-performance",
        label: "Performance / Core Web Vitals",
        value: "",
        placeholder: "Enter Lighthouse score",
        unit: "Score / 100",
        notes: "Record verified desktop & mobile Lighthouse audit scores.",
      },
      {
        id: "afmt-sessions",
        label: "Portal Visits / Sessions",
        value: "",
        placeholder: "Enter GA4 sessions",
        unit: "Google Analytics",
        notes: "Populate from verified Google Analytics reporting.",
      },
      {
        id: "afmt-inquiries",
        label: "Training & Contact Inquiries",
        value: "",
        placeholder: "Enter verified count",
        unit: "Submissions",
        notes: "Track verified prospective student or partner inquiries.",
      },
      {
        id: "afmt-summary",
        label: "Institutional Outcome Note",
        value: "",
        placeholder: "Enter verified outcome",
        unit: "Summary",
        notes: "Document confirmed stakeholder or editorial workflow impact.",
      },
    ],
  },
  {
    slug: "alt-aluminium",
    index: "07",
    title: "ALT Aluminium",
    category: "WordPress Web Development · Industrial Showcase · UI/UX",
    liveUrl: "https://alt-aluminium.com/",
    filterTags: ["Web Development"],
    shortDescription:
      "Corporate WordPress website developed for ALT Aluminium (alt-aluminium.com), presenting architectural and industrial aluminium solutions.",
    overview:
      "I developed the ALT Aluminium corporate website using WordPress (alt-aluminium.com) to establish a clear, professional digital presence—organizing technical product lines, architectural aluminium solutions, company capabilities, and B2B contact pathways across desktop and mobile.",
    responsibilities: [
      "Developed the ALT Aluminium website using WordPress, custom PHP layouts, and responsive frontend styling.",
      "Structured product and architectural solution pages for fast B2B and client discovery.",
      "Implemented clean UI/UX hierarchy, mobile responsiveness, and inquiry/quote contact flows.",
      "Configured technical SEO foundations, semantic headings, and metadata structure.",
    ],
    technologiesAndTools: [
      "WordPress",
      "PHP",
      "HTML",
      "CSS",
      "JavaScript",
      "Responsive Development",
      "UI/UX Design",
      "SEO",
    ],
    gallery: [
      {
        id: "alt-01",
        src: "/images/alt-aluminium-cover.jpg",
        alt: "ALT Aluminium — WordPress website across desktop, laptop, and mobile devices",
        caption: "ALT Aluminium official WordPress website showcase",
        aspectLabel: "WordPress Website",
      },
      {
        id: "alt-02",
        src: "/images/alt-02.svg",
        alt: "ALT Aluminium — Product and architectural catalog placeholder",
        caption: "Architectural aluminium catalog structure placeholder",
        aspectLabel: "16:10 · Product Showcase",
      },
      {
        id: "alt-03",
        src: "/images/alt-03.svg",
        alt: "ALT Aluminium — Mobile responsiveness and quote funnel placeholder",
        caption: "Responsive mobile & B2B inquiry flow placeholder",
        aspectLabel: "16:10 · Mobile & Funnel",
      },
    ],
    resultFields: [
      {
        id: "alt-performance",
        label: "Performance / Core Web Vitals",
        value: "",
        placeholder: "Enter Lighthouse score",
        unit: "Score / 100",
        notes: "Record verified Lighthouse audit scores.",
      },
      {
        id: "alt-traffic",
        label: "Organic Search & Visits",
        value: "",
        placeholder: "Enter verified sessions",
        unit: "GA4 / GSC",
        notes: "Populate from Google Analytics & Search Console.",
      },
      {
        id: "alt-inquiries",
        label: "B2B Quote Inquiries",
        value: "",
        placeholder: "Enter verified count",
        unit: "Submissions",
        notes: "Track verified client contact or quote requests.",
      },
      {
        id: "alt-summary",
        label: "Verified Outcome Summary",
        value: "",
        placeholder: "Enter verified outcome",
        unit: "Summary",
        notes: "Document confirmed client or commercial outcomes.",
      },
    ],
  },
  {
    slug: "afterplace-coworking",
    index: "08",
    title: "Afterplace Coworking",
    category: "WordPress Web Development · Brand Experience · UI/UX",
    liveUrl: "https://afterplacecoworking.com/",
    filterTags: ["Web Development"],
    shortDescription:
      "Modern WordPress website built for Afterplace Coworking (afterplacecoworking.com), highlighting flexible workspaces, memberships, and booking inquiries.",
    overview:
      "I developed the Afterplace Coworking website using WordPress (afterplacecoworking.com) to showcase its workspace environment, membership plans, private offices, and meeting rooms through a clean, modern, and conversion-focused user experience.",
    responsibilities: [
      "Developed the Afterplace Coworking website with WordPress, custom theme architecture, and responsive styling.",
      "Designed intuitive sections for coworking passes, private offices, meeting rooms, and community amenities.",
      "Streamlined tour-booking and membership inquiry pathways for prospective coworkers and teams.",
      "Optimized mobile navigation, page performance, and on-page local SEO metadata.",
    ],
    technologiesAndTools: [
      "WordPress",
      "PHP",
      "HTML",
      "CSS",
      "JavaScript",
      "Responsive Development",
      "UI/UX Design",
      "SEO",
    ],
    gallery: [
      {
        id: "afterplace-01",
        src: "/images/afterplace-coworking-cover.jpg",
        alt: "Afterplace Coworking — WordPress website across desktop, laptop, and mobile devices",
        caption: "Afterplace Coworking official WordPress website showcase",
        aspectLabel: "WordPress Website",
      },
      {
        id: "afterplace-02",
        src: "/images/afterplace-02.svg",
        alt: "Afterplace Coworking — Memberships and booking flow placeholder",
        caption: "Membership tiers & tour booking interface placeholder",
        aspectLabel: "16:10 · UX & Booking",
      },
      {
        id: "afterplace-03",
        src: "/images/afterplace-03.svg",
        alt: "Afterplace Coworking — Mobile and local SEO placeholder",
        caption: "Mobile experience & local search structure placeholder",
        aspectLabel: "16:10 · Mobile & SEO",
      },
    ],
    resultFields: [
      {
        id: "afterplace-performance",
        label: "Performance / Core Web Vitals",
        value: "",
        placeholder: "Enter Lighthouse score",
        unit: "Score / 100",
        notes: "Record verified desktop & mobile Lighthouse scores.",
      },
      {
        id: "afterplace-bookings",
        label: "Tour / Membership Inquiries",
        value: "",
        placeholder: "Enter verified count",
        unit: "Inquiries",
        notes: "Track verified workspace tour or plan requests.",
      },
      {
        id: "afterplace-sessions",
        label: "Website Sessions",
        value: "",
        placeholder: "Enter GA4 sessions",
        unit: "Google Analytics",
        notes: "Populate from Google Analytics acquisition report.",
      },
      {
        id: "afterplace-summary",
        label: "Verified Outcome Summary",
        value: "",
        placeholder: "Enter verified outcome",
        unit: "Summary",
        notes: "Document confirmed occupancy or inquiry impact.",
      },
    ],
  },
  {
    slug: "sghaier-law",
    index: "09",
    title: "Issam Sghaier Law Firm",
    category: "WordPress Web Development · Legal Practice · UI/UX",
    liveUrl: "https://sghaierlaw.com/",
    filterTags: ["Web Development"],
    shortDescription:
      "Authoritative WordPress website developed for Attorney Issam Sghaier (sghaierlaw.com), presenting public & financial law expertise and consultation booking.",
    overview:
      "I developed the Issam Sghaier Law Firm website using WordPress (sghaierlaw.com) to establish a refined, trustworthy online presence—structuring public and financial law practice areas, firm profile, appointment booking, and consultation request pathways across desktop and mobile.",
    responsibilities: [
      "Developed the Sghaier Law website using WordPress, structured PHP templates, and responsive CSS architecture.",
      "Organized legal practice areas, firm overview, and consultation booking flows for clarity and trust.",
      "Delivered a minimalist, authoritative UI/UX layout optimized for readability across desktop and mobile.",
      "Configured clean semantic HTML, metadata, and search-ready structure for legal services visibility.",
    ],
    technologiesAndTools: [
      "WordPress",
      "PHP",
      "HTML",
      "CSS",
      "JavaScript",
      "Responsive Development",
      "UI/UX Design",
      "SEO",
    ],
    gallery: [
      {
        id: "sghaier-01",
        src: "/images/sghaier-law-cover.jpg",
        alt: "Issam Sghaier Law Firm — WordPress website across desktop, laptop, and mobile devices",
        caption: "Issam Sghaier Law Firm official WordPress website showcase",
        aspectLabel: "WordPress Website",
      },
      {
        id: "sghaier-02",
        src: "/images/sghaier-02.svg",
        alt: "Sghaier Law — Practice areas presentation placeholder",
        caption: "Practice areas & legal expertise structure placeholder",
        aspectLabel: "16:10 · Practice Areas",
      },
      {
        id: "sghaier-03",
        src: "/images/sghaier-03.svg",
        alt: "Sghaier Law — Consultation funnel and responsive UI placeholder",
        caption: "Client consultation flow & mobile UI placeholder",
        aspectLabel: "16:10 · Consultation UX",
      },
    ],
    resultFields: [
      {
        id: "sghaier-performance",
        label: "Performance / Core Web Vitals",
        value: "",
        placeholder: "Enter Lighthouse score",
        unit: "Score / 100",
        notes: "Record verified Lighthouse audit scores.",
      },
      {
        id: "sghaier-sessions",
        label: "Website Sessions",
        value: "",
        placeholder: "Enter GA4 sessions",
        unit: "Google Analytics",
        notes: "Populate from verified Google Analytics reporting.",
      },
      {
        id: "sghaier-consultations",
        label: "Consultation Requests",
        value: "",
        placeholder: "Enter verified count",
        unit: "Submissions",
        notes: "Track verified client consultation inquiries.",
      },
      {
        id: "sghaier-summary",
        label: "Verified Outcome Summary",
        value: "",
        placeholder: "Enter verified outcome",
        unit: "Summary",
        notes: "Document confirmed stakeholder feedback or outcomes.",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
