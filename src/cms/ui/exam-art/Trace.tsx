// Cadre de tracé d'écho-doppler (même construction que dans le hero).
import { palette, tracePath } from "./art.js";

export interface Props {
  kind: "arterial" | "venous" | "pressure";
  x: number;
  y: number;
  w: number;
  h: number;
}

export function Trace(props: Props) {
  const { kind, x, y, w, h } = props;
  const base = y + h * 0.6;
  return (
    <>
<g>
  <rect x={x} y={y} width={w} height={h} fill="none" stroke={palette.accent} strokeOpacity="0.3" />
  <path
    d={`M${x} ${base} h${w}`}
    stroke={palette.accent}
    strokeOpacity="0.3"
    strokeDasharray="1 6"
  />
  <path
    className="ea-trace"
    d={tracePath(kind, x, y, w, h)}
    fill="none"
    stroke={palette.accent}
    strokeWidth="2"
    strokeLinejoin="round"
    strokeLinecap="round"
  />
</g>
    </>
  );
}
