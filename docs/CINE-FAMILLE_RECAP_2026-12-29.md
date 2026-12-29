> **PROJET : Ciné en famille** (dépôt `RealCoolclint/cine-famille`). Document de la méthode JARVIS propre à ce projet. Ne pas confondre avec les documents du même type (plan directeur, carnet de pièges, récap, prompt de continuation) des autres projets, par exemple la Tranquility Suite.

# Ciné en famille : récap de session (24 au 29 décembre 2026)

## En une phrase
La D.A. v3 est terminée sur téléphone en portrait. Version en pied de page : **2026-12-28 e**.

## Ce qui a été livré (branche main)
| Commit | Contenu |
|---|---|
| 41a1704, 0c4f81e, a034eab | Bouton bande-annonce sur iPhone, bon film dans le glissement, icône clap et centrage |
| 643468e | Bouton maison, triangle retiré, dégradé et bandeau en haut |
| b7ec67a | Déjà vus en D.A. v3 |
| 861bd33, ad6d3ca | Ajouter en D.A. v3, prénoms deux par ligne |
| cf9bc34 | Réglages en D.A. v3 |
| f1560f7 | Message temporaire centré, sur sa largeur |

## Dans le Google Sheet
- Wishlists : une ligne « Moulin Rouge! » ajoutée par Martin pendant un essai (« Load failed », puis vérifiée : une seule ligne). Aucune suppression.
- Code.gs inchangé.

## Vérifié sur iPhone par Martin
Bande-annonce, maison, Déjà vus, Ajouter (portrait), Réglages (Oui / Non), message temporaire.

## Pas encore vérifié
- Rotation sur Réglages (l'horizontal montre bien l'ancienne page ; le retour n'a pas été confirmé explicitement).
- Garde anti-doublon côté serveur (`logViewing_`), bouquet Canal+, glissement vers des affiches classiques.

## Machines
Mac jalonnière : dépôt cloné sur la session « Martin », clé SSH ajoutée à GitHub. Mac maison : possible version « i » non commitée (piège 45).

## Décisions
D28 à D32, voir `CINE-FAMILLE_PLAN_DIRECTEUR_v4.md`.

## Dettes et polish (liste visible)
Nouvelles (28/12) :
- Aucun délai limite sur les appels au Sheet : roue sans fin possible (voir piège 46).
- Catalogue : champ de recherche étroit à 320 px.
- Pied de page : ancien gris et ancienne largeur sur les nouveaux écrans.
- Ajouter : double « Aucun résultat » (message temporaire et texte gris).
- Ajouter : « Déjà dans la liste » et « Une envie de… » tous deux gris, un état ressemble à une action.
- L'ordre des boutons diffère entre ordinateur et téléphone.
- Réglages : un lecteur d'écran peut annoncer l'ancien Oui / Non ; contour de focus non vérifié.

Du 24/12 :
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
