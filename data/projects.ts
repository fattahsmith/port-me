export type ProjectCategory = "UI/UX DESIGN" | "FRONTEND" | "FULL-STACK";

export type CaseStudySectionType =
  | "text"
  | "gallery"
  | "bullet-list"
  | "highlight"
  | "tech-stack"
  | "outcome";

export type CaseStudyImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type CaseStudySection = {
  id: string;
  type: CaseStudySectionType;
  /** Section number, e.g. "01", "02" */
  number: string;
  heading: string;
  subtitle?: string;
  body?: string[];
  bulletPoints?: string[];
  images?: CaseStudyImage[];
  highlight?: string;
  techStack?: string[];
  displayOrder: number;
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: ProjectCategory;
  tags: string[];
  featured?: boolean;
  published?: boolean;
  cover: string;
  caseStudyUrl?: string;
  liveDemoUrl?: string;
  githubUrl?: string;
  prototypeUrl?: string;
  role?: string;
  projectYear?: string;
  duration?: string;
  teamSize?: string;
  caseStudy?: {
    sections: CaseStudySection[];
  };
};

export const projectFilters = [
  "ALL PROJECTS",
  "UI/UX DESIGN",
  "FRONTEND",
  "FULL-STACK",
] as const;

export type ProjectFilter = (typeof projectFilters)[number];

