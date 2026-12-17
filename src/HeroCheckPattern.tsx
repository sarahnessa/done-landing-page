const CHECKS = [
  [100, 115, 3.4, 0.24],
  [315, 74, 3.1, 0.18],
  [535, 155, 3.8, 0.2],
  [810, 90, 3.2, 0.22],
  [1050, 170, 3.5, 0.17],
  [205, 330, 3.3, 0.16],
  [445, 390, 3.9, 0.2],
  [700, 300, 3.1, 0.17],
  [930, 430, 3.6, 0.21],
  [1120, 350, 3.1, 0.16],
  [80, 585, 3.5, 0.19],
  [325, 680, 3.2, 0.2],
  [575, 565, 3.8, 0.16],
  [805, 710, 3.4, 0.22],
  [1045, 610, 3.2, 0.18],
] as const;

export default function HeroCheckPattern() {
  return (
    <>
      <svg
        aria-hidden="true"
        className="hero-rays-overlay pointer-events-none select-none absolute z-0"
        focusable="false"
        viewBox="0 0 1200 800"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient
            id="hero-ray-mask-gradient"
            gradientUnits="userSpaceOnUse"
            x1="1200"
            y1="0"
            x2="0"
            y2="800"
          >
            <stop offset="0" stopColor="white" stopOpacity="0.9" />
            <stop offset="0.45" stopColor="white" stopOpacity="0.68" />
            <stop offset="0.78" stopColor="white" stopOpacity="0.2" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <mask id="hero-ray-mask" maskUnits="userSpaceOnUse">
            <rect width="1200" height="800" fill="url(#hero-ray-mask-gradient)" />
          </mask>
          <filter id="hero-ray-softness" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="18" />
          </filter>
        </defs>
        <g
          className="hero-rays origin-top-right motion-reduce:animate-none"
          mask="url(#hero-ray-mask)"
          filter="url(#hero-ray-softness)"
        >
          <path d="M 1200 0 1110 0 390 800 210 800 Z" />
          <path d="M 1200 0 1200 105 710 800 550 800 Z" />
          <path d="M 1200 0 1200 250 980 800 840 800 Z" />
          <path d="M 1200 0 1010 0 0 470 0 320 Z" />
          <path d="M 1200 0 820 0 0 220 0 110 Z" />
        </g>
      </svg>
      <svg
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 z-0 h-full w-full hero-check-pattern"
        focusable="false"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {CHECKS.map(([x, y, scale, opacity]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
            <polyline
              points="0,0 3,3 10,-4"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="butt"
              strokeLinejoin="miter"
            />
          </g>
        ))}
      </svg>
    </>
  );
}
