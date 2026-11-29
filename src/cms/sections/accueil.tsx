import { z } from "astro/zod";
import { DataScope, defineBlock, Editable, fields, useData, type BlockProps } from "@giotti/cms/blocks";
import type { CabinetData, ExamensData, MedecinData } from "../data";
import { doctor, equipment, telHref, urgentSlotsNote } from "../site";
import { Icon } from "../ui/Icon";
import { PulsePattern } from "../ui/PulsePattern";
import { VascularArt } from "../ui/VascularArt";
import { AccessBlock, Button, DoctorPortrait, Eyebrow, Hours, InfoItem, linkClass, MapEmbed, PhoneLink, SectionTitle } from "../ui/common";
import { CallButton, rich, t } from "./common";

/** Sections de la page d'accueil (anciens components/Hero, ReassuranceStrip, DoctorSection, TreatmentsHome, CabinetSection). */

/* ---------- Hero ---------- */

const heroSchema = z.strictObject({
  eyebrow: t("Surtitre (ordinateur)", 80),
  eyebrowShort: t("Surtitre (mobile)", 40),
  lede: t("Introduction", 300),
  cta: t("Bouton principal", 40),
  discover: t("Lien vers le cabinet", 40),
  phoneLead: t("Phrase avant le numéro", 80),
  artLabel: t("Cartel de l'illustration", 40),
});

