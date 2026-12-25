// 12 — Je transforme les mots en changeant leur classe grammaticale. Phrases inventées (à valider).
import { gras, sansMarque, lire, sep, choix, saisie, tirer, tous, niveaux, q } from './common.js';

export const id = '12';

// niveau | phrase | mot de départ | classe de départ | classe demandée | réponse | erreurs = message
const PHRASES = niveaux(lire(`
1|Le ___ de la tortue amuse les enfants.|déplacer|verbe|nom|déplacement|déplacer=c'est le verbe de départ
1|Ce chien est très ___ avec les enfants.|douceur|nom|adjectif|doux|douceur=c'est le nom de départ
1|Le cheval galope ___ vers l'écurie.|rapide|adjectif|adverbe|rapidement|rapide=c'est l'adjectif de départ;rapidemment=il n'y a qu'un m
1|La ___ de Nina se lit sur son visage.|joyeux|adjectif|nom|joie|joyeuse=c'est encore un adjectif
1|J'aime ___ dans la grande piscine.|nage|nom|verbe|nager|nage=c'est le nom de départ;nagé=après « j'aime », on attend l'infinitif
1|Le ___ salue la foule après son spectacle.|danser|verbe|nom|danseur|danse=ce nom désigne l'action, pas la personne
1|Les marins affrontent une mer ___ .|danger|nom|adjectif|dangereuse|dangereux=« mer » est un nom féminin
1|Ce matin, il parle ___ à son petit frère.|calme|adjectif|adverbe|calmement|calme=c'est l'adjectif de départ
1|Après la course, un peu de ___ te fera du bien.|se reposer|verbe|nom|repos|reposer=c'est le verbe de départ
1|Il faut ___ la soupe avant de la servir.|goût|nom|verbe|goûter|goût=c'est le nom de départ
2|La ___ du film nous a surpris.|long|adjectif|nom|longueur|longue=c'est encore un adjectif
2|Les élèves sont ___ de leur affiche.|fierté|nom|adjectif|fiers|fier=il faut accorder avec « élèves »;fierté=c'est le nom de départ
2|La ___ des fraises commence au mois de mai.|cueillir|verbe|nom|cueillette|cueillir=c'est le verbe de départ
2|Elle a répondu ___ à toutes les questions.|sérieux|adjectif|adverbe|sérieusement|sérieusment=il faut partir du féminin : sérieuse + -ment
2|Le brouillard va ___ les recherches.|lent|adjectif|verbe|ralentir|lentement=c'est un adverbe
2|Ce geste courageux est vraiment ___ .|admiration|nom|adjectif|admirable|admirer=c'est un verbe
2|La ___ du trésor a rendu les pirates fous.|découvrir|verbe|nom|découverte|découvert=« la » annonce un nom féminin
2|Pour réussir, il faut ___ chaque jour.|travail|nom|verbe|travailler|travail=c'est le nom de départ
2|Tout le monde admire la ___ de ce chevalier.|brave|adjectif|nom|bravoure|bravement=c'est un adverbe
2|Cette histoire est ___ : personne ne la croit.|croire|verbe|adjectif|incroyable|croyable=il faut dire le contraire
3|L'___ de la reine a duré toute la matinée.|attendre|verbe|nom|attente|attendre=c'est le verbe de départ
3|Il a agi ___ : personne ne l'a remarqué.|discret|adjectif|adverbe|discrètement|discretement=il faut un accent grave
3|La ___ du monarque effraie ses sujets.|cruel|adjectif|nom|cruauté|cruellement=c'est un adverbe
3|Les nouvelles machines vont ___ le travail.|facile|adjectif|verbe|faciliter|facilement=c'est un adverbe
3|La ___ de ce problème demande du temps.|résoudre|verbe|nom|résolution|résoudre=c'est le verbe de départ
3|Ce sont des animaux ___ , qui sortent la nuit.|nuit|nom|adjectif|nocturnes|nocturne=il faut accorder avec « animaux »
3|Sa ___ d'esprit l'aide à garder son calme.|vif|adjectif|nom|vivacité|vive=c'est encore un adjectif
3|Ce vieux grimoire est devenu ___ : l'encre est effacée.|lire|verbe|adjectif|illisible|lisible=l'encre est effacée, on ne peut plus le lire
3|Le public applaudit ___ les acrobates.|chaleur|nom|adverbe|chaleureusement|chaleureux=c'est un adjectif
3|Le soleil va ___ la terre de ce champ.|sec|adjectif|verbe|sécher|sèche=c'est encore un adjectif
`));
// nom | verbe | adjectif | adverbe
const TABLE = lire(`
courage|encourager|courageux|courageusement
douceur|adoucir|doux|doucement
tristesse|attrister|triste|tristement
force|forcer|fort|fortement
lenteur|ralentir|lent|lentement
tendresse|attendrir|tendre|tendrement
froideur|refroidir|froid|froidement
largeur|élargir|large|largement
faiblesse|affaiblir|faible|faiblement
grandeur|agrandir|grand|grandement
richesse|enrichir|riche|richement
folie|affoler|fou|follement
solidité|consolider|solide|solidement
bruit|ébruiter|bruyant|bruyamment
peur|apeurer|peureux|peureusement
`);
const CL = ['nom', 'verbe', 'adjectif', 'adverbe'];
const PAR = { 1: [], 2: [], 3: [] };
for (const r of TABLE) for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) if (a !== b && r[a] && r[b]) PAR[[a, b].includes(1) ? (a === 3 || b === 3 ? 3 : 2) : a + b === 5 || a + b === 2 ? 1 : 3].push([r, a, b]);

