import { z } from "astro/zod";
import { defineData, fields, type DataRegistry } from "@giotti/cms/data";

/**
 * Informations du site modifiables depuis /admin. Elles s'affichent sur plusieurs pages : le
 * Dr Bettinger les modifie là où elles apparaissent (un horaire du pied de page change partout).
 * Les listes `editable` peuvent gagner ou perdre des éléments ; ailleurs, seul le contenu change.
 *
 * Champs facultatifs : ils sont toujours présents dans les fichiers JSON (au besoin vides, "") pour
 * rester modifiables, le CMS réservant au développeur l'ajout ou le retrait d'un champ.
 */

const phone = { regex: /^\+?[0-9][0-9 .]{5,20}$/, message: "Numéro de téléphone invalide (ex. 03 25 88 44 58)" };
/** Rappel affiché sous les textes rédigés librement (Code de déontologie médicale, art. R4127-19-1). */
const deontologie = "Information factuelle : pas de promesse de résultat, de comparaison ni de mise en avant du cabinet.";

const isoDate = { regex: /^\d{4}-\d{2}-\d{2}$/, message: "Date au format AAAA-MM-JJ (ex. 2026-09-08)" };

export const cabinet = defineData({
  label: "Coordonnées, horaires et accès",
  description: "En-tête, pied de page, accueil, Contact et mentions légales.",
  file: "src/content/data/cabinet.json",
  schema: z.strictObject({
    phone: fields.text({ label: "Téléphone", max: 25, pattern: phone, hint: "Le lien d'appel est généré à partir de ce numéro." }),
    street: fields.text({ label: "Adresse", max: 120 }),
    postalCode: fields.text({ label: "Code postal", max: 5, pattern: { regex: /^\d{5}$/, message: "5 chiffres" } }),
    city: fields.text({ label: "Commune", max: 80 }),
    hours: fields.list(
      z.strictObject({
        days: fields.text({ label: "Jours", max: 60, hint: "Ex. Lundi – Vendredi" }),
        hours: fields.text({ label: "Horaires", max: 80, hint: "Ex. 9h00 – 18h00, ou Fermé" }),
      }),
      { label: "Horaires d'ouverture", max: 7, editable: true },
    ),
    access: fields.group(
      {
        parking: fields.text({ label: "Stationnement", max: 300, optional: true, hint: "Laisser vide pour ne rien afficher." }),
        pmr: fields.text({ label: "Accès PMR", max: 300, optional: true, hint: "Laisser vide pour ne rien afficher." }),
        transports: fields.text({ label: "Transports", max: 300, optional: true, hint: "Laisser vide pour ne rien afficher." }),
      },
      { label: "Venir au cabinet" },
    ),
  }),
});

export const medecin = defineData({
  label: "Le médecin",
  description: "Portrait, diplômes et actes pratiqués : accueil et page Le médecin.",
  file: "src/content/data/medecin.json",
  schema: z.strictObject({
    portrait: fields.image({ label: "Portrait (format carré)" }),
    diplomas: fields.list(z.strictObject({ text: fields.text({ label: "Diplôme", max: 200 }) }), {
      label: "Formation et diplômes",
      max: 15,
      editable: true,
    }),
    acts: fields.list(z.strictObject({ text: fields.text({ label: "Acte", max: 200 }) }), {
      label: "Actes pratiqués au cabinet",
      max: 25,
      editable: true,
    }),
  }),
});

/** Pictogrammes disponibles pour un examen (voir src/cms/ui/Icon.tsx). */
export const examIcons = ["brain", "artery", "aorta", "vein", "clot", "compression", "loupe", "doppler", "shield", "ulcer", "syringe", "laser"] as const;

