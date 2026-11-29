import { z } from "astro/zod";
import { defineBlock, Editable, fields, useData, useEditing, type BlockProps } from "@giotti/cms/blocks";
import type { CabinetData } from "../data";
import { telHref } from "../site";
import { PulsePattern } from "../ui/PulsePattern";
import { Button } from "../ui/common";

/** Raccourcis pour écrire les schémas des blocs. */
export const t = (label: string, max = 160) => fields.text({ label, max });
export const opt = (label: string, max = 160) => fields.text({ label, max, optional: true });
export const rich = (label: string, max = 2000) => fields.richtext({ label, max });
/** Paragraphes en texte riche (gras, italique, lien), que le client peut ajouter ou retirer. */
export const paragraphs = (label: string, max = 12) =>
  fields.list(z.strictObject({ text: fields.richtext({ label: "Paragraphe", max: 2000 }) }), { label, max, editable: true });

/**
 * Un champ facultatif s'affiche s'il est rempli, et toujours dans l'éditeur pour pouvoir le
 * compléter (à condition que la clé existe dans le fichier : le client ne peut pas l'ajouter).
 */
export function useShown() {
  const editing = useEditing();
  return (value: string | undefined) => value !== undefined && (editing || value.trim() !== "");
}

/** Bouton « Prendre rendez-vous » : un appel au cabinet (aucune prise de rendez-vous en ligne). */
export function CallButton({ field, variant }: { field: string; variant: "accent" | "navy" }) {
  const cabinet = useData<CabinetData>("cabinet");
  return (
    <Button href={telHref(cabinet.phone)} variant={variant}>
      <Editable field={field} />
    </Button>
  );
}

/** Bandeau bleu nuit en haut des pages intérieures (ancien components/PageHero.astro). */
export function HeroShell({ children }: { children: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden rounded-b-[2.5rem] bg-navy pb-20 pt-40 lg:rounded-b-[4rem] lg:pb-24">
      <PulsePattern className="pointer-events-none absolute -right-20 -top-10 h-[340px] w-[340px] opacity-40" />
      <PulsePattern className="pointer-events-none absolute -left-24 bottom-0 h-[300px] w-[300px] opacity-30" />
      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center lg:px-10">{children}</div>
    </section>
  );
}

export const heroEyebrowClass = "mb-4 text-sm font-medium tracking-label uppercase text-accent";
export const heroTitleClass = "font-serif text-3xl leading-tight text-white sm:text-4xl lg:text-5xl";
export const heroSubtitleClass = "mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/80";

const pageHeroSchema = z.strictObject({
  eyebrow: opt("Surtitre", 80),
  title: t("Titre", 120),
  subtitle: opt("Sous-titre", 400),
});

function PageHero({ data }: BlockProps<z.output<typeof pageHeroSchema>>) {
  const shown = useShown();
  return (
    <HeroShell>
      {shown(data.eyebrow) && <Editable as="p" className={heroEyebrowClass} field="eyebrow" />}
      <Editable as="h1" className={heroTitleClass} field="title" />
      {shown(data.subtitle) && <Editable as="p" className={heroSubtitleClass} field="subtitle" />}
    </HeroShell>
  );
}

export const common = {
  "page-hero": defineBlock({
    type: "page-hero",
    label: "Bandeau de titre",
    schema: pageHeroSchema,
    defaults: () => ({ eyebrow: "", title: "Titre", subtitle: "" }),
    component: PageHero,
  }),
};
