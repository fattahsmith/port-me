export type CharacterAnimState =
  | "idle"
  | "walking"
  | "looking"
  | "celebrating"
  | "waving";

export type MilestoneAccent = "sky" | "lime" | "purple" | "pink";

export interface JourneyMilestoneItem {
  id: string;
  number: string;
  category: "HIGH SCHOOL" | "INTERNSHIP" | "EDUCATION" | "ORGANIZATION";
  date: string;
  title: string;
  organization: string;
  logoSrc?: string;
  logoAlt: string;
  logoInitials: string;
  major?: string;
  focus?: string;
  description: string;
  keyAreas: string[];
  speechBubble: string;
  arrivalAnim: "waving" | "celebrating";
  accent: MilestoneAccent;
  isOngoing: boolean;
  /** Scroll progress center (0..1) where this milestone is reached */
  scrollTarget: number;
  /** Scroll progress range [start, end] where this milestone card & stop are active */
  scrollRange: [number, number];
  /** Camera X position in stage-width % when stopped at this milestone */
  cameraX: number;
  /** Horizontal character position in the pixel world (in stage-width %) */
  worldX: number;
  /** Building position in the pixel world (in stage-width %) */
  buildingWorldX: number;
  /** Short label for the progress bar */
  shortLabel: string;
}

export const SPRITE_ASSET_PATHS: Record<CharacterAnimState, string> = {
  idle: "/images/my-journey/character/idle.png",
  walking: "/images/my-journey/character/walk.png",
  looking: "/images/my-journey/character/look.png",
  celebrating: "/images/my-journey/character/celebrate.png",
  waving: "/images/my-journey/character/wave.png",
};

/**
 * Toggle to `true` once final PNG sprite sheets are placed in
 * `public/images/my-journey/character/`.
 */
export const USE_IMAGE_SPRITES = false;

export const JOURNEY_WORLD_CONFIG = {
  /** Total world width relative to stage viewport (330 = 330%) */
  worldWidthPercent: 330,
  /** Starting character X in stage-width % (near the school entrance) */
  startWorldX: 14,
  /** Starting camera X in stage-width % */
  startCameraX: 0,
  /** Final camera X in stage-width % */
  endCameraX: 230,
  /** Final character X in stage-width % */
  endWorldX: 286,
} as const;

export const journeyMilestones: JourneyMilestoneItem[] = [
  {
    id: "high-school",
    number: "01",
    category: "HIGH SCHOOL",
    date: "2023 - 2026",
    title: "Software Engineering Student",
    organization: "SMK Telekomunikasi Darul Ulum Jombang",
    logoSrc: "/images/journey/smk-telkom-du.jpg",
    logoAlt: "SMK Telekomunikasi Darul Ulum Jombang official logo",
    logoInitials: "SMK",
    major: "Rekayasa Perangkat Lunak (RPL)",
    description:
      "Started my journey in technology at SMK Telekomunikasi Darul Ulum Jombang, majoring in Software Engineering (RPL). This is where I developed my first interest in programming, web development, and software engineering.",
    keyAreas: [
      "Programming Fundamentals",
      "Web Development",
      "HTML, CSS, and JavaScript",
      "Database Fundamentals",
      "Software Development",
    ],
    speechBubble: "This is where my journey in technology began!",
    arrivalAnim: "waving",
    accent: "sky",
    isOngoing: false,
    scrollTarget: 0.21,
    scrollRange: [0.15, 0.27],
    cameraX: 20,
    worldX: 74,
    buildingWorldX: 96,
    shortLabel: "2023 SMK RPL",
  },
  {
    id: "internship",
    number: "02",
    category: "INTERNSHIP",
    date: "June 2025 - September 2025",
    title: "Junior Web Developer & Web Designer",
    organization: "Lab Akselerasi Mojokerto",
    logoSrc: "/images/journey/lab-akselerasi.jpg",
    logoAlt: "Lab Akselerasi Mojokerto official logo",
    logoInitials: "LA",
    description:
      "Started my professional journey through an internship at Lab Akselerasi Mojokerto, gaining practical experience in web development and web design.",
    keyAreas: [
      "Front-End Development",
      "Website Development",
      "UI/UX Design",
      "Practical Project Experience",
    ],
    speechBubble: "My professional journey started here!",
    arrivalAnim: "waving",
    accent: "lime",
    isOngoing: false,
    scrollTarget: 0.46,
    scrollRange: [0.40, 0.52],
    cameraX: 90,
    worldX: 144,
    buildingWorldX: 166,
    shortLabel: "2025 Internship",
  },
  {
    id: "education",
    number: "03",
    category: "EDUCATION",
    date: "2026 - Present",
    title: "D4 Manajemen Informatika Student",
    organization: "Universitas Negeri Surabaya (UNESA)",
    logoSrc: "/images/journey/unesa.jpg",
    logoAlt: "Universitas Negeri Surabaya (UNESA) official logo",
    logoInitials: "UN",
    description:
      "Continuing my academic journey at Universitas Negeri Surabaya, majoring in Applied Informatics Management while developing my technical knowledge and problem-solving skills.",
    keyAreas: [
      "Information Technology",
      "Software Development",
      "Programming",
      "Database Management",
      "Technology and Innovation",
    ],
    speechBubble: "Learning, growing, and building new things.",
    arrivalAnim: "celebrating",
    accent: "purple",
    isOngoing: true,
    scrollTarget: 0.71,
    scrollRange: [0.65, 0.77],
    cameraX: 160,
    worldX: 214,
    buildingWorldX: 236,
    shortLabel: "2026 UNESA",
  },
  {
    id: "organization",
    number: "04",
    category: "ORGANIZATION",
    date: "October 2026 - Present",
    title: "Core Team: Academy HIPSTER",
    organization: "Google Developer Groups on Campus (GDGOC) UNESA",
    logoSrc: "/images/journey/gdgoc-unesa.jpg",
    logoAlt: "Google Developer Groups on Campus (GDGOC) UNESA official logo",
    logoInitials: "GDG",
    focus: "UI/UX & Product Design",
    description:
      "Becoming part of the Core Team Academy HIPSTER at GDGOC UNESA, focusing on UI/UX and Product Design while contributing to collaborative learning and design development.",
    keyAreas: [
      "UI/UX Design",
      "Product Design",
      "Design Thinking",
      "Collaboration",
      "Teamwork",
    ],
    speechBubble: "Turning ideas into meaningful experiences.",
    arrivalAnim: "celebrating",
    accent: "pink",
    isOngoing: true,
    scrollTarget: 0.94,
    scrollRange: [0.89, 1.0],
    cameraX: 230,
    worldX: 286,
    buildingWorldX: 308,
    shortLabel: "2026 GDGOC",
  },
];