const examen = z.strictObject({
  slug: fields.slug({ label: "Adresse de la fiche (/pathologies/…)" }),
  icon: fields.select({
    label: "Pictogramme",
    options: examIcons,
    fallback: "doppler",
    labels: {
      brain: "Cerveau",
      artery: "Artère",
      aorta: "Aorte",
      vein: "Veine",
      clot: "Caillot",
      compression: "Compression",
      loupe: "Loupe",
      doppler: "Doppler",
      shield: "Bouclier",
      ulcer: "Plaie",
      syringe: "Seringue",
      laser: "Laser",
    },
  }),
  cardTitle: fields.text({ label: "Titre", max: 90 }),
  navTitle: fields.text({ label: "Titre court (menu)", max: 60 }),
  seoTitle: fields.text({ label: "Titre pour Google (facultatif)", max: 40, optional: true, hint: "Vide : le titre est utilisé." }),
  cardDesc: fields.text({ label: "Résumé (cartes et Google)", max: 220 }),
  intro: fields.text({ label: "Introduction", max: 600, hint: deontologie }),
  question: fields.text({ label: "Question (intertitre)", max: 120 }),
  whatIsIt: fields.text({ label: "Qu'est-ce que c'est ?", max: 1500 }),
  course: fields.text({ label: "Déroulement de la consultation", max: 1500 }),
  tips: fields.text({ label: "Conseils avant / après (facultatif)", max: 1200, optional: true, hint: "Vide : la section n'est pas affichée." }),
  sideEffects: fields.text({ label: "Suites possibles (facultatif)", max: 1200, optional: true, hint: "Vide : la section n'est pas affichée." }),
});

export const examens = defineData({
  label: "Examens et actes",
  description: "Fiches des examens : menu, accueil, page Examens & actes et fiches.",
  file: "src/content/data/examens.json",
  schema: z.strictObject({
    list: fields.list(examen, { label: "Examens et actes", max: 30, unique: "slug", editable: true }),
  }),
});

const article = z.strictObject({
  slug: fields.slug({ label: "Adresse de l'article (/actualites/…)" }),
  title: fields.text({ label: "Titre", max: 120 }),
  date: fields.text({ label: "Date de publication", max: 10, pattern: isoDate }),
  author: fields.text({ label: "Auteur (facultatif)", max: 80, optional: true }),
  excerpt: fields.text({ label: "Extrait (liste des articles)", max: 600, hint: deontologie }),
  seoTitle: fields.text({ label: "Titre pour Google (facultatif)", max: 40, optional: true, hint: "Vide : le titre est utilisé." }),
  seoDescription: fields.text({ label: "Description pour Google (facultatif)", max: 160, optional: true, hint: "Vide : l'extrait est utilisé." }),
  content: fields.list(
    z.strictObject({
      kind: fields.select({
        label: "Type",
        options: ["p", "h2", "li", "note"],
        fallback: "p",
        labels: { p: "Paragraphe", h2: "Intertitre", li: "Élément de liste à puces", note: "Encadré (avertissement)" },
      }),
      text: fields.text({ label: "Texte", max: 2000, hint: deontologie }),
    }),
    { label: "Contenu", max: 80, editable: true },
  ),
});

export const articles = defineData({
  label: "Actualités",
  description: "Articles : page Actualités et pages des articles.",
  file: "src/content/data/articles.json",
  schema: z.strictObject({
    list: fields.list(article, { label: "Articles", max: 40, unique: "slug", editable: true }),
  }),
});

export const tarifs = defineData({
  label: "Tarifs",
  description: "Lignes du tableau de la page Tarifs.",
  file: "src/content/data/tarifs.json",
  schema: z.strictObject({
    fees: fields.list(
      z.strictObject({
        label: fields.text({ label: "Consultation ou acte", max: 120 }),
        value: fields.text({ label: "Tarif", max: 60, hint: "Ex. 50 € ou Tarif conventionné secteur 1" }),
      }),
      { label: "Tarifs", max: 20, editable: true },
    ),
  }),
});

export const pied = defineData({
  label: "Pied de page",
  description: "Textes de présentation en bas de toutes les pages.",
  file: "src/content/data/pied.json",
  schema: z.strictObject({
    about: fields.text({ label: "Présentation du cabinet", max: 400, hint: deontologie }),
    disclaimer: fields.text({ label: "Vocation du site", max: 300 }),
  }),
});

const data: DataRegistry = { cabinet, medecin, examens, articles, tarifs, pied };
export default data;

export type CabinetData = z.output<typeof cabinet.schema>;
export type MedecinData = z.output<typeof medecin.schema>;
export type ExamensData = z.output<typeof examens.schema>;
export type Examen = ExamensData["list"][number];
export type ArticlesData = z.output<typeof articles.schema>;
export type Article = ArticlesData["list"][number];
export type TarifsData = z.output<typeof tarifs.schema>;
export type PiedData = z.output<typeof pied.schema>;
