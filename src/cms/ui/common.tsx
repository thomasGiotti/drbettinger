import type { ReactNode } from "react";
import { DataScope, Editable, useData, useEditing } from "@giotti/cms/blocks";
import type { CabinetData, MedecinData } from "../data";
import { doctor, fullAddress, mapsEmbedUrl, mapsUrl, telHref } from "../site";
import { Icon } from "./Icon";
import { PulsePattern } from "./PulsePattern";

/**
 * Composants d'interface partagés par les blocs, l'en-tête et le pied de page. Rendus en HTML
 * statique sur le site (aucun JavaScript ajouté), modifiables en place dans l'éditeur.
 */

/* ---------- Bouton ---------- */

// Règle de contraste :
//   - "accent" (beige) uniquement sur fond bleu nuit ;
//   - "navy" sur fond clair ;
//   - "outline-navy" / "outline-white" pour l'action secondaire.
// Texte en minuscules (plus lisible que des capitales espacées), cible de clic d'au moins 48 px.
const buttonVariants = {
  accent: "bg-accent text-ink hover:bg-accent-dark",
  navy: "bg-navy text-white hover:bg-navy-deep",
  "outline-white": "border border-white/70 text-white hover:bg-white/10",
  "outline-navy": "border border-navy/40 text-navy hover:border-navy hover:bg-navy/5",
};

