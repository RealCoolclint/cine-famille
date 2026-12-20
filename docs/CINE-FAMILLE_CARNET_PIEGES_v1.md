> **PROJET : Ciné en famille** (dépôt `RealCoolclint/cine-famille`). Document de la méthode JARVIS propre à ce projet. Ne pas confondre avec les documents du même type (plan directeur, carnet de pièges, récap, prompt de continuation) des autres projets, par exemple la Tranquility Suite.

# Ciné en famille : carnet de pièges (v1, 20 décembre 2026)

À lire avant chaque mini-plan.

## Déploiement
1. **Apps Script ≠ GitHub.** Après chaque changement de `Code.gs` sur GitHub : `pbcopy < ~/Documents/GitHub/cine-famille/apps-script/Code.gs`, puis dans l'éditeur Apps Script Cmd+A, Cmd+V, Cmd+S. Ensuite Déployer → Gérer les déploiements → crayon → Version « Nouvelle version » → Déployer. Jamais « Nouveau déploiement » : l'URL `/exec` changerait.
2. **Après `pbcopy`, ne rien copier d'autre** (Cmd+C) avant de coller : le presse-papiers serait écrasé (arrivé : du texte de Terminal collé à la place du code).
3. **GitHub Pages met environ 2 minutes** à republier. Recharger avec Cmd+Maj+R et lire le numéro de version en pied de page avant de tester. Sans cette vérification, on teste l'ancienne version (arrivé avec le double clic).
4. **Le dépôt du bac à sable de Claude est périmé** : seule la copie du Mac et GitHub font foi.

## Google Sheet
5. **Sheet en langue française : séparateur `;` dans les formules.** `setFormula` avec des virgules produit `#ERROR!` (arrivé sur Real Steel). Le code utilise `sep_()`.
6. **Les onglets sont lus par position de colonne** : ne pas insérer ou déplacer des colonnes sans changer le script.
7. **Toute suppression de ligne dans le Sheet demande l'accord explicite de Martin** et est confirmée avant.
8. Les formules « dernière vision » et « note » d'une ligne Watchlist dépendent du titre exact écrit dans le Carnet.

## Appli
9. **Le doublon a une cause UX** : un clic sans effet visible invite à recliquer. Tout nouveau bouton d'écriture passe par `run(fn, okMsg)` pour bénéficier du voile.
10. **`run` sert aussi à la recherche TMDB** : le voile ne doit s'afficher que quand `okMsg` est fourni (sinon il reste coincé).
11. **La modale d'un film n'affiche « On le regarde » que si le statut n'est pas « Vu en famille »** : écart connu.
12. **La page normalise les titres plus largement que le script** (accents, ponctuation) : la page bloque plus que le script.
13. **Sous-titres français de bandes-annonces** : demandés mais pas toujours disponibles chez YouTube.

## Outils et méthode
14. **Terminal** : `node --check` refuse `.gs` (Node 25). Copier en `.js` dans `/tmp` puis vérifier.
15. **Téléchargements** : le tri automatique range les ZIP dans `~/Downloads/Images disques & ZIPs/` ; chercher avec `find` si un fichier manque.
16. **Lecture du code par Claude** : un résumé de page web ne donne pas le code mot pour mot. Pour relire le vrai fichier, demander la sortie `git diff` ou faire lire Cursor.
17. **Ne jamais demander ni écrire le PIN ou la clé TMDB dans le chat.** Ils vivent dans les Propriétés du script.
18. **JARVIS ne code pas** : toute modification passe par un prompt Cursor (un fichier, « Ne touche à rien d'autre. »). Leçon du 19 décembre : le premier code avait été écrit directement par Claude, contre la méthode.
