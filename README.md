# Vocabulaire CM2

Application web d'entraînement en vocabulaire pour le CM2, sur le modèle d'« Étude de la langue CM2 » : même structure, même charte, mêmes modes.

**Version complète** : les 4 modes (14 notions, 00 à 13), les trois générateurs du Bonus et l'espace enseignant.

- **Apprendre** : Je retiens → Ma méthode (4 étapes) → Exemple guidé → À toi de jouer (5 exercices, coup de pouce, 2 essais, correction).
- **Réviser** : QCM de cours, 40 questions par notion (560 en tout), explication « À retenir » et nom de la leçon affichés après la réponse. Chaque énoncé se comprend seul, même quand on mélange les chapitres.
- **S'entraîner** : séries adaptatives (80 % de réussite : niveau supérieur ; moins de 50 % : niveau inférieur), avec ou sans chrono, bilan, « Refaire mes erreurs ».
- **En classe (TNI)** : exercices flash ou QCM, niveaux 1/2/3 côte à côte, récapitulatif imprimable, lien de séance.

## Le Bonus
Trois générateurs, en bas de la page d'accueil, sur les 200 mots des listes. On coche des listes (0 à 9) ou des chapitres du manuel (00 à 13). Depuis l'accueil, l'élève s'entraîne. La projection au TNI et les fiches A4 (corrigé sur une feuille à part) se trouvent seulement dans « En classe ».

- **Dictée de mots** : l'élève entend une voix enregistrée (400 sons dans `public/audio/`, les mêmes sur tous les appareils, rien à installer, aucun service extérieur ; voir `tools/voix/README.md`). Nombre de mots, vitesse, répétitions, ordre, mot seul ou « mot, phrase, mot ». La phrase est toujours dite pour les homophones, les mots à plusieurs sens et les verbes en -er (« ausculter » s'entend comme « ausculté »). Correction lettre par lettre ; deux orthographes admises pour entraînement, mûrier, sécheresse et porte-voix. Au TNI, sans son : la liste des mots s'affiche ; Espace masque ou montre tout, un clic masque ou montre un mot, P ajoute les phrases.
- **Mots et définitions** : le mot vers sa définition, ou l'inverse ; QCM ou réponse écrite. Les mauvaises propositions viennent de la même liste et de la même classe grammaticale (d'une autre liste seulement s'il n'y en a pas assez, surtout pour les adverbes). Synonymes, mots de la même famille et sens trop proches sont écartés.
- **J'écris un texte** : 3 à 8 mots, une situation, une longueur, 0 à 2 contraintes. Cliquer sur un mot le bloque pour le tirage suivant. Avec 5 mots d'une seule liste, 131 537 tirages différents sont possibles à partir des 44 situations. Les mots se cochent quand l'élève les emploie, même accordés ou conjugués.

**Cohérence des consignes d'écriture** : chacune des 44 situations est écrite pour une liste. Avec une seule liste, la situation vient toujours de cette liste. Avec plusieurs, elle vient d'une des listes cochées, et les autres listes n'apportent que des mots qui y ont leur place. Les mots inadaptés sont écartés (dernière colonne de `js/content/situations.js`). Par chapitre, la situation est choisie d'après les mots du chapitre.

Application statique : aucun compte, aucune donnée envoyée, aucun appel extérieur. Les deux polices (Playwrite FR Moderne et Andika, licence OFL) sont dans `public/fonts/`. La progression reste dans le navigateur (clé `cm2-vocabulaire-v1`).

## Raccourcis au TNI
Espace ou Entrée : réponse, puis suivant · ← → : écran précédent / suivant · P : pause · + − : 5 s de plus / de moins · M : méthode · F : plein écran · Échap : quitter.

## Les exercices

