export function LaserWordmark({ className = "h-6 w-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 264 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="laserCyanAExact"
          x1="66"
          y1="4"
          x2="104"
          y2="36"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
      </defs>

      {/* L */}
      <path d="M2 4H14V28H46V36H2V4Z" fill="#FFFFFF" />

      {/* A (wide bold geometric A with cyan gradient, matching reference) */}
      <path
        d="M54 36L77.5 4H89.5L113 36H100.2L83.5 12.2L66.8 36H54Z"
        fill="url(#laserCyanAExact)"
      />
      <path
        d="M68.5 29.5H98.5L95.2 24.5H71.8L68.5 29.5Z"
        fill="url(#laserCyanAExact)"
      />

      {/* S */}
      <path
        d="M121 28.5H151V22.5H128C122.5 22.5 119.5 19.8 119.5 15V11.5C119.5 6.7 122.5 4 128 4H159.5V11H130.5V16.2H153.5C159 16.2 162 18.9 162 23.7V28.5C162 33.3 159 36 153.5 36H121V28.5Z"
        fill="#FFFFFF"
      />

      {/* E */}
      <path
        d="M170 4H209V11H181.5V16.5H202V23H181.5V29H209.5V36H170V4Z"
        fill="#FFFFFF"
      />

      {/* R */}
      <path
        d="M217 4H241.5C247.2 4 250.5 6.9 250.5 12V18.8C250.5 22.6 248.1 25 243.8 25.8L251.5 36H238.5L231.8 26.5H228V36H217V4ZM228 10.8V19.8H238.5V10.8H228Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}