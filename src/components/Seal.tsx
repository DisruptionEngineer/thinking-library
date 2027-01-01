import { useId } from "react";

interface SealProps {
  size?: number;
  className?: string;
}

/**
 * A printer's seal for the first edition. Rotates slowly in the hero,
 * sits still everywhere else.
 */
export function Seal({ size = 124, className = "" }: SealProps) {
  const rawId = useId();
  const id = `seal-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <svg
      viewBox="0 0 140 140"
      width={size}
      height={size}
      className={`seal ${className}`}
      aria-hidden="true"
      fill="none"
    >
      <defs>
        <path
          id={id}
          d="M 70,70 m -52,0 a 52,52 0 1,1 104,0 a 52,52 0 1,1 -104,0"
        />
      </defs>
      <circle cx="70" cy="70" r="68" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="70" cy="70" r="62" stroke="currentColor" strokeWidth="1" />
      <circle
        cx="70"
        cy="70"
        r="43"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="1.5 4"
      />
      <text className="seal__ring">
        <textPath href={`#${id}`} startOffset="0">
          THE THINKING LIBRARY · VOL. 01 · 24 PARTS · FREE TO USE ·
        </textPath>
      </text>
      <text x="70" y="80" textAnchor="middle" className="seal__num">
        24
      </text>
      <text x="70" y="94" textAnchor="middle" className="seal__label">
        PARTS
      </text>
      <path
        d="M70 35.5c.3 3.8 2.8 6.3 6.6 6.6-3.8.3-6.3 2.8-6.6 6.6-.3-3.8-2.8-6.3-6.6-6.6 3.8-.3 6.3-2.8 6.6-6.6Z"
        fill="currentColor"
      />
    </svg>
  );
}
