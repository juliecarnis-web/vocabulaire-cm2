// 07 — Je réemploie les mots appris (mots des listes de la classe). Phrases inventées (à valider).
import { gras, sansMarque, lire, sep, choix, saisie, tirer, tous, niveaux, q, shuffle } from './common.js';

export const id = '07';

// niveau | mot | classe | phrase qui donne des indices | phrase correcte sans indice | phrase où le mot est mal employé
const MOTS = niveaux(lire(`
1|chuchoter|verbe|Pour ne pas réveiller le bébé, il faut *chuchoter* tout doucement.|Hier, Emma a voulu *chuchoter*.|Pour que tout le stade l'entende, il se met à *chuchoter* très fort.
1|bruyant|adjectif|Ce moteur est si *bruyant* que nous devons nous boucher les oreilles.|Ce matin, le quartier est *bruyant*.|Le salon est *bruyant* : on n'entend pas une mouche voler.
1|bondir|verbe|Le tigre se ramasse, puis on le voit *bondir* d'un seul coup sur sa proie.|J'ai vu un animal *bondir*.|L'escargot vient de *bondir* lentement sur la feuille.
1|avare|adjectif|Cet homme est *avare* : il garde tout son or et ne donne jamais rien.|Dans ce village vit un homme *avare*.|Elle est *avare* : elle offre des cadeaux à tout le monde.
1|tristesse|nom|Quand son ami a déménagé, Noé a pleuré de *tristesse*.|Noé parle de sa *tristesse*.|Il saute de *tristesse* parce qu'il a gagné la course.
1|joyeux|adjectif|Tout le monde rit et chante autour du gâteau : le repas est *joyeux*.|Hier, le repas était *joyeux*.|Il est *joyeux*, car il a perdu son chien.
1|héberger|verbe|Leur maison a brûlé : nous allons les *héberger* chez nous quelques nuits.|Nous pouvons les *héberger*.|Je vais *héberger* mon goûter avant midi.
1|dragon|nom|Le *dragon* déploie ses ailes et crache du feu sur le château.|Dans ce livre, il y a un *dragon*.|Au zoo, le gardien brosse le *dragon* et lui donne des carottes.
2|serein|adjectif|Bien préparé, Malo reste *serein* : il respire calmement avant l'examen.|Ce jour-là, Malo était *serein*.|Très *serein*, il tremble et se ronge les ongles.
2|escalader|verbe|Avec des cordes, ils vont *escalader* la falaise jusqu'au sommet.|Demain, ils veulent *escalader*.|Le plongeur va *escalader* le fond de la mer en nageant.
2|entraide|nom|Grâce à l'*entraide*, chaque voisin apporte des outils et la grange est vite réparée.|Le maire a parlé d'*entraide*.|Par *entraide*, chacun reste chez soi et refuse d'aider les autres.
2|robuste|adjectif|Ce meuble est *robuste* : quatre enfants montent dessus sans le casser.|Mon oncle a acheté un meuble *robuste*.|Cette branche *robuste* s'est cassée au premier souffle de vent.
2|démentir|verbe|La rumeur est fausse : l'actrice va la *démentir* devant les journalistes.|L'actrice veut *démentir*.|Oui, c'est vrai, je vais le *démentir* : tu as tout à fait raison !
2|tyran|nom|Le peuple craint ce *tyran*, qui punit cruellement tous ceux qui le critiquent.|Cette histoire parle d'un *tyran*.|Ce *tyran* est aimé de tous, car il écoute et respecte chacun.
2|aride|adjectif|Rien ne pousse sur cette terre *aride*, où il ne pleut presque jamais.|Ils ont traversé une région *aride*.|Dans cette plaine *aride*, les rivières débordent et l'herbe est haute.
2|mémoriser|verbe|Je relis ma poésie chaque soir pour la *mémoriser* et la réciter sans feuille.|Je dois *mémoriser* ce texte.|J'ai tout oublié : j'ai réussi à *mémoriser* ma leçon.
3|ténacité|nom|Avec *ténacité*, elle recommence dix fois sa figure jusqu'à la réussir.|On admire la *ténacité* de cette patineuse.|Par *ténacité*, il abandonne dès la première difficulté.
3|équitable|adjectif|Le partage est *équitable* : chaque enfant reçoit exactement la même part.|Le chef a pris une décision *équitable*.|C'est *équitable* : l'un reçoit tout, l'autre ne reçoit rien.
3|vociférer|verbe|Furieux, l'ogre se met à *vociférer* : ses cris font trembler les murs.|On a entendu l'ogre *vociférer*.|Elle vient *vociférer* à mon oreille, dans un souffle que personne n'entend.
3|crépuscule|nom|Au *crépuscule*, le soleil disparaît et les premières étoiles s'allument.|Ils sont arrivés au *crépuscule*.|Au *crépuscule*, à midi, le soleil est au plus haut dans le ciel.
3|téméraire|adjectif|*Téméraire*, il traverse le torrent en crue malgré le danger et nos avertissements.|Ce garçon est *téméraire*.|Trop *téméraire*, il n'ose pas monter sur le petit banc.
3|bannir|verbe|Pour punir le traître, le roi décide de le *bannir* : il devra quitter le royaume.|Le roi a décidé de le *bannir*.|Pour le remercier, la reine va *bannir* son ami et l'installer au palais.
3|lucidité|nom|Avec *lucidité*, le capitaine reconnaît son erreur et voit clairement le danger.|Tous saluent la *lucidité* du capitaine.|Sa *lucidité* l'empêche de comprendre ce qui se passe.
3|se sustenter|verbe|Affamés, les cavaliers s'arrêtent à l'auberge pour *se sustenter* d'un bon rôti.|Les cavaliers s'arrêtent pour *se sustenter*.|Il se couche dans son lit pour *se sustenter* et s'endort aussitôt.
`));
// niveau | phrase | mot donné | réponse | erreurs | pourquoi
const ACCORD = niveaux(lire(`
1|Les enfants ___ de joie en voyant la neige.|bondir|bondissent|bondir;bondit;bondent|3e personne du pluriel du présent
1|Cette salle est vraiment ___ pendant la récréation.|bruyant|bruyante|bruyant;bruyants|féminin singulier, comme « salle »
1|Mes sœurs sont ___ de partir en vacances.|joyeux|joyeuses|joyeux;joyeuse|féminin pluriel, comme « sœurs »
1|Nous ___ pour ne pas réveiller Papi.|chuchoter|chuchotons|chuchoter;chuchotont|1re personne du pluriel du présent
1|Les princesses affrontent deux ___ .|dragon|dragons|dragon|pluriel, après « deux »
2|En ce moment, la jeune fille ___ la falaise avec une corde.|escalader|escalade|escalader;escalades|3e personne du singulier du présent
2|Avant la course, les nageuses restent ___ .|serein|sereines|serein;sereins;sereine|féminin pluriel, comme « nageuses »
2|Ces planches sont assez ___ pour porter un adulte.|robuste|robustes|robuste|pluriel, comme « planches »
2|Chaque soir, tu ___ ta poésie.|mémoriser|mémorises|mémoriser;mémorise|2e personne du singulier du présent
2|Au loin s'étendent des plaines ___ .|aride|arides|aride|pluriel, comme « plaines »
3|En ce moment, les marchands ___ sur la place.|vociférer|vocifèrent|vociférer;vociférent;vocifère|3e personne du pluriel du présent, avec un accent grave
3|Les deux parts sont ___ .|équitable|équitables|équitable|pluriel, comme « parts »
3|Hier, le roi ___ le traître du royaume. (imparfait)|bannir|bannissait|bannir;bannait;banissait|3e personne du singulier de l'imparfait
3|Ces cascadeuses sont ___ .|téméraire|téméraires|téméraire|pluriel, comme « cascadeuses »
3|Demain, la ministre ___ cette fausse nouvelle. (futur)|démentir|démentira|démentir;démentirat|3e personne du singulier du futur
`));

