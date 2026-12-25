// 11 — J'adapte mon vocabulaire à la situation : les registres de langue. Phrases inventées (à valider).
import { gras, sansMarque, lire, sep, choix, tirer, tous, niveaux, q, shuffle } from './common.js';

export const id = '11';

// niveau | familier | courant | soutenu
const TRIOS = niveaux(lire(`
1|un bouquin|un livre|un ouvrage
1|une bagnole|une voiture|une automobile
1|bouffer|manger|se sustenter
1|une baraque|une maison|une demeure
1|moche|laid|disgracieux
1|se grouiller|se dépêcher|se hâter
1|la bouffe|la nourriture|les victuailles
1|la trouille|la peur|l'effroi
2|crevé|fatigué|exténué
2|piger|comprendre|appréhender
2|rigoler|rire|s'esclaffer
2|le boulot|le travail|le labeur
2|un copain|un ami|un compagnon
2|papoter|parler|converser
2|un toubib|un médecin|un praticien
3|marrant|drôle|cocasse
3|la flotte|l'eau|l'onde
3|râler|se plaindre|se lamenter
3|barjo|fou|insensé
3|filer|donner|octroyer
3|flemmard|paresseux|indolent
`));
const REG = ['familier', 'courant', 'soutenu'];

// niveau | situation et phrase à compléter | familier | courant | soutenu | registre attendu | indice
const SITUATIONS = niveaux(lire(`
1|Tom crie à son meilleur ami : « Allez, ___ , on va rater le bus ! »|grouille-toi|dépêchez-vous|hâtez-vous|familier|son meilleur ami, échange détendu
1|Une élève demande au directeur : « Pouvez-vous me prêter ce ___ , s'il vous plaît ? »|bouquin|livre|ouvrage ancien|courant|une élève s'adresse au directeur, situation habituelle
1|Dans un conte : « La reine regagna sa ___ et pria qu'on la laissât seule. »|baraque|maison|demeure|soutenu|un conte, une reine, « qu'on la laissât »
1|Dans la cour, Léo dit à son copain : « J'ai eu la ___ de ma vie ! »|trouille|peur bleue|frayeur|familier|deux copains dans la cour
1|Un guide explique aux visiteurs : « Autrefois, cette ___ abritait une famille de meuniers. »|baraque|maison|demeure princière|courant|un guide parle à des visiteurs
1|Dans un roman ancien : « Le comte jugea ce masque fort ___ . »|moche|laid|disgracieux|soutenu|un roman ancien, un comte, « fort »
1|Zoé envoie un message à sa sœur : « Viens ___ , j'ai fait des pâtes ! »|bouffer|vous restaurer|vous sustenter|familier|un message à sa sœur
1|Le médecin conseille à son patient : « Il faut ___ plus de légumes. »|bouffer|manger|vous sustenter de|courant|un médecin parle à son patient
2|Dans un discours officiel, la maire déclare : « Nous saluons le ___ de ces ouvriers. »|boulot|taf|labeur|soutenu|un discours officiel
2|Sami dit à son frère en rentrant du foot : « Je suis ___ ! »|crevé|exténué|harassé|familier|il parle à son frère
2|La maîtresse annonce : « Vous pouvez ___ doucement pendant la pause. »|papoter|parler|converser|courant|une maîtresse parle à sa classe
2|Dans un récit littéraire : « Les deux ambassadeurs se plurent à ___ jusqu'à l'aube. »|papoter|bavasser|converser|soutenu|un récit littéraire, des ambassadeurs
2|Au téléphone, Nina dit à sa copine : « T'inquiète, j'ai tout ___ ! »|pigé|saisi|appréhendé|familier|elle parle à sa copine, « t'inquiète »
2|Dans un mot aux parents, l'école écrit : « Les enfants doivent apporter des ___ de rechange. »|fringues|vêtements|atours|courant|un mot de l'école aux parents
2|Dans une légende : « Le prince, ___ , s'effondra au pied du chêne. »|crevé|nase|exténué|soutenu|une légende, un prince
2|Entre cousins : « Arrête, tu me fais trop ___ ! »|rigoler|m'esclaffer|me réjouir|familier|une discussion entre cousins
3|Dans une lettre au ministre : « Nous vous prions de bien vouloir nous ___ une aide. »|filer|refiler|octroyer|soutenu|une lettre à un ministre, « nous vous prions »
3|Le présentateur du journal annonce : « Les habitants ___ du bruit. »|râlent à cause|se plaignent|se lamentent au sujet|courant|un journal s'adresse à tout le monde
3|Mehdi dit à son pote : « Ce film est trop ___ ! »|marrant|cocasse|plaisant|familier|il parle à son pote
3|Dans un poème ancien : « La nymphe se mira dans l'___ claire. »|flotte|eau du robinet|onde|soutenu|un poème ancien, une nymphe
3|Sur une affiche de la piscine : « L'___ est à 28 degrés. »|flotte|eau|onde|courant|une affiche pour tous
3|Dans les vestiaires : « T'es ___ de courir pieds nus ! »|barjo|insensé|déraisonnable|familier|dans les vestiaires, « t'es »
3|Dans une fable : « L'___ cigale n'avait rien amassé. »|flemmarde|fainéante|indolente|soutenu|une fable, un texte littéraire
3|Au tribunal, le juge demande : « Avez-vous ___ la question ? »|pigé|compris|capté|courant|un juge parle à un témoin : ni familier, ni recherché
`));

