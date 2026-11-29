// Médaillon de détail : cercle crème doublé d'un anneau pointillé, relié au
// point observé par un fil pointillé. Le contenu (slot) est découpé au cercle.
import { palette } from "./art.js";

interface Props {
  children?: import("react").ReactNode;
  id: string;
  cx: number;
  cy: number;
  r: number;
  /** Point observé sur le sujet, relié au médaillon. */
  from?: [number, number];
}

export function Loupe(props: Props) {
  const { id, cx, cy, r, from, children } = props;
  const fill = `url(#${id}-fill)`;
  // Point d'attache du fil sur le bord du cercle, dans la direction du sujet.
  let anchor: [number, number] | null = null;
  if (from) {
    const dx = from[0] - cx;
    const dy = from[1] - cy;
    const len = Math.hypot(dx, dy) || 1;
    anchor = [cx + (dx / len) * (r + 14), cy + (dy / len) * (r + 14)];
  }
  return (
    <>
<g>
  <defs>
    <clipPath id={`${id}-clip`}>
      <circle cx={cx} cy={cy} r={r - 1} />
    </clipPath>
    <radialGradient id={`${id}-fill`} cx="50%" cy="45%" r="60%">
      <stop offset="0%" stopColor={palette.bgTop} />
      <stop offset="100%" stopColor={palette.bgDeep} />
    </radialGradient>
  </defs>
  {
    from && anchor && (
      <>
        <path
          className="ea-fine"
          d={`M${from[0]} ${from[1]} L${anchor[0]} ${anchor[1]}`}
          stroke={palette.accent}
          strokeOpacity="0.45"
          strokeWidth="1.2"
          strokeDasharray="2 6"
        />
        <circle className="ea-dot" cx={from[0]} cy={from[1]} r="4.5" fill={palette.accent} />
      </>
    )
  }
  <circle cx={cx} cy={cy} r={r} fill={fill} />
  <g clipPath={`url(#${id}-clip)`}>
    {children}
  </g>
  <circle className="ea-body" cx={cx} cy={cy} r={r} fill="none" stroke={palette.accent} strokeOpacity="0.45" strokeWidth="1.5" />
  <circle
    className="ea-ring"
    cx={cx}
    cy={cy}
    r={r + 14}
    fill="none"
    stroke={palette.accent}
    strokeOpacity="0.3"
    strokeDasharray="2 7"
  />
</g>
    </>
  );
}
