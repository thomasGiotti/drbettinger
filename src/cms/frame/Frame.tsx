import { useEffect, type ReactNode } from "react";
import type { Route } from "@giotti/cms/blocks";
import { initHeader } from "../../scripts/header";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

/** Cadre des pages dans l'éditeur : en-tête, contenu, pied de page, comme BaseLayout.astro. */
export default function Frame({ route, children }: { route: Route; children: ReactNode }) {
  // Même comportement que sur le site : menu mobile, sous-menu, défilement.
  useEffect(() => {
    const header = document.querySelector<HTMLElement>("[data-header]");
    return header ? initHeader(header) : undefined;
  }, [route.path]);

  return (
    <>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
    </>
  );
}
