// 13 — Je comprends et je construis des mots composés. Phrases inventées (à valider).
import { gras, sansMarque, lire, sep, choix, saisie, tirer, tous, niveaux, q, shuffle } from './common.js';

export const id = '13';

// niveau | phrase | élément donné | éléments proposés (le bon en premier) | mot composé | façon de l'écrire
const PHRASES = niveaux(lire(`
1|Papa range ses billets dans son ___ .|feuille|porte;chou;coffre|portefeuille|éléments soudés
1|L'oiseau au poitrail orangé est un ___ .|gorge|rouge;porte;arc|rouge-gorge|trait d'union
1|Il y a du vent : faisons voler le ___ !|volant|cerf;chou;coffre|cerf-volant|trait d'union
1|Ce légume blanc et rond est un ___ .|fleur|chou;rouge;cerf|chou-fleur|trait d'union
1|La reine enferme ses bijoux dans un ___ .|fort|coffre;chou;porte|coffre-fort|trait d'union
1|Au goûter, j'ouvre la limonade avec un ___ .|bouteille|ouvre;porte;coupe|ouvre-bouteille|trait d'union
1|La grande fleur jaune du champ est un ___ .|sol|tourne;chou;porte|tournesol|éléments soudés
1|Pour traverser la rivière, le soldat baisse le ___ .|levis|pont;arc;chou|pont-levis|trait d'union
2|Pour faire une purée, épluche cette ___ .|pomme|terre;fleur;sol|pomme de terre|mot de liaison
2|Le soleil perce sous la pluie : regarde ce bel ___ !|ciel|arc;pont;pied|arc-en-ciel|mot de liaison et traits d'union
2|L'enfant met ses affaires d'école dans son ___ .|dos|sac;coffre;arc|sac à dos|mot de liaison
2|Les avions se posent sur cet immense navire, le ___ .|avions|porte;garde;para|porte-avions|trait d'union
2|La nuit tombée, personne ne doit sortir : c'est le ___ .|feu|couvre;porte;coupe|couvre-feu|trait d'union
2|Le capitaine observe l'horizon avec sa ___ .|vue|longue;haute;belle|longue-vue|trait d'union
2|Mon père est le fils de ma ___ .|mère|grand;belle;haute|grand-mère|trait d'union
2|Sous la pluie, j'ouvre mon ___ .|pluie|para;pare;porte|parapluie|éléments soudés
3|Ce poisson à longs barbillons est un ___ .|chat|poisson;chien;cerf|poisson-chat|trait d'union
3|Face au danger, elle garde son ___ .|froid|sang;cœur;corps|sang-froid|trait d'union
3|Le représentant parle au nom de tous : c'est leur ___ .|parole|porte;garde;passe|porte-parole|trait d'union
3|Toujours poli, il connaît les règles du ___ .|vivre|savoir;faire;pouvoir|savoir-vivre|trait d'union
3|L'astronome observe les étoiles avec un ___ .|-scope|télé-;micro-;géo-|télescope|éléments soudés
3|Le savant observe une cellule minuscule avec un ___ .|-scope|micro-;télé-;chrono-|microscope|éléments soudés
3|L'entraîneur mesure le temps de course avec un ___ .|-mètre|chrono-;géo-;micro-|chronomètre|éléments soudés
3|Ce plat de viande et de légumes s'appelle un ___ .|feu|pot;arc;pont|pot-au-feu|mot de liaison et traits d'union
`));
// niveau | mot | type | explication
const TYPES = niveaux(lire(`
1|chou-fleur|mot composé|chou + fleur
1|relire|mot dérivé|re- + lire
1|table|mot simple|on ne peut pas le découper en éléments porteurs de sens
1|jardinier|mot dérivé|jardin + -ier
1|coffre-fort|mot composé|coffre + fort
1|soleil|mot simple|on ne peut pas le découper en éléments porteurs de sens
1|dentiste|mot dérivé|dent + -iste
1|rouge-gorge|mot composé|rouge + gorge
2|pomme de terre|mot composé|pomme + de + terre
2|tournesol|mot composé|tourne + sol
2|dangereux|mot dérivé|danger + -eux
2|montagne|mot simple|on ne peut pas le découper en éléments porteurs de sens
2|impossible|mot dérivé|im- + possible
2|parapluie|mot composé|para + pluie
2|lentement|mot dérivé|lente + -ment
2|sac à dos|mot composé|sac + à + dos
3|portemanteau|mot composé|porte + manteau
3|portière|mot dérivé|porte + -ière
3|microscope|mot composé|micro- + -scope
3|refroidir|mot dérivé|re- + froid + -ir
3|géographie|mot composé|géo- + -graphie
3|crépuscule|mot simple|on ne peut pas le découper en éléments porteurs de sens
3|désobéir|mot dérivé|dés- + obéir
3|arc-en-ciel|mot composé|arc + en + ciel
3|sous-marin|mot composé|sous + marin
`));
// niveau | mot composé | sens | faux sens
const SENS = niveaux(lire(`
1|porte-bonheur|objet qui est censé apporter de la chance|porte d'une maison heureuse;personne toujours joyeuse
1|chasse-neige|engin qui enlève la neige des routes|animal qui vit dans la neige;jeu d'hiver
1|gratte-ciel|immeuble très haut|nuage très fin;oiseau qui vole haut
1|porte-clés|objet où l'on accroche ses clés|gardien d'un immeuble;serrure d'une porte
1|brise-glace|navire qui ouvre un passage dans la glace|vent très froid;dessert glacé
1|après-midi|moment qui suit midi|repas de midi;fin de la nuit
2|cerf-volant|jouet que le vent fait voler au bout d'un fil|cerf qui court très vite;oiseau à grandes ailes;insecte sans ailes
2|chauve-souris|petit mammifère volant qui sort la nuit|souris sans poils;oiseau de nuit;rongeur des champs
2|pied-de-biche|outil servant à arracher les clous|trace d'animal;chaussure en cuir;plante des bois
2|abat-jour|objet qui adoucit la lumière d'une lampe|volet cassé;heure du coucher du soleil;journée très courte
2|lève-tôt|personne qui se lève de bonne heure|réveil électrique;coq de la ferme;personne très forte
2|garde-manger|petite armoire où l'on conserve des aliments|personne qui surveille la cantine;chien de garde;repas trop long
3|casse-cou|personne qui prend trop de risques|blessure au cou;collier trop lourd;outil de maçon
3|trompe-l'œil|peinture qui donne l'illusion de la réalité|maladie des yeux;paire de lunettes;trompe d'éléphant
3|rabat-joie|personne qui gâche le plaisir des autres|personne très drôle;fête réussie;chapeau de clown
3|sans-abri|personne qui n'a pas de logement|maison sans toit;jour de grande pluie;tente de camping
3|tête-à-tête|conversation entre deux personnes|coup sur la tête;dispute dans une foule;chapeau à deux places
3|sous-marin|navire qui se déplace sous l'eau|poisson des grands fonds;port construit au bord de la mer;marin qui obéit au capitaine
3|terre-plein|terrain plat et surélevé|champ très fertile;sac rempli de terre;planète habitée
`));
const nue = (s) => s.replace(/-/g, '');

