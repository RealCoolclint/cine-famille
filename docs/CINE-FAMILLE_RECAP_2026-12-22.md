> **PROJET : Ciné en famille** (dépôt `RealCoolclint/cine-famille`). Document de la méthode JARVIS propre à ce projet. Ne pas confondre avec les documents du même type (plan directeur, carnet de pièges, récap, prompt de continuation) des autres projets, par exemple la Tranquility Suite.

# Ciné en famille : récap de session (22 décembre 2026)

## En une phrase
La refonte visuelle « mini-Netflix » est en ligne et testée sur téléphone : hero avec image de fond et logo, rangées par plateforme, barre d'onglets en bas, filtres en pastilles, bande-annonce en lecteur superposé, fiche film refondue. Version affichée en pied de page : **2026-12-22 h**.

## Ce qui a été livré (tous poussés sur GitHub, branche main)
| Commit | Contenu |
|---|---|
| 78dadbd | Code.gs : colonnes « Image de fond » et « Logo » dans le Catalogue (colonnes 12 et 13) |
| be776ad | Code.gs : le retraitement du Catalogue réutilise l'identifiant TMDB connu (pas de recherche par titre, risque d'homonymes) |
| ee5beec | index.html : hero plein largeur avec image de fond et logo (charte D12) |
| 58a492d | index.html : rangées horizontales par plateforme sous le hero |
| 2103e58 | index.html : corrections rangées et hero après test téléphone |
| d32cfb0 | index.html : bande-annonce en lecteur superposé flouté, bouton bande-annonce dans le hero |
| ffd6733 | index.html : barre d'onglets en bas sur téléphone, onglet « Accueil », en-tête réduit |
| 49b0842 | index.html : filtres de l'Accueil en pastilles défilantes |
| 00f18fb | index.html : hero jamais vide (choix automatique) et pastille de genre |
| 8d7cd7a | index.html : refonte visuelle de la fiche film |

Code.gs a été collé et déployé par Martin dans Apps Script (nouvelle version du déploiement existant). Les autres commits ne touchent que `index.html`.

## Dans le Google Sheet
- Onglet Catalogue : deux colonnes ajoutées (12 « Image de fond », 13 « Logo »). `-` = déjà cherché, rien trouvé.
- Après « Actualiser maintenant » : 79 films retraités, tous datés du 22/12/2026. Image de fond présente pour 79/79, logo pour 78/79 (seul *Le bossu* n'en a pas ; l'appli affiche son titre en texte).
- Aucune suppression de ligne dans le Sheet pendant cette session.

## Points vérifiés par Martin en vrai (téléphone, hero aussi sur ordinateur)
Hero avec fond et logo, rangées par plateforme, lecteur de bande-annonce superposé avec fond flouté et fermeture, barre d'onglets en bas (zone sûre iPhone, pied de page, fiche par-dessus la barre), pastilles de filtres, hero jamais vide et pastille de genre, fiche film refondue.

## Pas encore vérifié
- Garde anti-doublon côté serveur (`logViewing_`) en situation réelle.
- Rapprochement des plateformes pour le bouquet Canal+.
- Ajout d'un film depuis « Ajouter » avec lecture du Sheet juste après.
- Les identifiants TMDB des 79 films après retraitement : aucun « avant / après » n'a été comparé ; Martin signale toute mauvaise affiche ou mauvais synopsis.

## Décisions de la session
D13 à D20, voir `CINE-FAMILLE_PLAN_DIRECTEUR_v2.md`. La charte design (document `claude/charte-design-cine-famille.md` du projet Claude) a reçu une section « Ajustements v2 (22 décembre 2026) » avec les règles 11 à 20.

## Idées évaluées et pas retenues pour l'instant
- **TrailerDB** (trailerdb.org) : s'appuie lui-même sur TMDB et YouTube, API publique non documentée de façon stable, droits sur les données flous.
- **Fanart.tv** : seule piste utile, pour les logos que TMDB n'a pas (1 film sur 79 aujourd'hui). Demande une clé dans les Propriétés d'Apps Script.
- TheTVDB, MusicBrainz, Cover Art Archive, IGDB : séries, musique, jeux, hors sujet. ThePosterDB : pas d'API officielle connue.

## Dettes et polish (liste visible)
Reprises des 20/12 et encore valables :
- Coche verte du bouton « Dans la watchlist » trop pâle.
- Champ de recherche non vidé après « C'est son envie ».
- Pas de garde-fou doublon sur les envies.
- La page normalise les titres plus largement que Code.gs (la page bloque plus, le script bloque moins).
- Bouton « Version française » de la bande-annonce quand une VF existe.
- Compteur de progression pour « Actualiser maintenant ».
- Pouvoir noter une nouvelle soirée sur un film déjà « Vu en famille » sans passer par « Remettre à voir ».
- Déclencheur hebdomadaire `installerDeclencheurHebdo` non installé.
- Lien et PIN à partager avec Marion, Nina et Samuel (étape « essai en vrai » du plan, pas encore faite).
- Couche projet JARVIS à remplir (`INSTRUCTIONS_PROJET_MODELE.md` : nom, charte, machines, règle de rangement des téléchargements).

Nouvelles :
- « Tirer au sort » peut retomber sur le film déjà affiché dans le hero.
- Fiche d'un film déjà vu sans bande-annonce : bloc d'actions vide dans l'en-tête, avec de la marge en trop.
- Fiche d'un film sans image de fond : en-tête sombre un peu vide ; idée : affiche floutée en repli.
- Curseur « main » sur le logo de la fiche alors qu'il n'ouvre rien.
- Logo et titre du hero ouvrent la fiche mais ne sont pas accessibles au clavier.
- Rangée d'un seul film : seule la grande carte s'affiche. Pas de flèches de défilement sur les rangées sur ordinateur.
- Marge de bas de page en double (`padding` du `body` et de `main`).
- `viewport-fit=cover` : en iPhone couché, le contenu peut passer sous l'encoche. Libellés de la barre d'onglets serrés sur écrans très étroits.
- Écrans Catalogue, Déjà vus, Ajouter et Réglages pas encore harmonisés avec la nouvelle identité (le Catalogue garde ses menus déroulants d'origine).
- Genre du hero et de la fiche = texte libre du Sheet dans une seule pastille ; vrais genres TMDB (2 ou 3 par film) à ajouter avec une colonne du Catalogue.
- À mesurer : combien de films n'ont pas de bande-annonce (ni de version française), avant de chercher une autre source.
- Mode TV, import CSV Netflix, profils par personne : chantiers ultérieurs.
