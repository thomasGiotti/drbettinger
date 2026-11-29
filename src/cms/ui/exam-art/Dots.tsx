// Petits points d'accent crème posés sur les jonctions des vaisseaux.
import { palette } from "./art.js";

interface Props {
  points: [number, number][];
  r?: number;
}

export function Dots(props: Props) {
  const { points, r = 4.5 } = props;
  return (
    <>
{points.map(([cx, cy]) => <circle key={`${cx}-${cy}`} className="ea-dot" cx={cx} cy={cy} r={r} fill={palette.accent} />)}
    </>
  );
}
