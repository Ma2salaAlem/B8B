import { useId } from "react";

// Size the repeat in CSS pixels. A wider viewport adds motifs instead of stretching the weave.
export function TiletBorder({ height = 10, className = "" }: { height?: number; className?: string }) {
  const id = "tilet-" + useId().replace(/[^\w-]/g, "");
  return (
    <svg
      className={"tilet-band " + className}
      width="100%"
      height={height}
      style={{ height }}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern
          id={id}
          width={height * 6}
          height={height}
          patternUnits="userSpaceOnUse"
          viewBox="0 0 120 20"
        >
          <path fill="#1B4332" d="M0 0H120V20H0z" />
          <path fill="#D4AF37" d="M0 0H120V2H0zM0 18H120V20H0z" />
          {/* Crossing warp threads and paired lozenges */}
          <path
            d="M-15 18 0 2 15 18 30 2 45 18 60 2 75 18 90 2 105 18 120 2 135 18M-15 2 0 18 15 2 30 18 45 2 60 18 75 2 90 18 105 2 120 18 135 2"
            stroke="#D4AF37"
            strokeWidth="3.5"
            fill="none"
          />
          <path
            fill="#F5E9CB"
            d="M-5 10 0 5 5 10 0 15zM55 10 60 5 65 10 60 15zM115 10 120 5 125 10 120 15z"
          />
          <path
            d="M13 2 21 10 13 18M47 2 39 10 47 18M73 2 81 10 73 18M107 2 99 10 107 18"
            stroke="#F5E9CB"
            strokeWidth="3"
            fill="none"
          />
          <path d="M17 10 27 1H33L43 10 33 19H27z" fill="#B85D3B" />
          <path d="M77 10 87 1H93L103 10 93 19H87z" fill="#D4AF37" />
          <path d="M28 4H32V8H36V12H32V16H28V12H24V8H28Z" fill="#FFF2D4" />
          <path d="M88 4H92V8H96V12H92V16H88V12H84V8H88Z" fill="#1B4332" />
          <path fill="#B85D3B" d="M5 2H13L9 6zM47 2H55L51 6zM65 18H73L69 14zM107 18H115L111 14z" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

export function TiletField() {
  const id = "cloth-" + useId().replace(/[^\w-]/g, "");
  return (
    <svg className="tilet-field" width="100%" height="100%" aria-hidden="true">
      <defs>
        <pattern
          id={id}
          width="72"
          height="72"
          patternUnits="userSpaceOnUse"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M0 36 36 0 72 36 36 72ZM8 36 36 8 64 36 36 64ZM0 18 18 0M54 0 72 18M72 54 54 72M18 72 0 54" />
          <path
            fill="currentColor"
            stroke="none"
            d="M32 21H40V32H51V40H40V51H32V40H21V32H32ZM0 0H9L0 9ZM72 0H63L72 9ZM0 72H9L0 63ZM72 72H63L72 63Z"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
