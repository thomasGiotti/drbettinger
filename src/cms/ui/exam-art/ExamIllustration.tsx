// Illustration d'en-tête des pages d'examen (bandeau 21:9).
// Même grammaire que l'illustration du hero (VascularArt, variante
// "doppler") : fond en dégradé bleu nuit, halo discret, cercles pointillés
// crème, sujet au trait clair, points d'accent, sonde et tracé d'écho-doppler,
// pastille crème en serif. Le sujet propre à chaque examen est décrit dans
// illustrations.js (table slug -> illustration) et dessiné dans Subject.tsx.
import { palette, VIEW_W, VIEW_H } from "./art.js";
import { examIllustrations } from "./illustrations.js";
import { Rings } from "./Rings";
import { Probe, type Props as ProbeProps } from "./Probe";
import { Trace, type Props as TraceProps } from "./Trace";
import { Subject } from "./Subject";

interface Props {
  slug: string;
  className?: string;
}

export function ExamIllustration(props: Props) {
  const { slug, className = "" } = props;
  // Un examen ajouté depuis l'admin n'a pas encore d'illustration : rien n'est affiché.
  const art = (examIllustrations as Record<string, (typeof examIllustrations)[keyof typeof examIllustrations] | undefined>)[slug];
  const uid = `ea-${slug}`;
  return (
    <>
{
  art && (
    <div className={`exam-art relative ${className}`}>
      <div className="absolute inset-0 -translate-x-2 translate-y-2 rounded-[1.5rem] rounded-tr-[3.5rem] bg-accent sm:-translate-x-5 sm:translate-y-5 sm:rounded-[2rem] sm:rounded-tr-[5rem]" aria-hidden="true"></div>
      <div className="relative h-full w-full overflow-hidden rounded-[1.5rem] rounded-tr-[3.5rem] bg-navy shadow-lg sm:rounded-[2rem] sm:rounded-tr-[5rem]">
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-labelledby={`${uid}-title`}
        >
          <title id={`${uid}-title`}>{art.alt}</title>
          <defs>
            <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={palette.bgTop} />
              <stop offset="55%" stopColor={palette.bgMid} />
              <stop offset="100%" stopColor={palette.bgDeep} />
            </linearGradient>
            <radialGradient
              id={`${uid}-halo`}
              cx={art.focus[0]}
              cy={art.focus[1]}
              r="300"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor={palette.line} stopOpacity="0.07" />
              <stop offset="100%" stopColor={palette.line} stopOpacity="0" />
            </radialGradient>
            {/* Silhouettes : même voile clair que la jambe du hero. */}
            <linearGradient id={`${uid}-body`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={palette.line} stopOpacity="0.10" />
              <stop offset="100%" stopColor={palette.line} stopOpacity="0.02" />
            </linearGradient>
            <linearGradient id={`${uid}-body-h`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={palette.line} stopOpacity="0.03" />
              <stop offset="100%" stopColor={palette.line} stopOpacity="0.10" />
            </linearGradient>
          </defs>

          <rect width={VIEW_W} height={VIEW_H} fill={`url(#${uid}-bg)`} />
          <rect width={VIEW_W} height={VIEW_H} fill={`url(#${uid}-halo)`} />
          <Rings cx={art.focus[0]} cy={art.focus[1]} />
          <Rings cx={1010} cy={40} count={3} base={40} step={55} opacity={0.18} dash="2 10" />

          <Subject subject={art.subject} uid={uid} />
          {/* illustrations.js est en JavaScript : ses valeurs sont typées ici. */}
          {art.probe && <Probe {...(art.probe as ProbeProps)} />}
          {art.trace && <Trace {...(art.trace as TraceProps)} />}
        </svg>
      </div>
      {/* Cartel crème, comme « Écho-doppler au cabinet » dans le hero. */}
      <div
        className="absolute -bottom-7 left-6 hidden rounded-2xl bg-cream px-6 py-4 shadow-lg ring-1 ring-accent-dark/50 sm:block lg:-left-6"
        aria-hidden="true"
      >
        <p className="font-serif text-base text-ink">{art.label}</p>
      </div>
    </div>
  )
}
    </>
  );
}