| Notion | Types d'exercices | Pièges travaillés |
|---|---|---|
| 00 Le contexte | mot manquant (choix ou écrit), indices utiles, sens d'un mot inconnu | mot qui va avec le début de la phrase mais pas avec la fin, nom du mauvais genre |
| 01 Les catégories | nommer la catégorie, cliquer sur les mots, intrus, ranger du générique au spécifique, hyperonyme / hyponyme | thème pris pour une catégorie, ordre inversé |
| 02 Les synonymes | remplacer dans une phrase, accorder le synonyme, intrus, intensité | synonyme d'un autre sens du mot, antonyme, accord oublié |
| 03 Les antonymes | remplacer dans une phrase, préfixe à trouver, antonyme d'un mot | synonyme, antonyme d'un autre sens, « re- » pris pour un contraire, orthographe de il-, ir-, im- |
| 04 Les familles de mots | cliquer sur les mots de la famille, intrus, trouver un mot de la famille | ressemblance de forme, proximité de sens |
| 05 Les différents sens | choisir le sens, choisir la phrase, trouver le mot commun à deux phrases | sens le plus connu choisi à tort |
| 06 Le dictionnaire | ordre alphabétique, mots-repères, forme à rechercher, abréviations, choisir la définition | féminin ou pluriel gardé, mêmes premières lettres |
| 07 Le réemploi | phrase qui fait comprendre un mot, mot à réemployer, accorder ou conjuguer | contexte insuffisant, sens non respecté |
| 08 Les préfixes | construire un mot, sens d'un mot dérivé, vrai ou faux préfixe | in- / im- / il- / ir-, « re- » de renard |
| 09 Les suffixes | construire un mot, classe grammaticale, radical | mauvaise classe, radical à modifier |
| 10 Sens propre, sens figuré | signification, propre ou figuré, choisir la phrase, trouver l'expression | lecture mot à mot |
| 11 Les registres de langue | mot adapté à la situation, registre d'un mot, changer de registre | bon registre mais mauvais sens |
| 12 Changer de classe | transformer un mot, trouver le mot de la classe demandée | féminin pris pour un changement de classe, accord |
| 13 Les mots composés | construire, simple / dérivé / composé, sens | trait d'union oublié, sens additionné |

## Espace enseignant (🔒, mot de passe)
Lien en bas de chaque page (`#prof`). Le manuel complet (PDF), les 140 exercices avec leur correction, la projection au TNI et les fiches à imprimer.
- **Choisir** : « 00, 13, 25 », « 20-25 », « ch1 », ou un clic dans la liste.
- **Projeter** : Espace phrase suivante, A tout, C correction, ← → exercice, F plein écran, Échap quitter.
- **Imprimer** : à la suite, un par page (correction au verso en option), ou **BEX** en A4 paysage avec la correction en cursive bleue sur Seyès au verso (recto verso, bord court).

**Protection.** Le dépôt GitHub est public : les originaux restent dans `prive/`, ignoré par git. `npm run chiffrer` fabrique `public/prof/` (AES-256-GCM, clé dérivée par PBKDF2-SHA256, 310 000 itérations), illisible sans le mot de passe. Celui-ci n'est écrit nulle part. `npm run verifier` contrôle un mot de passe et la version envoyée.

**Changer une correction** : `prive/corrections.txt` (une ligne = un exercice), puis `python3 prive/fabriquer.py`, `npm test`, `npm run chiffrer`, puis envoi sur GitHub. **Gardez une copie de `prive/`** : elle n'est pas sur GitHub.

## Structure
```
public/                 site publié
  css/theme.css         couleur et logo de la matière · css/style.css : charte commune
  js/app.js             routeur (#accueil #apprendre #reviser #entrainer #classe #bonus) et écrans
  js/classroom.js       mode En classe · js/exercise.js : un exercice · js/session.js : séries
  js/content/notions.js leçons, méthodes et illustrations · js/content/qcm.js (00-03), qcm-suite.js (04-08), qcm-fin.js (09-13) : QCM · js/content/corpus.js : les 200 mots
  js/content/lexique.js 200 fiches de mots · js/content/situations.js : 44 situations d'écriture
  js/bonus/             dictée, définitions, écriture, voix, formes accordées et conjuguées, tirages
  js/prof.js · js/coffre.js  espace enseignant et déchiffrement · prof/ : contenu chiffré
  audio/femme/          voix de la dictée
  js/gen/nXX.js         un générateur par notion, avec sa banque de phrases en tête de fichier
  assets/img/           illustrations découpées dans les fiches et les mémos
tools/decouper_images.py refait ces découpes à partir du dossier des fiches
tests/run.mjs           tests Node · tests/e2e.py : tests navigateur (Playwright)
tools/a_valider.mjs     fabrique A-VALIDER-bonus.md (npm run a-valider)
tools/bundle.mjs        fabrique l'aperçu en un seul fichier (dist/)
```
**Modifier une phrase d'exercice** : en tête de `js/gen/nXX.js`, une ligne = un exercice, colonnes séparées par `|`. La typographie (apostrophes courbes, espaces insécables) est posée automatiquement. Puis `npm test`.

