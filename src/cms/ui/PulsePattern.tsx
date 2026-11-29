// Motif signature : cercles concentriques pointillés évoquant une onde de pouls,
// avec un point d'accent au centre. Purement décoratif (aria-hidden).


interface Props {
  className?: string;
  tone?: "light" | "accent";
  /** Point d'accent central (à masquer quand du texte passe dessus). */
  dot?: boolean;
}

export function PulsePattern(props: Props) {
  const { className = "", tone = "light", dot: showDot = true } = props;
  const stroke = tone === "accent" ? "#F0D8BC" : "#FFFFFF";
  const dot = "#F0D8BC";
  return (
    <>
<svg
  className={className}
  viewBox="0 0 400 400"
  fill="none"
  aria-hidden="true"
  focusable="false"
>
  <circle cx="200" cy="200" r="40" stroke={stroke} strokeOpacity="0.55" strokeWidth="1" strokeDasharray="2 6" />
  <circle cx="200" cy="200" r="90" stroke={stroke} strokeOpacity="0.4" strokeWidth="1" strokeDasharray="2 7" />
  <circle cx="200" cy="200" r="145" stroke={stroke} strokeOpacity="0.3" strokeWidth="1" strokeDasharray="2 8" />
  <circle cx="200" cy="200" r="195" stroke={stroke} strokeOpacity="0.18" strokeWidth="1" strokeDasharray="2 9" />
  {showDot && <circle cx="200" cy="200" r="4" fill={dot} />}
</svg>
    </>
  );
}
