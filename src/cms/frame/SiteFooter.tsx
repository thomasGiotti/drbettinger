import { DataScope, Editable, useData } from "@giotti/cms/blocks";
import type { CabinetData } from "../data";
import { doctor, telHref } from "../site";
import { Icon } from "../ui/Icon";
import { EmergencyNotice, PulseMark } from "../ui/common";

/** Pied de page du site (reprend l'ancien components/Footer.astro), puis la barre d'appel mobile. */

const year = new Date().getFullYear();

function Column({ icon, label, children }: { icon: string; label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/5 text-accent ring-1 ring-accent/40" aria-hidden="true">
        <Icon name={icon as never} className="h-5 w-5" />
      </span>
      <span className="text-[0.8rem] font-medium tracking-wide-label uppercase text-white/65">{label}</span>
      {children}
    </div>
  );
}

export function SiteFooter() {
  const cabinet = useData<CabinetData>("cabinet");
  const firstHours = cabinet.hours[0];
  return (
    <>
      <footer className="rounded-t-[2.5rem] bg-navy-deep text-white lg:rounded-t-[4rem]">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
          <DataScope data="cabinet">
            <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-14 sm:grid-cols-3">
              <Column icon="pin" label="Adresse">
                <span className="font-serif text-lg text-white">
                  <Editable field="street" />, <Editable field="postalCode" /> <Editable field="city" />
                </span>
              </Column>
              <Column icon="phone" label="Téléphone">
                <a href={telHref(cabinet.phone)} className="font-serif text-lg text-white transition-colors hover:text-accent">
                  <Editable field="phone" />
                </a>
              </Column>
              {/* Horaires plutôt qu'un « Prendre RDV : par téléphone » qui répétait la colonne voisine. */}
              <Column icon="clock" label="Horaires">
                {firstHours && (
                  <a href="/contact/" className="font-serif text-lg text-white transition-colors hover:text-accent">
                    <DataScope data="cabinet" path="hours.0">
                      <Editable field="days" /> · <Editable field="hours" />
                    </DataScope>
                  </a>
                )}
              </Column>
            </div>
          </DataScope>

          <div className="grid grid-cols-1 gap-10 pt-14 lg:grid-cols-3">
            <div>
              <a href="/" className="inline-flex items-center gap-3" aria-label={`${doctor.name} - Accueil`}>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40">
                  <PulseMark />
                </span>
                <span className="font-serif text-sm tracking-label uppercase">{doctor.name}</span>
              </a>
            </div>

            <div className="space-y-4 text-[0.95rem] leading-relaxed text-white/75 lg:col-span-2">
              <DataScope data="pied">
                <Editable as="p" field="about" />
                <Editable as="p" field="disclaimer" />
              </DataScope>
              {/* Message de sécurité obligatoire, non modifiable depuis /admin (voir EmergencyNotice). */}
              <EmergencyNotice variant="dark" className="max-w-lg" />
            </div>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-sm text-white/65 sm:flex-row lg:px-10">
            <p>
              © {year} {doctor.name} - Tous droits réservés.
            </p>
            <div className="flex items-center gap-6">
              <a href="/mentions-legales/" className="hover:text-white">
                Mentions légales
              </a>
              <a href="/politique-confidentialite/" className="hover:text-white">
                Politique de confidentialité
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Barre d'appel fixe, sur mobile et tablette uniquement (sur ordinateur le numéro est dans
          l'en-tête). Le <body> réserve la même hauteur en bas de page (.has-call-bar). */}
      <div className="call-bar fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-navy-deep xl:hidden">
        <a
          href={telHref(cabinet.phone)}
          className="flex h-13 items-center justify-center gap-2.5 px-6 text-base font-medium text-white hover:text-accent focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent"
        >
          <Icon name="phone" className="h-5 w-5 shrink-0 text-accent" />
          <span>
            Appeler le cabinet <span aria-hidden="true">·</span> <span className="whitespace-nowrap font-semibold">{cabinet.phone}</span>
          </span>
        </a>
      </div>
    </>
  );
}
