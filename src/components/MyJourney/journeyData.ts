export type CharacterAnimState =
  | "idle"
  | "walking"
  | "looking"
  | "celebrating"
  | "waving";

export type MilestoneAccent = "lime" | "purple" | "pink";

export interface JourneyMilestoneItem {
  id: string;
  number: string;
  category: "INTERNSHIP" | "EDUCATION" | "ORGANIZATION";
  date: string;
  title: string;
  organization: string;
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
  /** Horizontal position in the 260%-wide pixel world (in stage-width %) */
  worldX: number;
  /** Building position in the 260%-wide pixel world (in stage-width %) */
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
  /** Total world width relative to stage viewport (260 = 260%) */
  worldWidthPercent: 260,
  /** Starting character X in stage-width % */
  startWorldX: 14,
  /** Starting camera X in stage-width % */
  startCameraX: 0,
  /** Final camera X in stage-width % */
  endCameraX: 152,
  /** Final character X in stage-width % */
  endWorldX: 214,
} as const;

export const journeyMilestones: JourneyMilestoneItem[] = [
  {
    id: "internship",
    number: "01",
    category: "INTERNSHIP",
    date: "June 2025 - September 2025",
    title: "Junior Web Developer & Web Designer",
    organization: "Lab Akselerasi Mojokerto",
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
    scrollTarget: 0.28,
    scrollRange: [0.22, 0.36],
    worldX: 76,
    buildingWorldX: 98,
    shortLabel: "2025 Internship",
  },
  {
    id: "education",
    number: "02",
    category: "EDUCATION",
    date: "2026 - Present",
    title: "D4 Manajemen Informatika Student",
    organization: "Universitas Negeri Surabaya (UNESA)",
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
    scrollTarget: 0.62,
    scrollRange: [0.55, 0.69],
    worldX: 144,
    buildingWorldX: 168,
    shortLabel: "2026 UNESA",
  },
  {
    id: "organization",
    number: "03",
    category: "ORGANIZATION",
    date: "October 2026 - Present",
    title: "Core Team: Academy HIPSTER",
    organization: "Google Developer Groups on Campus (GDGOC) UNESA",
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
    scrollTarget: 0.93,
    scrollRange: [0.85, 1.0],
    worldX: 212,
    buildingWorldX: 234,
    shortLabel: "2026 GDGOC",
  },
];