**Ajouter une notion** : créer `js/gen/nXX.js`, l'inscrire dans `js/gen/index.js`, ajouter sa leçon dans `content/notions.js` et ses 40 questions dans un fichier QCM.

**Écrire une question de QCM** : l'énoncé doit se comprendre seul (pas de « la méthode », « la première étape », « l'intrus » sans dire de quoi l'on parle). `npm test` refuse les énoncés vagues les plus courants.

## Tests
- `npm test` : environ 3,3 millions de contrôles (dont 87 000 pour le Bonus) (corpus, tous les exercices, 63 000 tirages au hasard, QCM : 4 propositions distinctes, explication, pas de doublon, un tiers de vocabulaire, bonne réponse rarement la plus longue, aucune réponse à double orthographe).
- `npm run test:navigateur` : les 4 modes sur mobile (390 px), portable et TNI (1920 px) ; 1 960 écrans du TNI (question et réponse), sans défilement et sans texte sous 16 px. Puis `tests/e2e_bonus.py` : les trois générateurs en mode élève, TNI et fiche, dont la lecture des 400 sons. `tests/e2e_prof.py` : l'espace enseignant (140 exercices et 140 versos ; coffre chiffré avec `MDP=apercu-voc-2026 npm run chiffrer`). La méthode affichée au TNI (touche M) peut défiler, comme dans le modèle.

## À valider par l'enseignante
Rien de ce qui suit ne vient mot pour mot de vos documents :
- toutes les phrases des exercices, les propositions et les messages d'erreur (`js/gen/n00.js` à `n13.js`) ;
- les listes de mots des 31 catégories, les 18 groupes de synonymes, les 14 échelles d'intensité, les antonymes ;
- les familles de mots, les articles de dictionnaire reconstitués, les définitions des mots à plusieurs sens, les expressions imagées et leur sens, les trios de registres ;
- les 560 questions de QCM (40 par notion). Les définitions suivent vos fiches ;
- les résumés « L'idée clé » et quelques « Attention au piège ! » (reformulés à partir de vos fiches).
- **toutes les corrections des 140 exercices** (`prive/corrections.txt`) ;
- **tout le lexique du Bonus** : 200 définitions, 200 phrases d'exemple, synonymes, antonymes, familles, sens figurés, chapitres de rattachement ; les 44 situations d'écriture. Tout est réuni dans **`A-VALIDER-bonus.md`**. La mention « à valider » a été retirée des corrigés le 25/12/2026 (`A_VALIDER = false` dans `lexique.js`).

## Décisions validées (24/12)
« Sous-marin » est un mot composé (retiré de la leçon 08 et ajouté aux exercices de la notion 13) · suffixe -ette · praticien, compagnon, victuailles et cocasse restent « soutenu » · notion 05 en 4 étapes · « gouter » accepté ·
Méthode en 4 étapes partout · le terme est toujours « radical », jamais « base », et il « porte le sens commun aux mots de la famille » · dans « En classe », le Bonus est en bas de page, comme sur l'accueil · Bonus : les 200 mots des fiches, rien d'autre · couleur `#d6005c` · listes numérotées de 0 à 9, comme sur l'affiche de présentation.

