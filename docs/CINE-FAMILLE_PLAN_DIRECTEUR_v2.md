> **PROJET : Ciné en famille** (dépôt `RealCoolclint/cine-famille`). Document de la méthode JARVIS propre à ce projet. Ne pas confondre avec les documents du même type (plan directeur, carnet de pièges, récap, prompt de continuation) des autres projets, par exemple la Tranquility Suite.

# Ciné en famille : plan directeur (v2, 22 décembre 2026)

## Cap
Donner à la famille (Martin, Marion, Nina ~11 ans, Samuel ~8 ans) un « mini-Netflix » pour choisir le film du vendredi soir ou du week-end : une culture commune faite de films que les parents ont aimés, de découvertes et de films que les enfants aiment. L'appli doit être simple, rapide et agréable, sur téléphone d'abord.

## Architecture
- **Front** : un seul fichier `index.html` (JavaScript sans bibliothèque), `config.js` (URL du script et abonnements), hébergé sur GitHub Pages (dépôt public `RealCoolclint/cine-famille`, branche main, racine).
- **Données** : Google Sheet « Ciné en famille » (id `1nyJbsNjWBXPBNG8FxWaaXXp71cxNkVlMwsWZrFhp950`). Onglets lus par position : Watchlist, Idées de Claude, Wishlists, Carnet, Catalogue (plus un onglet Fonctionnement).
- **Catalogue (13 colonnes)** : Titre, TMDB id, Année, Affiche, Synopsis, Durée, Abonnement, Location ou achat, Mis à jour, Bande-annonce, Langue bande-annonce, **Image de fond (12), Logo (13)**. `-` = déjà cherché, rien trouvé.
- **Pont** : Google Apps Script (`apps-script/Code.gs`) déployé en application web (exécuté en tant que Martin, accès à tous). Il vérifie un code PIN partagé et parle à TMDB. Le PIN et la clé TMDB sont dans les Propriétés du script, jamais dans le dépôt.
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

## État
Version **2026-12-22 h** en ligne (dernier commit `8d7cd7a`). Catalogue : 79 films avec image de fond, 78 avec logo. Refonte visuelle de l'Accueil, de la navigation et de la fiche faite et testée sur téléphone. Les écrans Catalogue, Déjà vus, Ajouter et Réglages n'ont pas encore la nouvelle identité.

## Chantiers, dans l'ordre
1. **Essai en vrai avec la famille** (pas encore fait) : partager le lien et le PIN avec Marion, Nina et Samuel, ajouter un film, noter une séance. Corriger ce qui gêne.
2. **Finitions** : la liste de polish du récap du 22/12 (tirage qui retombe sur le même film, fiche sans fond ou sans bande-annonce, harmonisation du Catalogue en pastilles, etc.).
3. **« Parce que vous avez vu… »** : suggestions via TMDB `/recommendations`, filtrées pour la famille et classées avec les notes du Carnet ; casting et réalisateur ; genres officiels TMDB (colonne du Catalogue). Demande une modification de Code.gs.
4. **TV et imports** : mode TV, import CSV Netflix / Trakt avec confirmation « en famille », compteur de progression, profils par personne.

## Points à garder en tête
- La liste de polish est dans le récap du 22 décembre 2026.
- Le script Apps Script n'est pas synchronisé avec GitHub : voir le carnet de pièges.
- Les filtres de départ (horizon « Maintenant », abonnements cochés) masquent des films : un film « absent » est peut-être simplement filtré.
