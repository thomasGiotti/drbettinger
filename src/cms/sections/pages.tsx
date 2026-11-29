import { z } from "astro/zod";
import { DataScope, defineBlock, Editable, fields, renderRich, useData, useEditing, type BlockProps, type RichText } from "@giotti/cms/blocks";
import type { CabinetData, MedecinData, TarifsData } from "../data";
import { doctor, fullAddress, telHref, urgentSlotsNote } from "../site";
import { Icon } from "../ui/Icon";
import { PulsePattern } from "../ui/PulsePattern";
import { AccessBlock, Button, DoctorPortrait, EmergencyNotice, Eyebrow, Hours, InfoItem, MapEmbed, SectionTitle } from "../ui/common";
import { CallButton, paragraphs, t } from "./common";

/** Sections des pages Le médecin, Tarifs, Contact, Mentions légales / Confidentialité et 404. */

/* ---------- Le médecin ---------- */

const profileSchema = z.strictObject({
  title: t("Titre", 80),
  paragraphs: paragraphs("Présentation"),
  diplomasLabel: t("Intitulé des diplômes", 60),
  actsLabel: t("Intitulé des actes", 60),
  cta: t("Bouton", 40),
});

function Profile({ data }: BlockProps<z.output<typeof profileSchema>>) {
  const medecin = useData<MedecinData>("medecin");
  return (
    <section className="bg-cream py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-[320px_1fr]">
          <div className="mx-auto lg:mx-0">
            <DoctorPortrait className="h-60 w-60 rounded-full shadow-xl sm:h-72 sm:w-72" />
          </div>

          <div className="max-w-2xl">
            <SectionTitle title="title" className="mb-8" />

            <div className="rich space-y-5 leading-relaxed text-ink">
              {data.paragraphs.map((_, i) => (
                <Editable key={i} as="p" type="richtext" field={`paragraphs.${i}.text`} />
              ))}
            </div>

            <div className="mt-10">
              <Eyebrow field="diplomasLabel" className="mb-4" />
              <ul className="space-y-2.5">
                {medecin.diplomas.map((_, i) => (
                  <li key={i} className="flex gap-3 leading-relaxed text-ink">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-dark"></span>
                    <DataScope data="medecin" path={`diplomas.${i}`}>
                      <Editable as="span" field="text" />
                    </DataScope>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10">
              <Eyebrow field="actsLabel" className="mb-4" />
              <ul className="space-y-2.5">
                {medecin.acts.map((_, i) => (
                  <li key={i} className="flex gap-3 leading-relaxed text-ink">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-navy"></span>
                    <DataScope data="medecin" path={`acts.${i}`}>
                      <Editable as="span" field="text" />
                    </DataScope>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10">
              <CallButton field="cta" variant="navy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Tarifs ---------- */

const tarifsSchema = z.strictObject({
  eyebrow: t("Surtitre", 60),
  title: t("Titre", 80),
  paragraphs: paragraphs("Texte"),
  tableLabel: t("Intitulé du tableau", 60),
  footnote: t("Note sous le tableau", 300),
  cta: t("Bouton", 40),
});

function Tarifs({ data }: BlockProps<z.output<typeof tarifsSchema>>) {
  const tarifs = useData<TarifsData>("tarifs");
  return (
    <section className="bg-cream py-24">
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <SectionTitle eyebrow="eyebrow" title="title" className="mb-10" />

        <div className="rich space-y-5 leading-relaxed text-ink">
          {data.paragraphs.map((_, i) => (
            <Editable key={i} as="p" type="richtext" field={`paragraphs.${i}.text`} />
          ))}
        </div>

        <div className="divider-dot mt-14"></div>

        <div className="mt-14">
          <Eyebrow field="tableLabel" className="mb-6" />
          <ul className="divide-y divide-ink-soft/10 overflow-hidden rounded-[1.5rem] bg-white ring-1 ring-ink-soft/10">
            {tarifs.fees.map((_, i) => (
              <DataScope key={i} data="tarifs" path={`fees.${i}`}>
                <li className="flex flex-col gap-1 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                  <Editable as="span" className="text-ink" field="label" />
                  <Editable as="span" className="font-serif text-navy sm:shrink-0" field="value" />
                </li>
              </DataScope>
            ))}
          </ul>
          <Editable as="p" className="mt-4 text-[0.95rem] text-ink-soft" field="footnote" />
        </div>

        <div className="mt-16 flex justify-center">
          <CallButton field="cta" variant="navy" />
        </div>
      </div>
    </section>
  );
}

/* ---------- Contact ---------- */

const contactSchema = z.strictObject({
  title: t("Titre : rendez-vous", 80),
  text: t("Texte : rendez-vous", 600),
  call: t("Bouton d'appel (suivi du numéro)", 40),
  mapTitle: t("Titre : localisation", 60),
  accessLabel: t("Intitulé : venir au cabinet", 40),
  mapsLabel: t("Lien Google Maps", 40),
  hoursLabel: t("Intitulé : horaires", 40),
});

function Contact(_: BlockProps<z.output<typeof contactSchema>>) {
  const cabinet = useData<CabinetData>("cabinet");
  return (
    <section className="bg-cream py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 lg:grid-cols-2 lg:px-10">
        <div>
          <SectionTitle title="title" className="mb-8" />
          <Editable as="p" className="text-lg leading-relaxed text-ink-soft" field="text" />

          <div className="mt-8 flex flex-wrap gap-4">
            <Button href={telHref(cabinet.phone)} variant="navy" label={`Appeler le cabinet au ${cabinet.phone}`}>
              <Icon name="phone" className="h-4 w-4" />
              <span>
                <Editable field="call" /> {cabinet.phone}
              </span>
            </Button>
          </div>

          {/* Message de sécurité obligatoire, non modifiable depuis /admin (voir EmergencyNotice). */}
          <EmergencyNotice className="mt-8" />

          <div className="mt-14 space-y-8">
            <AccessBlock title={<Editable field="accessLabel" />} mapsLabel={<Editable field="mapsLabel" />} />
            <InfoItem icon="clock" label={<Editable field="hoursLabel" />}>
              <Hours />
              {/* Note neutre, non modifiable depuis /admin (voir src/cms/site.ts). */}
              <p className="mt-2 text-ink-soft">{urgentSlotsNote}</p>
            </InfoItem>
          </div>
        </div>

        <div>
          <SectionTitle title="mapTitle" className="mb-8" />
          {/* Carte : localisation du cabinet, chargée uniquement au clic. */}
          <MapEmbed className="aspect-[4/3] rounded-[2rem] rounded-tr-[5rem]" />
        </div>
      </div>
    </section>
  );
}

/* ---------- Mentions légales / Politique de confidentialité ---------- */

// Repères remplacés à l'affichage par les coordonnées à jour du cabinet : un changement de
// téléphone ou d'adresse se répercute ainsi dans les textes légaux.
const TOKENS_HINT = "Repères possibles : {nom}, {adresse}, {telephone}, {rpps}.";

const legalSchema = z.strictObject({
  sections: fields.list(
    z.strictObject({
      title: t("Titre", 120),
      lines: fields.list(z.strictObject({ text: fields.richtext({ label: "Ligne ou paragraphe", max: 2000 }) }), { label: "Contenu", max: 20, editable: true }),
    }),
    { label: "Rubriques", max: 20, editable: true },
  ),
});

function LegalText({ field, nodes, values }: { field: string; nodes: RichText; values: Record<string, string> }) {
  const editing = useEditing();
  // Dans l'éditeur, le texte reste modifiable tel quel (avec ses repères) ; sur le site, les
  // repères sont remplacés par les valeurs à jour.
  if (editing) return <Editable as="span" type="richtext" className="block" field={field} />;
  const replaced = nodes.map((n) => ({ ...n, text: n.text.replace(/\{(nom|adresse|telephone|rpps)\}/g, (_, k: string) => values[k] ?? "") }));
  return <span className="block">{renderRich(replaced)}</span>;
}

function Legal({ data }: BlockProps<z.output<typeof legalSchema>>) {
  const cabinet = useData<CabinetData>("cabinet");
  const values = { nom: doctor.name, adresse: fullAddress(cabinet), telephone: cabinet.phone, rpps: doctor.rpps };
  return (
    <section className="bg-cream py-20">
      <div className="mx-auto max-w-3xl space-y-12 px-6 leading-relaxed text-ink lg:px-10">
        {data.sections.map((section, i) => (
          <div key={i}>
            <Editable as="h2" className="font-serif text-2xl text-ink" field={`sections.${i}.title`} />
            <p className="rich mt-4 text-ink-soft">
              {section.lines.map((line, j) => (
                <LegalText key={j} field={`sections.${i}.lines.${j}.text`} nodes={line.text} values={values} />
              ))}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Page introuvable ---------- */

const notFoundSchema = z.strictObject({
  eyebrow: t("Surtitre", 40),
  title: t("Titre", 80),
  text: t("Texte", 300),
  home: t("Bouton : accueil", 40),
  contact: t("Bouton : contact", 40),
});

function NotFound(_: BlockProps<z.output<typeof notFoundSchema>>) {
  return (
    <section className="relative mb-16 flex h-full min-h-[70vh] flex-col justify-center overflow-hidden rounded-b-[2.5rem] bg-navy py-40 lg:rounded-b-[4rem]">
      <PulsePattern className="pointer-events-none absolute -right-20 -top-10 h-[340px] w-[340px] opacity-40" />
      <PulsePattern className="pointer-events-none absolute -left-24 bottom-0 h-[300px] w-[300px] opacity-30" />
      <div className="relative z-10 mx-auto max-w-2xl px-6 text-center lg:px-10">
        <Editable as="p" className="mb-4 text-sm font-medium tracking-label uppercase text-accent" field="eyebrow" />
        <Editable as="h1" className="font-serif text-3xl leading-tight text-white sm:text-4xl lg:text-5xl" field="title" />
        <Editable as="p" className="mx-auto mt-5 max-w-md leading-relaxed text-white/75" field="text" />
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button href="/" variant="accent">
            <Editable field="home" />
          </Button>
          <Button href="/contact/" variant="outline-white">
            <Editable field="contact" />
          </Button>
        </div>
      </div>
    </section>
  );
}

const para = (text: string) => ({ text: [{ text }] });

export const pages = {
  "doctor-profile": defineBlock({
    type: "doctor-profile",
    label: "Le médecin : présentation",
    schema: profileSchema,
    defaults: () => ({ title: doctor.name, paragraphs: [para("Présentation.")], diplomasLabel: "Formation & diplômes", actsLabel: "Actes pratiqués au cabinet", cta: "Prendre rendez-vous" }),
    component: Profile,
  }),
  tarifs: defineBlock({
    type: "tarifs",
    label: "Tarifs",
    schema: tarifsSchema,
    defaults: () => ({ eyebrow: "Surtitre", title: "Titre", paragraphs: [para("Texte.")], tableLabel: "Tarifs", footnote: "Note.", cta: "Prendre rendez-vous" }),
    component: Tarifs,
  }),
  contact: defineBlock({
    type: "contact",
    label: "Contact",
    schema: contactSchema,
    defaults: () => ({
      title: "Prendre rendez-vous",
      text: "Texte.",
      call: "Appeler le",
      mapTitle: "Localisation",
      accessLabel: "Venir au cabinet",
      mapsLabel: "Ouvrir dans Google Maps",
      hoursLabel: "Horaires",
    }),
    component: Contact,
  }),
  legal: defineBlock({
    type: "legal",
    label: "Texte légal",
    schema: legalSchema,
    defaults: () => ({ sections: [{ title: "Rubrique", lines: [para(TOKENS_HINT)] }] }),
    component: Legal,
  }),
  "not-found": defineBlock({
    type: "not-found",
    label: "Page introuvable",
    schema: notFoundSchema,
    defaults: () => ({ eyebrow: "Erreur 404", title: "Cette page n'existe pas", text: "Texte.", home: "Retour à l'accueil", contact: "Nous contacter" }),
    component: NotFound,
  }),
};
