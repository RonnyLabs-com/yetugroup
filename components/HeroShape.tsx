/** The green Z ribbon from the design. The photo is revealed to the right of its edge. */
export default function HeroShape() {
  return (
    <svg className="hero__shape" viewBox="360 0 740 292" preserveAspectRatio="xMinYMin meet" aria-hidden="true">
      <defs>
        <linearGradient id="coverFade" gradientUnits="userSpaceOnUse" x1="360" y1="0" x2="595" y2="0">
          <stop offset="0" stopColor="#061a22" stopOpacity=".82" />
          <stop offset="1" stopColor="#061a22" stopOpacity=".66" />
        </linearGradient>
        <linearGradient id="bandTop" gradientUnits="userSpaceOnUse" x1="553" y1="0" x2="672" y2="0">
          <stop offset="0" stopColor="#1fe068" />
          <stop offset=".55" stopColor="#12c552" stopOpacity=".95" />
          <stop offset="1" stopColor="#0fb84c" stopOpacity=".78" />
        </linearGradient>
        <linearGradient id="bandLow" gradientUnits="userSpaceOnUse" x1="0" y1="61" x2="0" y2="292">
          <stop offset="0" stopColor="#22e36b" />
          <stop offset=".25" stopColor="#14c955" stopOpacity=".95" />
          <stop offset=".55" stopColor="#0fae48" stopOpacity=".72" />
          <stop offset=".8" stopColor="#0c8f3c" stopOpacity=".35" />
          <stop offset="1" stopColor="#0c8f3c" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="lowSide" gradientUnits="userSpaceOnUse" x1="373" y1="0" x2="556" y2="-40">
          <stop offset="0" stopColor="#fff" />
          <stop offset=".5" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity=".55" />
        </linearGradient>
        <mask id="lowMask" maskUnits="userSpaceOnUse" x="340" y="0" width="760" height="292">
          <rect x="340" y="0" width="760" height="292" fill="url(#lowSide)" />
        </mask>
      </defs>
      <path className="hero__cover" d="M340 0 H595 L553 61 H512 Q495 61 488 74 L373 292 H340 Z" fill="url(#coverFade)" />
      <path d="M595 0 H672.5 L647 48 Q640.5 61 626 61 H553 Z" fill="url(#bandTop)" />
      <path d="M512 61 H556 L433 292 H373 L488 74 Q495 61 512 61 Z" fill="url(#bandLow)" mask="url(#lowMask)" />
    </svg>
  );
}
