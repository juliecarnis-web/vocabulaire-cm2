// 05 — Je distingue les différents sens d'un mot. Phrases inventées, définitions rédigées (à valider).
import { gras, sansMarque, lire, choix, tirer, tous, niveaux, q, shuffle, TROU } from './common.js';

export const id = '05';

// niveau | mot | définition = phrase | définition = phrase | définition = phrase
const MOTS = niveaux(lire(`
1|glace|eau gelée=Le lac est couvert d'une épaisse *glace*.|dessert très froid=Au goûter, Zoé choisit une *glace* à la fraise.|miroir=Le coiffeur tend une *glace* au client pour lui montrer sa nuque.
1|pièce|salle d'une maison=Notre appartement compte une seule *pièce* et une cuisine.|petit disque de métal servant à payer=Tom glisse une *pièce* dans sa tirelire.|spectacle de théâtre=Les comédiens jouent une *pièce* très drôle.
1|carte|petit carton pour jouer=À toi de jouer : pioche une *carte* et montre ton roi !|dessin qui représente un pays=Le marin repère les îles sur une *carte* de l'océan.|liste des plats d'un restaurant=Le serveur apporte la *carte* pour que nous choisissions nos plats.
1|note|son de musique=Le violoniste joue une *note* très aiguë.|résultat d'un devoir=Lina a eu une bonne *note* à son évaluation.|court message écrit=Papa a laissé une *note* sur le réfrigérateur.
1|queue|partie du corps d'un animal=Le chien remue la *queue* en voyant son maître.|file d'attente=Devant le cinéma, nous faisons la *queue* depuis vingt minutes.|tige d'un fruit=Il tient la cerise par la *queue* avant de la croquer.
1|opération|calcul=Pose cette *opération* en colonnes et trouve la somme.|intervention d'un chirurgien=Après son *opération* du genou, Paul marche avec des béquilles.|action organisée=Les pompiers mènent une *opération* de sauvetage en montagne.
1|ligne|trait=Trace une *ligne* droite avec ta règle.|suite de mots écrits de gauche à droite=Recopie seulement la première *ligne* du poème.|fil pour pêcher=Le pêcheur lance sa *ligne* au milieu de l'étang.
2|plateau|support plat pour porter des objets=Le serveur pose les verres sur un *plateau*.|grande surface plate en hauteur=Les moutons broutent sur le *plateau*, à mille mètres d'altitude.|scène d'un théâtre ou d'un studio=Les acteurs entrent sur le *plateau* et saluent le public.
2|racine|partie d'une plante qui s'enfonce dans la terre=La *racine* de cet arbre soulève le trottoir.|partie de la dent cachée dans la gencive=Le dentiste soigne la *racine* de ma molaire.|origine d'un mot=Ces deux mots ont la même *racine* latine.
2|siège|meuble pour s'asseoir=Baisse le *siège* de la voiture, je vois mal la route.|place obtenue dans une assemblée=Aux élections, ce parti a gagné un *siège* de plus.|encerclement d'une ville par une armée=Le *siège* du château dura trois mois, et ses habitants eurent faim.
2|clé|objet pour ouvrir une serrure=J'ai oublié ma *clé* : impossible d'ouvrir la porte.|outil pour serrer ou desserrer=Le garagiste desserre l'écrou avec une *clé*.|ce qui permet de comprendre=Le détective a enfin trouvé la *clé* du mystère.
2|bouchon|objet qui ferme une bouteille=Remets le *bouchon* pour que la limonade garde ses bulles.|file de voitures arrêtées=Sur l'autoroute, un *bouchon* de dix kilomètres bloque les vacanciers.|petit flotteur d'une ligne de pêche=Le *bouchon* s'enfonce dans l'eau : un poisson a mordu !
2|langue|organe situé dans la bouche=Aïe ! Je me suis brûlé la *langue* avec la soupe.|mots et règles qu'un peuple utilise pour parler=L'italien est une *langue* qui ressemble au français.|bande étroite de terre=Une *langue* de sable s'avance dans la mer.
2|tableau|peinture=Ce *tableau* de Monet est exposé au musée.|surface sur laquelle on écrit en classe=Le maître écrit la date au *tableau*.|informations rangées en lignes et en colonnes=Complète le *tableau* : une ligne par ville, une colonne par mois.
3|tirer|amener vers soi=Il faut *tirer* la porte, et non la pousser.|lancer un projectile=L'archer va *tirer* une flèche au centre de la cible.|prendre au hasard=Ferme les yeux pour *tirer* un numéro dans le chapeau.
3|battre|vaincre=Notre équipe espère *battre* ses adversaires.|frapper plusieurs fois=On entend la pluie *battre* les volets.|mélanger énergiquement=Il faut *battre* les œufs avant de les verser dans la poêle.
3|frais|un peu froid=Le soir, l'air est *frais* : prends un gilet.|qui vient d'être cueilli ou préparé=Ce matin, le pêcheur vend du poisson *frais*.|reposé, en pleine forme=Après une bonne nuit, le coureur se sent *frais* et dispos.
3|lever|mettre plus haut=Pour parler, il faut *lever* la main.|faire sortir du lit=Chaque matin, l'infirmière aide à *lever* les malades.|mettre fin à=À midi, le président décide de *lever* la séance : tout le monde sort.
3|prendre|saisir=Tends le bras pour *prendre* ce livre sur l'étagère.|utiliser un moyen de transport=Pour aller à Lyon, nous allons *prendre* le train.|durcir, devenir solide=Attends que le plâtre finisse de *prendre* avant de le peindre.
3|droit|qui n'est pas courbé=Le menuisier choisit un bâton bien *droit*.|honnête=Mon grand-père est un homme *droit* : il ne ment jamais.|du côté opposé au côté gauche=Lucas écrit de la main gauche et lance la balle du bras *droit*.
3|remettre|donner=Le facteur doit *remettre* ce colis à notre voisine.|placer de nouveau au même endroit=Merci de *remettre* le livre sur son étagère après la lecture.|repousser à plus tard=À cause de l'orage, il faut *remettre* la fête à dimanche.
`).map(([n, mot, ...s]) => ({ 0: n, mot, sens: s.map((x) => x.split('=').map((y) => y.trim())) })));

