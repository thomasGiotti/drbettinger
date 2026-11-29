# Site du Dr Stéphane Bettinger, angiologue à Langres

Site Astro, contenu modifiable avec **Giotti CMS** (`packages/giotti-cms`).
Les pages publiques restent 100 % statiques, sans JavaScript ajouté ; seules
`/admin`, `/auth/*` et `/api/cms/*` tournent en fonctions Vercel.

## Développement

```sh
npm install
astro dev --background        # http://localhost:4321
```

En local, l'admin est sur http://localhost:4321/admin (identifiants
`admin` / `admin`, acceptés uniquement sur localhost). « Publier » écrit
directement dans les fichiers du projet ; pour annuler un essai :
`git checkout src/content && git clean -fd src/assets/cms`.

## Où est quoi

| Dossier | Contenu |
| --- | --- |
| `src/content/pages/` | Une page = un fichier JSON de blocs, modifié par le CMS. |
| `src/content/data/` | Informations partagées : coordonnées et horaires, médecin, examens, articles, tarifs, pied de page. |
| `src/cms/data.ts` | Schéma de ces informations (champs, limites, listes modifiables). |
| `src/cms/sections/` | Les blocs (composants React rendus en HTML statique). |
| `src/cms/frame/` | En-tête et pied de page. |
| `src/cms/ui/` | Composants partagés, pictogrammes et illustrations SVG. |
| `src/cms/site.ts` | Ce qui reste dans le code : identité du médecin, mentions encadrées (équipement, créneaux d'urgence). |
| `src/pages/` | Les routes Astro, qui appellent `src/views/CmsPage.astro`. |

Le message d'urgence vitale (`EmergencyNotice` dans `src/cms/ui/common.tsx`)
n'est volontairement pas modifiable depuis l'admin.

## Mise en ligne du CMS

Le code est prêt ; il reste à configurer Vercel (détails et dépannage :
[packages/giotti-cms/README.md](packages/giotti-cms/README.md), § B).

1. **Mot de passe** : `npm run cms:hash` → `ADMIN_PASSWORD_HASH=scrypt:…`
   (garder le mot de passe en clair dans un gestionnaire de mots de passe).
2. **Secret de session** : `openssl rand -base64 48` → `SESSION_SECRET`.
3. **Token GitHub** fine-grained, limité au dépôt `thomasGiotti/drbettinger`,
   permission *Contents : Read and write* uniquement.
4. **Variables Vercel** (*Settings → Environment Variables*, **Production**
   uniquement) : `ADMIN_USER`, `ADMIN_PASSWORD_HASH`, `SESSION_SECRET`,
   `GITHUB_TOKEN`, `GITHUB_REPO=thomasGiotti/drbettinger`, `CMS_BRANCH=main`.
   Cocher *Sensitive* pour le hash, le secret et le token.
5. **Redéployer**, puis ajouter la règle de limitation de requêtes du pare-feu
   ([docs/securite.md](packages/giotti-cms/docs/securite.md)).
6. **Tester** : se connecter sur `/admin`, modifier un texte, publier ; un
   commit `cms: publication…` apparaît sur GitHub et le site est à jour une à
   deux minutes plus tard.

> Le plan Hobby de Vercel est réservé à un usage non commercial : pour le site
> d'un cabinet, passer au plan Pro.
