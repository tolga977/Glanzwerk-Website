interface HeroSkylineProps {
  className?: string;
}

export default function HeroSkyline({ className = "" }: HeroSkylineProps) {
  return (
    <svg
      viewBox="0 0 1440 420"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <g fill="currentColor">
        <rect x="0" y="250" width="64" height="170" />
        <rect x="70" y="190" width="64" height="230" />
        <rect x="140" y="290" width="54" height="130" />
        <rect x="200" y="232" width="78" height="188" />

        <path d="M372 182h24l12-18 12 18h24v12h-72z" />
        <rect x="318" y="194" width="180" height="22" />
        <rect x="310" y="216" width="196" height="12" />
        <rect x="324" y="228" width="16" height="192" />
        <rect x="356" y="228" width="16" height="192" />
        <rect x="388" y="228" width="16" height="192" />
        <rect x="412" y="228" width="16" height="192" />
        <rect x="444" y="228" width="16" height="192" />
        <rect x="476" y="228" width="16" height="192" />
        <rect x="304" y="396" width="208" height="24" />

        <rect x="522" y="316" width="64" height="104" />
        <rect x="551" y="0" width="5" height="70" />
        <rect x="547" y="70" width="13" height="48" />
        <circle cx="553.5" cy="150" r="34" />
        <rect x="549" y="182" width="9" height="16" />
        <path d="M545 198h17l6 222h-29z" />

        <rect x="600" y="270" width="70" height="150" />
        <rect x="676" y="300" width="60" height="120" />
        <rect x="1180" y="296" width="62" height="124" />
        <rect x="1248" y="244" width="70" height="176" />
        <rect x="1324" y="330" width="40" height="90" />

        <rect x="1384" y="112" width="6" height="40" />
        <circle cx="1387" cy="158" r="14" />
        <path d="M1382 170h10l8 250h-26z" />
        <rect x="1404" y="268" width="36" height="152" />
      </g>
    </svg>
  );
}
