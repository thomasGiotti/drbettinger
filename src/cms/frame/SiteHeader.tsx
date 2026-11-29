import { DataScope, Editable, useData, useRoute } from "@giotti/cms/blocks";
import type { CabinetData, ExamensData } from "../data";
import { telHref } from "../site";
import { Icon } from "../ui/Icon";
import { Logo } from "../ui/common";

/**
 * En-tête du site (reprend l'ancien components/Header.astro). Seule la page d'accueil a un hero
 * plein écran : l'en-tête y démarre transparent puis passe en bleu nuit au défilement. Le menu
 * mobile et le sous-menu sont pilotés par src/scripts/header.ts.
 */

const links = [
  { href: "/", label: "Accueil" },
  { href: "/le-medecin/", label: "Le médecin" },
  { href: "/pathologies/", label: "Examens & actes", submenu: true },
  { href: "/tarifs/", label: "Tarifs" },
  { href: "/actualites/", label: "Actualités" },
  { href: "/contact/", label: "Contact" },
];

export function SiteHeader() {
  const { path } = useRoute();
  const cabinet = useData<CabinetData>("cabinet");
  const examens = useData<ExamensData>("examens");
  const current = path.replace(/\/?$/, "/");
  const isActive = (href: string) => (href === "/" ? current === "/" : current.startsWith(href));
  const tel = telHref(cabinet.phone);

  return (
    <header id="site-header" className="site-header sticky top-0 z-50" data-hero={path === "/" ? "true" : "false"} data-scrolled="false" data-header="">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-6 py-5 max-[380px]:px-4 sm:gap-4 lg:px-10">
        <Logo className="shrink-0" />

        <nav className="hidden items-center gap-7 xl:flex" aria-label="Navigation principale">
          {links.map((link) =>
            link.submenu ? (
              <div key={link.href} className="group relative" data-submenu-group="">
                <button
                  type="button"
                  className={`nav-link inline-flex items-center gap-1.5 ${isActive(link.href) ? "nav-link--active" : ""}`}
                  aria-haspopup="true"
                  aria-expanded="false"
                  aria-controls="submenu-examens"
                  data-submenu-toggle=""
                >
                  {link.label}
                  <Icon name="chevron-down" className="h-4 w-4" />
                </button>
                <div
                  id="submenu-examens"
                  className="invisible absolute left-1/2 top-full w-72 -translate-x-1/2 pt-4 opacity-0 transition-all duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100"
                >
                  <ul className="rounded-2xl bg-white p-2 text-left shadow-xl ring-1 ring-black/5">
                    {/* Le filet de séparation est porté par ce premier élément : un <li> vide serait lu
                        comme un élément de liste vide par les lecteurs d'écran. */}
                    <li className="mb-1 border-b border-ink-soft/10 pb-1">
                      <a href="/pathologies/" className="block rounded-xl px-4 py-2.5 font-serif text-base text-navy hover:bg-accent/40">
                        Tous les examens &amp; actes
                      </a>
                    </li>
                    {examens.list.map((p, i) => (
                      <li key={p.slug}>
                        <a href={`/pathologies/${p.slug}/`} className="block rounded-xl px-4 py-2 text-[0.9rem] text-ink hover:bg-accent/30 hover:text-navy">
                          <DataScope data="examens" path={`list.${i}`}>
                            <Editable field="navTitle" />
                          </DataScope>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <a key={link.href} href={link.href} className={`nav-link ${isActive(link.href) ? "nav-link--active" : ""}`} aria-current={isActive(link.href) ? "page" : undefined}>
                {link.label}
              </a>
            ),
          )}
        </nav>

        {/* Sur ordinateur, un lien tel: seul ne sert à rien : on affiche le numéro. */}
        <div className="hidden xl:block">
          <a
            href={tel}
            aria-label={`Prendre rendez-vous par téléphone au ${cabinet.phone}`}
            className="inline-flex min-h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-accent px-7 py-3 text-[0.95rem] font-semibold text-ink transition-colors duration-200 hover:bg-accent-dark"
          >
            <Icon name="phone" className="h-4 w-4" />
            <DataScope data="cabinet">
              <Editable field="phone" />
            </DataScope>
          </a>
        </div>

        <button
          type="button"
          id="mobile-menu-toggle"
          className="inline-flex h-10 w-10 items-center justify-center text-white xl:hidden"
          aria-label="Ouvrir le menu"
          aria-expanded="false"
          aria-controls="mobile-menu"
        >
          <Icon name="menu" className="h-6 w-6" />
        </button>
      </div>

      <div id="mobile-menu" className="hidden xl:hidden">
        <div className="space-y-1 bg-navy-deep px-4 pb-6 pt-2">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="block rounded-xl px-3 py-3 text-lg text-white/90 hover:bg-white/5" aria-current={isActive(link.href) ? "page" : undefined}>
              {link.label}
            </a>
          ))}
          <a href={tel} className="mt-4 flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-accent px-5 py-3 text-center font-semibold text-ink">
            <Icon name="phone" className="h-4 w-4" />
            Appeler le {cabinet.phone}
          </a>
        </div>
      </div>
    </header>
  );
}