export function Button({
  href,
  variant = "accent",
  className = "",
  label,
  children,
}: {
  href: string;
  variant?: keyof typeof buttonVariants;
  className?: string;
  /** Nom accessible, quand le texte visible seul ne suffit pas (ex. un numéro). */
  label?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className={`inline-flex min-h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-7 py-3 text-[0.95rem] font-semibold transition-colors duration-200 ${buttonVariants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}

/** Lien souligné discret (« Voir tous les examens », « Ouvrir dans Google Maps »…). */
export const linkClass = "font-medium text-navy underline decoration-navy/30 underline-offset-[6px] hover:decoration-navy";

/* ---------- Titres ---------- */

const eyebrowClass = "text-[0.8rem] font-medium tracking-wide-label uppercase text-ink-soft";

/**
 * Titre de section surligné en --accent, façon stabilo. La bande est dessinée ligne par ligne
 * (.highlight dans global.css) puis animée à l'apparition (src/scripts/highlight.ts).
 * `eyebrow` et `title` sont des chemins de champs du bloc courant.
 */
export function SectionTitle({ eyebrow, title, align = "left", className = "" }: { eyebrow?: string; title: string; align?: "left" | "center"; className?: string }) {
  const alignClass = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";
  return (
    <div className={`inline-flex flex-col ${alignClass} ${className}`}>
      {eyebrow && <Editable as="span" className={`mb-3 ${eyebrowClass}`} field={eyebrow} />}
      <h2 className="font-serif text-3xl leading-tight text-ink sm:text-4xl md:text-[2.75rem]">
        <Editable as="span" className="highlight" field={title} />
      </h2>
    </div>
  );
}

/** Petit intitulé en capitales (« Formation & diplômes »…), champ du bloc courant. */
export function Eyebrow({ field, className = "" }: { field: string; className?: string }) {
  return <Editable as="p" className={`${eyebrowClass} ${className}`} field={field} />;
}

/* ---------- Infos pratiques ---------- */

/** Ligne d'information pratique : pastille d'icône, libellé, contenu. */
export function InfoItem({ icon, label, children, className = "" }: { icon: string; label: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={`flex gap-3.5 sm:gap-4 ${className}`}>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy text-accent sm:h-11 sm:w-11" aria-hidden="true">
        <Icon name={icon as never} className="h-5 w-5" />
      </span>
      <div className="min-w-0 pt-0.5">
        <p className={eyebrowClass}>{label}</p>
        <div className="mt-1 leading-relaxed text-ink">{children}</div>
      </div>
    </div>
  );
}

/** Une valeur des coordonnées du cabinet, modifiable là où elle s'affiche. */
export function Cabinet({ field, as, className }: { field: string; as?: "span" | "p"; className?: string }) {
  return (
    <DataScope data="cabinet">
      <Editable field={field} as={as} className={className} />
    </DataScope>
  );
}

/** Horaires d'ouverture (liste modifiable). */
export function Hours() {
  const cabinet = useData<CabinetData>("cabinet");
  return (
    <dl className="space-y-0.5">
      {cabinet.hours.map((_, i) => (
        <DataScope key={i} data="cabinet" path={`hours.${i}`}>
          <div className="flex flex-wrap gap-x-2">
            <dt className="text-ink-soft">
              <Editable field="days" /> :
            </dt>
            <Editable as="dd" field="hours" />
          </div>
        </DataScope>
      ))}
    </dl>
  );
}

/**
 * Bloc « Venir au cabinet » : adresse, lien Google Maps, puis stationnement / accès PMR /
 * transports. Sur le site, une ligne vide n'est pas affichée ; dans l'éditeur, toutes les lignes
 * restent visibles pour pouvoir être complétées.
 */
export function AccessBlock({ title, mapsLabel }: { title: ReactNode; mapsLabel: ReactNode }) {
  const cabinet = useData<CabinetData>("cabinet");
  const editing = useEditing();
  const lines = [
    { key: "parking", label: "Stationnement" },
    { key: "pmr", label: "Accès PMR" },
    { key: "transports", label: "Transports" },
  ] as const;
  const shown = lines.filter((l) => editing || cabinet.access[l.key]);
  return (
    <InfoItem icon="pin" label={title}>
      <p className="text-lg">
        <Cabinet field="street" />
        <br />
        <Cabinet field="postalCode" /> <Cabinet field="city" />
      </p>
      <p className="mt-2">
        <a href={mapsUrl(cabinet)} target="_blank" rel="noopener noreferrer" className={linkClass}>
          {mapsLabel}
          <span className="sr-only"> (nouvel onglet)</span>
        </a>
      </p>
      {shown.length > 0 && (
        <DataScope data="cabinet" path="access">
          <dl className="mt-4 space-y-1.5">
            {shown.map((l) => (
              <div key={l.key} className="flex flex-wrap gap-x-2">
                <dt className="text-ink-soft">{l.label} :</dt>
                <Editable as="dd" field={l.key} placeholder="À compléter (laisser vide pour masquer)" />
              </div>
            ))}
          </dl>
        </DataScope>
      )}
    </InfoItem>
  );
}

/** Lien d'appel du cabinet, numéro modifiable en place. */
export function PhoneLink({ className = "" }: { className?: string }) {
  const cabinet = useData<CabinetData>("cabinet");
  return (
    <a href={telHref(cabinet.phone)} className={className}>
      <Cabinet field="phone" />
    </a>
  );
}

/* ---------- Message d'urgence ---------- */

// ⚠️ MESSAGE DE SÉCURITÉ OBLIGATOIRE — NE JAMAIS SUPPRIMER NI REFORMULER.
// Consigne client : ce message doit rester visible sur la page Contact et dans le pied de page,
// sur toutes les évolutions futures du site. Il n'est volontairement PAS modifiable depuis /admin.
// Ton : informatif et sobre, pas alarmiste (pas de rouge, pas de point d'exclamation, pas d'icône
// d'alerte).
const emergencyStyles = {
  light: "border-ink-soft/25 bg-ink-soft/5 text-ink-soft",
  dark: "border-white/20 bg-white/5 text-white/70",
};

export function EmergencyNotice({ variant = "light", className = "" }: { variant?: "light" | "dark"; className?: string }) {
  return (
    <p className={`rounded-xl border px-4 py-3 text-sm leading-relaxed ${emergencyStyles[variant]} ${className}`}>
      En cas d'urgence vitale, contactez le <strong>15 (SAMU)</strong> ou le <strong>112</strong>, plutôt que le cabinet.
    </p>
  );
}

/* ---------- Logo ---------- */

// Monogramme + wordmark : une onde de pouls inscrite dans un cercle.
export function PulseMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
      <path d="M4 22h6l3-9 4 16 4-13 3 6h12" stroke="#F0D8BC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="/" className={`inline-flex items-center gap-3 max-[380px]:gap-2 ${className}`} aria-label={`${doctor.name}, médecine vasculaire - Accueil`}>
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white">
        <PulseMark />
      </span>
      <span className="font-serif leading-tight text-white">
        <span className="block whitespace-nowrap text-sm tracking-label uppercase max-[380px]:text-[0.7rem] max-[380px]:tracking-[0.06em]">{doctor.name}</span>
        <span className="block text-[0.65rem] tracking-wide-label uppercase opacity-75">Médecine vasculaire</span>
      </span>
    </a>
  );
}

/* ---------- Carte ---------- */

/**
 * Carte Google Maps chargée uniquement à la demande du visiteur (src/scripts/map.ts) : tant que le
 * bouton n'a pas été cliqué, aucune requête n'est envoyée à Google. Sans JavaScript, le bouton
 * reste masqué et le lien « Ouvrir dans Google Maps » suffit.
 */
export function MapEmbed({ className = "" }: { className?: string }) {
  const cabinet = useData<CabinetData>("cabinet");
  const address = fullAddress(cabinet);
  return (
    <div
      className={`relative flex w-full flex-col overflow-hidden bg-navy ${className}`}
      data-map-embed=""
      data-src={mapsEmbedUrl(cabinet)}
      data-title={`Localisation du cabinet - ${address}`}
    >
      <div className="relative flex flex-1 flex-col items-center justify-center gap-5 px-6 py-12 text-center sm:px-10" data-map-placeholder="">
        <PulsePattern
          tone="accent"
          dot={false}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 opacity-35"
        />
        <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-accent text-navy shadow-lg">
          <Icon name="pin" className="h-6 w-6" />
        </span>
        <p className="relative font-serif text-xl text-white">{address}</p>
        <p className="relative max-w-sm text-[0.9rem] leading-relaxed text-white/75">
          La carte Google Maps n'est chargée qu'à votre demande. Google peut alors recevoir des données de connexion et déposer des cookies (voir la{" "}
          <a href="/politique-confidentialite/" className="underline hover:text-white">
            politique de confidentialité
          </a>
          ).
        </p>
        <div className="relative flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            className="inline-flex min-h-12 items-center rounded-full bg-accent px-7 py-3 text-[0.95rem] font-semibold text-ink transition-colors duration-200 hover:bg-accent-dark"
            data-map-load=""
            hidden
          >
            Afficher la carte
          </button>
          <a
            href={mapsUrl(cabinet)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center rounded-full px-3 font-medium text-white/85 underline decoration-white/30 underline-offset-[6px] hover:text-white hover:decoration-white"
          >
            Ouvrir dans Google Maps<span className="sr-only"> (nouvel onglet)</span>
          </a>
        </div>
      </div>
    </div>
  );
}

/* ---------- Portrait ---------- */

/** Image d'attente livrée avec le site : un médaillon aux initiales, jamais une fausse photo. */
export const PORTRAIT_PLACEHOLDER = "src/assets/cms/portrait-en-attente.png";

/**
 * Portrait du médecin (src/content/data/medecin.json). Tant que l'image d'attente est en place, le
 * site affiche le médaillon aux initiales en SVG (décoratif) ; dans l'éditeur, l'image est
 * cliquable pour être remplacée par une vraie photo.
 */
export function DoctorPortrait({ className = "" }: { className?: string }) {
  const medecin = useData<MedecinData>("medecin");
  const editing = useEditing();
  const waiting = medecin.portrait.src === PORTRAIT_PLACEHOLDER;
  if (waiting && !editing) {
    return (
      <div className={`relative flex items-center justify-center overflow-hidden bg-navy ${className}`} aria-hidden="true">
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 288 288" fill="none">
          {[62, 92, 122].map((r, i) => (
            <circle key={r} cx="144" cy="144" r={r} stroke="#F0D8BC" strokeOpacity={0.45 - i * 0.12} strokeDasharray="2 7" />
          ))}
        </svg>
        <span className="relative font-serif text-4xl tracking-label text-accent">
          {doctor.firstName[0]}
          {doctor.lastName[0]}
        </span>
      </div>
    );
  }
  return (
    <div className={`overflow-hidden ${className}`}>
      <DataScope data="medecin">
        <Editable type="image" field="portrait" sizes="288px" className="h-full w-full object-cover" />
      </DataScope>
    </div>
  );
}