const etapesS = (r, k) => [`<b>J'identifie la situation :</b> ${r[6]}.`, '<b>Je repère le sens attendu :</b> les mots proposés expriment la même idée.', `<b>Je choisis le registre adapté :</b> ${REG[k]}.`, `<b>Je complète et je vérifie :</b> ${gras(r[1].replace('___', `*${r[2 + k]}*`))} Registre <b>${REG[k]}</b>.`];

function situation(level, i, rng) {
  const r = SITUATIONS[level][i], k = REG.indexOf(r[5]);
  return choix({
    notion: id, level, key: `11|situation|${level}|${i}`, instr: 'Quel mot convient le mieux à la situation ?', q: `<span class="phrase">${gras(r[1])}</span>`, qPlain: sansMarque(r[1]), hint: 'Qui parle ? À qui ? Dans quelles circonstances ?', solution: etapesS(r, k),
  }, [2, 3, 4].map((j) => ({ t: r[j], ok: j === 2 + k, why: `${q(r[j])} ne convient pas à cette situation (${r[6]}) : on attend le registre ${REG[k]}.` })), rng);
}
function registreSit(level, i, rng) {
  const r = SITUATIONS[level][i], k = REG.indexOf(r[5]), p = r[1].replace('___', `*${r[2 + k]}*`);
  return choix({
    notion: id, level, key: `11|registre-sit|${level}|${i}`, instr: 'Quel est le registre de langue du mot en gras ?', q: `<span class="phrase">${gras(p)}</span>`, qPlain: `Registre : ${sansMarque(p)}`, hint: 'Observe la situation : qui parle, et à qui ?', solution: etapesS(r, k),
  }, REG.map((t) => ({ t, ok: t === r[5], why: `Observe la situation : ${r[6]}.` })), () => 0.9999);
}
const nu = (s) => s.replace(/^(une?|les?|la|l')\s*/, '');
const etapesT = (r, k) => ['<b>Je lis le mot</b> et je comprends son sens.', `<b>Je compare des mots de sens proche :</b> ${r.slice(1).map((w, j) => `${w} (${REG[j]})`).join(' ; ')}.`, `<b>Je choisis le registre demandé :</b> ${REG[k]}.`, `<b>Je vérifie :</b> le sens est le même, seul le registre change : <b>${r[1 + k]}</b>.`];
function registreMot(level, i, rng) {
  const L = TRIOS[level], r = L[Math.floor(i / 3)], k = i % 3;
  return choix({
    notion: id, level, key: `11|mot|${r[1]}|${k}`, instr: 'À quel registre de langue appartient ce mot ?', q: r[1 + k], long: false, qPlain: `Registre de « ${r[1 + k]} »`, hint: 'Dirais-tu ce mot à un ami, à tout le monde, ou le lirais-tu dans un conte ?', solution: etapesT(r, k),
  }, REG.map((t, j) => ({ t, ok: j === k, why: `Dans le registre ${t}, on dirait plutôt ${q(r[1 + j])}.` })), () => 0.9999);
}
function traduire(level, i, rng) {
  const L = TRIOS[level], r = L[Math.floor(i / 2)], [de, vers] = [[0, 1], [1, 2]][i % 2], autre = shuffle(rng, L.filter((x) => x !== r))[0], tiers = [0, 1, 2].find((x) => x !== de && x !== vers);
  return choix({
    notion: id, level, key: `11|traduire|${r[1]}|${de}`, instr: `Quel mot de même sens appartient au registre <b>${REG[vers]}</b> ?`, q: r[1 + de], long: false, qPlain: `« ${r[1 + de]} » → registre ${REG[vers]}`, hint: `Le mot doit avoir le même sens que ${q(r[1 + de])}.`, solution: etapesT(r, vers),
  }, [{ t: r[1 + vers], ok: true }, { t: r[1 + tiers], why: `${q(r[1 + tiers])} a le même sens, mais appartient au registre ${REG[tiers]}.` }, { t: autre[1 + vers], why: `${q(autre[1 + vers])} appartient bien au registre ${REG[vers]}, mais n'a pas le même sens.` }], rng);
}
const FAB = {
  situation: { poids: [4, 4, 4], n: (l) => SITUATIONS[l].length, make: situation },
  registreSit: { poids: [1, 1, 1], n: (l) => SITUATIONS[l].length, make: registreSit },
  registreMot: { poids: [3, 3, 3], n: (l) => TRIOS[l].length * 3, make: registreMot },
  traduire: { poids: [2, 3, 3], n: (l) => TRIOS[l].length * 2, make: traduire },
};
export const random = (level, rng) => tirer(FAB, level, rng);
export const all = () => tous(FAB);
export function model() {
  const p = 'Dans un conte, le narrateur raconte : « Après avoir traversé le désert, les voyageurs s\'arrêtèrent près d\'une oasis afin de ___ . »';
  return choix({
    notion: id, key: '11|model', instr: 'Quel mot convient le mieux à la situation ?', q: `<span class="phrase">${gras(p)}</span>`, qPlain: sansMarque(p),
    solution: ['<b>J\'identifie la situation :</b> un conte, un narrateur, « s\'arrêtèrent », « afin de ».', '<b>Je repère le sens attendu :</b> prendre un repas.', '<b>Je choisis le registre :</b> bouffer est familier, manger est courant, <b>se sustenter</b> est soutenu. Un récit littéraire demande un vocabulaire recherché.', '<b>Je complète et je vérifie :</b> … près d\'une oasis afin de <b>se sustenter</b>. Registre soutenu.'],
  }, [{ t: 'bouffer' }, { t: 'se sustenter', ok: true }, { t: 'manger' }], () => 0.9999);
}
