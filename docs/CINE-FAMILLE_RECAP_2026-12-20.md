> **PROJET : Ciné en famille** (dépôt `RealCoolclint/cine-famille`). Document de la méthode JARVIS propre à ce projet. Ne pas confondre avec les documents du même type (plan directeur, carnet de pièges, récap, prompt de continuation) des autres projets, par exemple la Tranquility Suite.

# Ciné en famille : récap de session (20 décembre 2026)

## En une phrase
L'appli « Ciné en famille » fonctionne en vrai : elle lit et écrit dans le Google Sheet, affiche affiches et disponibilités, lance les bandes-annonces en VO avec sous-titres français quand YouTube les propose, bloque les doubles clics et signale les films déjà dans la Watchlist.

## Ce qui a été livré (tous poussés sur GitHub, branche main)
| Commit | Contenu |
|---|---|
| 31ddb08 | Première version de l'appli |
| b2b1f8e | Correction du hero ("Aucun film ne correspond" au chargement) |
| 75dc954 | SCRIPT_URL branchée dans config.js (mode réel) |
| 8154d3a | Code.gs : colonne bande-annonce |
| 2d72cb5 | index.html : bouton et lecteur de bande-annonce |
| 4ab4e84 | Code.gs : bande-annonce en VO + langue |
| 53710d3 | index.html : libellé de langue + sous-titres FR demandés |
| 1c39b5d | Code.gs : formules selon la langue du Sheet, garde anti-doublon dans le Carnet |
| c09f1a5 | index.html : retour visuel + anti double envoi (version discrète) |
| 8cde144 | index.html : voile d'attente plein écran + numéro de version |
| eb8482a | index.html : bouton « Dans la watchlist » / « Déjà vu en famille » |

Version affichée en pied de page : **2026-12-20 d**.

## Dans le Google Sheet
- Doublon du Carnet supprimé (ligne 4, copie exacte de « Attention au départ ! »). Il reste une seule ligne du 19/12/2026, moyenne 5,0.
- Watchlist : Real Steel, Matrix et Avatar : La Voie de l'eau ajoutés avec formules correctes (plus de #ERROR!).
- Catalogue : colonnes Bande-annonce et Langue bande-annonce remplies.

## Soirée du 19/12/2026
Film choisi hors Watchlist : **Attention au départ !** (2021). Les enfants ont adoré (5/5/5/5).

## Points vérifiés par Martin en vrai
Écran du code PIN, premier chargement réel, « Actualiser maintenant », lecteur de bande-annonce avec sous-titres FR (pas sur toutes les vidéos), voile d'attente, version « d » en pied de page, bouton « Dans la watchlist » sur Matrix.

## Pas encore vérifié
- Le garde anti-doublon côté serveur (Code.gs) en situation réelle.
- Le rapprochement des plateformes pour le bouquet Canal+.
- L'ajout d'un film depuis Ajouter avec lecture du Sheet juste après (les formules des lignes 66 et 67 sont bonnes, mais ces films avaient été ajoutés avant la dernière version du script).

## Décisions de la session
Voir CINE-FAMILLE_PLAN_DIRECTEUR_v1.md (D1 à D12).

## Dettes et polish (liste visible)
- Coche verte du bouton « Dans la watchlist » trop pâle (opacité du bouton inactif).
- Champ de recherche vidé après « C'est son envie ».
- Pas de garde-fou doublon sur les envies.
- La page normalise les titres plus largement que Code.gs (accents, ponctuation) : la page bloque plus, le script bloque moins.
- Bouton « Version française » de la bande-annonce quand une VF existe.
- Lecteur de bande-annonce : position sur mobile (pousse les boutons vers le bas).
- Compteur de progression pour « Actualiser maintenant ».
- Pouvoir noter une nouvelle soirée sur un film déjà « Vu en famille » sans passer par « Remettre à voir ».
- Mode TV, import CSV Netflix, profils par personne : chantiers ultérieurs.
- Couche projet JARVIS à remplir (INSTRUCTIONS_PROJET_MODELE.md : nom, charte, machines, règle de rangement des téléchargements).
- Déclencheur hebdomadaire `installerDeclencheurHebdo` non installé.
- Lien et PIN à partager avec Marion, Nina et Samuel.