function transformer(level, i) {
  const [, p, dep, c1, c2, ok, pieges] = PHRASES[level][i];
  return saisie({
    notion: id, level, key: `12|transformer|${level}|${i}`, instr: `Complète avec un mot de la famille de ${q(dep)} : il faut un ${c2}.`, q: `<span class="phrase">${gras(p)}<span class="liste">${dep} (${c1}) → <b>${c2}</b></span></span>`, qPlain: `${sansMarque(p)} (${dep} → ${c2})`,
    answer: ok, accepted: ok === 'goûter' ? [ok, 'gouter'] : [ok], traps: sep(pieges).map((f) => { const [a, b] = f.split('='); return { f: a, msg: `Pas tout à fait : ${b}.` }; }), fallback: `Il faut un ${c2} de la famille de ${q(dep)}, bien orthographié et accordé.`, hint: `Cherche un ${c2} de la même famille que ${q(dep)}.`,
    solution: [`<b>Je repère la classe demandée :</b> un ${c2}.`, `<b>Je recherche un mot de la même famille</b> que ${q(dep)}.`, `<b>Je transforme le mot :</b> ${dep} (${c1}) → <b>${ok}</b> (${c2}).`, `<b>Je complète et je vérifie</b> le sens, l'orthographe et les accords : ${gras(p.replace('___', `*${ok}*`))}`],
  });
}
function trouver(level, i, rng) {
  const [r, a, b] = PAR[level][i];
  return choix({
    notion: id, level, key: `12|trouver|${r[0]}|${a}|${b}`, instr: `Quel ${CL[b]} appartient à la même famille ?`, q: `${r[a]} <small>(${CL[a]})</small>`, long: false, qPlain: `${r[a]} (${CL[a]}) → ${CL[b]}`, hint: { nom: 'Un nom peut suivre un déterminant : le, la, un, une.', verbe: 'Un verbe peut se conjuguer.', adjectif: 'Un adjectif caractérise un nom.', adverbe: 'Un adverbe est invariable, il se termine souvent par -ment.' }[CL[b]],
    solution: [`<b>Je repère la classe demandée :</b> un ${CL[b]}.`, `<b>Je recherche des mots de la même famille :</b> ${r.filter(Boolean).join(', ')}.`, `<b>Je teste leur classe :</b> ${r.map((w, k) => (w ? `${w} (${CL[k]})` : '')).filter(Boolean).join(' ; ')}.`, `<b>Je conclus :</b> le ${CL[b]} est <b>${r[b]}</b>.`.replace('le adjectif', "l'adjectif").replace('le adverbe', "l'adverbe")],
  }, r.map((w, k) => ({ w, k })).filter((x) => x.w && x.k !== a).map((x) => ({ t: x.w, ok: x.k === b, why: `${q(x.w)} est un ${CL[x.k]}, pas un ${CL[b]}.` })), rng);
}
function classe(level, i, rng) {
  const mots = TABLE.flatMap((r) => r.map((w, k) => ({ w, k, r })).filter((x) => x.w)), m = mots[(i * 7 + level) % mots.length];
  return choix({
    notion: id, level, key: `12|classe|${m.w}`, instr: 'Quelle est la classe grammaticale de ce mot ?', q: m.w, long: false, qPlain: `Classe grammaticale de « ${m.w} »`, hint: 'Teste : le / la … ? Je … ? Très … ?',
    solution: [`<b>Je lis le mot</b> ${q(m.w)}.`, '<b>Je teste :</b> peut-on le conjuguer ? mettre un déterminant devant ? l\'accorder avec un nom ?', `<b>Je compare avec sa famille :</b> ${m.r.filter(Boolean).join(', ')}.`, `<b>Je conclus :</b> c'est un ${CL[m.k]}.`],
  }, CL.map((t, k) => ({ t, ok: k === m.k, why: `Dans cette famille, le mot qui est un ${t} est ${m.r[k] ? q(m.r[k]) : 'différent'}.` })), () => 0.9999);
}
const FAB = {
  transformer: { poids: [4, 5, 6], n: (l) => PHRASES[l].length, make: transformer },
  trouver: { poids: [4, 4, 4], n: (l) => PAR[l].length, make: trouver },
  classe: { poids: [2, 0, 0], n: () => 20, make: classe },
};
export const random = (level, rng) => tirer(FAB, level, rng);
export const all = () => tous(FAB);
export function model() {
  const p = 'La ___ du souverain se manifeste lorsqu\'il partage ses richesses avec les familles pauvres.';
  return choix({
    notion: id, key: '12|model', instr: 'Quel nom de la famille de « généreux » complète la phrase ?', q: `<span class="phrase">${gras(p)}</span>`, qPlain: sansMarque(p),
    solution: ['<b>Je repère la classe demandée :</b> « la » annonce un nom, qui désigne la qualité du souverain. Le mot de départ, <i>généreux</i>, est un adjectif.', '<b>Je recherche un mot de la même famille :</b> généreux, généreusement, générosité.', '<b>Je transforme le mot :</b> généreux (adjectif) → <b>générosité</b> (nom féminin).', '<b>Je complète et je vérifie :</b> La <b>générosité</b> du souverain se manifeste… Ce mot désigne une qualité : c\'est un nom abstrait.'],
  }, [{ t: 'généreuse' }, { t: 'générosité', ok: true }, { t: 'généreusement' }], () => 0.9999);
}
