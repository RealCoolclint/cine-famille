> **PROJET : Ciné en famille** (dépôt `RealCoolclint/cine-famille`). Document de la méthode JARVIS propre à ce projet. Ne pas confondre avec les documents du même type (plan directeur, carnet de pièges, récap, prompt de continuation) des autres projets, par exemple la Tranquility Suite.

# Ciné en famille : prompt de continuation

Colle ce texte pour reprendre dans une nouvelle conversation.

---

Projet : Ciné en famille (dépôt cine-famille). Ne confonds pas avec les autres projets JARVIS.

On reprend le projet « Ciné en famille » avec la méthode JARVIS (skill methode-jarvis, tutoiement, une étape à la fois, un message = une action, Cursor écrit le code, je lance Git moi-même).

Machine : Mac maison (utilisateur martinpavloff), dépôt `~/Documents/GitHub/cine-famille` (GitHub `RealCoolclint/cine-famille`, branche main). Début de session : donne-moi `git pull`, puis lis dans le dépôt `docs/` : CINE-FAMILLE_RECAP_2026-12-24.md, CINE-FAMILLE_PLAN_DIRECTEUR_v3.md et CINE-FAMILLE_CARNET_PIEGES_v3.md. La charte design est dans le projet Claude : `claude/charte-design-cine-famille.md` (la section « D.A. v3 » prime). Maquette : https://claude.ai/code/artifact/ea11a06a-b8b6-4fbb-9e7d-6bae4dd47027

Où on en est : appli en ligne, version **2026-12-24 e** (commit b0ecfbc). Sur téléphone, la D.A. v3 est faite et testée : accueil plein écran avec glissement et « Tirer au sort », menu plein écran, fiche plein écran, bouton « Déjà vu », catalogue en mur d'affiches, transition tuile vers fiche. Rappel : l'Apps Script n'est pas synchronisé avec GitHub (piège 1).

Prochaine étape, à me demander avant de commencer : (1) finir la D.A. v3 (Déjà vus, Ajouter, Réglages) ; (2) essai en vrai avec la famille ; (3) finitions de la liste de polish ; (4) suggestions « parce que vous avez vu… ». Ne commence rien sans m'avoir demandé lequel.

Rappels : ne me demande jamais le code PIN ni la clé TMDB ; donne-moi les URL en liens cliquables ; demande-moi mon accord avant toute suppression dans le Sheet ; chaque commande Terminal est donnée en entier avec « bloc neuf » ou « bloc ouvert » et commence par `cd ~/Documents/GitHub/cine-famille &&` ; tu ne valides un travail de Cursor qu'après avoir lu la sortie de `git status && git --no-pager diff`.
