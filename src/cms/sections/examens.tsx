import { z } from "astro/zod";
import { DataScope, defineBlock, Editable, useScope, WithScope, useData, useRoute, useSelectable, type BlockProps } from "@giotti/cms/blocks";
import type { Examen, ExamensData } from "../data";
import { Icon } from "../ui/Icon";
import { Button, SectionTitle } from "../ui/common";
import { ExamIllustration } from "../ui/exam-art/ExamIllustration";
import type { ReactNode } from "react";
import { CallButton, HeroShell, heroEyebrowClass, heroTitleClass, t, useShown } from "./common";

/** Page Examens & actes (cartes) et fiche d'un examen (une page par élément de examens.json). */

/* ---------- Liste ---------- */

const gridSchema = z.strictObject({
  more: t("Lien des cartes", 40),
});

function Card({ exam, index, more }: { exam: Examen; index: number; more: ReactNode }) {
  const select = useSelectable();
  return (
    <DataScope data="examens" path={`list.${index}`}>
      <a
        href={`/pathologies/${exam.slug}/`}
        className="group flex flex-col gap-5 rounded-[2rem] bg-white p-8 ring-1 ring-ink-soft/10 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:ring-accent-dark motion-reduce:hover:translate-y-0"
        {...select}
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-navy text-accent" aria-hidden="true">
          <Icon name={exam.icon} className="h-6 w-6" />
        </span>
        <Editable as="span" className="font-serif text-xl leading-snug text-ink" field="cardTitle" />
        <Editable as="span" className="leading-relaxed text-ink-soft" field="cardDesc" />
        <span className="mt-auto font-medium text-navy underline decoration-navy/30 underline-offset-[6px] group-hover:decoration-navy">
          {more} <span aria-hidden="true">→</span>
        </span>
      </a>
    </DataScope>
  );
}

function Grid(_: BlockProps<z.output<typeof gridSchema>>) {
  const examens = useData<ExamensData>("examens");
  // Le lien des cartes est un champ du bloc, affiché à l'intérieur du scope de chaque examen.
  const scope = useScope();
  return (
    <section className="bg-cream py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {examens.list.map((exam, i) => (
            <Card key={exam.slug} exam={exam} index={i} more={<WithScope scope={scope}><Editable field="more" /></WithScope>} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Fiche ---------- */

/** L'examen de la page courante (/pathologies/[slug]) et sa position dans la liste. */
function useExam() {
  const examens = useData<ExamensData>("examens");
  const { slug } = useRoute().params;
  const index = Math.max(0, examens.list.findIndex((e) => e.slug === slug));
  return { exam: examens.list[index], index };
}

const examHeroSchema = z.strictObject({
  eyebrow: t("Surtitre", 40),
  cta: t("Bouton", 40),
});

function ExamHero(_: BlockProps<z.output<typeof examHeroSchema>>) {
  const { index } = useExam();
  return (
    <HeroShell>
      <Editable as="p" className={heroEyebrowClass} field="eyebrow" />
      <DataScope data="examens" path={`list.${index}`}>
        <Editable as="h1" className={heroTitleClass} field="cardTitle" />
      </DataScope>
      <div className="mt-8">
        <CallButton field="cta" variant="accent" />
      </div>
    </HeroShell>
  );
}

const examBodySchema = z.strictObject({
  courseTitle: t("Intertitre : déroulement", 80),
  tipsTitle: t("Intertitre : conseils", 80),
  sideEffectsTitle: t("Intertitre : suites possibles", 80),
  disclaimer: t("Texte avant les boutons", 300),
  cta: t("Bouton : rendez-vous", 40),
  tarifs: t("Bouton : tarifs", 40),
});

const sectionText = "max-w-3xl text-[1.05rem] leading-relaxed text-ink-soft";

/** Intertitre d'une section de fiche : `title` est un champ du bloc, le texte un champ de l'examen. */
function Part({ title, field, index }: { title: string; field: keyof Examen; index: number }) {
  return (
    <>
      <div className="divider-dot mt-14"></div>
      <div className="mt-14">
        <SectionTitle title={title} className="mb-8" />
        <DataScope data="examens" path={`list.${index}`}>
          <Editable as="p" className={sectionText} field={field} />
        </DataScope>
      </div>
    </>
  );
}

function ExamBody(_: BlockProps<z.output<typeof examBodySchema>>) {
  const { exam, index } = useExam();
  const shown = useShown();
  if (!exam) return null;
  return (
    <section className="bg-cream py-20">
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        {/* Illustration propre à l'examen : voir src/cms/ui/exam-art/illustrations.js */}
        <ExamIllustration slug={exam.slug} className="mb-16 aspect-[21/9] w-full" />

        <DataScope data="examens" path={`list.${index}`}>
          <Editable as="p" className="text-lg leading-relaxed text-ink" field="intro" />
          <div className="divider-dot my-14 mt-4"></div>
          <div className="mb-8 inline-flex flex-col items-start text-left">
            <h2 className="font-serif text-3xl leading-tight text-ink sm:text-4xl md:text-[2.75rem]">
              <Editable as="span" className="highlight" field="question" />
            </h2>
          </div>
          <Editable as="p" className={sectionText} field="whatIsIt" />
        </DataScope>

        <Part title="courseTitle" field="course" index={index} />
        {shown(exam.tips) && <Part title="tipsTitle" field="tips" index={index} />}
        {shown(exam.sideEffects) && <Part title="sideEffectsTitle" field="sideEffects" index={index} />}

        <div className="mt-16 flex flex-col items-center gap-6 border-t border-ink-soft/10 pt-14 text-center">
          <Editable as="p" className="max-w-md text-ink-soft" field="disclaimer" />
          <div className="flex flex-wrap justify-center gap-4">
            <CallButton field="cta" variant="navy" />
            <Button href="/tarifs/" variant="outline-navy">
              <Editable field="tarifs" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export const examens = {
  "exams-grid": defineBlock({
    type: "exams-grid",
    label: "Examens : cartes",
    schema: gridSchema,
    defaults: () => ({ more: "En savoir plus" }),
    component: Grid,
  }),
  "exam-hero": defineBlock({
    type: "exam-hero",
    label: "Fiche d'examen : en-tête",
    schema: examHeroSchema,
    defaults: () => ({ eyebrow: "Examen / acte", cta: "Prendre rendez-vous" }),
    component: ExamHero,
  }),
  "exam-body": defineBlock({
    type: "exam-body",
    label: "Fiche d'examen : contenu",
    schema: examBodySchema,
    defaults: () => ({
      courseTitle: "Déroulement de la consultation",
      tipsTitle: "Conseils avant / après",
      sideEffectsTitle: "Suites possibles",
      disclaimer: "Texte.",
      cta: "Prendre rendez-vous",
      tarifs: "Découvrir les tarifs",
    }),
    component: ExamBody,
  }),
};

