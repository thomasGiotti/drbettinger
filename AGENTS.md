## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Contraintes de contenu (ne pas modifier sans demande explicite)

- Le message de sécurité « En cas d'urgence vitale, contactez le 15 (SAMU) ou
  le 112, plutôt que le cabinet. » (`EmergencyNotice` dans
  `src/cms/ui/common.tsx`) doit rester présent sur la page Contact (bloc
  `contact` dans `src/cms/sections/pages.tsx`) et dans le pied de page
  (`src/cms/frame/SiteFooter.tsx`). Ne jamais le supprimer, le reformuler ou le
  rendre moins visible, y compris lors de refontes futures. Il ne doit pas
  devenir modifiable depuis l'admin du CMS.
- La mention d'équipement du cabinet (`equipment` dans `src/cms/site.ts`)
  doit rester factuelle : pas de superlatif ni d'argument commercial ("matériel
  de pointe", "à la pointe de la technologie", etc.).
- La note sur les créneaux d'urgence (`urgentSlotsNote` dans `src/cms/site.ts`)
  doit rester formulée de façon neutre et informative, sans incitation
  ("réservez vite"…) ni mise en avant visuelle particulière (pas de badge, pas
  de couleur accent).
- Le site doit rester professionnel et conforme à la déontologie médicale
  (Code de la santé publique, art. R4127-19 et R4127-19-1) : information
  loyale, claire et factuelle ; pas d'autopromotion ni de qualificatifs
  valorisant le médecin ("rigoureux", "attentif"…), pas de promesse de résultat
  ni de minimisation des risques, pas de comparaison avec d'autres praticiens,
  pas de témoignages ou d'avis de patients, pas d'incitation à consulter ou à
  réaliser des actes. Ne rien inventer sur la pratique du cabinet. Le design
  reste sobre : pas de codes publicitaires (badges, promotions, compteurs).
