import type { BlockRegistry } from "@giotti/cms/blocks";
import { accueil } from "./sections/accueil.tsx";
import { actualites } from "./sections/actualites.tsx";
import { common } from "./sections/common.tsx";
import { examens } from "./sections/examens.tsx";
import { pages } from "./sections/pages.tsx";

/**
 * Blocs du site. Chaque page de src/content/pages/ est une suite de ces blocs ; le Dr Bettinger en
 * modifie le contenu, la structure (ajout, retrait, ordre des blocs) reste fixée par le code.
 */
const blocks: BlockRegistry = {
  ...common,
  ...accueil,
  ...pages,
  ...examens,
  ...actualites,
};

export default blocks;
