> **PROJET : Ciné en famille** (dépôt `RealCoolclint/cine-famille`). Document de la méthode JARVIS propre à ce projet. Ne pas confondre avec les documents du même type (plan directeur, carnet de pièges, récap, prompt de continuation) des autres projets, par exemple la Tranquility Suite.

# Ciné en famille : plan directeur (v4, 29 décembre 2026)

## Cap
Donner à la famille (Martin, Marion, Nina ~11 ans, Samuel ~8 ans) un « mini-Netflix » pour choisir le film du vendredi soir ou du week-end : une culture commune faite de films que les parents ont aimés, de découvertes et de films que les enfants aiment. L'appli doit être simple, rapide et agréable, sur téléphone d'abord.

## Architecture
- **Front** : un seul fichier `index.html` (JavaScript sans bibliothèque), `config.js` (URL du script et abonnements), hébergé sur GitHub Pages (dépôt public `RealCoolclint/cine-famille`, branche main, racine).
- **Données** : Google Sheet « Ciné en famille » (id `1nyJbsNjWBXPBNG8FxWaaXXp71cxNkVlMwsWZrFhp950`). Onglets lus par position : Watchlist, Idées de Claude, Wishlists, Carnet, Catalogue (plus un onglet Fonctionnement).
- **Catalogue (14 colonnes)** : Titre, TMDB id, Année, Affiche, Synopsis, Durée, Abonnement, Location ou achat, Mis à jour, Bande-annonce, Langue bande-annonce, **Image de fond (12), Logo (13), Affiche nue (14, affiche TMDB sans texte)**. `-` = déjà cherché, rien trouvé.
- **Pont** : Google Apps Script (`apps-script/Code.gs`) déployé en application web (exécuté en tant que Martin, accès à tous). Il vérifie un code PIN partagé et parle à TMDB. Le PIN et la clé TMDB sont dans les Propriétés du script, jamais dans le dépôt.
- **Statuts** (Watchlist, colonne E) : « À voir », « Vu en famille », « À revoir », « Vu ». La liste déroulante de la cellule est élargie par le script au moment d'écrire.
- **Cinéma** : TMDB pour affiches, images de fond (`w1280`), logos PNG (`w500`, choisis français > anglais > langue d'origine > sans langue, meilleure note), synopsis, durée, plateformes en France (`watch/providers`) et bandes-annonces. Mentions TMDB et JustWatch en pied de page.
- **Plateformes de la famille** : Canal+ (avec HBO/Max, Paramount+, Apple TV+), Netflix, Amazon Prime, Disney+.

## Décisions actées
- D1 : GitHub Pages + Sheet + Apps Script, sans serveur à payer.
- D2 : un code PIN familial partagé, choisi par Martin ; il n'est jamais écrit dans le chat ni dans le dépôt.
- D3 : TMDB fournit affiches et disponibilités ; le résultat est mis en cache dans l'onglet Catalogue.
- D4 : les abonnements sont reconnus par expression régulière sur les noms de plateformes TMDB (`ABONNEMENTS` dans config.js).
- D5 : les bandes-annonces des films non francophones sont en VO avec sous-titres français demandés à YouTube ; ils n'existent pas sur toutes les vidéos et c'est accepté.
- D6 : toute écriture dans le Sheet affiche un voile d'attente plein écran qui bloque les clics, puis un message de succès ou d'erreur.
- D7 : le Carnet n'accepte pas deux fois la même soirée (même film, date, notes, porte, scène) : garde côté serveur dans `logViewing_`.
- D8 : les formules écrites dans le Sheet respectent la langue du Sheet (`;` en français) via `sep_()`.
- D9 : critères des films proposés hors Watchlist : pas de vieux films, pas d'animation, pas de fantasy, pas d'adaptation de BD ; référence de ton : *Nos jours heureux*.
- D10 : suivi automatique des plateformes : pas de mots de passe donnés à un tiers ; import de l'historique Netflix en CSV ou Trakt plus tard ; tout visionnage détecté doit être confirmé « en famille ».
- D11 : version TV (Samsung) repoussée ; premier pas = mise en page lisible à la télécommande.
- D12 : l'identité visuelle suit la charte `claude/charte-design-cine-famille.md` (dans le projet Claude) : grande image de fond, logo du film, une ligne d'info, deux actions maximum, rangées par thème, fond quasi noir, une couleur d'accent (or `#f5b942`), une famille de police (celle du système) ; aucun élément des maquettes de référence n'est repris. La charte a reçu le 22/12 une section « Ajustements v2 » (règles 11 à 20).
- **D13 : hero de l'Accueil.** Image de fond plein largeur et logo du film (repli : titre en texte), une ligne d'info « plateforme · ★ note famille · année », deux actions : « On le regarde » et un bouton rond **bande-annonce** (confirmé par Martin le 22/12). Si le film n'a pas de bande-annonce, le bouton rond redevient « i » (ouvre la fiche). La fiche s'ouvre en touchant le logo ou le titre. Aucun synopsis dans le hero.
- **D14 : rangées.** Une rangée horizontale par plateforme cochée (dans l'ordre de `SUBS`), puis « Autres films » (films sans plateforme à nous). Le film du hero est exclu des rangées. Première carte large (image de fond), les suivantes en affiches portrait ; sans badges ni métadonnées dans les rangées de plateformes.
- **D15 : navigation.** Sur téléphone : barre d'onglets fixe en bas (5 entrées avec icône et libellé court, zone sûre de l'iPhone), en-tête réduit au nom de l'appli et non fixé. Sur ordinateur : navigation en haut sur une ligne, sans icônes. Le premier onglet s'appelle **« Accueil »** ; le mot « soirée » devient « séance » dans les textes (la clé interne `soiree` ne change pas).
- **D16 : filtres de l'Accueil en pastilles** défilantes sous le bouton « Tirer au sort » (qui reste le bouton principal). Une pastille dorée = un filtre appliqué, y compris les valeurs de départ (horizon « Maintenant », « Nos abonnements » cochée). Les vrais menus et la vraie case restent sous les pastilles.
- **D17 : hero jamais vide.** Un film est choisi au hasard dans le pool dès l'ouverture, conservé tant qu'il correspond aux filtres, retiré au sort sinon. Pastille de genre = le texte libre du Sheet entier (pas de découpage) ; genres officiels TMDB à ajouter plus tard.
- **D18 : lecteur de bande-annonce superposé**, fond flouté, fermeture par la croix, le fond ou la touche Échap (le lecteur se ferme avant la fiche). Même lecteur depuis le hero et la fiche.
- **D19 : fiche film refondue.** En-tête avec image de fond, logo, pastilles (genre, statut, horizon), ligne année · durée · ★ note, boutons « On le regarde » et bande-annonce. Corps : À propos (avec petite affiche), Pourquoi ce film, Remarques, Où le voir, Nos séances, puis les actions de gestion. Les `data-act` et `data-t` des boutons sont inchangés.
- **D20 : sources d'images ou de bandes-annonces supplémentaires non retenues pour l'instant** (TrailerDB, TheTVDB, ThePosterDB, etc.). Seule piste gardée : Fanart.tv pour les logos manquants, si leur nombre augmente.
- **D21 : D.A. v3 « Immersion » sur téléphone en portrait.** Le film prend tout l'écran, aucune couleur d'interface (noir chaud, ivoire, gris), police Instrument Sans, menu plein écran, on glisse d'un film à l'autre. Remplace D13 à D16 et D19 sur téléphone ; l'ordinateur et le paysage gardent l'habillage précédent.
- **D22 : image de l'Accueil et de la fiche** : affiche TMDB sans texte et logo posé par l'appli ; sans affiche nue, affiche classique montrée entière, sans logo ; sans image, titre en lettres. Le Catalogue garde les affiches classiques.
- **D23 : bouton « Tirer au sort »** en haut à gauche de l'Accueil, face à l'icône menu (le glissement seul ne suffisait pas).
- **D24 : fiche plein écran sur téléphone**, avec un voile progressif en haut pendant le défilement pour que la croix reste lisible.
- **D25 : « Déjà vu »**, bouton opposé à « On le regarde » partout. Un tap : le film passe au statut « Vu », sans écriture dans le Carnet et sans mention « hors soirée » (l'appli ne gère pas que les soirées). « Vu » et « Vu en famille » s'affichent tous deux « Vu ».
- **D26 : Catalogue en mur d'affiches** sur téléphone : trois colonnes, titre à l'appui long, loupe, filtres Plateforme et Horizon derrière une icône, onglets sans compteurs.
- **D27 : mouvement.** Toute transition reprend la matière du glissement de l'Accueil : voile oblique sans arête, léger recul de l'image, freinage amorti, calques décalés. Pas de rideau géométrique à durée fixe (essayé et refusé le 24/12).

- **D28 : l'horizontal du téléphone et l'ordinateur seront refaits ensemble**, comme un chantier à part, avec leur propre maquette.
- **D29 : Git se fait en ligne de commande** (pas GitHub Desktop) ; sur le Mac jalonnière, envoi par clé SSH.
- **D30 : pas d'icône « lecture » pour la bande-annonce** : un clap. Le triangle est retiré de « On le regarde ». Dans le glissement, bande-annonce et « Déjà vu » ont échangé leurs places (ordre ++, +, -).
- **D31 : un bouton maison permanent** (en haut à gauche, sauf sur l'Accueil) sur téléphone, avec le menu à droite. Les écrans gardent ces deux boutons plutôt qu'une croix de fermeture (écart assumé avec la maquette des Réglages).
- **D32 : « Une envie de… »** affiche les quatre prénoms deux par ligne, la croix d'annulation dans sa propre colonne.

## État
Version **2026-12-28 e** en ligne (dernier commit de code `f1560f7`). Sur téléphone en portrait, la D.A. v3 est **terminée** : Accueil, menu, fiche, Catalogue, transition, Déjà vus, Ajouter, Réglages. Le paysage, l'ordinateur et la télé gardent l'ancien habillage.

## Chantiers, dans l'ordre
**À trancher à la reprise :** A. corriger d'abord l'attente sans fin (délai puis message « vérifie avant de réessayer ») : recommandation de JARVIS. B. passer directement à la maquette horizontale et ordinateur.

1. ~~Fin de la D.A. v3 sur téléphone~~ : fait le 28/12.
2. **Horizontal du téléphone et ordinateur** (D28) : maquette, validation, puis code.
3. **Essai en vrai avec la famille** (pas encore fait ; sa place par rapport au chantier 2 est à confirmer) : partager le lien et le PIN, ajouter un film, noter une séance.
4. **Finitions** : la liste de polish du récap du 29/12.
5. **« Parce que vous avez vu… »** : TMDB `/recommendations`, casting et réalisateur, genres officiels. Demande une modification de Code.gs.
6. **Télé, puis imports** : mise en page à la télécommande, import CSV Netflix / Trakt, compteur de progression, profils par personne.

## Points à garder en tête
- La liste de polish est dans le récap du 29 décembre 2026.
- La maquette validée est https://claude.ai/code/artifact/ea11a06a-b8b6-4fbb-9e7d-6bae4dd47027
- Le script Apps Script n'est pas synchronisé avec GitHub : voir le carnet de pièges.
- Les filtres de départ (horizon « Maintenant », abonnements cochés) masquent des films : un film « absent » est peut-être simplement filtré.
