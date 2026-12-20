export type CertificateCategory =
  | "PROFESSIONAL"
  | "INTERNSHIP"
  | "BOOTCAMP"
  | "COMPETITION";

export type Certificate = {
  id: string;
  title: string;
  organization: string;
  issueDate?: string;
  credentialId?: string;
  category: CertificateCategory;
  image?: string;
  verificationUrl?: string;
  featured?: boolean;
};

export const certificates: Certificate[] = [
  {
    id: "microsoft-sc900",
    title: "Microsoft Certified: Security, Compliance, and Identity Fundamentals (SC-900)",
    organization: "Microsoft",
    issueDate: "13 August 2024",
    category: "PROFESSIONAL",
    image: "/images/sertif/microsoft.png",
    verificationUrl: undefined,
    featured: true,
  },
  {
    id: "internship-lab-akselerasi",
    title: "Internship Certificate",
    organization: "Lab Akselerasi",
    issueDate: "18 September 2025",
    category: "INTERNSHIP",
    image: "/images/sertif/psg.jpg",
    verificationUrl: undefined,
  },
  {
    id: "uiux-competition-hmituinsuka",
    title: "UI/UX Design Competition",
    organization: "hmituinsuka",
    issueDate: "02 December 2026",
    category: "COMPETITION",
    image: "/images/projects/sertif2.png",
    verificationUrl: undefined,
  },
  {
    id: "gayatama-webdev",
    title: "Gayatama Web Development Competition",
    organization: "GAYATAMA Universitas Surabaya",
    issueDate: "06 October 2026",
    category: "COMPETITION",
    image: "/images/projects/image1.png",
    verificationUrl: undefined,
  },
  {
    id: "ai-fundamentals-dicoding",
    title: "AI Fundamentals",
    organization: "Dicoding",
    issueDate: "06 October 2025",
    category: "BOOTCAMP",
    image: "/images/sertif/ai.png",
    verificationUrl: undefined,
  },
  {
    id: "bootcamp-dinamika",
    title: "Bootcamp Certificate",
    organization: "Universitas Dinamika",
    issueDate: "2025",
    category: "BOOTCAMP",
    image: "/images/sertif/dina.jpg",
    verificationUrl: undefined,
  },
  {
    id: "bootcamp-golang-telkom",
    title: "Golang Bootcamp Certificate",
    organization: "Telkom University",
    issueDate: "30 November 2024",
    category: "BOOTCAMP",
    image: "/images/sertif/golang.png",
    verificationUrl: undefined,
  },
  {
    id: "bootcamp-react-telkom",
    title: "React Bootcamp Certificate",
    organization: "Telkom University",
    issueDate: "1 December 2024",
    category: "BOOTCAMP",
    image: "/images/sertif/react.png",
    verificationUrl: undefined,
  },
  {
    id: "revou-software-engineering",
    title: "Software Engineering Bootcamp",
    organization: "RevoU",
    issueDate: "4 July 2025",
    category: "BOOTCAMP",
    image: "/images/sertif/sofwareen.png",
    verificationUrl: undefined,
  },
  {
    id: "myskill-uiux",
    title: "UI/UX Design Certificate",
    organization: "MySkill",
    issueDate: "8 August 2025",
    category: "BOOTCAMP",
    image: "/images/sertif/ui.png",
    verificationUrl: undefined,
  },
  {
    id: "participation-feb-aug-2024",
    title: "Participation Certificate",
    organization: "",
    issueDate: "February–August 2024",
    category: "BOOTCAMP",
    image: "/images/sertif/part.png",
    verificationUrl: undefined,
  },
  {
    id: "company-visit-himafortic",
    title: "Company Visit Certificate",
    organization: "HIMAFORTIC UNESA",
    issueDate: "08 October 2026",
    category: "BOOTCAMP",
    image: "/images/sertif/company.png",
    verificationUrl: undefined,
  },
];

/** Returns the featured certificate, falling back to the first entry */
export function getFeaturedCertificate(): Certificate {
  return certificates.find((c) => c.featured) ?? certificates[0];
}

/** Returns all non-featured certificates */
export function getGalleryCertificates(): Certificate[] {
  const featured = getFeaturedCertificate();
  return certificates.filter((c) => c.id !== featured.id);
}

/** Parse a 4-digit year from an issueDate string. Returns null if unparseable. */
export function parseIssueYear(issueDate?: string): number | null {
  if (!issueDate) return null;
  const match = issueDate.match(/\b(20\d{2})\b/);
  return match ? parseInt(match[1], 10) : null;
}

export type YearGroup = {
  year: number | null; // null = "Other"
  label: string;
  certificates: Certificate[];
};

/** Group certificates by issue year, newest first. Undated fall into year=null. */
export function groupByYear(certs: Certificate[]): YearGroup[] {
  const map = new Map<number | null, Certificate[]>();

  for (const cert of certs) {
    const year = parseIssueYear(cert.issueDate);
    const bucket = map.get(year) ?? [];
    bucket.push(cert);
    map.set(year, bucket);
  }

  // Sort: known years descending, null last
  const sorted = Array.from(map.entries()).sort(([a], [b]) => {
    if (a === null) return 1;
    if (b === null) return -1;
    return b - a;
  });

  return sorted.map(([year, certs]) => ({
    year,
    label: year !== null ? String(year) : "Other",
    certificates: certs,
  }));
}

/** All distinct filter values present in the certificate list */
export const certificateFilters = [
  "ALL",
  "PROFESSIONAL",
  "INTERNSHIP",
  "COMPETITION",
  "BOOTCAMP",
] as const;

export type CertificateFilter = (typeof certificateFilters)[number];
