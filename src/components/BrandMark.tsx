interface BrandMarkProps {
  size?: number;
  className?: string;
}

/**
 * Three offset cards + a signal dot: a library, a stack, a working part.
 */
export function BrandMark({ size = 36, className }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <rect x="1.25" y="1.25" width="37.5" height="37.5" rx="7.5" fill="#151510" />
      <rect
        x="10.1"
        y="12.1"
        width="16.6"
        height="21.2"
        rx="2"
        fill="#f2eee2"
        transform="rotate(-8 10.1 12.1)"
      />
      <rect
        x="15.4"
        y="8.6"
        width="16.6"
        height="21.2"
        rx="2"
        fill="#ef4a1a"
        transform="rotate(4 15.4 8.6)"
      />
      <path
        d="M19.6 15.1h8.1M19.9 19.1h5.6"
        stroke="#151510"
        strokeWidth="1.8"
        strokeLinecap="round"
        transform="rotate(4 15.4 8.6)"
      />
      <circle cx="30.2" cy="29.6" r="3.25" fill="#f4c430" />
    </svg>
  );
}
