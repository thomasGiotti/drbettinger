import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { pageFileSchema } from "@giotti/cms/schema";

// Pages construites en blocs, modifiables avec le CMS (src/content/pages/<id>.json). Le contenu des
// blocs est validé contre le registre (src/cms/blocks.ts) au rendu et à la publication.
const pages = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/pages" }),
  schema: pageFileSchema,
});

export const collections = { pages };
