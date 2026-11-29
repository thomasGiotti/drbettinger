// Sonde d'écho-doppler : reprise exacte de celle du hero (corps clair,
// embout crème, câble fin), positionnée par translation / rotation.
import { palette } from "./art.js";

export interface Props {
  x: number;
  y: number;
  rotate?: number;
  scale?: number;
  /** Sens du câble : vers la gauche (-1) ou vers la droite (1). */
  cable?: -1 | 1;
}

export function Probe(props: Props) {
  const { x, y, rotate = 0, scale = 0.85, cable = -1 } = props;
  const c = cable;
  return (
    <>
<g transform={`translate(${x},${y}) rotate(${rotate}) scale(${scale})`} opacity="0.95">
  <rect x="0" y="0" width="30" height="100" rx="14" fill={palette.line} />
  <rect x="-5" y="90" width="40" height="26" rx="6" fill={palette.accent} />
  <path
    className="ea-cable"
    d={`M15 0 C ${15 + c * 4} -40, ${15 + c * 46} -52, ${15 + c * 84} -44`}
    stroke={palette.line}
    strokeWidth="3"
    fill="none"
    strokeLinecap="round"
    strokeOpacity="0.55"
  />
</g>
    </>
  );
}
