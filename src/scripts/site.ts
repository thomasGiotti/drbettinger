/**
 * Petits comportements du site public, chargés par BaseLayout.astro. Rien de tout cela ne tourne
 * dans l'éditeur du CMS (les blocs y sont rendus par React).
 */

/**
 * « Coup de stabilo » des titres de section (.highlight) quand ils entrent dans l'écran. L'état
 * initial (bande vide) n'est appliqué en CSS que si JavaScript est actif et que le visiteur n'a
 * pas demandé à réduire les animations.
 */
export function initHighlights() {
  const highlights = document.querySelectorAll(".highlight");
  if (!("IntersectionObserver" in window)) {
    highlights.forEach((el) => el.classList.add("is-drawn"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-drawn");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.6 },
  );
  highlights.forEach((el) => observer.observe(el));
}

/**
 * Carte Google Maps chargée uniquement au clic (MapEmbed dans src/cms/ui/common.tsx) : tant que le
 * bouton n'a pas été cliqué, aucune requête n'est envoyée à Google (pas de cookie tiers, pas de
 * transfert d'IP). Sans JavaScript, le bouton reste masqué et le lien « Ouvrir dans Google Maps »
 * suffit.
 */
export function initMaps() {
  document.querySelectorAll<HTMLElement>("[data-map-embed]").forEach((container) => {
    const button = container.querySelector<HTMLButtonElement>("[data-map-load]");
    if (!button) return;
    button.hidden = false;
    button.addEventListener("click", () => {
      const iframe = document.createElement("iframe");
      iframe.src = container.dataset.src ?? "";
      iframe.title = container.dataset.title ?? "";
      iframe.loading = "lazy";
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = "no-referrer-when-downgrade";
      // Filtre grayscale pour rester dans la palette du site.
      iframe.className = "absolute inset-0 h-full w-full border-0 [filter:grayscale(0.6)_contrast(0.9)_brightness(0.9)]";
      container.querySelector("[data-map-placeholder]")?.remove();
      container.append(iframe);
      iframe.focus();
    });
  });
}
