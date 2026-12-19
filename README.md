# Ciné en famille

Une petite appli web pour choisir les films du vendredi soir et des week-ends : affiches, plateformes où chaque film est disponible, tirage au sort, suivi de ce qui a été vu et noté.

Le Google Sheet « Ciné en famille » reste la base de données. L'appli le lit et y écrit, via un petit script Google.

```
Page web (GitHub Pages)  <-->  Script Google (Apps Script)  <-->  Google Sheet
                                        |
                                        +--> TMDB (affiches, synopsis, plateformes en France)
```

## Installation (environ 20 minutes, une seule fois)

### 1. Obtenir une clé TMDB (gratuite)

1. Crée un compte sur https://www.themoviedb.org.
2. Va dans Paramètres > API, puis demande une clé (usage personnel, non commercial).
3. Copie la « Clé d'API » (la courte, pas le long jeton).

### 2. Installer le script dans le Google Sheet

1. Ouvre le Sheet « Ciné en famille ». Menu Extensions > Apps Script.
2. Efface le contenu de l'éditeur et colle tout le fichier `apps-script/Code.gs`. Enregistre.
3. À gauche, Paramètres du projet (roue crantée) > Propriétés du script > Ajouter :
   - `PIN` : le code de la famille (4 à 6 chiffres, à choisir)
   - `TMDB_KEY` : la clé copiée à l'étape 1
4. Déployer > Nouveau déploiement > type « Application Web » :
   - Exécuter en tant que : **Moi**
   - Qui a accès : **Tout le monde**
5. Autorise l'accès (Google affiche un avertissement « application non validée » : Paramètres avancés > Accéder au projet). C'est ton propre script.
6. Copie l'URL de l'application Web (elle finit par `/exec`).
7. Facultatif, pour la mise à jour automatique des plateformes chaque lundi : dans l'éditeur, choisis la fonction `installerDeclencheurHebdo` dans la liste du haut, puis Exécuter.

### 3. Publier la page sur GitHub

1. Crée un dépôt public sur GitHub, par exemple `cine-famille`.
2. Colle l'URL de l'étape 2 dans `config.js`, entre les guillemets de `SCRIPT_URL`.
3. Envoie dans le dépôt `index.html`, `config.js` et `.nojekyll` (glisser-déposer sur la page du dépôt).
4. Settings > Pages > Source : « Deploy from a branch », branche `main`, dossier `/ (root)`.
5. Après une minute, la page est en ligne à `https://TON-COMPTE.github.io/cine-famille/`.

### 4. Premier lancement

1. Ouvre l'adresse de la page, entre le code de la famille.
2. Réglages > « Actualiser maintenant » : charge les affiches et les plateformes (environ une minute pour 100 films).
3. Envoie le lien et le code à Marion, Nina et Samuel. Sur un téléphone : menu du navigateur > « Ajouter à l'écran d'accueil ».

## Utilisation

- **Ce soir** : filtres (horizon, durée, genre, seulement nos abonnements) et bouton « Tirer au sort ».
- **Catalogue** : tous les films avec affiche, filtrables par statut et par plateforme.
- **Déjà vus** : l'historique, avec la note famille.
- **Ajouter** : recherche TMDB, puis ajout à la Watchlist ou aux envies d'une personne.
- Dans la fiche d'un film : « On le regarde » ouvre le carnet (date, notes de chacun, scène préférée). Il écrit dans l'onglet Carnet et passe le film en « Vu en famille ».
- « Mauvaise affiche ? » permet de choisir le bon film quand la recherche automatique s'est trompée.

Un essai sans rien installer : ouvre `index.html` avec `?demo` à la fin de l'adresse. Les données sont alors fictives.

## À savoir

- **Sécurité.** La page est publique, mais le script refuse toute demande sans le bon code. Ne mets jamais le code ni la clé TMDB dans les fichiers du dépôt : ils vivent uniquement dans les propriétés du script.
- **Plateformes.** Les données viennent de TMDB (JustWatch) et sont indicatives. Les chaînes du bouquet Canal+ (HBO, Paramount+, Apple TV+) peuvent apparaître sous leur propre nom ou sous « Canal+ » selon les films. Les noms reconnus se règlent dans `config.js`.
- **Modifier le script.** Après un changement dans `Code.gs`, refais Déployer > Gérer les déploiements > Modifier > Nouvelle version, sinon l'ancienne version reste active.
- **Colonnes du Sheet.** Le script lit les onglets par position de colonne : ne déplace pas les colonnes de Watchlist, Idées de Claude, Wishlists et Carnet. L'onglet Catalogue est créé automatiquement.

## Crédits

Ce produit utilise l'API de TMDB mais n'est ni approuvé ni certifié par TMDB. Informations de disponibilité en streaming fournies par JustWatch.
