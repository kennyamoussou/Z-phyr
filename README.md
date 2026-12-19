# Zéphyr — Site vitrine de nettoyage professionnel (Cotonou)

Site web statique de **Zéphyr — Nettoyage & Entretien**, une agence de nettoyage basée à Haie Vive, Cotonou (Bénin). Il présente l'agence, ses six services, son équipe et sa méthode, et permet aux visiteurs de **demander un devis gratuit** par formulaire, WhatsApp ou e-mail.

Le projet est en **HTML, CSS et JavaScript natifs** : aucune dépendance, aucun framework, aucune étape de compilation.

> Ce document a été rédigé à partir de la lecture des 7 fichiers du projet (5 pages HTML, `styles.css`, `script.js`). Les images ne faisaient pas partie des fichiers fournis : leur liste est donnée plus bas, d'après les références du code.

---

## Sommaire

1. [Aperçu du projet](#1-aperçu-du-projet)
2. [Structure des fichiers](#2-structure-des-fichiers)
3. [Les pages en détail](#3-les-pages-en-détail)
4. [Fonctionnalités JavaScript](#4-fonctionnalités-javascript)
5. [Formulaire de devis : configuration de l'envoi](#5-formulaire-de-devis--configuration-de-lenvoi)
6. [Design : couleurs, typographie, responsive](#6-design--couleurs-typographie-responsive)
7. [Accessibilité et SEO](#7-accessibilité-et-seo)
8. [Images attendues](#8-images-attendues)
9. [Lancer le site en local](#9-lancer-le-site-en-local)
10. [Ce que vous allez faire : feuille de route](#10-ce-que-vous-allez-faire--feuille-de-route)
11. [Points à corriger ou à vérifier](#11-points-à-corriger-ou-à-vérifier)
12. [Modifier le contenu : où changer quoi](#12-modifier-le-contenu--où-changer-quoi)
13. [Déploiement](#13-déploiement)

---

## 1. Aperçu du projet

| Élément | Valeur |
|---|---|
| Nom de la marque | Zéphyr — Nettoyage & Entretien |
| Activité | Nettoyage de maisons, bureaux, chantiers, canapés, matelas |
| Zone d'intervention | Cotonou, Sèmè-Podji, Porto-Novo, Ouidah |
| Langue du site | Français (`lang="fr"`, locale `fr_BJ`) |
| Objectif principal | Générer des demandes de devis gratuit (réponse sous 24 h) |
| Horaires affichés | Lundi au samedi, 7 h 30 – 18 h (dimanche possible sur demande pour chantiers et bureaux) |
| Moyens de paiement affichés | MTN Mobile Money, Moov Money, Celtiis Cash, espèces, virement |
| Technologies | HTML5, CSS3 (variables CSS), JavaScript ES5 en IIFE |
| Hébergement requis | N'importe quel hébergement de fichiers statiques |

**Message de marque** : « Des espaces impeccables, sans que vous leviez le petit doigt. » Le site met en avant quatre engagements : devis gratuit sous 24 h, équipe formée et assurée, produits écologiques, paiement simple.

---

## 2. Structure des fichiers

```
zephyr/
├── index.html            Accueil
├── a-propos.html         Histoire, méthode en 4 étapes, équipe
├── services.html         Détail des 6 prestations
├── contact.html          Coordonnées, formulaire de devis, modale de succès
├── confidentialite.html  Politique de confidentialité
├── styles.css            Feuille de style unique (2 532 lignes, 26 sections)
├── script.js             Interactions (7 modules, sans dépendance)
└── assets/
    └── images/           ⚠ Dossier à créer : 26 images référencées (voir §8)
```

Choix techniques notables :

- **Fonctionne en ouverture directe** (`file://`) : le sprite d'icônes SVG est copié dans chaque page et les polices sont intégrées en base64 dans `styles.css`.
- **Une seule feuille de style** et **un seul script** pour tout le site.
- **Amélioration progressive** : chaque page ajoute la classe `js` sur `<html>` avant le rendu ; si le JavaScript échoue, le contenu reste visible (voir §4.3).
- Navigation identique sur toutes les pages ; la page courante porte `is-active` et `aria-current="page"`.

---

## 3. Les pages en détail

### 3.1 `index.html` — Accueil

Sections, dans l'ordre :

1. **Hero** : titre, texte d'accroche, deux boutons (« Demander un devis gratuit », « Voir nos services »), preuve sociale (4 avatars, 5 étoiles, « Plus de 1 200 clients nous font confiance ») et collage de 4 photos.
2. **Bandeau de confiance** : 4 engagements avec icône.
3. **Aperçu « À propos »** : photo, texte sur la fondation en 2019 par Carine Adjovi, 3 points clés, lien vers `a-propos.html`.
4. **Aperçu des services** : 6 cartes cliquables, chacune pointant vers une ancre de `services.html`.
5. **Témoignages** : 3 avis (Aïcha B. – Fidjrossè, Sandra K. – Akpakpa, Mireille T. – Calavi) et une note moyenne 4,8/5.
6. **FAQ** (`#faq`) : 5 questions en accordéon (matériel, casse, devis, paiement, samedi).
7. **Bandeau d'appel à l'action** : devis gratuit ou WhatsApp.

### 3.2 `a-propos.html` — À propos

1. **Hero** : histoire de l'agence, 3 points clés, collage photo avec badge « Depuis 2019 ».
2. **Notre méthode** : 4 étapes numérotées reliées par des flèches : *Premier échange → Devis sur mesure → Intervention → Suivi et satisfaction*.
3. **L'équipe** : 4 portraits.

| Nom | Rôle |
|---|---|
| Carine Adjovi | Fondatrice et directrice |
| Fabrice Agbodjan | Responsable des équipes de terrain |
| Mariam Tchibozo | Relation clients et planning |
| Gildas Houngbo | Responsable fin de chantier |

### 3.3 `services.html` — Services

Page d'introduction puis 6 blocs alternés (image à gauche, puis à droite grâce à la classe `service-row--reverse`). Chaque bloc a une **ancre** utilisée par les cartes de l'accueil.

| N° | Service | Ancre | Particularité affichée |
|---|---|---|---|
| 01 | Nettoyage de domicile | `#nettoyage-domicile` | Abonnement hebdomadaire : 10 % de remise dès la 2ᵉ intervention |
| 02 | Bureaux et commerces | `#bureaux-commerces` | Horaires adaptés, un interlocuteur unique |
| 03 | Fin de chantier | `#fin-de-chantier` | Tarif au m² à partir de 800 FCFA |
| 04 | Remise en état après déménagement | `#demenagement` | Intervention possible le jour même selon disponibilité |
| 05 | Canapés, matelas et tapis | `#canapes-matelas` | Séchage rapide, sans résidu |
| 06 | Spécial harmattan | `#special-harmattan` | Recommandé de décembre à février, sur rendez-vous |

**Remarque** : sur l'accueil, deux cartes ont un intitulé plus court que sur la page Services (« Déménagement » et « Canapés et matelas »). À garder cohérent si vous renommez un service.

### 3.4 `contact.html` — Contact

1. **Hero** avec deux photos.
2. **Coordonnées + formulaire de devis** : téléphone/WhatsApp, e-mail, adresse (lien Google Maps), horaires ; formulaire à 5 champs (voir §5).
3. **« Choisissez comment nous joindre »** : 3 cartes (téléphone, e-mail, rendez-vous de 30 minutes par e-mail).
4. **Modale « Message envoyé ! »** affichée après un envoi réussi.

Cette page contient aussi le bloc `window.ZEPHYR_CONFIG` qui configure l'envoi du formulaire.

### 3.5 `confidentialite.html` — Politique de confidentialité

7 rubriques : responsable du traitement (Zéphyr, SARL, représentée par Carine Adjovi), données collectées, durée de conservation (3 ans maximum après le dernier échange), droits (Code du numérique du Bénin, saisine de l'APDP), cookies (techniques uniquement), sécurité, modifications. Dernière mise à jour affichée : **08 novembre 2026**.

---

## 4. Fonctionnalités JavaScript

`script.js` est une fonction auto-exécutée (`"use strict"`), sans bibliothèque. Chaque module est lancé dans un `try/catch` : une panne isolée n'empêche pas les autres de fonctionner.

### 4.1 En-tête (`initHeader`)
Ajoute la classe `is-scrolled` (ombre discrète) dès que la page défile de plus de 6 px. Utilise `requestAnimationFrame` pour rester fluide.

### 4.2 Menu mobile (`initMobileNav`)
- Le bouton `#navToggle` ouvre/ferme le panneau `#siteNav` et met à jour `aria-expanded` et `aria-label`.
- Se referme : au clic sur un lien, avec la touche Échap (le focus revient au bouton), au clic en dehors de l'en-tête, et au passage en largeur ≥ 768 px.

### 4.3 Révélation au défilement (`initReveal`)
- Les éléments marqués `data-reveal` apparaissent en douceur via `IntersectionObserver`.
- Le délai d'animation se règle avec `style="--reveal-delay: 80ms"`.
- L'attribut est retiré une fois l'animation terminée pour laisser les effets de survol propres à chaque élément.
- Si l'utilisateur préfère moins de mouvement (`prefers-reduced-motion`) ou si le navigateur ne supporte pas `IntersectionObserver`, tout s'affiche immédiatement.
- Filet de sécurité : toute erreur JavaScript imprévue appelle `revealAll()` pour ne jamais laisser une page masquée.

### 4.4 FAQ en accordéon (`initFaq`)
- Une seule réponse ouverte à la fois ; un clic sur la question ouverte la referme.
- La première question est ouverte au chargement (classe `is-open` dans le HTML).
- Clavier : flèches haut/bas, Début et Fin pour naviguer entre les questions.

### 4.5 Modale de confirmation (`createModal`)
- Ouverture/fermeture animées (classes `is-open` / `is-closing`, 230 ms).
- **Piège du focus** : Tab et Maj+Tab restent dans la modale ; Échap la ferme ; le focus revient sur le bouton d'envoi.
- Fermeture au clic sur le fond ou sur tout élément `data-modal-close`.
- Bloque le défilement de la page (`body.modal-open`).

### 4.6 Formulaire de contact (`initContactForm`)

Règles de validation côté client :

| Champ | Obligatoire | Règles |
|---|---|---|
| `nom` | Oui | 2 à 80 caractères |
| `email` | Oui | Format valide, 120 caractères maximum |
| `telephone` | Non | Chiffres, `+ ( ) . - espace` ; 8 à 15 chiffres |
| `message` | Oui | 10 à 2 000 caractères |
| `consentement` | Oui | Case à cocher |

Comportement :

- Validation à la soumission ; au premier champ invalide, le focus est placé dessus.
- Après une première tentative, les champs en erreur sont revalidés en direct (frappe, perte de focus).
- Messages d'erreur dans `.field__error` (`aria-live="polite"`), et `aria-invalid` sur le champ.
- Pendant l'envoi : bouton désactivé, libellé « Envoi en cours… », `aria-busy="true"`, protection contre le double envoi.
- Succès : formulaire vidé, modale affichée. Échec : message dans `#formStatus` (`role="alert"`) invitant à réessayer.
- Délai maximal de la requête : 15 secondes (`AbortController`).

---

## 5. Formulaire de devis : configuration de l'envoi

La configuration se trouve dans `contact.html` :

```html
<script>
  window.ZEPHYR_CONFIG = {
    formProvider: "formsubmit",
    formRecipient: "kennyamoussou65@gmail.com"
  };
</script>
```

Trois modes sont possibles :

| Mode | Configuration | Résultat |
|---|---|---|
| **FormSubmit** (actuel) | `formProvider: "formsubmit"` + `formRecipient: "adresse@exemple.com"` | Envoi JSON vers `https://formsubmit.co/ajax/<adresse>` |
| **Service personnalisé** | `formEndpoint: "https://formspree.io/f/VOTRE_ID"` | `POST` JSON vers votre URL (Formspree, Brevo, API maison…) |
| **Démonstration** | Aucune destination renseignée | La validation est réelle, l'envoi est simulé (700 ms) et la modale s'ouvre |

Données envoyées : `nom`, `email`, `telephone`, `message`, `consentement`, `envoyeLe` (date ISO). Avec FormSubmit, le script ajoute l'objet « Nouvelle demande de devis — Zéphyr », le gabarit `table`, `_captcha: "false"` et `_replyto` (adresse du visiteur, pour répondre directement).

**À faire au premier envoi** : FormSubmit envoie un e-mail d'**activation** à la boîte réceptrice. Il faut cliquer sur le lien qu'il contient, sinon les demandes suivantes n'arriveront pas. Pensez aussi à regarder les courriers indésirables.

---

## 6. Design : couleurs, typographie, responsive

### 6.1 Jetons de design (variables CSS dans `:root`)

| Variable | Valeur | Usage |
|---|---|---|
| `--c-primary` | `#04D0D6` | Turquoise de marque, boutons |
| `--c-primary-hover` | `#0DC3C9` | Survol |
| `--c-primary-dark` | `#0A9AA1` | Variante foncée |
| `--c-tint` | `#E3FAFB` | Fonds d'icônes |
| `--c-ink` | `#0B1215` | Titres |
| `--c-text` | `#3B474E` | Texte courant |
| `--c-muted` | `#6B7780` | Texte secondaire |
| `--c-error` | `#C0392B` | Messages d'erreur |
| `--container-max` | `1440px` | Largeur maximale du contenu |
| `--gutter` | `clamp(56px, 8.333vw, 120px)` | Marges latérales |
| `--header-h` | `84px` | Hauteur de l'en-tête |

Changer une couleur de marque se fait **à un seul endroit**, dans ce bloc `:root`.

### 6.2 Typographie
**Inter** (police variable, graisses 100 à 900), auto-hébergée en deux sous-ensembles (latin et latin-ext) intégrés en base64. Pile de secours : Segoe UI, system-ui, Roboto, Arial. La grande majorité du poids de `styles.css` (environ 249 Ko) vient de ces deux polices.

### 6.3 Points de rupture

La feuille est écrite **desktop d'abord** (maquette 1440 px) et ajuste ensuite :

| Cible | Largeur | Section CSS |
|---|---|---|
| Desktop | ≥ 1200 px | Styles de base |
| Tablette | 768 – 1199 px | Section 24 |
| Téléphone | ≤ 767 px | Section 25 |

### 6.4 Plan de `styles.css`

1. Polices · 2. Jetons de design · 3. Réinitialisation · 4. Utilitaires · 5. En-tête · 6. Pied de page · 7. Modale · 8. Accueil – Hero · 9. Bandeau confiance · 10. Aperçu À propos · 11. Services (cartes) · 12. Témoignages · 13. FAQ · 14. Bandeau CTA · 15. En-tête de pages intérieures · 16. Services (liste) · 17. À propos – Hero · 18. Méthode · 19. Équipe · 20. Contact – Hero · 21. Coordonnées & formulaire · 22. « Comment nous joindre » · 23. Confidentialité · 24. Tablette · 25. Téléphone · 26. Mouvement réduit.

### 6.5 Icônes
Un **sprite SVG** de 28 icônes, copié en haut de chaque page, appelées par `<use href="#i-nom">` (maison, horloge, feuille, camion, marteau, bouclier, étoile, etc.). Icônes de style « trait » (stroke 1,8) qui héritent de la couleur du texte (`currentColor`).

---

## 7. Accessibilité et SEO

**Accessibilité déjà en place**
- Lien d'évitement « Aller au contenu principal ».
- Structure de titres cohérente (un `h1` par page), landmarks `header`, `nav`, `main`, `footer`.
- Attributs ARIA sur le menu, la FAQ, la modale (`role="dialog"`, `aria-modal`) et le formulaire.
- Étoiles de notation avec `role="img"` et `aria-label`.
- Gestion complète du clavier et du focus (menu, FAQ, modale).
- Respect de `prefers-reduced-motion` (CSS et JS).
- Textes alternatifs descriptifs sur les photos ; avatars décoratifs avec `alt=""`.

**SEO déjà en place**
- `<title>` et `meta description` uniques par page.
- Balises Open Graph (titre, description, type, locale) et `theme-color` (`#04D0D6`).
- Images avec `width` / `height` (évite les décalages de mise en page), `loading="lazy"` hors du premier écran et `fetchpriority="high"` sur les images d'en-tête.

**SEO absent (voir §10)** : image Open Graph, URL canonique, `sitemap.xml`, `robots.txt`, données structurées `LocalBusiness`.

---

## 8. Images attendues

Toutes les images sont appelées depuis `assets/images/`. **Le dossier n'était pas dans les fichiers fournis** : sans lui, le site s'affiche sans photos ni logo.

| Page | Fichiers |
|---|---|
| Toutes | `logo-zephyr.png`, `favicon.png` |
| Accueil | `hero-collage-1.jpg` à `hero-collage-4.jpg`, `avatar-aicha.jpg`, `avatar-sandra.jpg`, `avatar-mireille.jpg`, `avatar-client.jpg`, `apropos-team.jpg`, `cta-photo.jpg` |
| À propos | `apropos-main.jpg`, `apropos-team.jpg`, `equipe-carine.jpg`, `equipe-fabrice.jpg`, `equipe-mariam.jpg`, `equipe-gildas.jpg` |
| Services | `service-domicile.jpg`, `service-bureaux.jpg`, `service-chantier.jpg`, `service-demenagement.jpg`, `service-canapes.png`, `service-harmattan.jpg` |
| Contact | `contact-principal.jpg`, `contact-secondaire.jpg` |
| Confidentialité | `confidentialite.webp` |

Les attributs `width` et `height` dans le HTML indiquent les dimensions de travail (par exemple 400 × 300 pour les services, 282 × 320 pour les portraits, 800 × 532 pour la confidentialité). Prévoyez des fichiers au moins 2 fois plus grands pour les écrans haute densité, puis compressez-les.

---

## 9. Lancer le site en local

**Méthode simple** : double-cliquez sur `index.html`. Tout est prévu pour fonctionner ainsi.

**Méthode recommandée** (surtout pour tester l'envoi du formulaire) : servir le dossier avec un petit serveur.

```bash
cd zephyr
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

Avant de publier, testez : le menu mobile (réduisez la fenêtre sous 768 px), la FAQ, la validation du formulaire avec des données invalides, puis un envoi réel.

---

## 10. Ce que vous allez faire : feuille de route

Voici, dans l'ordre logique, le travail à mener à partir de l'état actuel du projet. Il s'agit d'une proposition déduite des fichiers ; adaptez-la à vos priorités.

### Étape 1 — Compléter le projet
- [ ] Créer le dossier `assets/images/` et y placer les 26 images listées au §8.
- [ ] Vérifier que les noms de fichiers correspondent exactement (minuscules, extensions `.jpg`, `.png`, `.webp`).
- [ ] Ouvrir chaque page et vérifier qu'aucune image n'est cassée.

### Étape 2 — Valider le contenu
- [ ] Confirmer les chiffres affichés : 1 200 clients, 25 agents, note 4,8/5 sur « plus de 100 avis vérifiés », fondation en 2019.
- [ ] Confirmer les tarifs et offres : à partir de 800 FCFA/m² (fin de chantier), 10 % de remise sur l'abonnement hebdomadaire.
- [ ] Obtenir l'accord des personnes citées (témoignages, portraits de l'équipe).
- [ ] Remplacer l'adresse e-mail actuelle par une adresse professionnelle si besoin (voir §12).

### Étape 3 — Mettre en service le formulaire
- [ ] Vérifier l'adresse de réception dans `contact.html`.
- [ ] Envoyer un premier message de test, puis cliquer sur le lien d'activation reçu de FormSubmit.
- [ ] Renvoyer un second message de test et vérifier sa réception.
- [ ] Tester les cas d'erreur (champs vides, e-mail invalide, case non cochée, coupure de connexion).

### Étape 4 — Corriger les incohérences
- [ ] Traiter les points du §11 (en particulier l'écart entre la politique de confidentialité et le formulaire).

### Étape 5 — Améliorer le référencement
- [ ] Ajouter une image Open Graph (1200 × 630) et la balise `og:image` sur chaque page.
- [ ] Ajouter `<link rel="canonical">`, un `sitemap.xml` et un `robots.txt` une fois le nom de domaine connu.
- [ ] Ajouter des données structurées `LocalBusiness` (adresse, horaires, zone desservie).
- [ ] Créer ou mettre à jour la fiche Google Business Profile, avec le même nom, la même adresse et le même numéro que sur le site.

### Étape 6 — Optimiser et tester
- [ ] Convertir les photos en WebP et les compresser (surtout `service-canapes.png`).
- [ ] Tester sur téléphone réel (Android et iOS), sur tablette et sur grand écran.
- [ ] Passer un audit Lighthouse (performance, accessibilité, bonnes pratiques, SEO).
- [ ] Tester la navigation au clavier uniquement et avec un lecteur d'écran.

### Étape 7 — Publier
- [ ] Choisir l'hébergement et le nom de domaine (voir §13).
- [ ] Mettre en ligne, puis retester le formulaire **en conditions réelles**.
- [ ] Mettre à jour la date de la politique de confidentialité si elle a changé.

### Étape 8 — Faire vivre le site
- [ ] Ajouter de nouveaux témoignages et photos.
- [ ] Mettre à jour la page Services selon les saisons (par exemple « Spécial harmattan » de décembre à février).
- [ ] Ajouter un outil de mesure d'audience si souhaité : la politique de confidentialité devra alors être mise à jour et le consentement des visiteurs demandé (elle l'annonce déjà).

---

## 11. Points à corriger ou à vérifier

Constats faits en lisant le code. Les premiers sont les plus importants.

### 🔴 Prioritaires

1. **La politique de confidentialité ne correspond pas au formulaire.**
   - Elle indique collecter : nom, téléphone/WhatsApp, e-mail **facultatif**, quartier ou ville, **type de service**, message.
   - Le formulaire collecte réellement : nom, **e-mail obligatoire**, téléphone **facultatif**, message, consentement. Il n'y a ni champ « quartier » ni champ « type de service ».
   - → Alignez l'un sur l'autre. Il est probablement plus utile d'ajouter ces champs au formulaire (ils servent à établir un devis) et de rendre le téléphone plus visible, puisque la clientèle utilise surtout WhatsApp.

2. **« Protection anti-spam sur le formulaire » est annoncée, mais n'est pas visible dans le code.** Le script envoie `_captcha: "false"` à FormSubmit et le formulaire ne contient pas de champ piège (« honeypot »). Soit vous ajoutez une protection (champ piège caché, ou captcha FormSubmit), soit vous retirez cette phrase de la politique.

3. **Les images sont absentes du projet fourni** (voir §8).

### 🟠 À vérifier

4. **Adresse du pied de page en doublon** : « Cotonou quartier Haie Vive, Cotonou ». La page Contact dit « Haie Vive, Cotonou, Bénin » : harmonisez.
5. **Adresse e-mail à vocation personnelle** (`kennyamoussou65@gmail.com`) utilisée comme contact public de l'entreprise. Une adresse du type `contact@votredomaine` serait plus crédible.
6. **Affirmations à pouvoir justifier** : « 4,8/5 sur plus de 100 avis vérifiés », « plus de 1 200 clients », « assurés », « responsabilité civile ». Ne les publiez que si elles sont exactes et documentées.
7. **Libellé « Téléphone » mais lien WhatsApp** (`wa.me`). Si vous voulez aussi permettre l'appel direct, ajoutez un lien `tel:+22901…`.
8. **Rendez-vous « en visio ou sur place »** : la carte ne propose qu'un lien `mailto`. Précisez comment le rendez-vous est réellement pris (créneaux, outil de visio).
9. **Date de mise à jour de la politique** (08 novembre 2026) : à modifier à chaque changement.
10. **Données personnelles de l'e-mail dans le code source** : l'adresse de réception est visible dans `contact.html`. C'est normal pour FormSubmit, mais ce service propose aussi un identifiant aléatoire à la place de l'adresse si vous souhaitez la masquer (vérifiez sa documentation actuelle).

### 🟡 Maintenance du code

11. **Duplication sur 5 pages** : en-tête, pied de page, sprite d'icônes et coordonnées sont copiés dans chaque fichier. Toute modification (téléphone, adresse, menu) doit être répétée 5 fois, ce qui est la première source d'erreurs. Piste : passer à un générateur de site statique ou à des inclusions côté serveur si le site grossit.
12. **Code JavaScript inutile** : dans `createModal`, un écouteur `keydown` sur la modale contient un bloc vide (« Rien à faire ») ; dans `initReveal`, le test de compatibilité `IntersectionObserver` est écrit deux fois. Sans effet sur le fonctionnement, mais à nettoyer.
13. **`styles.css` lourd** (≈ 249 Ko) à cause des polices en base64. Pour un site hébergé, les déplacer dans des fichiers `.woff2` séparés (mis en cache par le navigateur) améliorerait les chargements suivants. On perdrait en contrepartie l'ouverture directe par double-clic.

---

## 12. Modifier le contenu : où changer quoi

| Je veux modifier… | Où |
|---|---|
| Numéro de téléphone / WhatsApp (`+229 01 97 44 66 33`) | Pied de page de **chaque** page, `contact.html` (3 endroits : coordonnées, carte téléphone, `meta description`), CTA de `index.html`. Le lien WhatsApp est de la forme `https://wa.me/2290197446633?text=…` |
| Adresse e-mail | Pied de page de chaque page, `contact.html` (coordonnées, carte e-mail, rendez-vous, bloc `ZEPHYR_CONFIG`, `meta description`), `confidentialite.html` |
| Adresse physique | Pied de page de chaque page, `contact.html`, `confidentialite.html` |
| Horaires | `contact.html` (coordonnées), FAQ de `index.html` |
| Couleurs de la marque | Bloc `:root` de `styles.css` |
| Texte d'une section | Le fichier HTML concerné (les sections sont repérées par des commentaires `<!-- ===== … ===== -->`) |
| Ajouter une question à la FAQ | Dupliquer un bloc `.faq-item` dans `index.html` en incrémentant les `id` (`faq-q6`, `faq-a6`) et les attributs `aria-controls` / `aria-labelledby` |
| Ajouter un service | Dupliquer un `<article class="service-row">` dans `services.html` (nouvel `id`, numéro, image) et une carte `.service-card` dans `index.html` pointant vers cette ancre |
| Ajouter un membre de l'équipe | Dupliquer un `<article class="team-member">` dans `a-propos.html` |
| Destination des demandes de devis | Bloc `window.ZEPHYR_CONFIG` de `contact.html` (§5) |
| Règles de validation du formulaire | Objet `RULES` dans `script.js` |

---

## 13. Déploiement

Le site étant 100 % statique, il suffit de publier le dossier tel quel (pages HTML, `styles.css`, `script.js` et `assets/`).

Options courantes, toutes compatibles : GitHub Pages, Netlify, Cloudflare Pages, Vercel, ou un hébergement web classique par FTP. Dans tous les cas :

1. Le fichier d'accueil doit s'appeler `index.html` à la racine (c'est déjà le cas).
2. Activer le HTTPS (gratuit sur les plateformes ci-dessus).
3. Relier un nom de domaine, puis mettre à jour les balises canoniques, le sitemap et les balises Open Graph avec l'adresse définitive.
4. Retester le formulaire depuis l'adresse publique.

---

*Projet Zéphyr — Nettoyage & Entretien · Cotonou, Bénin.*
