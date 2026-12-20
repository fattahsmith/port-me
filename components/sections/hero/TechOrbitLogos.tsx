"use client";

export type OrbitTechId =
  | "figma"
  | "nextjs"
  | "react"
  | "typescript"
  | "postgresql"
  | "tailwindcss";

export function TechOrbitLogo({
  id,
  className,
}: {
  id: OrbitTechId;
  className?: string;
}) {
  switch (id) {
    case "figma":
      return (
        <svg viewBox="0 0 38 57" className={className} aria-hidden="true">
          <path
            d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5Z"
            fill="#1ABCFE"
          />
          <path
            d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0Z"
            fill="#0ACF83"
          />
          <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" fill="#FF7262" />
          <path
            d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z"
            fill="#F24E1E"
          />
          <path
            d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z"
            fill="#A259FF"
          />
        </svg>
      );

    case "nextjs":
      return (
        <svg viewBox="0 0 180 180" className={className} aria-hidden="true">
          <circle cx="90" cy="90" r="88" fill="#111111" />
          <path
            d="M149.508 157.527L69.142 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.165 149.508 157.527Z"
            fill="#FFFFFF"
          />
          <rect x="115" y="54" width="12" height="72" fill="#FFFFFF" />
        </svg>
      );

    case "react":
      return (
        <svg viewBox="-11.5 -10.23174 23 20.46348" className={className} aria-hidden="true">
          <circle cx="0" cy="0" r="2.05" fill="#149ECA" />
          <g stroke="#149ECA" strokeWidth="1.15" fill="none">
            <ellipse rx="11" ry="4.2" />
            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
          </g>
        </svg>
      );

    case "typescript":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="6" fill="#3178C6" />
          <path
            d="M14 29h19v5.2h-6.6V52h-5.8V34.2H14V29Zm21.2 17.8c1.9 1.1 4.3 1.7 6.8 1.7 2.4 0 3.7-.9 3.7-2.2 0-1.3-1.1-2-4.1-3-4.6-1.5-7.1-3.8-7.1-7.4 0-4.4 3.6-7.4 9.1-7.4 2.8 0 5 .6 6.4 1.3l-1.4 4.8c-1.1-.6-2.9-1.2-5-1.2-2.2 0-3.3.9-3.3 2 0 1.3 1.2 1.9 4.5 3.1 4.7 1.6 6.8 3.9 6.8 7.5 0 4.5-3.4 7.7-9.8 7.7-3 0-5.9-.7-7.4-1.6l1.3-5.3Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "postgresql":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path
            d="M44.5 14.2c-3.8-2.3-8.7-2.6-12.5-1.1-3.8-1.5-8.7-1.2-12.5 1.1-5.8 3.5-8.4 11.2-6.1 18.8 1.5 5 5.1 9.5 9.1 11.1.6.2 1.1-.2 1.1-.8v-5.7c-1.7-1.1-3-3.1-3.4-5.4-.5-3.2.8-6.4 3.3-8.1 2.2-1.5 5.3-1.8 8.5-.4 3.2-1.4 6.3-1.1 8.5.4 2.5 1.7 3.8 4.9 3.3 8.1-.4 2.3-1.7 4.3-3.4 5.4v10.6c0 2.5 1.8 4.4 4.1 4.4 2.3 0 3.7-1.7 3.7-4.1 0-1.6-.9-2.8-2.2-3.2 2.4-2.8 4.1-6.9 4.8-11.1 1.6-8.4-1-16.5-6.2-19.9Z"
            fill="#336791"
            stroke="#111111"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="25.5" cy="27.5" r="2" fill="#FFFFFF" />
          <circle cx="38.5" cy="27.5" r="2" fill="#FFFFFF" />
          <path
            d="M32 30.5v16.5c0 3-1.9 5-4.3 5-2 0-3.4-1.3-3.7-3.1"
            fill="none"
            stroke="#111111"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case "tailwindcss":
      return (
        <svg viewBox="0 0 54 33" className={className} aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M27 0c-7.2 0-11.7 3.6-13.5 10.8 2.7-3.6 5.85-4.95 9.45-4.05 2.054.513 3.522 2.004 5.147 3.653C30.744 13.09 33.808 16.2 40.5 16.2c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C36.756 3.11 33.692 0 27 0ZM13.5 16.2C6.3 16.2 1.8 19.8 0 27c2.7-3.6 5.85-4.95 9.45-4.05 2.054.514 3.522 2.004 5.147 3.653C17.244 29.29 20.308 32.4 27 32.4c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C23.256 19.31 20.192 16.2 13.5 16.2Z"
            fill="#06B6D4"
          />
        </svg>
      );
  }
}