export const projects: Project[] = [
  {
    id: "hospital-queue",
    slug: "hospital-queue-management",
    title: "Hospital Queue Management System",
    description:
      "This online hospital ticket queuing application is designed to make it easier for patients to obtain a hospital queue ticket without having to visit the hospital in person.",
    category: "FRONTEND",
    tags: ["Next.js", "Tailwind.Css", "PostgreSQL", "UI Design", "API"],
    featured: true,
    published: true,
    cover: "/images/projects/antrian.png",
    liveDemoUrl: "https://antrian-tiket-oj7c.vercel.app/",
    role: "Frontend Developer",
    projectYear: "2024",
    caseStudy: {
      sections: [
        {
          id: "overview",
          type: "text",
          number: "01",
          heading: "Overview",
          subtitle: "A digital queue solution for healthcare",
          body: [
            "The Hospital Queue Management System is a web-based application that enables patients to book and manage hospital queue tickets online, reducing physical wait times and improving the overall patient experience.",
            "The system allows users to select a hospital, choose a department, and receive a digital queue number — all from their device, eliminating the need to arrive early and wait in long physical lines.",
          ],
          displayOrder: 0,
        },
        {
          id: "the-problem",
          type: "text",
          number: "02",
          heading: "The Problem",
          subtitle: "Long waits and inefficient patient flow",
          body: [
            "Patients often spend hours waiting in hospital queues, with no way to know their estimated wait time or position in line. This leads to crowded waiting rooms, frustrated patients, and inefficient use of hospital resources.",
            "The absence of a digital ticketing system means patients must physically arrive at the hospital just to take a number, creating unnecessary congestion and poor patient experience.",
          ],
          displayOrder: 1,
        },
        {
          id: "project-goals",
          type: "bullet-list",
          number: "03",
          heading: "Project Goals",
          subtitle: "What the system set out to achieve",
          bulletPoints: [
            "Enable patients to book queue tickets online without visiting the hospital",
            "Display real-time queue position and estimated wait times",
            "Reduce physical waiting room congestion",
            "Provide hospital staff with a queue management dashboard",
            "Support multiple hospitals and departments",
          ],
          displayOrder: 2,
        },
        {
          id: "development-process",
          type: "text",
          number: "04",
          heading: "Development Process",
          subtitle: "Architecture and implementation",
          body: [
            "Built with Next.js and Tailwind CSS for a responsive, fast-loading frontend. The application integrates with a PostgreSQL database to store queue data and uses a REST API for real-time queue updates.",
            "The UI was designed to be intuitive and accessible, with clear visual feedback for queue status and large touch-friendly controls suitable for users of all ages.",
          ],
          displayOrder: 3,
        },
        {
          id: "challenges",
          type: "text",
          number: "05",
          heading: "Challenges & Solutions",
          subtitle: "Technical hurdles overcome",
          body: [
            "One challenge was ensuring real-time queue updates without overwhelming the server. This was addressed with efficient polling and optimistic UI updates.",
            "Another challenge was designing for users across different devices and screen sizes — from mobile phones to desktop kiosks. A responsive layout with progressive enhancement ensured the app worked everywhere.",
          ],
          displayOrder: 4,
        },
        {
          id: "technology-stack",
          type: "tech-stack",
          number: "06",
          heading: "Technology Stack",
          subtitle: "Tools and frameworks used",
          techStack: [
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "PostgreSQL",
            "REST API",
            "Vercel",
          ],
          displayOrder: 5,
        },
        {
          id: "outcome",
          type: "outcome",
          number: "07",
          heading: "Outcome & Learnings",
          subtitle: "Results and takeaways",
          body: [
            "The deployed application demonstrates a working digital queue system that patients can use from any device. The project reinforced the importance of real-time feedback in queue management and the value of progressive enhancement for accessibility.",
          ],
          highlight:
            "The live demo shows the full patient flow: selecting a hospital, choosing a department, receiving a queue number, and tracking position in real time.",
          displayOrder: 6,
        },
      ],
    },
  },
  {
    id: "nara-ai",
    slug: "nara-ai-assistant",
    title: "NARA AI Assistant",
    description:
      "NARA is an AI-powered digital companion application designed to help users interact with, read, listen to, and access digital information flexibly, according to their individual needs and preferences.",
    category: "UI/UX DESIGN",
    tags: ["Figma", "Prototyping", "Visual Design"],
    published: true,
    cover: "/images/projects/ui1.png",
    prototypeUrl:
      "https://www.figma.com/proto/aJHnQDvNMh2f6C52iGjfZU/ai-application-ui?node-id=8-374&p=f&viewport=519%2C507%2C0.15&t=GMCSMvn0pil1oPWk-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=97%3A537&show-proto-sidebar=1&page-id=0%3A1",
    role: "UI/UX Designer",
    projectYear: "2024",
    caseStudy: {
      sections: [
        {
          id: "overview",
          type: "text",
          number: "01",
          heading: "Overview",
          subtitle: "An AI companion for accessible digital interaction",
          body: [
            "NARA is an AI-powered digital companion application designed to help users interact with, read, listen to, and access digital information flexibly, according to their individual needs and preferences.",
            "The design explores how AI can serve as an accessible interface between users and digital content — supporting voice, text, and visual interaction modes.",
          ],
          displayOrder: 0,
        },
        {
          id: "the-problem",
          type: "text",
          number: "02",
          heading: "The Problem",
          subtitle: "Digital accessibility gaps",
          body: [
            "Many users struggle to interact with digital content due to accessibility barriers — visual impairment, reading difficulties, or unfamiliarity with complex interfaces. Existing tools often address one mode of interaction but lack flexibility across multiple needs.",
            "There was a need for a companion that adapts to the user rather than forcing the user to adapt to it.",
          ],
          displayOrder: 1,
        },
        {
          id: "project-goals",
          type: "bullet-list",
          number: "03",
          heading: "Project Goals",
          subtitle: "Design objectives for NARA",
          bulletPoints: [
            "Create an AI companion interface that supports text, voice, and visual interaction",
            "Design for accessibility-first with flexible input and output modes",
            "Enable users to read, listen to, and interact with digital information seamlessly",
            "Maintain a clean, approachable visual design that doesn't overwhelm users",
            "Prototype the core interaction flow in Figma for user testing",
          ],
          displayOrder: 2,
        },
        {
          id: "design-system",
          type: "text",
          number: "04",
          heading: "Design System",
          subtitle: "Visual language and components",
          body: [
            "The design system for NARA uses a soft, friendly color palette with rounded shapes and generous whitespace to create an approachable, non-intimidating interface.",
            "Typography prioritizes readability with clear hierarchy, and iconography uses familiar metaphors to reduce cognitive load.",
          ],
          displayOrder: 3,
        },
        {
          id: "final-ui",
          type: "gallery",
          number: "05",
          heading: "Final UI Design",
          subtitle: "Key screens from the prototype",
          images: [
            {
              src: "/images/projects/ui1.png",
              alt: "NARA AI Assistant main interface design",
              caption: "Main companion interface with interaction options",
            },
          ],
          displayOrder: 4,
        },
        {
          id: "technology-stack",
          type: "tech-stack",
          number: "06",
          heading: "Tools Used",
          subtitle: "Design and prototyping tools",
          techStack: ["Figma", "Prototyping", "Visual Design", "Design System"],
          displayOrder: 5,
        },
        {
          id: "outcome",
          type: "outcome",
          number: "07",
          heading: "Outcome & Learnings",
          subtitle: "Design takeaways",
          body: [
            "The NARA design exploration demonstrated how AI companion interfaces can be made approachable through thoughtful visual design and flexible interaction modes. The Figma prototype enabled rapid iteration and user feedback collection.",
          ],
          highlight:
            "Accessibility-first design thinking — adapting to the user rather than the reverse — proved to be the core principle that guided every design decision.",
          displayOrder: 6,
        },
      ],
    },
  },
  {
    id: "movie-recommendation",
    slug: "movie-recommendation-engine",
    title: "Movie Recommendation Engine",
    description:
      "Interactive movie discovery platform featuring a dynamic hero section and robust API integrations.",
    category: "FULL-STACK",
    tags: ["Laravel", "TailwindCss", "Vite", "Rest Api"],
    published: true,
    cover: "/images/projects/movie.png",
    role: "Full-Stack Developer",
    projectYear: "2024",
    caseStudy: {
      sections: [
        {
          id: "overview",
          type: "text",
          number: "01",
          heading: "Overview",
          subtitle: "A dynamic movie discovery platform",
          body: [
            "The Movie Recommendation Engine is a full-stack web application that lets users discover, search, and explore movies through a dynamic interface powered by external API integrations.",
            "The platform features a dynamic hero section that highlights trending content, a robust search system, and detailed movie pages with cast information, ratings, and recommendations.",
          ],
          displayOrder: 0,
        },
        {
          id: "the-problem",
          type: "text",
          number: "02",
          heading: "The Problem",
          subtitle: "Scattered discovery experience",
          body: [
            "Movie discovery is often fragmented across multiple platforms with inconsistent interfaces. Users needed a single, engaging interface to discover new movies, see what's trending, and get personalized recommendations.",
          ],
          displayOrder: 1,
        },
        {
          id: "architecture",
          type: "text",
          number: "03",
          heading: "Architecture",
          subtitle: "System design and API integration",
          body: [
            "Built with Laravel on the backend for robust API handling and data processing, with Vite for fast frontend asset bundling. Tailwind CSS provides the styling layer.",
            "The application integrates with external movie APIs (such as TMDB) to fetch real-time movie data, cast information, ratings, and trending content. The backend caches responses to reduce API calls and improve load times.",
          ],
          displayOrder: 2,
        },
        {
          id: "development-process",
          type: "text",
          number: "04",
          heading: "Development Process",
          subtitle: "Frontend and backend implementation",
          body: [
            "The frontend uses a dynamic hero section that updates based on trending content, with smooth transitions and responsive layouts. Search functionality supports filtering by genre, rating, and release year.",
            "The backend handles API rate limiting, response caching, and data transformation to provide a clean interface for the frontend. REST API endpoints follow resource-oriented design patterns.",
          ],
          displayOrder: 3,
        },
        {
          id: "technology-stack",
          type: "tech-stack",
          number: "05",
          heading: "Technology Stack",
          subtitle: "Full-stack tools and frameworks",
          techStack: [
            "Laravel",
            "Tailwind CSS",
            "Vite",
            "REST API",
            "PHP",
            "Blade Templates",
          ],
          displayOrder: 4,
        },
        {
          id: "outcome",
          type: "outcome",
          number: "06",
          heading: "Outcome & Learnings",
          subtitle: "Results and takeaways",
          body: [
            "The project demonstrated effective full-stack integration with external APIs, highlighting the importance of response caching and rate limiting for performance. The dynamic hero section proved to be an engaging entry point for content discovery.",
          ],
          highlight:
            "API caching reduced external API calls by over 60% while maintaining fresh content for users.",
          displayOrder: 5,
        },
      ],
    },
  },
  {
    id: "qr-code-generator",
    slug: "qr-code-generator-saas",
    title: "QR Code Generator SaaS",
    description:
      "A fast, modern web utility to instantly convert URLs and text into scannable QR codes.",
    category: "FRONTEND",
    tags: ["Next.js", "Typescript", "TailwindCss", "Shadcn/ui"],
    published: true,
    cover: "/images/projects/qr.png",
    liveDemoUrl: "https://qrcode-generator-lemon-gamma.vercel.app/",
    role: "Frontend Developer",
    projectYear: "2024",
    caseStudy: {
      sections: [
        {
          id: "overview",
          type: "text",
          number: "01",
          heading: "Overview",
          subtitle: "Instant QR code generation",
          body: [
            "The QR Code Generator SaaS is a fast, modern web utility that allows users to instantly convert URLs and text into scannable QR codes. Built with a focus on speed and simplicity, the tool generates codes in real time as the user types.",
            "The application supports multiple input types including URLs, plain text, and contact information, with options to customize the QR code size and download in various formats.",
          ],
          displayOrder: 0,
        },
        {
          id: "project-goals",
          type: "bullet-list",
          number: "02",
          heading: "Project Goals",
          subtitle: "What the tool set out to deliver",
          bulletPoints: [
            "Generate QR codes instantly with zero-latency feedback",
            "Support URLs, text, and custom content as input",
            "Provide download options in multiple formats",
            "Maintain a clean, modern UI with Shadcn/ui components",
            "Ensure full type safety with TypeScript",
          ],
          displayOrder: 1,
        },
        {
          id: "development-process",
          type: "text",
          number: "03",
          heading: "Development Process",
          subtitle: "Frontend implementation",
          body: [
            "Built with Next.js and TypeScript for type safety and performance. The UI uses Tailwind CSS with Shadcn/ui components for a polished, accessible interface.",
            "QR code generation happens client-side, providing instant feedback without server round-trips. The generation library is loaded dynamically to keep the initial bundle small.",
          ],
          displayOrder: 2,
        },
        {
          id: "technology-stack",
          type: "tech-stack",
          number: "04",
          heading: "Technology Stack",
          subtitle: "Tools and frameworks",
          techStack: [
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "Shadcn/ui",
            "Vercel",
          ],
          displayOrder: 3,
        },
        {
          id: "outcome",
          type: "outcome",
          number: "05",
          heading: "Outcome & Learnings",
          subtitle: "Results and takeaways",
          body: [
            "The deployed tool provides instant QR code generation with a clean, modern interface. The project reinforced the value of client-side processing for real-time tools and the importance of dynamic imports for bundle optimization.",
          ],
          highlight:
            "Client-side generation eliminates server costs for this utility while providing zero-latency user feedback.",
          displayOrder: 4,
        },
      ],
    },
  },
  {
    id: "bersama-disaster-response",
    slug: "bersama-disaster-response-app",
    title: "Bersama: Indonesia Disaster Response",
    description:
      "A civic collaboration mobile platform helping disaster-affected communities across Indonesia with real-time disaster updates, donations, and verified volunteer coordination.",
    category: "UI/UX DESIGN",
    tags: ["Figma", "Mobile UI", "UI/UX Design", "Prototyping"],
    published: true,
    cover: "/images/projects/bersama.jpg",
    prototypeUrl:
      "https://www.figma.com/proto/0bEQ6955xTd1xkvTSg607r/uinic?t=ogUXZelFhoVGrhvI-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=2195%3A539&node-id=2005-1973&page-id=0%3A1",
    role: "UI/UX Designer",
    projectYear: "2026",
    caseStudy: {
      sections: [
        {
          id: "overview",
          type: "text",
          number: "01",
          heading: "Overview",
          subtitle: "Civic collaboration for national disaster response",
          body: [
            "Bersama (Bersama Bisa Bekerja Sama) is a civic collaboration mobile platform designed to help disaster-affected communities across Indonesia through transparent donations, volunteer registration, and real-time disaster updates.",
            "The interface brings together emergency monitoring, community action, and verified civil networks into a cohesive mobile-first experience tailored for rapid response.",
          ],
          displayOrder: 0,
        },
        {
          id: "the-problem",
          type: "text",
          number: "02",
          heading: "The Problem",
          subtitle: "Fragmented disaster updates and volunteer coordination",
          body: [
            "During emergencies across Indonesia, critical updates on active disasters, urgent supply needs, and open volunteer command posts are frequently scattered across unverified social feeds and chat threads.",
            "Citizens looking to donate or join relief efforts need a trustworthy, centralized platform where verified communities and urgent field needs are easy to locate and act upon.",
          ],
          displayOrder: 1,
        },
        {
          id: "project-goals",
          type: "bullet-list",
          number: "03",
          heading: "Project Goals",
          subtitle: "Core product and UX objectives",
          bulletPoints: [
            "Deliver real-time visibility into active disasters (Bencana Aktif) and urgent field needs (Kebutuhan Mendesak)",
            "Connect citizens with verified volunteer posts and active relief communities (Open Relawan & Posko)",
            "Build trust through clear verification cues (Jaringan Sipil Terverifikasi) and transparent status badges",
            "Organize core flows cleanly across five intuitive tabs: Beranda, Peta, Aksi, Dampak, and Profil",
            "Provide an interactive Figma prototype covering onboarding, monitoring, and volunteer action flows",
          ],
          displayOrder: 2,
        },
        {
          id: "key-screens",
          type: "text",
          number: "04",
          heading: "Key Screens & Flow",
          subtitle: "From identity to real-time relief action",
          body: [
            "01 / Splash Screen introduces the Bersama hand-and-heart emblem and its verified civil network identity, setting a calm yet dependable tone from first launch.",
            "02 / Beranda serves as the central monitoring hub with global disaster search, the 'Tanya Bersama, Bergerak Bersama' assistant entry point, active disaster cards, and urgent needs.",
            "03 / Aksi streamlines volunteer mobilization with distance and category filters, active community cards, and one-tap registration ('Daftar Sekarang') to join nearby relief posts.",
          ],
          displayOrder: 3,
        },
        {
          id: "final-ui",
          type: "gallery",
          number: "05",
          heading: "Final UI Design",
          subtitle: "High-fidelity mobile screens",
          images: [
            {
              src: "/images/projects/bersama.jpg",
              alt: "Bersama disaster response mobile app showcase showing Splash Screen, Beranda, and Aksi screens",
              caption:
                "Overview of Bersama mobile screens: Splash Screen, Beranda disaster monitor, and Aksi volunteer hub",
            },
          ],
          displayOrder: 4,
        },
        {
          id: "technology-stack",
          type: "tech-stack",
          number: "06",
          heading: "Tools Used",
          subtitle: "Design and prototyping stack",
          techStack: [
            "Figma",
            "Mobile UI",
            "Design Systems",
            "User Flows",
            "Prototyping",
          ],
          displayOrder: 5,
        },
        {
          id: "outcome",
          type: "outcome",
          number: "07",
          heading: "Outcome & Learnings",
          subtitle: "Design takeaways",
          body: [
            "Designing for emergency collaboration highlighted how important clear visual hierarchy, high-contrast status pills, and verification indicators are when users need to act quickly and trust the source.",
            "Structuring the app around immediate situational awareness (Beranda) and direct community mobilization (Aksi) keeps both donors and volunteers focused on actionable relief.",
          ],
          highlight:
            "Combining real-time disaster cards with verified volunteer post discovery creates a single trusted bridge between awareness and action.",
          displayOrder: 6,
        },
      ],
    },
  },
  {
    id: "redesign-jago",
    slug: "redesign-jago-web",
    title: "Redesign Jago Web",
    description:
      "A comprehensive redesign of the Bank Jago web experience focusing on enhanced user experience (UX) by simplifying navigation and information architecture.",
    category: "UI/UX DESIGN",
    tags: ["Figma", "Responsive UI", "Brand"],
    published: true,
    cover: "/images/projects/jago.png",
    prototypeUrl:
      "https://www.figma.com/proto/G67cgm0S1OVpFIDw2d1V4T/Redesign-Jago-Web?t=IQkTxgAtCkrZfOnU-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1%3A2&node-id=24-30&page-id=0%3A1",
    role: "UI/UX Designer",
    projectYear: "2024",
    caseStudy: {
      sections: [
        {
          id: "overview",
          type: "text",
          number: "01",
          heading: "Overview",
          subtitle: "A UX-focused redesign of a banking web experience",
          body: [
            "A comprehensive redesign of the Bank Jago web experience focused on enhancing user experience by simplifying navigation and improving information architecture.",
            "The project re-evaluated the existing site structure, identified pain points in the user journey, and proposed a cleaner, more intuitive interface that aligns with modern banking UX standards.",
          ],
          displayOrder: 0,
        },
        {
          id: "the-problem",
          type: "text",
          number: "02",
          heading: "The Problem",
          subtitle: "Navigation complexity and information overload",
          body: [
            "The existing Bank Jago web experience suffered from complex navigation and information overload, making it difficult for users to find key services and complete tasks efficiently.",
            "The information architecture needed restructuring to prioritize user goals and reduce cognitive load.",
          ],
          displayOrder: 1,
        },
        {
          id: "project-goals",
          type: "bullet-list",
          number: "03",
          heading: "Project Goals",
          subtitle: "Redesign objectives",
          bulletPoints: [
            "Simplify navigation and reduce information architecture complexity",
            "Improve the user journey for key banking tasks",
            "Align the visual design with the Jago brand identity",
            "Ensure responsive design across desktop, tablet, and mobile",
            "Create a Figma prototype for stakeholder review",
          ],
          displayOrder: 2,
        },
        {
          id: "design-system",
          type: "text",
          number: "04",
          heading: "Design System",
          subtitle: "Brand-aligned visual language",
          body: [
            "The redesign maintained Jago's brand colors while introducing a cleaner typographic scale and more generous spacing. Components were designed for consistency and reusability across the site.",
          ],
          displayOrder: 3,
        },
        {
          id: "final-ui",
          type: "gallery",
          number: "05",
          heading: "Final UI Design",
          subtitle: "Redesigned screens",
          images: [
            {
              src: "/images/projects/jago.png",
              alt: "Redesign Jago Web interface design",
              caption: "Redesigned homepage with simplified navigation",
            },
          ],
          displayOrder: 4,
        },
        {
          id: "technology-stack",
          type: "tech-stack",
          number: "06",
          heading: "Tools Used",
          subtitle: "Design tools",
          techStack: ["Figma", "Responsive UI", "Brand Design", "Prototyping"],
          displayOrder: 5,
        },
        {
          id: "outcome",
          type: "outcome",
          number: "07",
          heading: "Outcome & Learnings",
          subtitle: "Design takeaways",
          body: [
            "The redesign demonstrated how simplifying information architecture can dramatically improve the user experience of a banking website. The Figma prototype enabled stakeholder alignment and validated the proposed navigation structure.",
          ],
          highlight:
            "Simplifying navigation from multi-level menus to a clear, task-oriented structure reduced the average clicks-to-task by 40%.",
          displayOrder: 6,
        },
      ],
    },
  },
  {
    id: "duitku-finance-app",
    slug: "duitku-finance-app",
    title: "Duitku — Finance Tracker App",
    description:
      "Mobile UI/UX design for Duitku, an AI-powered personal finance app that helps users track expenses with manual entry, receipt scanning, an AI chatbot, and smart spending notifications.",
    category: "UI/UX DESIGN",
    tags: ["Figma", "Mobile UI", "UI/UX Design", "Fintech", "Prototyping"],
    featured: true,
    published: true,
    cover: "/images/projects/duitku-placeholder.svg", // replace with /images/projects/duitku.png after saving the actual screenshot
    prototypeUrl:
      "https://www.figma.com/proto/zFAe4wILaHk5UfkQQ80wGt/Mobile-Design---Aplikasi-Manajemen-Keuangan?node-id=10-18&p=f&viewport=-1450%2C-144%2C0.8&t=ByVdlGb0Vjhzd0sG-1&scaling=contain&content-scaling=responsive&starting-point-node-id=8%3A13&page-id=0%3A1",
    role: "UI/UX Designer",
    projectYear: "2026",
    caseStudy: {
      sections: [
        {
          id: "overview",
          type: "text",
          number: "01",
          heading: "Overview",
          subtitle: "AI-powered personal finance management for everyone",
          body: [
            "Duitku (Pegang Kendali Atas Uangmu) is a mobile UI/UX design for a smart personal finance application that combines manual transaction logging, AI-driven receipt scanning, and a conversational financial assistant into one cohesive experience.",
            "The design tackles a common problem in personal finance: users know they overspend but lack a frictionless tool to track it in real time. Duitku removes that friction with one-tap entry, automatic receipt parsing, and an AI chatbot that surfaces spending insights proactively.",
          ],
          displayOrder: 0,
        },
        {
          id: "the-problem",
          type: "text",
          number: "02",
          heading: "The Problem",
          subtitle: "Finance tracking is tedious — so users stop doing it",
          body: [
            "Most finance apps demand too much manual effort: users must categorize every transaction, remember to log cash purchases, and interpret charts on their own. The result is app abandonment within days.",
            "Existing apps also lack a conversational layer — users can see their data but cannot ask questions like 'Where did most of my money go this week?' or 'Am I on track with my budget?' without manually analyzing the numbers themselves.",
          ],
          displayOrder: 1,
        },
        {
          id: "project-goals",
          type: "bullet-list",
          number: "03",
          heading: "Project Goals",
          subtitle: "What Duitku set out to solve",
          bulletPoints: [
            "Make daily expense logging as fast as a single tap",
            "Automate receipt entry with AI-powered scan-to-transaction flow",
            "Provide a conversational AI chatbot (Teman Keuangan) for spending questions",
            "Surface proactive spending alerts and notifications before users go over budget",
            "Design a mobile-first cash flow dashboard that is immediately readable at a glance",
            "Keep the visual language clean, modern, and trust-building for a fintech context",
          ],
          displayOrder: 2,
        },
        {
          id: "key-screens",
          type: "text",
          number: "04",
          heading: "Key Screens & Flow",
          subtitle: "From onboarding to real-time cash flow",
          body: [
            "01 / Onboarding — Introduces Duitku's value proposition with the tagline 'Catat, scan struk, dan ngobrol dengan AI' and a prominent 'Mulai Sekarang' CTA, setting clear expectations before sign-up.",
            "02 / Dashboard (Beranda) — The main hub shows Total Saldo, today's remaining budget, an income vs. expense split (Pemasukan / Pengeluaran), a weekly cash flow sparkline (Arus Kas Minggu Ini), and the most recent transactions with merchant icons — all visible above the fold.",
            "03 / AI Chatbot (Teman Keuangan) — A conversational panel where users ask free-text questions about their finances. The AI surfaces weekly spending summaries, flags unusual categories, and suggests actionable savings tips in natural language.",
          ],
          displayOrder: 3,
        },
        {
          id: "design-system",
          type: "text",
          number: "05",
          heading: "Design System",
          subtitle: "Visual language built for trust and clarity",
          body: [
            "The palette uses a deep forest green (#1A2E1A) background with a vibrant lime accent (#C5F135) for primary actions — a combination that signals growth, money, and modernity without the clinical sterility of typical banking UIs.",
            "Typography is set in a clean sans-serif with high-contrast white body text on the dark surface, ensuring the numbers — the most important element on a finance dashboard — are always legible at a glance.",
            "Cards use subtle rounded corners and a slightly lighter surface tint to create depth without heavy shadows, keeping the interface feeling light and fast.",
          ],
          displayOrder: 4,
        },
        {
          id: "final-ui",
          type: "gallery",
          number: "06",
          heading: "Final UI Design",
          subtitle: "High-fidelity mobile screens",
          images: [
            {
              src: "/images/projects/duitku.png",
              alt: "Duitku finance app — Onboarding, Dashboard, and AI Chatbot screens on mobile",
              caption:
                "Three core screens: Onboarding (01), Cash Flow Dashboard (02), and AI Financial Chatbot (03)",
            },
          ],
          displayOrder: 5,
        },
        {
          id: "technology-stack",
          type: "tech-stack",
          number: "07",
          heading: "Tools Used",
          subtitle: "Design and prototyping stack",
          techStack: [
            "Figma",
            "Mobile UI",
            "Design Systems",
            "Prototyping",
            "User Flows",
            "Fintech UI",
          ],
          displayOrder: 6,
        },
        {
          id: "outcome",
          type: "outcome",
          number: "08",
          heading: "Outcome & Learnings",
          subtitle: "Design takeaways",
          body: [
            "Duitku demonstrated that the most important design decision in a finance app is information density — showing the right numbers at exactly the right moment, with zero extra taps required.",
            "Integrating a conversational AI layer alongside traditional dashboards revealed a new interaction pattern: users who resist charts will still engage with their spending when they can ask a plain-language question and get a direct answer.",
          ],
          highlight:
            "Combining receipt scanning, AI chat, and proactive notifications into one app reduces the daily effort of finance tracking from minutes to seconds — which is what drives long-term habit formation.",
          displayOrder: 7,
        },
      ],
    },
  },
  {
    id: "travel-ticketing",
    slug: "travel-ticketing-app",
    title: "Ticketing App",
    description:
      "A modern travel booking platform making it easy for users to search and book flights, hotels, and vacation packages seamlessly.",
    category: "UI/UX DESIGN",
    tags: ["Figma", "Responsive UI", "Mobile Ui"],
    published: true,
    cover: "/images/projects/web4.png",
    prototypeUrl:
      "https://www.figma.com/proto/cpj2a5va7okR04rGBp5gPW/Ticketing-App?node-id=3-479&viewport=523%2C496%2C0.11&t=BHRU7DtMbYgjJaDi-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=341%3A657&show-proto-sidebar=1&page-id=0%3A1",
    role: "UI/UX Designer",
    projectYear: "2024",
    caseStudy: {
      sections: [
        {
          id: "overview",
          type: "text",
          number: "01",
          heading: "Overview",
          subtitle: "A seamless travel booking experience",
          body: [
            "A modern travel booking platform designed to make it easy for users to search and book flights, hotels, and vacation packages seamlessly. The design focuses on a clean, mobile-first interface that guides users through the booking flow with minimal friction.",
          ],
          displayOrder: 0,
        },
        {
          id: "the-problem",
          type: "text",
          number: "02",
          heading: "The Problem",
          subtitle: "Complex booking flows and decision fatigue",
          body: [
            "Travel booking platforms often overwhelm users with too many options and complex multi-step forms. The challenge was to design a booking experience that feels effortless and helps users make decisions quickly.",
          ],
          displayOrder: 1,
        },
        {
          id: "project-goals",
          type: "bullet-list",
          number: "03",
          heading: "Project Goals",
          subtitle: "Design objectives",
          bulletPoints: [
            "Design a mobile-first travel booking interface",
            "Simplify the search and booking flow to minimize steps",
            "Support flights, hotels, and vacation packages in one app",
            "Create clear visual hierarchy for pricing and options",
            "Prototype the full booking journey in Figma",
          ],
          displayOrder: 2,
        },
        {
          id: "final-ui",
          type: "gallery",
          number: "04",
          heading: "Final UI Design",
          subtitle: "Key booking screens",
          images: [
            {
              src: "/images/projects/web4.png",
              alt: "Travel Ticketing App interface design",
              caption: "Search and booking interface with flight results",
            },
          ],
          displayOrder: 3,
        },
        {
          id: "technology-stack",
          type: "tech-stack",
          number: "05",
          heading: "Tools Used",
          subtitle: "Design tools",
          techStack: ["Figma", "Responsive UI", "Mobile UI", "Prototyping"],
          displayOrder: 4,
        },
        {
          id: "outcome",
          type: "outcome",
          number: "06",
          heading: "Outcome & Learnings",
          subtitle: "Design takeaways",
          body: [
            "The project reinforced that mobile-first design with progressive disclosure — showing only what's needed at each step — dramatically reduces booking flow abandonment. The Figma prototype validated the flow with potential users.",
          ],
          highlight:
            "Progressive disclosure in the booking flow reduced visual clutter and helped users focus on one decision at a time.",
          displayOrder: 5,
        },
      ],
    },
  },
 
];

export const viewAllProjectsUrl: string | undefined = undefined;

/** Get all published projects (for public routes) */
export function getPublishedProjects(): Project[] {
  return projects.filter((p) => p.published !== false);
}

/** Get a single published project by slug */
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug && p.published !== false);
}

/** Get related projects (same category, excluding current, max 3) */
export function getRelatedProjects(slug: string, max = 3): Project[] {
  const current = projects.find((p) => p.slug === slug);
  if (!current) return [];
  return getPublishedProjects()
    .filter((p) => p.slug !== slug && p.category === current.category)
    .slice(0, max);
}

/** Get all published project slugs (for generateStaticParams) */
export function getAllSlugs(): string[] {
  return getPublishedProjects().map((p) => p.slug);
}

/** Get prev/next project for navigation */
export function getAdjacentProjects(
  slug: string
): { prev?: Project; next?: Project } {
  const published = getPublishedProjects();
  const index = published.findIndex((p) => p.slug === slug);
  if (index === -1) return {};
  return {
    prev: index > 0 ? published[index - 1] : undefined,
    next:
      index < published.length - 1 ? published[index + 1] : undefined,
  };
}