const etapes = (m, bonne) => [`<b>Je me rappelle le sens</b> du mot ${q(m)}.`, '<b>J\'imagine une situation</b> dans laquelle on peut l\'utiliser.', `<b>Je cherche les indices</b> qui font comprendre son sens : ${gras(bonne)}`, '<b>Je me relis :</b> le sens du mot est respecté et le contexte est suffisamment explicite.'];

function indices(level, i, rng) {
  const [, m, , bon, vague, faux] = MOTS[level][i];
  return choix({
    notion: id, level, stack: true, key: `07|indices|${m}`, instr: `Quelle phrase fait bien comprendre le mot ${q(m)} ?`, q: m, long: false, qPlain: `Phrase qui fait comprendre « ${m} »`, hint: 'Cherche la phrase qui donne des indices justes sur le sens du mot.', solution: etapes(m, bon),
  }, [{ t: gras(bon), ok: true }, { t: gras(vague), why: `Cette phrase est correcte, mais elle ne donne aucun indice sur le sens de ${q(m)}.` }, { t: gras(faux), why: `Dans cette phrase, le sens de ${q(m)} n'est pas respecté.` }], rng);
}
function mot(level, i, rng) {
  const r = MOTS[level][i], [, m, cl, bon] = r;
  const autres = shuffle(rng, [1, 2, 3].flatMap((l) => MOTS[l]).filter((x) => x[1] !== m && x[2] === cl && !(PROCHES.some((p) => p.includes(m) && p.includes(x[1]))))).slice(0, level === 1 ? 2 : 3);
  const trou = bon.replace(/\*[^*]+\*/, '___');
  return choix({
    notion: id, level, key: `07|mot|${m}`, instr: 'Quel mot appris peux-tu réemployer dans cette phrase ?', q: `<span class="phrase">${gras(trou)}</span>`, qPlain: sansMarque(trou), hint: 'Les indices de la phrase expliquent le sens du mot.', solution: etapes(m, bon),
  }, [{ t: m, ok: true }, ...autres.map((x) => ({ t: x[1], why: `Les indices de la phrase ne correspondent pas au sens de ${q(x[1])}.` }))], rng);
}
const PROCHES = [['escalader', 'bondir'], ['serein', 'joyeux'], ['téméraire', 'robuste'], ['chuchoter', 'vociférer'], ['ténacité', 'lucidité'], ['ténacité', 'entraide'], ['tristesse', 'lucidité']];
function accorder(level, i) {
  const [, p, m, ok, pieges, quoi] = ACCORD[level][i];
  return saisie({
    notion: id, level, key: `07|accord|${level}|${i}`, instr: `Complète la phrase avec le mot ${q(m)}, à la bonne forme.`, q: `<span class="phrase">${gras(p)}</span>`, qPlain: `${sansMarque(p)} (${m})`, answer: ok, accepted: [ok],
    traps: sep(pieges).map((f) => ({ f, msg: `C'est le bon mot, mais pas la bonne forme : ${quoi}.` })), hint: `Quelle forme faut-il ? Pense : ${quoi}.`,
    solution: [`<b>Je me rappelle le sens</b> de ${q(m)}.`, '<b>Je lis la phrase</b> pour comprendre la situation.', `<b>J'écris le mot :</b> ${gras(p.replace('___', `*${ok}*`))}`, `<b>Je vérifie la forme :</b> ${quoi}.`],
  });
}
const FAB = {
  indices: { poids: [4, 4, 4], n: (l) => MOTS[l].length, make: indices },
  mot: { poids: [4, 4, 4], n: (l) => MOTS[l].length, make: mot },
  accorder: { poids: [2, 3, 3], n: (l) => ACCORD[l].length, make: accorder },
};
export const random = (level, rng) => tirer(FAB, level, rng);
export const all = () => tous(FAB);
export function model() {
  const bon = 'Aucun adversaire n\'a jamais réussi à vaincre le chevalier : tous le pensent *invincible*.';
  return choix({
    notion: id, stack: true, key: '07|model', instr: 'Quelle phrase fait bien comprendre le mot « invincible » ?', q: 'invincible', long: false, qPlain: 'Phrase qui fait comprendre « invincible »',
    solution: ['<b>Je me rappelle le sens :</b> invincible = impossible à vaincre.', '<b>J\'imagine une situation :</b> un chevalier qui gagne tous ses combats.', '<b>Je cherche les indices :</b> « aucun adversaire n\'a jamais réussi à vaincre » explique le mot. La phrase « Le chevalier est invincible. » est correcte, mais ne donne aucun indice.', '<b>Je me relis :</b> le sens est respecté et le contexte est suffisamment explicite.'],
  }, [{ t: 'Le chevalier est <b>invincible</b>.' }, { t: gras(bon), ok: true }, { t: 'Le chevalier est <b>invincible</b> : il perd tous ses combats.' }], () => 0.9999);
}
