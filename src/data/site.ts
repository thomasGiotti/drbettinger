// Données du site pour les pages Astro (référencement, getStaticPaths, JSON-LD). Elles sont lues
// dans les fichiers modifiés par le CMS (src/content/data/) et validées au build : un fichier
// invalide fait échouer le build en indiquant le champ fautif.
import { parseData } from "@giotti/cms/data";
import * as defs from "../cms/data";
import cabinetJson from "../content/data/cabinet.json";
import examensJson from "../content/data/examens.json";
import articlesJson from "../content/data/articles.json";

export { doctor, siteUrl, hoursConfirmed, fullAddress, telHref, formatDate, jsonLd } from "../cms/site";

export const cabinet = parseData(defs.cabinet, cabinetJson);
export const examens = parseData(defs.examens, examensJson).list;
export const articles = parseData(defs.articles, articlesJson).list;