function construire(level, i, rng) {
  const [, p, don, prop, ok, facon] = PHRASES[level][i], [bon, ...faux] = sep(prop), elts = [bon, ...faux].sort();
  const com = {
    notion: id, level, key: `13|construire|${level}|${i}`, qPlain: `${sansMarque(p)} (${don} ; ${elts.join(' / ')})`, hint: `Quel élément peut se combiner avec ${q(don)} ?`,
    solution: ['<b>Je lis la phrase</b> pour comprendre le sens attendu.', `<b>J'associe les éléments</b> ${q(bon)} et ${q(don)}.`, `<b>Je respecte l'orthographe</b> (${facon}) : <b>${ok}</b>.`, `<b>Je complète et je vérifie :</b> ${gras(p.replace('___', `*${ok}*`))}`],
  };
  if (level === 1) return choix({ ...com, instr: `Avec quel élément ${q(don)} forme-t-il le mot composé attendu ?`, q: `<span class="phrase">${gras(p)}</span>` }, elts.map((t) => ({ t, ok: t === bon, why: `${q(t)} et ${q(don)} ne forment pas le mot attendu.` })), rng);
  const t = new Map(); const add = (f, msg) => { if (f !== ok && !t.has(f)) t.set(f, msg); };
  if (/[- ]/.test(ok)) { add(ok.replace(/-/g, ' '), 'C\'est le bon mot, mais il manque le ou les traits d\'union.'); add(ok.replace(/[- ]/g, ''), 'C\'est le bon mot, mais les éléments ne sont pas soudés.'); add(ok.replace(/ /g, '-'), 'C\'est le bon mot, mais il s\'écrit sans trait d\'union.'); } else add(`${nue(bon)}-${nue(don)}`, 'C\'est le bon mot, mais les éléments sont soudés : pas de trait d\'union.');
  return saisie({ ...com, instr: `Écris le mot composé formé avec ${q(don)} et un élément de la liste.`, q: `<span class="phrase">${gras(p)}<span class="liste">Éléments : <b>${elts.join('</b> · <b>')}</b></span></span>`, answer: ok, accepted: [ok], traps: [...t].map(([f, msg]) => ({ f, msg })), fallback: `Associe ${q(bon)} et ${q(don)}. Attention à l'orthographe : ${facon}.` });
}
function type(level, i, rng) {
  const [, m, ok, ex] = TYPES[level][i], D = { 'mot simple': 'il ne se découpe pas en éléments porteurs de sens', 'mot dérivé': 'il est formé d\'un radical et d\'un préfixe ou d\'un suffixe', 'mot composé': 'il associe plusieurs mots ou éléments porteurs de sens' };
  return choix({
    notion: id, level, key: `13|type|${m}`, instr: 'Est-ce un mot simple, un mot dérivé ou un mot composé ?', q: m, long: false, qPlain: `« ${m} » : simple, dérivé ou composé ?`, hint: 'Dérivé : avec un préfixe ou un suffixe. Composé : avec plusieurs mots ou éléments porteurs de sens.',
    solution: [`<b>Je lis le mot</b> ${q(m)}.`, `<b>Je cherche ses éléments :</b> ${ex}.`, `<b>Je me rappelle :</b> un ${ok}, ${D[ok]}.`, `<b>Je conclus :</b> ${q(m)} est un <b>${ok}</b>.`],
  }, Object.keys(D).map((t) => ({ t, ok: t === ok, why: `Ce n'est pas un ${t} : ${ex}.` })), () => 0.9999);
}
function sens(level, i, rng) {
  const [, m, ok, faux] = SENS[level][i];
  return choix({
    notion: id, level, stack: true, key: `13|sens|${m}`, instr: 'Que désigne ce mot composé ?', q: m, long: false, qPlain: `Sens de « ${m} »`, hint: 'Les éléments donnent des indices, mais le sens n\'est pas toujours leur simple addition.',
    solution: [`<b>Je lis le mot</b> ${q(m)}.`, '<b>J\'identifie ses éléments</b> et leur sens.', '<b>Je me méfie :</b> le sens du mot composé ne correspond pas toujours à la simple addition du sens de ses éléments.', `<b>Je conclus :</b> ${m} = ${ok}.`],
  }, [{ t: ok, ok: true }, ...sep(faux).map((t) => ({ t, why: 'Ce n\'est pas le sens de ce mot composé.' }))], rng);
}
const FAB = {
  construire: { poids: [4, 5, 5], n: (l) => PHRASES[l].length, make: construire },
  type: { poids: [3, 3, 3], n: (l) => TYPES[l].length, make: type },
  sens: { poids: [3, 3, 3], n: (l) => SENS[l].length, make: sens },
};
export const random = (level, rng) => tirer(FAB, level, rng);
export const all = () => tous(FAB);
export function model() {
  const p = 'Après l\'orage, un ___ multicolore apparaît au-dessus des montagnes.';
  return choix({
    notion: id, key: '13|model', instr: 'Avec quel élément « ciel » forme-t-il le mot composé attendu ?', q: `<span class="phrase">${gras(p)}</span>`, qPlain: sansMarque(p),
    solution: ['<b>Je lis la phrase :</b> après l\'orage, multicolore, au-dessus des montagnes. Je recherche un phénomène lumineux visible dans le ciel.', '<b>J\'associe les éléments :</b> arc + en + ciel.', '<b>Je respecte l\'orthographe :</b> j\'ajoute le mot de liaison « en » et les deux traits d\'union.', '<b>Je complète et je vérifie :</b> Après l\'orage, un <b>arc-en-ciel</b> multicolore apparaît au-dessus des montagnes.'],
  }, [{ t: 'porte' }, { t: 'arc', ok: true }, { t: 'rouge' }], () => 0.9999);
}
