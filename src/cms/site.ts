// Constantes et petits outils partagés par les pages Astro et les composants React du CMS.
//
// Ce qui est ici n'est PAS modifiable depuis /admin, volontairement :
// - l'identité du médecin et son numéro RPPS (rarement modifiés, utilisés pour le référencement) ;
// - les mentions encadrées par CLAUDE.md (équipement factuel, note neutre sur les créneaux
//   d'urgence, message d'urgence vitale dans EmergencyNotice) : leur formulation ne doit pas
//   dériver au fil des modifications.

export const doctor = {
  name: "Dr Stéphane Bettinger",
  firstName: "Stéphane",
  lastName: "Bettinger",
  speciality: "Médecin spécialiste en médecine vasculaire",
  rpps: "10004943295",
};

export const siteUrl = "https://drbettinger.vercel.app";

// Information factuelle sur les conditions d'exercice, à présenter sans superlatif ni argument
// commercial (pas de "matériel de pointe", etc.).
export const equipment = "Le cabinet est équipé d'un système d'échographie à ultrasons GE Logiq E10 BT19.";

// Formulation neutre et informative, sans incitation ni mise en avant visuelle particulière
// (pas de badge, pas de couleur accent).
export const urgentSlotsNote = "Des créneaux d'urgence peuvent être mis à disposition selon les disponibilités du cabinet.";

// TODO : horaires à confirmer avec le cabinet, puis passer à true pour les publier aussi dans les
// données structurées Google (JSON-LD).
export const hoursConfirmed = false;

/** "03 25 88 44 58" → "tel:+33325884458" ; les numéros déjà internationaux sont gardés tels quels. */
export function telHref(phone: string) {
  const digits = phone.replace(/[^\d+]/g, "");
  return `tel:${/^0\d{9}$/.test(digits) ? `+33${digits.slice(1)}` : digits}`;
}

export type Address = { street: string; postalCode: string; city: string };

export const fullAddress = (a: Address) => `${a.street}, ${a.postalCode} ${a.city}`;

/** Lien Google Maps vers le cabinet. */
export const mapsUrl = (a: Address) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress(a))}`;

/** Lien de la carte intégrée (chargée seulement au clic, voir MapEmbed). */
export const mapsEmbedUrl = (a: Address) => `https://www.google.com/maps?q=${encodeURIComponent(fullAddress(a))}&output=embed`;

/** « 2026-09-08 » → « 8 septembre 2026 ». */
export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));

/**
 * JSON-LD à insérer dans <script type="application/ld+json">. Les textes viennent du CMS :
 * « < » est échappé pour qu'un « </script> » saisi dans un texte ne puisse pas fermer la balise.
 */
export const jsonLd = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c");
