> **PROJET : Ciné en famille** (dépôt `RealCoolclint/cine-famille`). Document de la méthode JARVIS propre à ce projet. Ne pas confondre avec les documents du même type (plan directeur, carnet de pièges, récap, prompt de continuation) des autres projets, par exemple la Tranquility Suite.

# Ciné en famille : carnet de pièges (v4, 29 décembre 2026)

À lire avant chaque mini-plan.

## Déploiement
1. **Apps Script ≠ GitHub.** Après chaque changement de `Code.gs` sur GitHub : `pbcopy < ~/Documents/GitHub/cine-famille/apps-script/Code.gs`, puis dans l'éditeur Apps Script Cmd+A, Cmd+V, Cmd+S. Ensuite Déployer → Gérer les déploiements → crayon → Version « Nouvelle version » → Déployer. Jamais « Nouveau déploiement » : l'URL `/exec` changerait.
2. **Après `pbcopy`, ne rien copier d'autre** (Cmd+C) avant de coller : le presse-papiers serait écrasé (arrivé : du texte de Terminal collé à la place du code). Copier la sortie du Terminal pour l'envoyer à Claude écrase aussi le presse-papiers (arrivé le 24/12) : ne jamais enchaîner `pbcopy` avec une commande dont la sortie doit être recopiée.
3. **GitHub Pages met environ 2 minutes** à republier. Recharger avec Cmd+Maj+R et lire le numéro de version en pied de page avant de tester. Sans cette vérification, on teste l'ancienne version (arrivé avec le double clic).
4. **Le dépôt du bac à sable de Claude est périmé par nature** : seule la copie du Mac et GitHub font foi. Claude refait un `git pull` sur sa copie avant toute lecture de code.
5. **Après un changement de colonnes du Catalogue**, les nouvelles colonnes ne se remplissent qu'avec « Actualiser maintenant » (Réglages) ; le script écrit seul les en-têtes manquants. Compter plusieurs minutes pour une centaine de films (lots de 25).

## Google Sheet
6. **Sheet en langue française : séparateur `;` dans les formules.** `setFormula` avec des virgules produit `#ERROR!` (arrivé sur Real Steel). Le code utilise `sep_()`.
7. **Les onglets sont lus par position de colonne** : ne pas insérer ou déplacer des colonnes sans changer le script.
8. **Toute suppression de ligne dans le Sheet demande l'accord explicite de Martin** et est confirmée avant.
9. Les formules « dernière vision » et « note » d'une ligne Watchlist dépendent du titre exact écrit dans le Carnet.
10. **Le retraitement du Catalogue se fait avec l'identifiant TMDB déjà connu**, jamais par recherche de titre : risque d'homonymes sur un retraitement complet (corrigé dans le commit `be776ad`).
11. **Le genre des films est du texte libre** écrit dans la Watchlist (« Cape et épée », « Aventure et science-fiction ») : ne pas le découper automatiquement ; le filtre de genre n'en prend que le premier mot.

## Appli
12. **Le doublon a une cause UX** : un clic sans effet visible invite à recliquer. Tout nouveau bouton d'écriture passe par `run(fn, okMsg)` pour bénéficier du voile.
13. **`run` sert aussi à la recherche TMDB** : le voile ne doit s'afficher que quand `okMsg` est fourni (sinon il reste coincé).
14. **« On le regarde » est masqué pour un film « Vu » ou « Vu en famille »** ; « Déjà vu » l'est en plus pour « À revoir ». La condition des actions de la fiche existe en double (`openDetail` pour l'ordinateur, `detailActList` pour le téléphone) : changer les deux.
15. **La page normalise les titres plus largement que le script** (accents, ponctuation) : la page bloque plus que le script.
16. **Sous-titres français de bandes-annonces** : demandés mais pas toujours disponibles chez YouTube.
17. **Les `data-act` et `data-t` sont le contrat des gestionnaires de clics** : une refonte visuelle les garde tels quels.
18. **Les filtres de départ sont réellement actifs** (horizon « Maintenant », « Nos abonnements » cochée) : un film qui manque est peut-être filtré, pas absent. Sur téléphone, ces filtres sont dans le menu plein écran.
19. **`viewSoiree` fixe `state.soir.pick` pendant le rendu** (choix automatique du hero). Ce choix doit rester avant le calcul des rangées, qui excluent le film du hero, et ne pas s'exécuter pendant le tirage (`rolling`).
20. **Un clic dans l'iframe YouTube ne remonte pas à la page** et Échap n'y agit pas quand la vidéo a le focus : on ferme le lecteur par la croix ou en touchant le fond.
21. **`position: fixed` dans un élément qui a `backdrop-filter` se cale sur cet élément**, pas sur l'écran : sur téléphone le flou de l'en-tête est coupé pour que la barre d'onglets reste en bas (arrivé le 22/12).

