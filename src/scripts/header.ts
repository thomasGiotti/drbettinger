/**
 * Comportement de l'en-tête (src/cms/frame/SiteHeader.tsx) : menu mobile, sous-menu « Examens &
 * actes » et passage du transparent au bleu nuit au défilement sur l'accueil. Appelé par
 * BaseLayout.astro sur le site, et par le cadre de l'éditeur (Frame.tsx), qui récupère la
 * fonction de nettoyage renvoyée.
 */
export function initHeader(header: HTMLElement): () => void {
  const controller = new AbortController();
  const { signal } = controller;

  // Menu mobile.
  const toggle = header.querySelector<HTMLButtonElement>("#mobile-menu-toggle");
  const menu = header.querySelector<HTMLElement>("#mobile-menu");
  const setMenuOpen = (open: boolean) => {
    menu?.classList.toggle("hidden", !open);
    toggle?.setAttribute("aria-expanded", String(open));
    toggle?.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
  };
  toggle?.addEventListener("click", () => setMenuOpen(menu?.classList.contains("hidden") ?? false), { signal });
  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Escape" && menu && !menu.classList.contains("hidden")) {
        setMenuOpen(false);
        toggle?.focus();
      }
    },
    { signal },
  );

  // Sous-menu « Examens & actes » : ouvert en CSS au survol et au focus (group-hover /
  // group-focus-within). On reflète cet état dans aria-expanded ; Échap le referme (data-closed)
  // et rend le focus au bouton, jusqu'à ce que le focus et la souris aient quitté le groupe.
  const group = header.querySelector<HTMLElement>("[data-submenu-group]");
  const groupToggle = group?.querySelector<HTMLButtonElement>("[data-submenu-toggle]");
  if (group && groupToggle) {
    const sync = () => {
      const active = group.matches(":hover, :focus-within");
      if (!active) delete group.dataset.closed;
      groupToggle.setAttribute("aria-expanded", String(active && group.dataset.closed === undefined));
    };
    for (const type of ["mouseenter", "mouseleave", "focusin", "focusout"]) {
      // setTimeout plutôt que requestAnimationFrame : focusout survient avant que le focus ait
      // quitté le groupe, et rAF est suspendu en arrière-plan.
      group.addEventListener(type, () => setTimeout(sync, 0), { signal });
    }
    group.addEventListener(
      "keydown",
      (event) => {
        if (event.key === "Escape") {
          group.dataset.closed = "";
          groupToggle.focus();
          sync();
        }
      },
      { signal },
    );
  }

  // Transparent -> bleu nuit au défilement, uniquement sur l'accueil (hero plein écran).
  if (header.dataset.hero === "true") {
    const onScroll = () => {
      header.dataset.scrolled = window.scrollY > 50 ? "true" : "false";
    };
    document.addEventListener("scroll", onScroll, { passive: true, signal });
    onScroll();
  }

  return () => controller.abort();
}
