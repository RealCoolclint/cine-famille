> **PROJET : Ciné en famille** (dépôt `RealCoolclint/cine-famille`). Document de la méthode JARVIS propre à ce projet. Ne pas confondre avec les documents du même type (plan directeur, carnet de pièges, récap, prompt de continuation) des autres projets, par exemple la Tranquility Suite.

# Ciné en famille : prompt de continuation

Colle ce texte pour reprendre dans une nouvelle conversation.

---

Projet : Ciné en famille (dépôt cine-famille). Ne confonds pas avec les autres projets JARVIS.

On reprend le projet « Ciné en famille » avec la méthode JARVIS (skill methode-jarvis, tutoiement, une étape à la fois, un message = une action, Cursor écrit le code, je lance Git moi-même).

Machine : Mac maison (utilisateur martinpavloff), dépôt `~/Documents/GitHub/cine-famille` (GitHub `RealCoolclint/cine-famille`, branche main). Début de session : donne-moi `git pull`, puis lis dans le dépôt `docs/` : CINE-FAMILLE_RECAP_2026-12-22.md, CINE-FAMILLE_PLAN_DIRECTEUR_v2.md et CINE-FAMILLE_CARNET_PIEGES_v2.md. La charte design est dans le projet Claude : `claude/charte-design-cine-famille.md` (avec la section « Ajustements v2 »).

Où on en est : appli en ligne, version **2026-12-22 h** (dernier commit 8d7cd7a), branchée au Google Sheet « Ciné en famille » (id `1nyJbsNjWBXPBNG8FxWaaXXp71cxNkVlMwsWZrFhp950`) via Apps Script. La refonte visuelle est faite et testée sur téléphone : hero avec image de fond et logo, rangées par plateforme, barre d'onglets en bas (premier onglet « Accueil »), filtres en pastilles, hero jamais vide avec pastille de genre, lecteur de bande-annonce superposé, fiche film refondue. Catalogue : 79 films, image de fond pour tous, logo pour 78. Rappel : l'Apps Script n'est pas synchronisé avec GitHub (voir le piège 1).

Prochaine étape, à me demander avant de commencer : (1) essai en vrai avec la famille (lien et PIN à partager avec Marion, Nina et Samuel, puis tu corriges ce qui gêne) ; (2) finitions de la liste de polish du récap ; (3) suggestions « parce que vous avez vu… » avec casting, réalisateur et genres TMDB (demande de modifier Code.gs). Ne commence aucune des trois sans m'avoir demandé laquelle.

Rappels : ne me demande jamais le code PIN ni la clé TMDB ; donne-moi les URL en liens cliquables ; demande-moi mon accord avant toute suppression dans le Sheet ; chaque commande Terminal est donnée en entier avec « bloc neuf » ou « bloc ouvert » et commence par `cd ~/Documents/GitHub/cine-famille &&` ; tu ne valides un travail de Cursor qu'après avoir lu la sortie de `git status && git --no-pager diff`.
