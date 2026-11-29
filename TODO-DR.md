# Éléments à fournir ou à valider par le Dr Bettinger

Le site n'invente aucune information : tant qu'un élément n'est pas fourni,
il est masqué sur le site en ligne (ou remplacé par un rendu neutre).

**Depuis l'intégration du CMS, presque tout se fait sans développeur** : le
Dr Bettinger (ou le secrétariat) se connecte sur `/admin`, clique sur le texte
ou l'image à changer directement sur la page, puis sur « Publier ». Le site est
à jour une à deux minutes plus tard. Les points marqués *(code)* ci-dessous
restent à faire par Giotti Studio.

## 1. Photo portrait

- **Où elle apparaît** : section « Votre médecin » de l'accueil et page
  « Le médecin ».
- **À fournir** : un portrait (format carré de préférence, 600 × 600 px
  minimum, fond sobre).
- **Comment** : dans l'admin, cliquer sur le médaillon « SB » puis choisir la
  photo. Le texte alternatif (« Dr Stéphane Bettinger ») est demandé au même
  moment.
- **En attendant** : un médaillon bleu nuit avec les initiales « SB », sans
  aucune photo.

## 2. Venir au cabinet (accueil et page Contact)

L'adresse et le lien Google Maps sont déjà affichés. Il manque trois lignes,
à compléter dans l'admin (« Coordonnées, horaires et accès », ou directement
dans le bloc « Venir au cabinet ») :

- [ ] **Stationnement** : possibilités de stationnement à proximité du
  11 Place Jeanne Mance.
- [ ] **Accès PMR** : le cabinet est-il accessible aux personnes à mobilité
  réduite (plain-pied, ascenseur, marches…) ?
- [ ] **Transports** : lignes et arrêts de transport en commun utiles, si
  pertinent.

Une ligne laissée vide n'apparaît pas sur le site.

## 3. Page Tarifs : titre « Tarifs indicatifs »

La section « Tarifs indicatifs » ne contient aucun montant : chaque ligne
indique « Tarif conventionné secteur 1 ». **Question au Dr Bettinger :**

- [ ] **Option A** : publier les montants. Ils se saisissent dans l'admin
  (« Tarifs »), ligne par ligne.
- [ ] **Option B** : ne pas publier de montants et renommer le titre (par
  exemple « Prise en charge des actes »), également depuis l'admin.

## 4. Liste des actes pratiqués au cabinet : deux versions différentes

Le site affiche deux listes qui ne concordent pas :

- **Accueil et page « Examens & actes »** (« Examens et actes » dans l'admin) :
  écho-doppler transcrânien, troncs supra-aortiques, artériel des membres
  supérieurs et inférieurs, aortique, veineux des membres inférieurs et
  supérieurs, écho-doppler pénien, pressothérapie, capillaroscopie…
- **Page « Le médecin »** (« Le médecin » → « Actes pratiqués au cabinet »
  dans l'admin) : ajoute « Dépistage et suivi des maladies anévrismales » et
  « Dépistage et prise en charge des phlébites (thrombophilies) », mais ne cite
  ni la pressothérapie, ni la capillaroscopie, ni l'écho-doppler veineux des
  membres supérieurs.

- [ ] **Question au Dr Bettinger** : quelle est la liste exacte des actes
  pratiqués au cabinet ? Les deux listes seront alignées sur sa réponse.

## 5. Autres points à confirmer

- [ ] **Horaires d'ouverture** : à confirmer, puis à corriger si besoin dans
  l'admin. Une fois validés, *(code)* passer `hoursConfirmed` à `true` dans
  `src/cms/site.ts` pour les publier aussi dans les données structurées Google.
- [ ] **Mentions légales** : département d'inscription au Conseil de l'Ordre
  des médecins à confirmer (modifiable dans l'admin, page « Mentions
  légales »).

## 6. Ce qui n'est volontairement pas modifiable depuis l'admin

Pour éviter qu'une formulation ne dérive au fil des modifications, ces
éléments restent dans le code *(code)* :

- le message « En cas d'urgence vitale, contactez le 15 (SAMU) ou le 112,
  plutôt que le cabinet » (Contact et pied de page) ;
- la mention de l'équipement du cabinet et la note sur les créneaux d'urgence ;
- le nom, la spécialité et le numéro RPPS du médecin.

## 7. Illustrations des pages d'examens (pour information)

Les 12 pages d'examens ont chacune une illustration schématique (dessin
vectoriel, sans photographie ni réalisme anatomique). Un examen ajouté depuis
l'admin n'a pas d'illustration tant que Giotti Studio ne lui en a pas dessiné
une *(code)*. Si le Dr Bettinger souhaite un ajustement sur l'une d'elles
(notamment la page « Écho-doppler pénien », volontairement très abstraite), il
suffit de l'indiquer.