## Outils et méthode
22. **Terminal** : `node --check` refuse `.gs` (Node 25). Copier en `.js` dans `/tmp` puis vérifier.
23. **Téléchargements** : le tri automatique range les ZIP dans `~/Downloads/Images disques & ZIPs/` ; chercher avec `find` si un fichier manque.
24. **Lecture du code par Claude** : un résumé de page web ne donne pas le code mot pour mot. Pour relire le vrai fichier, demander la sortie `git status && git --no-pager diff`.
25. **Le compte rendu de Cursor ne vaut pas validation** : il est arrivé plusieurs fois sans diff. Claude ne valide qu'après avoir lu le diff réel, avant tout commit.
26. **Une commande Terminal étiquetée « bloc ouvert » échoue si le Terminal vient de s'ouvrir dans `~`** (arrivé le 22/12 : « pas un dépôt git »). Chaque commande Git commence par `cd ~/Documents/GitHub/cine-famille &&`.
27. **Ne jamais demander ni écrire le PIN ou la clé TMDB dans le chat.** Ils vivent dans les Propriétés du script.
28. **JARVIS ne code pas** : toute modification passe par un prompt Cursor (un fichier, « Ne touche à rien d'autre. »). Leçon du 19 décembre : le premier code avait été écrit directement par Claude, contre la méthode.
29. **Une affirmation sur le comportement de l'appli se vérifie dans le code** avant d'être dite (arrivé le 22/12 : « Autres films » peut aussi apparaître quand « Nos abonnements » est cochée, car les films sans entrée au Catalogue passent le filtre de disponibilité).
30. **Hazel range les téléchargements** (Mac maison seulement : il n'est pas installé sur le Mac jalonnière, où les fichiers restent dans `~/Downloads`) : un `.md` va dans `~/Downloads/Markdowns/`, et tout nom contenant « carnet_pieges » part ensuite dans `Markdowns/Tranquility files/`, y compris le carnet de Ciné en famille (arrivé le 22/12). Avant de conclure qu'un fichier manque, lancer `find ~/Downloads ~/Desktop -type f ! -name '.*' -newermt "$(date +%F)"` après quelques secondes. Les règles ont été lues dans les exports Hazel du 8 septembre 2026 ; celles du Bureau et du Studio sont inconnues.

## iPhone (ajouts du 24 décembre)
31. **Un appui long n'envoie souvent aucun `click`** : un verrou « ignore le prochain clic » doit être remis à zéro au `pointerdown`, sinon il avale le tap suivant.
32. **`focus()` rappelé à chaque rendu rouvre le clavier** : ne le donner que dans le geste qui ouvre la recherche.
33. **Un champ ou une liste en dessous de 16 px fait zoomer l'écran** au toucher.
34. **La hauteur d'écran varie** (barres de Safari, appli ajoutée à l'écran d'accueil) : l'Accueil plein écran utilise `100lvh` ; vérifier sur l'iPhone, pas seulement sur Mac.
35. **Une couche invisible capte quand même les taps** : toute couche transparente a `pointer-events: none` ou un verrou explicite.
36. **Safari garde l'ancienne page en cache** : tester avec `?v=` suivi d'un numéro et lire la version en pied de page.

## Versions, code et design (ajouts du 24 décembre)
37. **Augmenter `APP_VERSION` à chaque passe**, sinon impossible de savoir ce qu'on teste.
38. **Vérifier que le push a eu lieu** (sortie du Terminal) avant de tester sur iPhone : un fichier à jour sur le Mac ne dit rien de ce qui est en ligne (arrivé le 24/12).
39. **Une liste déroulante stricte dans le Sheet refuse une nouvelle valeur** : le script élargit la validation de la cellule avant d'écrire un nouveau statut.
40. **Les noms de classes se télescopent dans un fichier unique** (`.poster` existe déjà) : préfixer chaque nouvel écran (`sw-`, `ft-`, `mur-`).
41. **Une maquette validée ne suffit pas pour un mouvement** : on juge une transition sur l'appareil, et elle doit reprendre la matière du glissement de l'Accueil (D27).

## Machines et outils (ajouts du 29 décembre)
42. **L'iMac de la Jalonnière est partagé** : vérifier la session (`whoami` doit répondre « Martin », pas « duvaljy ») avant toute commande (arrivé le 27/12). Sur la session duvaljy, ne pas supprimer `Documents/GitHub` avant que sa sauvegarde soit faite.
43. **Cursor s'appelle désormais Grok Build.** La commande `cursor` est introuvable sur le Mac jalonnière : ouvrir avec `cd ~/Documents/GitHub/cine-famille && { open -a "Grok Build" . || open -a "Cursor" . ; }`.
44. **Sur le Mac jalonnière, `git push` passe par SSH** (clé `~/.ssh/id_ed25519`, dépôt en `git@github.com:`). Il demande la passphrase : ne jamais l'écrire dans le chat. Dans le champ « Key » de GitHub, coller la clé publique, pas le titre (copier le titre écrase le presse-papiers).
45. **Le Mac maison peut garder une version « i » non commitée** : avant tout `git pull` là-bas, `git status` et `git diff` ; ne rien abandonner sans l'accord de Martin.

## Appli (ajouts du 29 décembre)
46. **« Load failed » ne dit pas si l'écriture a eu lieu** (arrivé le 28/12 : envie bien enregistrée) : vérifier dans le Sheet avant de réessayer. `api()` n'a aucun délai limite, la roue peut tourner sans fin.
47. **Une règle CSS plus précise l'emporte** (la croix d'annulation écrasée par `.ajout-who button`, repérée au diff) : vérifier la priorité des sélecteurs.
48. **Un élément en `position: fixed; left: 50%` ne dispose que de la moitié de l'écran** : ajouter `width: max-content` (arrivé avec le message temporaire).
49. **Chaque nouvel écran de téléphone doit être ajouté à la fois dans `render()` (classe sur `body`) et dans l'écouteur de rotation.**
