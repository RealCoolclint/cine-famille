> **PROJET : Ciné en famille** (dépôt `RealCoolclint/cine-famille`). Document de la méthode JARVIS propre à ce projet. Ne pas confondre avec les documents du même type (plan directeur, carnet de pièges, récap, prompt de continuation) des autres projets, par exemple la Tranquility Suite.

# Ciné en famille : plan directeur (v1, 20 décembre 2026)

## Cap
Donner à la famille (Martin, Marion, Nina ~11 ans, Samuel ~8 ans) un « mini-Netflix » pour choisir le film du vendredi soir ou du week-end : une culture commune faite de films que les parents ont aimés, de découvertes et de films que les enfants aiment. L'appli doit être simple, rapide et agréable, sur téléphone d'abord.

## Architecture
- **Front** : un seul fichier `index.html` (JavaScript sans bibliothèque), `config.js` (URL du script et abonnements), hébergé sur GitHub Pages (dépôt public `RealCoolclint/cine-famille`, branche main, racine).
- **Données** : Google Sheet « Ciné en famille » (id `1nyJbsNjWBXPBNG8FxWaaXXp71cxNkVlMwsWZrFhp950`). Onglets lus par position : Watchlist, Idées de Claude, Wishlists, Carnet, Catalogue (plus un onglet Fonctionnement).
- **Pont** : Google Apps Script (`apps-script/Code.gs`) déployé en application web (exécuté en tant que Martin, accès à tous). Il vérifie un code PIN partagé et parle à TMDB. Le PIN et la clé TMDB sont dans les Propriétés du script, jamais dans le dépôt.
- **Cinéma** : TMDB pour affiches, synopsis, durée, plateformes en France (`watch/providers`) et bandes-annonces. Mentions TMDB et JustWatch en pied de page.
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
- D12 : l'identité visuelle suit la charte `claude/charte-design-cine-famille.md` (dans le projet Claude) : grande image de fond, logo du film, une ligne d'info, deux actions maximum, rangées par thème, fond quasi noir, une couleur d'accent, une famille de police ; aucun élément de la maquette de référence n'est repris.

## État
Version 2026-12-20 d en ligne. Trailer fait. Voile d'attente fait. Bouton « Dans la watchlist » fait.

## Chantiers, dans l'ordre
1. **Essai en vrai** : ajouter un film, noter une soirée, partager lien et PIN avec la famille. Corriger ce qui gêne.
2. **Refonte visuelle** (charte D12) : colonnes image de fond et logo dans Catalogue (même méthode que la bande-annonce), puis hero, rangées par plateforme, navigation minimale.
3. **« Parce que vous avez vu… »** : suggestions via TMDB `/recommendations`, filtrées pour la famille et classées avec les notes du Carnet, une fois quelques soirées notées.
4. **TV et imports** : mode TV, import CSV Netflix / Trakt avec confirmation « en famille », compteur de progression, profils par personne.

## Points à garder en tête
- La liste de polish est dans le récap du jour.
- Le script Apps Script n'est pas synchronisé avec GitHub : voir le carnet de pièges.
