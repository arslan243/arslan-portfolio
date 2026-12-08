export interface ServiceItem {
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
  idealFor: string;
}

export interface ProjectCaseStudy {
  overview: string;
  architecture: string;
  highlights: string[];
  statusNote: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  status: "Live" | "Full-Stack Build" | "Academic · WIP";
  shortDescription: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  screenshot?: ProjectScreenshot;
  mockupType: "passop" | "resume" | "netguard";
  caseStudy: ProjectCaseStudy;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: { name: string; note?: string }[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const SITE_CONFIG = {
  brand: "ARSLAN.",
  name: "Muhammad Arslan",
  role: "Freelance Full-Stack Web Developer | AI Integration Developer",
  education: "BS Information Technology, University of the Punjab",
  location: "Lahore, Pakistan",
  availabilityText: "Available for freelance projects & international collaborations",
  email: "arslan.techdeveloper@gmail.com",
  github: "https://github.com/arslan243",
  linkedin: "https://linkedin.com/in/muhammad-arslan12345/",
  existingPortfolio: "https://arslan243.github.io/Arslan-Portfolio.github.io/",
  // Leave undefined until a verified WhatsApp number is explicitly provided
  whatsappUrl: undefined as string | undefined,
  tagline:
    "Independent Full-Stack Web & AI Integration Developer building reliable digital products for modern businesses.",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export const HERO_CONTENT = {
  headline: "I Build Digital Experiences That Help Businesses Grow.",
  supportingText:
    "I'm Muhammad Arslan, a Full-Stack Web Developer focused on building modern websites, scalable web applications, and AI-powered solutions for businesses.",
  primaryCta: { label: "Explore My Work", href: "#work" },
  secondaryCta: { label: "Let's Work Together", href: "#contact" },
} as const;

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "Business Website Development",
    summary:
      "Build modern, responsive websites for startups, entrepreneurs, and small businesses.",
    deliverables: [
      "Custom website development",
      "Responsive layouts",
      "Contact and inquiry forms",
      "SEO-friendly structure",
      "Performance optimization",
    ],
    idealFor: "Startups, founders & service businesses",
  },
  {
    number: "02",
    title: "Full-Stack Web Applications",
    summary:
      "Develop functional web applications using React, Next.js, Node.js, Express, and MongoDB.",
    deliverables: [
      "REST API integration",
      "Authentication",
      "Database integration",
      "Admin dashboards",
      "Custom functionality",
    ],
    idealFor: "SaaS MVPs, internal portals & web products",
  },
  {
    number: "03",
    title: "AI Integration & Automation",
    summary:
      "Integrate practical AI features into websites and business workflows.",
    deliverables: [
      "AI chatbots",
      "AI API integrations",
      "Automated workflows",
      "Business productivity solutions",
      "AI-powered applications",
    ],
    idealFor: "Teams automating workflows & support",
  },
  {
    number: "04",
    title: "Website Redesign & Optimization",
    summary:
      "Improve existing websites through modern UI, better usability, responsive layouts, and performance improvements.",
    deliverables: [
      "Interface & visual hierarchy refresh",
      "Mobile-first responsiveness fixes",
      "Navigation & usability improvements",
      "Frontend speed & asset optimization",
      "Clean semantic markup & SEO structure",
    ],
    idealFor: "Outdated sites needing clarity & speed",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "passop",
    index: "01",
    title: "PassOP",
    category: "Web Application · Credential Utility",
    status: "Live",
    shortDescription:
      "A lightweight, responsive password management application built with React, Vite, Tailwind CSS, UUID, and browser localStorage for fast client-side credential storage and management.",
    techStack: ["React.js", "Vite", "Tailwind CSS", "UUID", "localStorage"],
    liveUrl: "https://arslan243.github.io/PassOP/",
    githubUrl: "https://github.com/arslan243/PassOP",
    screenshot: {
      src: "/projects/passop.png",
      alt: "Live screenshot of the PassOP password manager web application",
      caption: "Live app · arslan243.github.io/PassOP",
    },
    mockupType: "passop",
    caseStudy: {
      overview:
        "PassOP was built to provide a clean, distraction-free interface for organizing website credentials locally in the browser without backend setup overhead.",
      architecture:
        "Structured as a modular React + Vite single-page application using UUID-keyed entries, controlled form validation, toast feedback notifications, and synchronous browser localStorage persistence.",
      highlights: [
        "Password creation, editing, copying, and deletion (full CRUD)",
        "Unique record identification with UUID",
        "Responsive interface styled with Tailwind CSS",
        "Client-side persistence via localStorage",
      ],
      statusNote:
        "Deployed live on GitHub Pages with source code available on GitHub.",
    },
  },
  {
    id: "ai-resume-analyzer",
    index: "02",
    title: "AI Resume Analyzer",
    category: "Full-Stack MERN · AI Integration",
    status: "Full-Stack Build",
    shortDescription:
      "A MERN-based web application focused on resume-oriented AI functionality, connecting a React frontend with an Express/Node backend and external API processing.",
    techStack: ["MongoDB", "Express.js", "React.js", "Node.js", "REST APIs", "AI API"],
    // No verified public repo or deployment URL exists; intentionally omitted.
    mockupType: "resume",
    caseStudy: {
      overview:
        "Designed to bridge structured user input on the frontend with server-side API orchestration and AI-assisted resume evaluation workflows.",
      architecture:
        "Built around a decoupled client-server MERN architecture where the React interface communicates with Node.js/Express REST endpoints that handle payload validation, AI API requests, and structured JSON responses.",
      highlights: [
        "Resume-related AI functionality and structured output handling",
        "Clean frontend-to-backend REST API communication",
        "Server-side data processing and request orchestration",
        "Full-stack MERN architecture foundation",
      ],
      statusNote:
        "Developed as an internal full-stack build; public repository and live deployment are currently not published.",
    },
  },
  {
    id: "netguard-ai",
    index: "03",
    title: "NetGuard AI",
    category: "Academic Final-Year Project · Security & ML",
    status: "Academic · WIP",
    shortDescription:
      "An academic final-year project exploring intelligent network attack detection and monitoring, combining Random Forest and XGBoost experimentation with a React SOC dashboard.",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Recharts", "Python", "Random Forest", "XGBoost"],
    githubUrl: "https://github.com/arslan243/net-guard-ai",
    mockupType: "netguard",
    caseStudy: {
      overview:
        "NetGuard AI investigates how supervised machine learning classifiers can assist security analysts in inspecting network traffic patterns and surfacing anomalous behavior through a dedicated web dashboard.",
      architecture:
        "Pairs a React + TypeScript + Tailwind CSS monitoring interface (with Recharts visualizations) against Python-based ML classification experimentation using Random Forest and XGBoost models.",
      highlights: [
        "Machine learning experimentation with Random Forest and XGBoost",
        "Network traffic feature analysis and classification workflow",
        "React SOC-style dashboard interface for monitoring alerts",
        "Ongoing refinement of model evaluation and real-time pipeline integration",
      ],
      statusNote:
        "Academic final-year project actively under refinement (work in progress); source repository is available on GitHub.",
    },
  },
];

export const ABOUT_CONTENT = {
  headline: "Building With Purpose, Learning With Curiosity.",
  paragraphs: [
    "I'm a Computer Science and Information Technology graduate from the University of the Punjab with a strong interest in full-stack development and practical AI solutions.",
    "I enjoy turning ideas into functional digital products, solving real-world problems, and building clean, user-friendly experiences.",
    "My focus is on creating reliable web solutions that help businesses establish and improve their digital presence.",
  ],
  facts: [
    { label: "Degree", value: "BS Information Technology" },
    { label: "Institution", value: "University of the Punjab" },
    { label: "Base", value: "Lahore, Pakistan · Remote Worldwide" },
    { label: "Focus", value: "Full-Stack Web & Practical AI" },
  ],
} as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    subtitle: "Responsive interfaces & modern React ecosystems",
    items: [
      { name: "React.js" },
      { name: "Next.js" },
      { name: "JavaScript" },
      { name: "TypeScript", note: "Basic" },
      { name: "Tailwind CSS" },
      { name: "HTML5" },
      { name: "CSS3" },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    subtitle: "Server-side logic & application architecture",
    items: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "REST APIs" },
    ],
  },
  {
    id: "database",
    title: "Database & APIs",
    subtitle: "Structured persistence & modern BaaS",
    items: [
      { name: "MongoDB" },
      { name: "Supabase" },
      { name: "Firebase" },
      { name: "REST API Integration" },
    ],
  },
  {
    id: "ai",
    title: "AI & Automation",
    subtitle: "Practical AI workflows & intelligent features",
    items: [
      { name: "AI API Integration" },
      { name: "AI-Powered Web Apps" },
      { name: "AI Chatbot Integration" },
      { name: "n8n Workflow Automation" },
      { name: "Local LLMs (Ollama)" },
    ],
  },
  {
    id: "tools",
    title: "Development Tools",
    subtitle: "Version control, deployment & engineering workflow",
    items: [
      { name: "Git & GitHub" },
      { name: "Vercel" },
      { name: "VS Code" },
      { name: "Antigravity" },
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understand the client's goals, audience, and requirements.",
  },
  {
    number: "02",
    title: "Plan & Design",
    description:
      "Define the structure, user experience, and technical approach.",
  },
  {
    number: "03",
    title: "Develop",
    description:
      "Build, test, and refine the solution.",
  },
  {
    number: "04",
    title: "Launch & Support",
    description:
      "Deploy the project and provide agreed post-launch support.",
  },
];

export const PROJECT_TYPES = [
  "Business Website",
  "Full-Stack Web Application",
  "AI Integration & Automation",
  "Website Redesign & Optimization",
  "Other / General Inquiry",
] as const;
