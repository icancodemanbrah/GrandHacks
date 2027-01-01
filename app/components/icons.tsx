import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { className?: string };

function Base({ className = "size-4", children, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {children}
    </svg>
  );
}

export function ArrowUpRightIcon({ className = "size-4", ...props }: IconProps) {
  return (
    <Base className={`lucide lucide-arrow-up-right ${className}`} {...props}>
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </Base>
  );
}

export function ArrowRightIcon({ className = "size-4", ...props }: IconProps) {
  return (
    <Base className={`lucide lucide-arrow-right ${className}`} {...props}>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </Base>
  );
}

export function ArrowUpIcon({ className = "size-4", ...props }: IconProps) {
  return (
    <Base className={`lucide lucide-arrow-up ${className}`} {...props}>
      <path d="m5 12 7-7 7 7" />
      <path d="M12 19V5" />
    </Base>
  );
}

export function SunIcon({ className = "size-4", ...props }: IconProps) {
  return (
    <Base className={`lucide lucide-sun ${className}`} {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </Base>
  );
}

export function MoonIcon({ className = "size-4", ...props }: IconProps) {
  return (
    <Base className={`lucide lucide-moon ${className}`} {...props}>
      <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
    </Base>
  );
}

export function MenuIcon({ className = "size-5", ...props }: IconProps) {
  return (
    <Base className={`lucide lucide-menu ${className}`} {...props}>
      <path d="M4 7h16" />
      <path d="M4 17h16" />
    </Base>
  );
}

export function XIcon({ className = "size-5", ...props }: IconProps) {
  return (
    <Base className={`lucide lucide-x ${className}`} {...props}>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </Base>
  );
}

export function CheckIcon({ className = "size-4", ...props }: IconProps) {
  return (
    <Base className={`lucide lucide-check ${className}`} {...props}>
      <path d="M20 6 9 17l-5-5" />
    </Base>
  );
}

export function CopyIcon({ className = "size-4", ...props }: IconProps) {
  return (
    <Base className={`lucide lucide-copy ${className}`} {...props}>
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </Base>
  );
}

export function SearchIcon({ className = "size-4", ...props }: IconProps) {
  return (
    <Base className={`lucide lucide-search ${className}`} {...props}>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </Base>
  );
}

export function ChevronDownIcon({ className = "size-4", ...props }: IconProps) {
  return (
    <Base className={`lucide lucide-chevron-down ${className}`} {...props}>
      <path d="m6 9 6 6 6-6" />
    </Base>
  );
}

export function CalendarIcon({ className = "size-4", ...props }: IconProps) {
  return (
    <Base className={`lucide lucide-calendar ${className}`} {...props}>
      <path d="M8 2v4" />
      <path d="M16 2v4" />
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M3 10h18" />
    </Base>
  );
}

export function MailIcon({ className = "size-4", ...props }: IconProps) {
  return (
    <Base className={`lucide lucide-mail ${className}`} {...props}>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </Base>
  );
}

export type TopicIconName =
  | "team"
  | "laptop"
  | "demo"
  | "trophy"
  | "ai"
  | "code"
  | "chip"
  | "robot"
  | "game"
  | "rocket"
  | "heart"
  | "star"
  | "bulb"
  | "solo"
  | "sun"
  | "moon"
  | "search";

export function TopicIcon({ name, className = "size-5" }: { name: TopicIconName; className?: string }) {
  switch (name) {
    case "team":
      return (
        <Base className={className}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </Base>
      );
    case "laptop":
      return (
        <Base className={className}>
          <path d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z" />
          <path d="M20.054 15.987H3.946" />
        </Base>
      );
    case "demo":
      return (
        <Base className={className}>
          <path d="M2 3h20" />
          <path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3" />
          <path d="m7 21 5-5 5 5" />
        </Base>
      );
    case "trophy":
      return (
        <Base className={className}>
          <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
          <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
          <path d="M4 22h16" />
          <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
          <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
          <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
        </Base>
      );
    case "ai":
      return (
        <Base className={className}>
          <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
        </Base>
      );
    case "code":
      return (
        <Base className={className}>
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </Base>
      );
    case "chip":
      return (
        <Base className={className}>
          <rect width="12" height="12" x="6" y="6" rx="2" />
          <rect width="4" height="4" x="10" y="10" rx="1" />
          <path d="M9 2v4" />
          <path d="M15 2v4" />
          <path d="M9 18v4" />
          <path d="M15 18v4" />
          <path d="M2 9h4" />
          <path d="M2 15h4" />
          <path d="M18 9h4" />
          <path d="M18 15h4" />
        </Base>
      );
    case "robot":
      return (
        <Base className={className}>
          <path d="M12 8V4H8" />
          <rect width="16" height="12" x="4" y="8" rx="2" />
          <path d="M2 14h2" />
          <path d="M20 14h2" />
          <path d="M15 13v2" />
          <path d="M9 13v2" />
        </Base>
      );
    case "game":
      return (
        <Base className={className}>
          <line x1="6" x2="10" y1="12" y2="12" />
          <line x1="8" x2="8" y1="10" y2="14" />
          <line x1="15" x2="15.01" y1="13" y2="13" />
          <line x1="18" x2="18.01" y1="11" y2="11" />
          <rect width="20" height="12" x="2" y="6" rx="4" />
        </Base>
      );
    case "rocket":
      return (
        <Base className={className}>
          <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
          <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
          <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
          <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
        </Base>
      );
    case "heart":
      return (
        <Base className={className}>
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </Base>
      );
    case "star":
      return (
        <Base className={className}>
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </Base>
      );
    case "bulb":
      return (
        <Base className={className}>
          <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
          <path d="M9 18h6" />
          <path d="M10 22h4" />
        </Base>
      );
    case "solo":
      return (
        <Base className={className}>
          <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </Base>
      );
    case "sun":
      return <SunIcon className={className} />;
    case "moon":
      return <MoonIcon className={className} />;
    case "search":
      return <SearchIcon className={className} />;
  }
}