function Hero(_: BlockProps<z.output<typeof heroSchema>>) {
  const cabinet = useData<CabinetData>("cabinet");
  return (
    <section className="relative flex min-h-[86vh] flex-col justify-center overflow-hidden bg-navy pb-24 pt-32 lg:pt-36">
      {/* Motifs signature : ondes de pouls pointillées */}
      <PulsePattern className="pointer-events-none absolute -left-24 top-10 h-[420px] w-[420px] opacity-70" />
      <PulsePattern className="pointer-events-none absolute -right-32 bottom-0 h-[520px] w-[520px] opacity-50" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2 lg:px-10">
        <div className="min-w-0">
          <p className="mb-6 text-sm font-medium tracking-label uppercase text-accent">
            <Editable as="span" className="sm:hidden" field="eyebrowShort" />
            <Editable as="span" className="hidden sm:inline" field="eyebrow" />
          </p>
          <h1 className="font-serif text-4xl leading-[1.15] text-white sm:text-5xl lg:text-6xl">
            {doctor.firstName}
            <br />
            {doctor.lastName}
          </h1>
          <Editable as="p" className="mt-6 max-w-md text-lg leading-relaxed text-white/85" field="lede" />
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <CallButton field="cta" variant="accent" />
            <a
              href="#votre-cabinet"
              className="inline-flex min-h-12 items-center gap-2 rounded-full px-2 font-medium text-white/85 underline decoration-white/30 underline-offset-[6px] hover:text-white hover:decoration-white"
            >
              <Editable field="discover" /> <span aria-hidden="true">↓</span>
            </a>
          </div>
          {/* Sous xl, la barre d'appel fixe affiche déjà le numéro. */}
          <p className="mt-6 hidden text-white/80 xl:block">
            <Editable field="phoneLead" />{" "}
            <a href={telHref(cabinet.phone)} className="whitespace-nowrap text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
              {cabinet.phone}
            </a>
          </p>
        </div>

        {/* Illustration présentée comme une œuvre encadrée : bloc beige décalé, coins arrondis
            asymétriques et cartel façon musée. */}
        <div className="relative mx-auto w-full min-w-0 max-w-md">
          <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] rounded-tl-[5rem] border border-accent/35 sm:-inset-4 sm:translate-x-6 sm:translate-y-6"></div>
          {/* Remplacer par : photo réelle (geste médical / échodoppler), cadrage sobre */}
          <div className="relative overflow-hidden rounded-[2rem] rounded-tl-[5rem] shadow-2xl ring-1 ring-white/10">
            <VascularArt variant="doppler" className="aspect-[4/5] w-full" />
          </div>
          <div className="absolute -bottom-7 left-3 max-w-[10rem] rounded-2xl bg-accent px-6 py-4 shadow-lg sm:-left-8">
            <Editable as="p" className="font-serif text-base leading-snug text-ink" field="artLabel" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Bandeau de réassurance ---------- */

const reassuranceSchema = z.strictObject({
  items: fields.list(
    z.strictObject({
      icon: fields.select({
        label: "Pictogramme",
        options: ["shield", "doppler", "calendar", "artery", "clock", "phone", "pin"],
        fallback: "shield",
        labels: { shield: "Bouclier", doppler: "Doppler", calendar: "Calendrier", artery: "Artère", clock: "Horloge", phone: "Téléphone", pin: "Repère" },
      }),
      label: t("Texte", 80),
    }),
    { label: "Points forts", max: 4 },
  ),
});

function Reassurance({ data }: BlockProps<z.output<typeof reassuranceSchema>>) {
  return (
    <section className="relative overflow-hidden rounded-b-[2.5rem] bg-navy lg:rounded-b-[4rem]">
      <div className="mx-auto max-w-7xl border-t border-white/10 px-6 py-10 lg:px-10">
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {data.items.map((item, i) => (
            <li key={i} className="flex items-center gap-3 lg:flex-col lg:gap-2.5 lg:text-center">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/5 text-accent ring-1 ring-accent/40" aria-hidden="true">
                <Icon name={item.icon} className="h-6 w-6" />
              </span>
              <Editable as="span" className="font-medium leading-snug text-white" field={`items.${i}.label`} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Votre médecin ---------- */

const doctorSchema = z.strictObject({
  eyebrow: t("Surtitre", 60),
  title: t("Titre", 80),
  lead: rich("Présentation"),
  body: rich("Paragraphe suivant"),
  diplomasLabel: t("Intitulé des diplômes", 60),
});

function Doctor(_: BlockProps<z.output<typeof doctorSchema>>) {
  const medecin = useData<MedecinData>("medecin");
  return (
    <section id="votre-medecin" className="bg-cream py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionTitle eyebrow="eyebrow" title="title" className="mb-14" />

        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-[320px_1fr]">
          <div className="mx-auto lg:mx-0">
            <DoctorPortrait className="h-60 w-60 rounded-full shadow-xl sm:h-72 sm:w-72" />
          </div>

          <div className="max-w-2xl">
            <Editable as="p" type="richtext" className="rich text-lg leading-relaxed text-ink" field="lead" />
            <Editable as="p" type="richtext" className="rich mt-5 text-[1.05rem] leading-relaxed text-ink-soft" field="body" />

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
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Examens & actes ---------- */

const examsSchema = z.strictObject({
  eyebrow: t("Surtitre", 60),
  title: t("Titre", 80),
  all: t("Lien vers tous les examens", 60),
  cta: t("Bouton", 40),
});

/** Nombre d'examens présentés sur l'accueil (les suivants sont sur la page Examens & actes). */
const FEATURED = 9;

function Exams(_: BlockProps<z.output<typeof examsSchema>>) {
  const examens = useData<ExamensData>("examens");
  return (
    <section className="rounded-t-[2.5rem] bg-sand py-24 lg:rounded-t-[4rem] lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionTitle eyebrow="eyebrow" title="title" className="mb-14" />

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_1.3fr]">
          {/* L'illustration accompagne la liste pendant le défilement (sticky), présentée comme une
              œuvre : bloc beige décalé et coins asymétriques. */}
          <div className="relative hidden lg:block">
            <div className="sticky top-32">
              <div className="relative">
                <div className="absolute inset-0 -translate-x-5 translate-y-5 rounded-[2rem] rounded-br-[5rem] bg-accent"></div>
                {/* Remplacer par : photographie réelle du plateau technique / cabinet */}
                <div className="relative overflow-hidden rounded-[2rem] rounded-br-[5rem] shadow-xl">
                  <VascularArt variant="network" className="aspect-[3/4] w-full" />
                </div>
              </div>
            </div>
          </div>

          <div>
            <ul className="space-y-3">
              {examens.list.slice(0, FEATURED).map((p, i) => (
                <li key={p.slug}>
                  <DataScope data="examens" path={`list.${i}`}>
                    <a
                      href={`/pathologies/${p.slug}/`}
                      className="group flex items-start gap-4 rounded-3xl bg-cream/70 p-5 ring-1 ring-ink-soft/10 transition-all hover:bg-white hover:shadow-md hover:ring-accent-dark sm:p-6"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy text-accent sm:h-12 sm:w-12" aria-hidden="true">
                        <Icon name={p.icon} className="h-6 w-6" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <Editable as="span" className="block font-serif text-lg font-semibold text-ink group-hover:text-navy" field="cardTitle" />
                        <Editable as="span" className="mt-1.5 block leading-relaxed text-ink-soft" field="cardDesc" />
                      </span>
                      <span className="mt-2.5 hidden text-lg text-navy/50 transition-transform group-hover:translate-x-1 group-hover:text-navy sm:inline" aria-hidden="true">
                        →
                      </span>
                    </a>
                  </DataScope>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
              <a href="/pathologies/" className={linkClass}>
                <Editable field="all" />
              </a>
              <CallButton field="cta" variant="navy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Votre cabinet ---------- */

const cabinetSchema = z.strictObject({
  eyebrow: t("Surtitre", 60),
  title: t("Titre", 80),
  accessLabel: t("Intitulé : venir au cabinet", 40),
  mapsLabel: t("Lien Google Maps", 40),
  hoursLabel: t("Intitulé : horaires", 40),
  phoneLabel: t("Intitulé : téléphone", 40),
  equipmentLabel: t("Intitulé : équipement", 40),
  cta: t("Bouton", 40),
});

function Cabinet(_: BlockProps<z.output<typeof cabinetSchema>>) {
  return (
    <section id="votre-cabinet" className="bg-cream py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionTitle eyebrow="eyebrow" title="title" className="mb-14" />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
          <div className="rounded-[2rem] bg-accent/60 px-5 py-8 ring-1 ring-accent-dark/40 sm:p-10 lg:p-12">
            <div className="space-y-8">
              <AccessBlock title={<Editable field="accessLabel" />} mapsLabel={<Editable field="mapsLabel" />} />

              <InfoItem icon="clock" label={<Editable field="hoursLabel" />}>
                <Hours />
                {/* Note neutre, non modifiable depuis /admin (voir src/cms/site.ts). */}
                <p className="mt-2 text-ink-soft">{urgentSlotsNote}</p>
              </InfoItem>

              <InfoItem icon="phone" label={<Editable field="phoneLabel" />}>
                <PhoneLink className="text-lg font-medium hover:underline" />
              </InfoItem>

              <InfoItem icon="doppler" label={<Editable field="equipmentLabel" />}>
                {/* Mention factuelle, non modifiable depuis /admin (voir src/cms/site.ts). */}
                <p>{equipment}</p>
              </InfoItem>
            </div>

            <div className="mt-10">
              <Button href="/contact/" variant="navy">
                <Editable field="cta" />
              </Button>
            </div>
          </div>

          {/* Carte : localisation du cabinet, chargée uniquement au clic. */}
          <MapEmbed className="min-h-[420px] rounded-[2rem] rounded-tr-[5rem]" />
        </div>
      </div>
    </section>
  );
}

export const accueil = {
  "home-hero": defineBlock({
    type: "home-hero",
    label: "Accueil : en-tête",
    schema: heroSchema,
    defaults: () => ({ eyebrow: "Surtitre", eyebrowShort: "Surtitre", lede: "Introduction", cta: "Prendre rendez-vous", discover: "Découvrir le cabinet", phoneLead: "Rendez-vous par téléphone au", artLabel: "Écho-doppler au cabinet" }),
    component: Hero,
  }),
  reassurance: defineBlock({
    type: "reassurance",
    label: "Accueil : points forts",
    schema: reassuranceSchema,
    defaults: () => ({ items: [{ icon: "shield" as const, label: "Texte" }] }),
    component: Reassurance,
  }),
  "home-doctor": defineBlock({
    type: "home-doctor",
    label: "Accueil : votre médecin",
    schema: doctorSchema,
    defaults: () => ({ eyebrow: "Votre praticien", title: "Votre médecin", lead: [{ text: "Présentation." }], body: [{ text: "Texte." }], diplomasLabel: "Formation & diplômes" }),
    component: Doctor,
  }),
  "home-exams": defineBlock({
    type: "home-exams",
    label: "Accueil : examens & actes",
    schema: examsSchema,
    defaults: () => ({ eyebrow: "Au cabinet", title: "Examens & actes", all: "Voir tous les examens & actes", cta: "Prendre rendez-vous" }),
    component: Exams,
  }),
  "home-cabinet": defineBlock({
    type: "home-cabinet",
    label: "Accueil : votre cabinet",
    schema: cabinetSchema,
    defaults: () => ({
      eyebrow: "Infos pratiques",
      title: "Votre cabinet",
      accessLabel: "Venir au cabinet",
      mapsLabel: "Ouvrir dans Google Maps",
      hoursLabel: "Horaires",
      phoneLabel: "Téléphone",
      equipmentLabel: "Équipement",
      cta: "Contacter le cabinet",
    }),
    component: Cabinet,
  }),
};
