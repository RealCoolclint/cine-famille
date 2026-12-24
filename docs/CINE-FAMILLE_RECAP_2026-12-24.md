> **PROJET : Ciné en famille** (dépôt `RealCoolclint/cine-famille`). Document de la méthode JARVIS propre à ce projet. Ne pas confondre avec les documents du même type (plan directeur, carnet de pièges, récap, prompt de continuation) des autres projets, par exemple la Tranquility Suite.

# Ciné en famille : récap de session (24 décembre 2026)

## En une phrase
La nouvelle direction artistique « Immersion » est en ligne et testée sur iPhone (accueil, menu, fiche, catalogue, transition), avec un bouton « Déjà vu » partout. Version en pied de page : **2026-12-24 e**.

## Ce qui a été livré (branche main)
| Commit | Contenu |
|---|---|
| 72ed7e7 | Code.gs : colonne « Affiche nue » (14) dans le Catalogue |
| f4f493c | Accueil téléphone : film plein écran |
| 23fa670 | Menu plein écran et bouton « Tirer au sort » |
| 5f1b216, 9c20793, 16d888f | Glisser d'un film à l'autre, bords du fondu, pleine hauteur |
| 317daec, ce0564a | Affiches classiques : rectangle gris corrigé, affiche montrée entière |
| 2b601cd, 7648fe5, 7569870 | Fiche plein écran, voile au défilement |
| 37b512e | Code.gs : statut « Vu » et action `markSeen` (déployé) |
| dd83467 | Bouton « Déjà vu » |
| 273a7b7 | Catalogue en mur d'affiches |
| 736bc19, b0ecfbc | Transition tuile vers fiche, puis refaite dans la matière du glissement |

## Dans le Google Sheet
- Onglet Catalogue : colonne 14 « Affiche nue » ; 10 tirets (`-`) après actualisation.
- Watchlist, colonne E : le statut « Vu » est accepté.
- Aucune suppression demandée ni faite pendant la session.

## Vérifié sur iPhone par Martin
Accueil et glissement, menu, encoche, fiche et voile, « Déjà vu » en vrai, mur d'affiches, transition version e.

## Pas encore vérifié
- Garde anti-doublon côté serveur (`logViewing_`) en situation réelle.
- Rapprochement des plateformes pour le bouquet Canal+.
- Glissement vers des films à affiche classique (pas confirmé explicitement).

## Décisions
D21 à D27, voir `CINE-FAMILLE_PLAN_DIRECTEUR_v3.md`.

## Dettes et polish (liste visible)
Nouvelles :
- Accueil : bandeau noir un peu large entre une affiche classique et les infos (Martin : « à ajuster »).
- La charte prévoit « remonter pour faire apparaître la fiche » : non fait, la fiche s'ouvre au toucher. À confirmer ou abandonner.
- Fiche ouverte pendant une rotation : garde l'ancienne mise en page.
- Affiche nue à bas clair : contraste du texte à surveiller.
- Longue liste « En location » un peu lourde sur la fiche.
- Transition : la croix est balayée par le voile ; la traîne de l'image dure quelques secondes (sans gêner les taps).
- Catalogue : recherche et filtres remis à zéro au rechargement ; en mode démo, le bandeau peut recouvrir la barre.
- Menu : pas de piège à focus clavier ; sens du glissement au trackpad et réduction des animations non testés.
- « Max (HBO) » s'affiche s'il est coché dans Réglages.
- Conditions des actions de la fiche en double (ordinateur et téléphone).

Reprises du 22/12, encore valables :
- Coche verte « Dans la watchlist » trop pâle.
- Champ de recherche non vidé après « C'est son envie » ; pas de garde-fou doublon sur les envies.
- La page normalise les titres plus largement que Code.gs.
- Bouton « Version française » de la bande-annonce quand une VF existe.
- Compteur de progression pour « Actualiser maintenant ».
- Noter une nouvelle séance sur un film déjà vu sans passer par « Remettre à voir ».
- Déclencheur hebdomadaire `installerDeclencheurHebdo` non installé.
- Lien et PIN à partager avec la famille.
- Couche projet JARVIS à remplir (`INSTRUCTIONS_PROJET_MODELE.md`).
- Genres TMDB ; mesurer les films sans bande-annonce.
- Mode TV, import Netflix, profils par personne.
