// 04 — Je reconnais les mots d'une même famille. Listes à valider.
import { lire, sep, choix, clic, tirer, tous, niveaux, q, liste, shuffle } from './common.js';

export const id = '04';

// niveau | mot de départ | mots de la famille | intrus par la forme | intrus par le sens | radical(s) | idée commune
const FAMILLES = niveaux(lire(`
1|dent|dentiste;dentier;dentaire;édenté|densité;détente|mâchoire;gencive|dent|les dents
1|lait|laitier;laitage;laiterie;allaiter|laiton;laideur|fromage;vache|lait|le lait
1|chat|chaton;chatière;chatte|château;chameau|félin;miauler|chat|le chat
1|poisson|poissonnier;poissonnerie;poissonneux|poison;boisson|truite;pêcheur|poisson|le poisson
1|sable|sablier;sableux;ensabler;sablonneux|sabre;sabot|plage;dune|sabl|le sable
1|plante|planter;plantation;replanter;planteur|planète;plaindre|arbre;feuille|plant|les plantes
1|colle|coller;décoller;collage;autocollant|collier;colline|ruban;fixer|coll|l'action de coller
1|froid|froideur;refroidir;froidement|froisser;fronde|glace;hiver|froid|le froid
1|dos|dossier;adosser;dossard|dose;doser|ventre;épaule|dos|le dos
1|peur|peureux;apeuré;peureusement|peuple;pleurer|crainte;effroi|peur|la peur
1|barbe|barbu;barbier;barbiche|barque;barrage|moustache;menton|barb|la barbe
2|mer|marin;maritime;amerrir;marée|merle;merci|océan;vague|mer, mar|la mer
2|sel|saler;salière;salaison;dessaler|selle;sale|poivre;sucre|sel, sal|le sel
2|main|manuel;manucure;manipuler|matin;maison|doigt;bras|main, man|la main
2|pied|pédale;pédestre;piéton;piétiner|pièce;pierre|jambe;chaussure|pied, péd, piét|le pied
2|bras|brassard;embrasser;avant-bras;brassée|brasier;brasserie|main;coude|bras|les bras
2|école|écolier;scolaire;scolarité|écologie;colle|élève;classe|écol, scol|l'école
2|faim|affamé;famine;affamer|fin;femme|appétit;manger|faim, fam|la faim
2|sang|sanguin;sanglant;saigner;ensanglanté|sangle;sanglier|veine;blessure|sang, saign|le sang
2|bois|boiserie;reboiser;déboisement|boisson;boiter|forêt;planche|bois|le bois
2|fou|folie;affoler;follement|foulard;fourche|insensé;bizarre|fou, fol|la folie
2|forêt|forestier;déforestation;reforestation|forer;forgeron|bois;arbre|forêt, forest|la forêt
3|eau|aquatique;aquarium;aqueduc|haut;aube|pluie;rivière|eau, aqu|l'eau
3|œil|oculaire;oculiste;œillère|œuf;oignon|regard;paupière|œil, ocul|les yeux
3|voix|vocal;vocalise;vocaliser|voie;voile|parole;cri|voix, voc|la voix
3|père|paternel;paternité;parrain|perle;repérer|papa;fils|père, pater, parr|le père
3|mère|maternel;maternité;marraine|merle;mérite|maman;fille|mère, mater, marr|la mère
3|frère|fraternel;fraterniser;fraternité;confrère|frein;frire|sœur;cousin|frère, frater|les frères
3|roi|royal;royaume;régner|roue;rosée|prince;couronne|roi, roy, règn|le roi
3|chien|canin;chenil;canidé|chiffon;chignon|aboyer;loup|chien, chen, can|le chien
3|cheval|cavalier;chevalier;cavalerie;chevauchée|cheville;chevelu|poulain;galop|cheval, caval|le cheval
3|loi|légal;légaliser;illégal;législation|loin;loisir|règle;juge|loi, lég|la loi
3|boire|buvable;buvette;imbuvable;buveur|boiter;boiserie|verre;soif|boi, buv|l'action de boire
3|corps|corporel;corpulent;corpulence|corde;corbeau|tête;muscle|corps, corp|le corps
`));

const forme = (m, w) => `${q(w)} ressemble à ${q(m)}, mais ces mots n'ont pas de lien de sens.`;
const sensP = (m, w) => `${q(w)} a un lien de sens avec ${q(m)}, mais il n'est pas construit sur le même radical.`;
const etapes = ([, m, , , , rad, idee], bons, intrus) => [
  `<b>Je lis et je comprends</b> le sens de ${q(m)}.`,
  `<b>J'observe la morphologie :</b> je cherche le radical ${sep(rad.replace(/,/g, ';')).map((r) => `<b>${r}-</b>`).join(' ou ')}.`,
  `<b>Je vérifie le lien de sens :</b> ${liste(bons)} ont un lien avec ${idee}.`,
  `<b>Je sélectionne :</b> j'écarte ${liste(intrus.map(q))}.`,
];
const tousIntrus = (r) => [...sep(r[3]).map((w) => ({ w, why: forme(r[1], w) })), ...sep(r[4]).map((w) => ({ w, why: sensP(r[1], w) }))];