## Cas douteux
1. **Exercice 34** : *réécrit dans le manuel du 25/12* (il reprenait les phrases du 35) ; énoncé et corrections mis à jour.
2. **Exercice 131** : *corrigé dans le manuel du 25/12*, liste « rouge – pomme – arc », reprise telle quelle.
3. **Exercice 22 b** : *validé*, gardé (« ausculte les battements du cœur »).
4. **Mémo 00** : l'indice « désert » n'est pas dans la phrase de l'exemple (oasis). *Choix* : l'application utilise les exemples de la fiche (boussole, télescope).
5. **Affiche de présentation** : au chapitre 02 de la rotation, C9 figure deux fois et C0 manque ; « est un fois ». À corriger sur l'affiche.
6. **Fiches 02 et 03** : coquilles « légèresment » et « dépent ». Corrigées dans l'application, à corriger sur les fiches.
7. **Thèmes** : le document DMC en compte 14, le manuel 10. *Choix* : les 10 du manuel.
8. **Titre de la notion 10** : « les expressions imagées » (sommaire) ou « le sens des expressions imagées » (fiche). *Choix* : le sommaire.
9. **Antonyme de « symétrique »** : *asymétrique* attendu, *dissymétrique* accepté aussi.
10. **« Sous-marin »** : *validé*, mot composé.
11. **Mémo 09** : « maison**nette** » est surligné, mais le suffixe est -ette (le n est doublé). *Choix* : l'application écrit -ette, et la leçon reprend « jardinet » de la fiche.
12. **Registre soutenu** : praticien (médecin), compagnon (ami), victuailles (nourriture), cocasse (drôle) sont classés « soutenu ». *Autre* : les retirer.
13. **Méthodes 05 à 13** : 4 étapes comme décidé ; les fiches en comptent 5 ou 6. Pour la 05, « Je vérifie mon choix » et « J'écris ma réponse » sont réunies.
14. **« Goûter »** (notion 12) : « gouter » est accepté aussi (rectifications de 1990).
15. **Déterminants dictés** : *validé*, « le courage », « la générosité » pour les noms abstraits ou uniques, « un torrent », « une énigme » pour les autres. Le nom seul est accepté ; un mauvais genre est signalé sans compter comme une faute.
16. **Verbes pronominaux** : *validé*. « hâter » est accepté pour « se hâter ». *Autre* : exiger « se ».
17. **« Sécheresse »** : *validé*. la forme « sècheresse » est acceptée. *Autre* : n'accepter que « sécheresse ».
18. **« Oasis »** : *validé*. dicté au féminin (« une oasis »), comme dans le manuel ; le masculin se rencontre aussi. *Choix* : féminin seulement.
19. **« Souverain »** : *validé*. sens retenu, le roi (nom). *Autre* : l'adjectif.
20. **Mots par chapitre** : *validé*. certains mots n'apparaissent que sous une autre forme (« rugueux » pour rugosité, « éclore » pour éclosion). *Choix* : les rattacher au chapitre où l'élève doit les construire.
21. **Compteur de lignes** : *validé*. une ligne = 50 signes environ, comme dans un cahier, quelle que soit la taille de l'écran. *Autre* : les lignes visibles à l'écran.
22. **Registre familier** : *validé*. proposé seulement pour les lettres à des proches, les journaux intimes et les dialogues entre enfants, voisins ou animaux. *Autre* : le retirer.
23. **Exercice 32 a** : *validé*, « Malgré les cristaux magiques, la grotte semble… » dans l'espace enseignant. Le PDF du manuel du 25/12 garde « À la lumière des cristaux magiques ».
24. **Exercice 26 c** : *validé*, « argumente son choix ».
25. **Exercice 110 b** : *validé*, « nous hâter ».
26. **Point final absent** de quelques phrases (90 à 99, 111, 112, 114, 118) : *validé*, ajouté dans les corrections seulement.
27. **Radical** : *validé*, il « porte le sens commun aux mots de la famille ».
28. **Mention « à valider »** des corrigés : *validé*, retirée.
29. **Exercice 32 a** : le manuel du 25/12 dit toujours « À la lumière des cristaux magiques ». *Choix* : garder « Malgré » (cas 23). *Autre* : reprendre la phrase du manuel.
30. **Exercice 34 a et b** : *validé*, « En apprenant le sort de son compagnon… » et « Depuis le retour de son frère… » dans l'espace enseignant, pour que la phrase reste logique avec l'antonyme. Le PDF du manuel du 25/12 garde les anciennes phrases (à changer par l'enseignante).

## Déployer
1. `npm run chiffrer` avec votre vrai mot de passe (10 caractères ou plus).
2. `git status` : `public/prof/` présent, `prive/` absent.
3. Envoyer sur GitHub (`juliecarnis-web/vocabulaire-cm2`), puis Vercel : Output Directory = `public`, pas de build.

## Pont avec « Dans ma classe ! »
Trois changements seulement : `public/js/pont-prof.js` (commun à toutes les applis), `public/js/pont-appli.js` (propre à cette appli) et une ligne d'import dans `public/js/app.js`.
Le pont est inactif quand l'appli est ouverte normalement. Il n'obéit qu'à l'adresse écrite dans `ORIGINES` (`pont-prof.js`), et ne donne les exercices qu'avec le mot de passe de l'espace enseignant, qui n'est enregistré nulle part.
La fiche (PDF, modelage) et la projection d'un exercice sont celles de l'appli : le pont utilise ses boutons « Préparer le PDF » et « Projeter au TNI » (`#pprint`, `#pplay`) et la classe `.xex`. Garder ces noms si `prof.js` change.
Tests : `node tests/pont.mjs`.
