import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function ArrowRight({ size = 16, ...props }: IconProps & { size?: number }) {
  return (
    <svg viewBox="0 0 20 20" width={size} height={size} {...base} {...props}>
      <path d="M3 10h13M11 4.5 16.5 10 11 15.5" />
    </svg>
  );
}

export function ArrowUpRight({ size = 16, ...props }: IconProps & { size?: number }) {
  return (
    <svg viewBox="0 0 20 20" width={size} height={size} {...base} {...props}>
      <path d="M5 15 15 5M6 5h9v9" />
    </svg>
  );
}

export function ArrowLeft({ size = 16, ...props }: IconProps & { size?: number }) {
  return (
    <svg viewBox="0 0 20 20" width={size} height={size} {...base} {...props}>
      <path d="M17 10H4M9 4.5 3.5 10 9 15.5" />
    </svg>
  );
}

export function ArrowDown({ size = 16, ...props }: IconProps & { size?: number }) {
  return (
    <svg viewBox="0 0 20 20" width={size} height={size} {...base} {...props}>
      <path d="M10 3v13M4.5 11 10 16.5 15.5 11" />
    </svg>
  );
}

export function ChevronDown({ size = 14, ...props }: IconProps & { size?: number }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} {...base} {...props}>
      <path d="m3 6 5 5 5-5" />
    </svg>
  );
}

export function ChevronUp({ size = 14, ...props }: IconProps & { size?: number }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} {...base} {...props}>
      <path d="m3 10 5-5 5 5" />
    </svg>
  );
}

export function ChevronLeft({ size = 16, ...props }: IconProps & { size?: number }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} {...base} {...props}>
      <path d="m10 3-5 5 5 5" />
    </svg>
  );
}

export function ChevronRight({ size = 16, ...props }: IconProps & { size?: number }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} {...base} {...props}>
      <path d="m6 3 5 5-5 5" />
    </svg>
  );
}

export function SearchIcon({ size = 18, ...props }: IconProps & { size?: number }) {
  return (
    <svg viewBox="0 0 20 20" width={size} height={size} {...base} {...props}>
      <circle cx="8.75" cy="8.75" r="5.25" />
      <path d="m12.75 12.75 4 4" />
    </svg>
  );
}

export function CloseIcon({ size = 16, ...props }: IconProps & { size?: number }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} {...base} {...props}>
      <path d="m3 3 10 10M13 3 3 13" />
    </svg>
  );
}

export function CheckIcon({ size = 16, ...props }: IconProps & { size?: number }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} {...base} {...props}>
      <path d="m2.5 8.5 3.6 3.4 7.4-7.8" />
    </svg>
  );
}

export function PlusIcon({ size = 16, ...props }: IconProps & { size?: number }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} {...base} {...props}>
      <path d="M8 2.5v11M2.5 8h11" />
    </svg>
  );
}

export function MenuIcon({ size = 22, ...props }: IconProps & { size?: number }) {
  return (
    <svg viewBox="0 0 22 22" width={size} height={size} {...base} {...props}>
      <path d="M3 6h16M3 11h16M3 16h16" />
    </svg>
  );
}

export function CopyIcon({ size = 15, ...props }: IconProps & { size?: number }) {
  return (
    <svg viewBox="0 0 18 18" width={size} height={size} {...base} {...props}>
      <rect x="6.2" y="6.2" width="9.3" height="9.3" rx="1.4" />
      <path d="M11.8 6.2V3.6a1.1 1.1 0 0 0-1.1-1.1H3.6a1.1 1.1 0 0 0-1.1 1.1v7.1a1.1 1.1 0 0 0 1.1 1.1h2.6" />
    </svg>
  );
}

export function DownloadIcon({ size = 15, ...props }: IconProps & { size?: number }) {
  return (
    <svg viewBox="0 0 18 18" width={size} height={size} {...base} {...props}>
      <path d="M9 2v10M4.8 8 9 12.2 13.2 8M2.8 15.4h12.4" />
    </svg>
  );
}

export function PrintIcon({ size = 15, ...props }: IconProps & { size?: number }) {
  return (
    <svg viewBox="0 0 18 18" width={size} height={size} {...base} {...props}>
      <path d="M4.5 6V2.4h9V6M4.5 13.2H3a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v5.2a1 1 0 0 1-1 1h-1.5" />
      <rect x="4.5" y="10.8" width="9" height="4.8" rx=".5" />
    </svg>
  );
}

export function TrashIcon({ size = 15, ...props }: IconProps & { size?: number }) {
  return (
    <svg viewBox="0 0 18 18" width={size} height={size} {...base} {...props}>
      <path d="M3 5h12M7 5V3.2h4V5M4.5 5l.7 10.2h7.6L13.5 5M7.5 8v4.2M10.5 8v4.2" />
    </svg>
  );
}

export function DragHandle({ size = 16, ...props }: IconProps & { size?: number }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} fill="currentColor" aria-hidden {...props}>
      <circle cx="5.5" cy="4" r="1.2" />
      <circle cx="10.5" cy="4" r="1.2" />
      <circle cx="5.5" cy="8" r="1.2" />
      <circle cx="10.5" cy="8" r="1.2" />
      <circle cx="5.5" cy="12" r="1.2" />
      <circle cx="10.5" cy="12" r="1.2" />
    </svg>
  );
}

export function LinkIcon({ size = 15, ...props }: IconProps & { size?: number }) {
  return (
    <svg viewBox="0 0 18 18" width={size} height={size} {...base} {...props}>
      <path d="M7.4 10.6a3.2 3.2 0 0 0 4.5 0l2.3-2.3a3.2 3.2 0 0 0-4.5-4.5L8.6 4.9" />
      <path d="M10.6 7.4a3.2 3.2 0 0 0-4.5 0L3.8 9.7a3.2 3.2 0 0 0 4.5 4.5l1.1-1.1" />
    </svg>
  );
}

export function StarIcon({ size = 16, ...props }: IconProps & { size?: number }) {
  return (
    <svg viewBox="0 0 20 20" width={size} height={size} fill="currentColor" aria-hidden {...props}>
      <path d="M10 1.5c.35 4.88 3.62 8.15 8.5 8.5-4.88.35-8.15 3.62-8.5 8.5-.35-4.88-3.62-8.15-8.5-8.5 4.88-.35 8.15-3.62 8.5-8.5Z" />
    </svg>
  );
}

export function SparkIcon({ size = 16, ...props }: IconProps & { size?: number }) {
  return (
    <svg viewBox="0 0 20 20" width={size} height={size} {...base} {...props}>
      <path d="M10 2v5M10 13v5M2 10h5M13 10h5M4.3 4.3l3.5 3.5M12.2 12.2l3.5 3.5M15.7 4.3l-3.5 3.5M7.8 12.2l-3.5 3.5" />
    </svg>
  );
}

export function WarningIcon({ size = 14, ...props }: IconProps & { size?: number }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} {...base} {...props}>
      <path d="M8 2.2 14.3 13.4H1.7L8 2.2Z" />
      <path d="M8 6.2v3.3M8 11.4v.3" />
    </svg>
  );
}