function cliquer(level, i, rng) {
  const r = FAMILLES[level][i], bons = shuffle(rng, sep(r[2])).slice(0, 3), F = shuffle(rng, tousIntrus(r).slice(0, 2)), S = shuffle(rng, tousIntrus(r).slice(2));
  const faux = level === 1 ? [F[0], S[0]] : [F[0], S[0], shuffle(rng, [F[1], S[1]])[0]];
  const words = shuffle(rng, [...bons.map((w) => ({ w, ok: true })), ...faux]);
  return clic({
    notion: id, level, label: `de la famille de ${q(r[1])}`, key: `04|clic|${r[1]}|${bons.slice().sort()}|${faux.map((x) => x.w).sort()}`,
    instr: `Clique sur les mots de la famille de ${q(r[1])} (il y en a 3).`, qPlain: `Famille de « ${r[1]} » : ${words.map((x) => x.w).join(' – ')}`,
    hint: 'Cherche un radical commun ET un lien de sens.', solution: etapes(r, bons, faux.map((x) => x.w)),
  }, words);
}
function intrus(level, i, rng) {
  const r = FAMILLES[level][i], bons = shuffle(rng, sep(r[2])).slice(0, 3), x = shuffle(rng, tousIntrus(r))[0];
  return choix({
    notion: id, level, key: `04|intrus|${r[1]}|${x.w}`, instr: `Quel mot n'est pas de la famille de ${q(r[1])} ?`,
    q: r[1], long: false, qPlain: `Intrus dans la famille de « ${r[1]} » : ${[...bons, x.w].sort().join(' – ')}`, hint: 'Un mot peut ressembler au mot de départ, ou avoir un sens proche, sans être de sa famille.',
    solution: etapes(r, bons, [x.w]),
  }, [{ t: x.w, ok: true }, ...bons.map((t) => ({ t, why: `${q(t)} est bien de la famille de ${q(r[1])}.` }))], rng);
}
function trouver(level, i, rng) {
  const r = FAMILLES[level][i], ok = shuffle(rng, sep(r[2]))[0], faux = shuffle(rng, tousIntrus(r)).slice(0, level === 1 ? 2 : 3);
  return choix({
    notion: id, level, key: `04|trouver|${r[1]}|${ok}`, instr: `Quel mot est de la même famille que ${q(r[1])} ?`,
    q: r[1], long: false, qPlain: `Mot de la famille de « ${r[1]} »`, hint: 'Vérifie le radical, puis le lien de sens.', solution: etapes(r, [ok], faux.map((x) => x.w)).map((s, k) => (k === 2 ? `<b>Je vérifie le lien de sens :</b> ${ok} a un lien avec ${r[6]}.` : s)),
  }, [{ t: ok, ok: true }, ...faux.map((x) => ({ t: x.w, why: x.why }))], rng);
}
const FAB = {
  cliquer: { poids: [4, 4, 4], n: (l) => FAMILLES[l].length, make: cliquer },
  intrus: { poids: [3, 3, 3], n: (l) => FAMILLES[l].length, make: intrus },
  trouver: { poids: [3, 3, 3], n: (l) => FAMILLES[l].length, make: trouver },
};
export const random = (level, rng) => tirer(FAB, level, rng);
export const all = () => tous(FAB);
export function model() {
  const W = ['visible', 'vision', 'revoir', 'vitrine', 'observer'], ok = ['visible', 'vision', 'revoir'];
  return clic({
    notion: id, key: '04|model', label: 'de la famille de « voir »', instr: 'Quels mots appartiennent à la famille de « voir » ?', qPlain: W.join(' – '),
    solution: ['<b>Je lis et je comprends :</b> voir, c\'est percevoir avec les yeux.', '<b>J\'observe la morphologie :</b> <i>visible, vision, revoir</i> sont construits sur le radical <b>voi-</b> ou <b>vis-</b>.', '<b>Je vérifie le lien de sens :</b> visible = que l\'on peut voir ; vision = faculté de voir ; revoir = voir de nouveau.', '<b>Je sélectionne et j\'écarte les intrus :</b> <i>vitrine</i> ressemble, mais a une autre origine ; <i>observer</i> a un lien de sens, mais c\'est une autre famille.'],
  }, W.map((w) => ({ w, ok: ok.includes(w) })));
}