const etapes = (m, p, d, autres) => [
  `<b>Je lis la phrase en entier :</b> ${gras(p)}`,
  `<b>Je recherche les indices</b> autour du mot ${q(m)}.`,
  `<b>Je compare les définitions :</b> j'élimine ${autres.map(q).join(' et ')}.`,
  `<b>Je vérifie mon choix :</b> ici, ${q(m)} = ${d}.`,
];
const elt = (level, i) => { const w = MOTS[level][Math.floor(i / 3)], k = i % 3; return { w, k, d: w.sens[k][0], p: w.sens[k][1], autres: w.sens.filter((_, j) => j !== k) }; };

function sens(level, i, rng) {
  const { w, k, d, p, autres } = elt(level, i);
  return choix({
    notion: id, level, stack: true, key: `05|sens|${w.mot}|${k}`, instr: 'Quel est le sens du mot en gras dans cette phrase ?',
    q: `<span class="phrase">${gras(p)}</span>`, qPlain: `Sens de « ${w.mot} » : ${sansMarque(p)}`, hint: 'Remplace le mot par chaque définition : une seule convient à la phrase.', solution: etapes(w.mot, p, d, autres.map((a) => a[0])),
  }, [{ t: d, ok: true }, ...autres.map(([t, ph]) => ({ t, why: `${q(w.mot)} a ce sens dans une autre phrase : ${gras(ph)}` }))], rng);
}
function phrase(level, i, rng) {
  const { w, k, d, p, autres } = elt(level, i);
  return choix({
    notion: id, level, stack: true, key: `05|phrase|${w.mot}|${k}`, instr: `Dans quelle phrase ${q(w.mot)} a-t-il ce sens ?`,
    q: `<span class="phrase">${q(w.mot)} : ${d}</span>`, qPlain: `« ${w.mot} » au sens de : ${d}`, hint: 'Lis chaque phrase en entier et cherche les indices.', solution: etapes(w.mot, p, d, autres.map((a) => a[0])),
  }, [{ t: gras(p), ok: true }, ...autres.map(([t, ph]) => ({ t: gras(ph), why: `Dans cette phrase, ${q(w.mot)} veut dire : ${t}.` }))], rng);
}
function commun(level, i, rng) {
  const src = [...MOTS[1], ...MOTS[2]], w = src[i], [a, b] = shuffle(rng, w.sens).slice(0, 2);
  const trou = (p) => p.replace(/\*[^*]+\*/, TROU), faux = shuffle(rng, src.filter((x) => x !== w)).slice(0, 3);
  return choix({
    notion: id, level, key: `05|commun|${w.mot}|${[a[0], b[0]].sort()}`, instr: 'Quel même mot complète ces deux phrases ?',
    q: `<span class="phrase">${trou(a[1])}<br>${trou(b[1])}</span>`, qPlain: `Même mot : ${sansMarque(a[1].replace(/\*[^*]+\*/, '…'))} / ${sansMarque(b[1].replace(/\*[^*]+\*/, '…'))}`,
    hint: 'Le mot doit convenir aux deux phrases, avec deux sens différents.', solution: ['<b>Je lis les deux phrases en entier.</b>', '<b>Je recherche les indices</b> dans chacune.', `<b>J'essaie chaque mot</b> dans les deux phrases : seul ${q(w.mot)} convient.`, `<b>Je vérifie les deux sens :</b> ${a[0]} ; ${b[0]}.`],
  }, [{ t: w.mot, ok: true }, ...faux.map((x) => ({ t: x.mot, why: `${q(x.mot)} ne convient pas aux deux phrases.` }))], rng);
}
const FAB = {
  sens: { poids: [5, 4, 4], n: (l) => MOTS[l].length * 3, make: sens },
  phrase: { poids: [3, 3, 3], n: (l) => MOTS[l].length * 3, make: phrase },
  commun: { poids: [0, 2, 3], n: () => MOTS[1].length + MOTS[2].length, make: commun },
};
export const random = (level, rng) => tirer(FAB, level, rng);
export const all = () => tous(FAB);
export function model() {
  const p = 'Le journaliste vérifie la *source* de cette information avant de publier son article.';
  return choix({
    notion: id, stack: true, key: '05|model', instr: 'Quel est le sens du mot en gras ?', q: `<span class="phrase">${gras(p)}</span>`, qPlain: sansMarque(p),
    solution: ['<b>Je lis la phrase en entier</b> et je repère le mot <b>source</b>.', '<b>Je repère les indices :</b> journaliste, information, publier, article.', '<b>J\'élimine</b> les définitions qui ne vont pas : il ne s\'agit ni d\'eau ni de la cause d\'un phénomène.', '<b>Je vérifie :</b> le journaliste recherche l\'origine de l\'information. <b>source</b> = origine d\'une information.'],
  }, [{ t: 'lieu où l\'eau jaillit naturellement du sol' }, { t: 'origine d\'une information', ok: true }, { t: 'cause d\'un phénomène' }], () => 0.99);
}
