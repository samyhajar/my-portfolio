import { additionalProjects } from "./additional-projects";
import { approvedProjects } from "./approved-projects";

export const PROJECT_STATUS_LABELS = {
  "in-development": "inDevelopment",
  prototype: "prototype",
  "early-access": "earlyAccess",
  staging: "staging",
  released: "released",
  "past-work": "pastWork",
} as const;

export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  previewImages?: string[];
  imageLayout?: "portrait";
  status?: keyof typeof PROJECT_STATUS_LABELS;
  tags: string[];
  github?: string;
  sourceVisibility?: "private" | "public";
  demo?: string;
  featured: boolean;
  year: string;
  lastWorkedOn?: string;
  role: string;
  technologies: string[];
  challenges?: string[];
  outcomes?: string[];
  color: string;
  gallery?: string[];
}

export const projects: Project[] = [
  {
    slug: "osfs-formation",
    lastWorkedOn: "2026-07-18",
    title: "OSFS Formation Portal",
    description: "International digital learning and resource platform for global religious formation",
    longDescription: "A comprehensive digital formation platform developed for the Oblates of St. Francis de Sales. The portal serves as a global hub for spiritual growth, providing localized resources, curriculum management, and community connection tools. Built with a focus on ease of use and high performance, it supports a diverse international community with varying levels of digital literacy.",
    image: "/projects/osfs-hero.png",
    demo: "https://formation.osfs.world/",
    tags: ["Education", "Global", "Next.js"],
    featured: true,
    year: "2024",
    role: "Full Stack Developer",
    technologies: ["Next.js", "React", "Supabase", "Tailwind CSS", "Vercel", "Turbopack", "TypeScript", "GitHub", "Figma"],
    challenges: [
      "Managing complex internationalization (i18n) workflows for global resource distribution",
      "Implementing a tiered access system for different formation stages and regions",
      "Optimizing performance for users in regions with limited bandwidth"
    ],
    outcomes: [
      "Successfully launched a unified global resource hub for the OSFS community",
      "Streamlined curriculum distribution across multiple continents",
      "Achieved sub-second page loads globally through edge optimization on Vercel"
    ],
    color: "#3b82f6", // blue-500
    gallery: [
      "/projects/osfs-hero.png",
      "/projects/osfs-documents.png"
    ]
  },
  {
    slug: "ortho-schuh",
    title: "Ortho Dr. Schuh Patient App",
    description: "Secure mobile-wrapped patient portal for pre- and post-operative document sharing",
    longDescription: "A specialized medical application developed for Dr. Schuh to manage pre- and post-operative care for over 600 patients. The platform provides a secure, mobile-wrapped experience where patients can access personalized treatment plans, surgical checklists, and exercise videos. Features include automated document distribution, secure messaging, and a comprehensive admin backend for patient management.",
    image: "/projects/ortho-schuh-hero.png",
    demo: "https://app.orthopaede-drschuh.at/",
    previewImages: ["/projects/ortho-schuh-hero.png", "/projects/ortho-schuh-mobile-1.png", "/projects/ortho-schuh-mobile-2.png"],
    tags: ["Medical", "Django", "PWA"],
    featured: true,
    year: "2024",
    role: "Full Stack Developer",
    technologies: ["Django", "Tailwind CSS", "Python", "PostgreSQL", "Docker", "GitHub", "Figma"],
    challenges: [
      "Ensuring 100% compliance with German medical data privacy standards while maintaining accessibility",
      "Designing an intuitive mobile interface for a broad patient demographic (age 20-80+)",
      "Automating complex document workflows for different surgical procedures (e.g., Hallux Valgus)"
    ],
    outcomes: [
      "Successfully streamlined care for over 600 active patients",
      "Reduced administrative overhead for document sharing by 75%",
      "Achieved high patient engagement with digital exercise and recovery plans"
    ],
    color: "#0ea5e9", // sky-500
    gallery: [
      "/projects/ortho-schuh-hero.png",
      "/projects/ortho-schuh-mobile-1.png",
      "/projects/ortho-schuh-mobile-2.png",
      "/projects/ortho-schuh-admin.png"
    ]
  },
  {
    slug: "werkzeugkiste",
    lastWorkedOn: "2026-09-15",
    title: "Die digitale Werkzeugkiste",
    description: "Advanced LMS for social inclusion with automated PDF certificate generation and progression tracking.",
    longDescription: "A robust digital learning platform developed for 'arbeit plus'. It features automated module certificate creation using PDFKit, granular lesson progression tracking, interactive quizzes, and a comprehensive admin backend for dynamic module management. Built to empower job seekers through digital literacy.",
    image: "/projects/werkzeugkiste-correct.png",
    tags: ["Education", "Next.js", "Supabase"],
    demo: "https://werkzeugkiste.arbeitplus.at/",
    featured: true,
    year: "2024",
    role: "Full Stack Developer",
    technologies: ["Next.js", "Supabase", "PDFKit", "Tailwind CSS", "Docker", "TypeScript", "GitHub", "Figma"],
    challenges: [
      "Implementing real-time progress tracking across complex learning paths",
      "Automating dynamic PDF generation for student certifications",
      "Building a flexible admin system for modular content creation"
    ],
    outcomes: [
      "171 Active Learners reached",
      "274 Certificates successfully generated",
      "121 Lessons distributed across 28 Courses",
      "Automated assessment system with 28 Quizzes"
    ],
    color: "#e11d48",
    gallery: [
      "/projects/werkzeugkiste-correct.png",
      "/projects/werkzeugkiste-hero.png",
      "/projects/werkzeugkiste-lesson.png",
      "/projects/werkzeugkiste-admin.png"
    ]
  },
  {
    slug: "corked",
    lastWorkedOn: "2026-10-27",
    title: "Corked",
    description: "An iOS and Android app for recipes, wine scanning, pairings, and a personal cellar. Currently in development.",
    longDescription: "Corked is an ongoing Flutter application for iOS and Android, bringing recipe generation, wine-label scanning, food and wine pairings, grocery lists, and cellar management into one mobile experience. The app uses Supabase for authentication, storage, and data, with Riverpod for state management. The previews are full-resolution captures of the actual Android app at its normal display and font scale.",
    image: "/projects/corked-home-full.png",
    github: "https://github.com/samyhajar/corked",
    sourceVisibility: "private",
    previewImages: ["/projects/corked-home-full.png", "/projects/corked-recipes.png", "/projects/corked-create.png"],
    imageLayout: "portrait",
    status: "in-development",
    tags: ["iOS", "Android", "Flutter"],
    featured: true,
    year: "2026",
    role: "Mobile & Backend Developer",
    technologies: ["Flutter", "Dart", "Supabase", "PostgreSQL", "Riverpod", "RevenueCat"],
    challenges: [
      "Coordinating camera-based wine and menu scanning with mobile navigation",
      "Sharing authentication and app state across the iOS and Android experiences",
      "Combining recipe, pairing, and cellar workflows in a single mobile interface"
    ],
    outcomes: [
      "Built a cross-platform application that is actively in development",
      "Implemented wine-label scanning, recipe, and cellar workflows",
      "Captured the actual Android emulator interface for portfolio previews"
    ],
    color: "#9dc94a",
    gallery: ["/projects/corked-home-full.png", "/projects/corked-recipes.png", "/projects/corked-create.png"]
  },
  {
    slug: "liemarie",
    lastWorkedOn: "2026-07-02",
    title: "liemarie - Photography Portfolio",
    description: "An image-led photography portfolio with reportages, personal projects, portraits, and a custom editorial CMS.",
    longDescription: "A photography portfolio built around full-screen imagery and editorial galleries. The site presents reportages, personal projects, and portraits, with dedicated project pages and content management for images, ordering, and publication. The verified project is the liemarie site deployed at lisa-blue.vercel.app, built with Next.js, React, and Supabase. Its previews are direct captures of the running website.",
    image: "/projects/liemarie-home.png",
    tags: ["Photography", "CMS", "Next.js"],
    demo: "https://lisa-blue.vercel.app/",
    featured: true,
    year: "2026",
    role: "Full Stack Developer",
    technologies: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind CSS", "Vercel"],
    challenges: [
      "Making photography the focus across desktop and mobile layouts",
      "Supporting varied editorial galleries and project presentation formats",
      "Providing image ordering and content editing in a custom administration interface"
    ],
    outcomes: [
      "Built a live portfolio for reportages, personal projects, and portraits",
      "Implemented editorial project pages and custom content management",
      "Published a working preview on Vercel"
    ],
    color: "#7d725f",
    gallery: ["/projects/liemarie-home.png", "/projects/liemarie-reportages.png", "/projects/liemarie-project.png"]
  },
  {
    slug: "payload-ai-assistant",
    lastWorkedOn: "2026-09-29",
    title: "Payload AI Assistant",
    description: "An embedded Payload chat assistant for finding records, preparing collection changes, and generating KPI reports.",
    longDescription: "An AI assistant embedded in Payload CMS administration. It discovers enabled collections, searches records, and prepares create or update proposals that the user reviews before saving. The same chat generates KPI reports from deterministic event and registration calculations, including comparison periods. Its interface stays aware of the current collection or record and presents structured results, confirmation cards, and saved reports.",
    image: "/projects/payload-assistant-search.png",
    github: "https://github.com/samyhajar/payload-report-ai-demo",
    sourceVisibility: "private",
    tags: ["Payload CMS", "AI", "Analytics"],
    featured: true,
    year: "2026",
    role: "Full Stack Developer",
    technologies: ["Payload CMS", "Next.js", "React", "TypeScript", "PostgreSQL", "Ollama", "Zod"],
    challenges: [
      "Discovering collection schemas while respecting field visibility and user permissions",
      "Separating proposed collection changes from confirmed writes",
      "Keeping KPI calculations deterministic while using AI to interpret requests"
    ],
    outcomes: [
      "Embedded record search and create/update proposals in the Payload admin",
      "Implemented explicit review and confirmation before collection mutations",
      "Added KPI reports with period comparisons and structured report records"
    ],
    color: "#5e7563",
    gallery: ["/projects/payload-assistant-search.png", "/projects/payload-assistant-proposal.png", "/projects/payload-assistant-report.png"]
  },
  ...additionalProjects,
  ...approvedProjects,
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find(project => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter(project => project.featured);
}
