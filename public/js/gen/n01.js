// 01 — Je regroupe les mots par catégories. Les listes de mots sont à valider.
import { lire, sep, choix, saisie, clic, tirer, tous, niveaux, q, liste, pick, shuffle } from './common.js';

export const id = '01';

// clé | nom de la catégorie (pluriel) | « un … est une sorte de … » | mots de la catégorie | mots du même thème qui n'en font PAS partie | catégories voisines | classe
const CATS = Object.fromEntries(lire(`
arbres|arbres|une sorte d'arbre|chêne;bouleau;hêtre;érable;sapin;platane|racine;feuille;bûcheron;écorce|fleurs|nom
fleurs|fleurs|une sorte de fleur|rose;tulipe;marguerite;coquelicot;violette;jonquille|pétale;vase;bouquet;parfum|arbres|nom
outils|outils|une sorte d'outil|marteau;scie;tournevis;pince;perceuse;rabot|clou;atelier;menuisier;planche|cuisine;musique|nom
cuisine|ustensiles de cuisine|une sorte d'ustensile de cuisine|louche;passoire;casserole;spatule;écumoire;poêle|recette;cuisinier;farine;tablier|outils|nom
musique|instruments de musique|une sorte d'instrument de musique|violon;flûte;guitare;trompette;tambour;piano|musicien;concert;chanson;partition|outils|nom
oiseaux|oiseaux|une sorte d'oiseau|merle;hirondelle;mésange;aigle;héron;hibou|nid;plume;bec;cage|mammiferes;insectes|nom
mammiferes|mammifères|une sorte de mammifère|loup;renard;sanglier;écureuil;cerf;dauphin|griffe;fourrure;chasseur;tanière|oiseaux;poissons|nom
insectes|insectes|une sorte d'insecte|abeille;fourmi;coccinelle;moustique;papillon;sauterelle|ruche;miel;piqûre;essaim|oiseaux|nom
poissons|poissons|une sorte de poisson|truite;saumon;sardine;requin;thon;carpe|filet;pêcheur;aquarium;hameçon|mammiferes|nom
os|os|une sorte d'os|fémur;tibia;humérus;radius;crâne;vertèbre|fracture;plâtre;radiographie;béquille|organes|nom
organes|organes|une sorte d'organe|cœur;poumon;foie;estomac;rein;intestin|digestion;respiration;médecin;battement|os|nom
metiers|métiers|un métier|boulanger;architecte;vétérinaire;infirmier;pompier;journaliste|salaire;uniforme;bureau;atelier|famille|nom
famille|membres de la famille|un membre de la famille|tante;cousin;neveu;grand-père;sœur;oncle|mariage;naissance;album;maison|metiers|nom
polygones|polygones|une sorte de polygone|triangle;rectangle;losange;carré;trapèze;hexagone|règle;équerre;périmètre;compas|solides|nom
solides|solides|une sorte de solide|cube;pyramide;cylindre;cône;boule;pavé droit|volume;arête;patron;maquette|polygones|nom
emotions|émotions|une sorte d'émotion|joie;colère;tristesse;peur;surprise;honte|larme;sourire;frisson;cri|qualites|nom
qualites|qualités morales|une sorte de qualité morale|générosité;honnêteté;loyauté;patience;franchise;modestie|récompense;ami;conseil;promesse|emotions|nom
fruits|fruits|une sorte de fruit|fraise;cerise;poire;abricot;framboise;prune|verger;confiture;noyau;panier|legumes|nom
legumes|légumes|une sorte de légume|carotte;poireau;navet;épinard;radis;chou|potager;soupe;jardinier;arrosoir|fruits|nom
vetements|vêtements|une sorte de vêtement|manteau;pantalon;chemise;jupe;pull;gilet|armoire;bouton;tissu;couture|chaussures|nom
chaussures|chaussures|une sorte de chaussure|botte;sandale;basket;mocassin;escarpin;pantoufle|lacet;semelle;cirage;pied|vetements|nom
transports|moyens de transport|une sorte de moyen de transport|train;avion;bateau;autobus;tramway;métro|gare;billet;voyageur;quai|outils|nom
reliefs|formes de relief|une forme de relief|montagne;vallée;plaine;plateau;colline;falaise|randonneur;sentier;altitude;refuge|meteo|nom
meteo|phénomènes météorologiques|un phénomène météorologique|orage;tempête;grêle;brouillard;averse;tornade|parapluie;thermomètre;parasol;imperméable|reliefs|nom
textes|genres de textes|un genre de texte|conte;fable;légende;poème;roman;fait divers|auteur;page;librairie;lecteur|musique|nom
parler|manières de parler|une manière de parler|murmurer;hurler;chuchoter;crier;bredouiller;susurrer|écouter;entendre;lire;se taire|deplacer|verbe
deplacer|manières de se déplacer|une manière de se déplacer|courir;ramper;trottiner;galoper;grimper;nager|s'asseoir;dormir;attendre;s'arrêter|parler;manger|verbe
manger|manières de manger|une manière de manger|grignoter;dévorer;croquer;déguster;picorer;engloutir|cuisiner;servir;éplucher;commander|deplacer|verbe
bon|qualités|une qualité|honnête;généreux;loyal;courageux;patient;aimable|célèbre;riche;âgé;brun|mauvais|adjectif
mauvais|défauts|un défaut|avare;arrogant;cruel;égoïste;hypocrite;paresseux|pauvre;malade;inconnu;fatigué|bon|adjectif
physique|caractéristiques physiques|une caractéristique physique|musclé;blond;barbu;chauve;mince;trapu|timide;joyeux;poli;savant|bon;mauvais|adjectif
`).map(([k, nom, sorte, mots, theme, pres, classe]) => [k, { k, nom, sorte, mots: sep(mots), theme: sep(theme), pres: sep(pres), classe }]));
const KEYS = Object.keys(CATS), NOMS = KEYS.filter((k) => CATS[k].classe === 'nom');
// Catégories qui en contiennent une autre ou s'en approchent trop pour servir de « mauvaise réponse » à côté d'elle.
const AMBIGUS = [['emotions', 'qualites'], ['bon', 'qualites']];
const proche = (a, b) => AMBIGUS.some((p) => p.includes(a) && p.includes(b));
const memeClasse = (k) => KEYS.filter((x) => x !== k && CATS[x].classe === CATS[k].classe && !proche(k, x));
/** Catégories éloignées d'abord, puis voisines s'il en manque (verbes et adjectifs : peu de catégories). */
const loin = (k, rng, n) => { const l = memeClasse(k), v = CATS[k].pres; return [...shuffle(rng, l.filter((x) => !v.includes(x))), ...shuffle(rng, l.filter((x) => v.includes(x)))].slice(0, n); };
const maj = (s) => s[0].toUpperCase() + s.slice(1);

// du plus général au plus précis
const CHAINES = lire(`
végétal|arbre|chêne|
végétal|fleur|tulipe|
animal|oiseau|merle|
animal|insecte|abeille|
animal|poisson|truite|
animal|reptile|lézard|
animal|mammifère|dauphin|
aliment|fruit|cerise|
aliment|légume|carotte|
aliment|fromage|camembert|
objet|outil|marteau|
objet|instrument de musique|violon|
objet|meuble|armoire|
véhicule|bateau|voilier|
vêtement|manteau|anorak|
bâtiment|habitation|chalet|
personne|artiste|sculpteur|
sport|sport collectif|handball|
`).map((r) => r.slice(0, 3));

const etapes = (c, bons) => [
  '<b>Je lis les mots</b> et je comprends le sens de chacun.',
  `<b>Je repère leurs points communs :</b> ${liste(bons)} ont des caractéristiques communes.`,
  `<b>Je regroupe et je nomme :</b> ce sont des <b>${c.nom}</b>.`,
  c.classe === 'nom' ? `<b>Je vérifie :</b> ${q(bons[0])} → c'est ${c.sorte}.` : `<b>Je vérifie :</b> ${q(bons[0])} exprime bien ${c.sorte}.`,
];

function nommer(level, i, rng) {
  const c = CATS[KEYS[i]], w = shuffle(rng, c.mots).slice(0, level === 1 ? 4 : 3);
  const faux = [...new Set([...(level > 1 ? c.pres.filter((x) => CATS[x].classe === c.classe && !proche(c.k, x)) : []), ...loin(c.k, rng, 3)])].slice(0, level === 1 ? 2 : 3);
  return choix({
    notion: id, level, stack: true, key: `01|nommer|${c.k}|${w.slice().sort()}`, instr: 'Quel nom donnes-tu à cette catégorie ?',
    q: `<span class="phrase">${w.join(' – ')}</span>`, qPlain: `Catégorie : ${w.join(' – ')}`,
    hint: `Cherche ce qu'ont en commun ${q(w[0])} et ${q(w[1])}.`, solution: etapes(c, w),
  }, [{ t: maj(c.nom), ok: true }, ...faux.map((k) => ({ t: maj(CATS[k].nom), why: `${q(w[0])} n'est pas ${CATS[k].sorte}.` }))], rng);
}
function cliquer(level, i, rng) {
  const c = CATS[KEYS[i]];
  const near = c.pres.filter((x) => CATS[x].classe === c.classe && !proche(c.k, x));
  const autre = CATS[level === 1 || !near.length ? loin(c.k, rng, 1)[0] : pick(rng, near)];
  const bons = shuffle(rng, c.mots).slice(0, level === 1 ? 3 : 4);
  const pas = (w) => (c.classe === 'nom' ? `Vérifie : peut-on dire que c'est ${c.sorte} ?` : `Ce mot n'exprime pas ${c.sorte}.`);
  const faux = shuffle(rng, autre.mots.filter((w) => !c.mots.includes(w))).slice(0, level === 3 ? 2 : 3).map((w) => ({ w, why: c.classe === 'nom' ? `C'est ${autre.sorte}.` : `Il exprime ${autre.sorte}.` }));
  if (level === 3) faux.push(...shuffle(rng, c.theme).slice(0, 2).map((w) => ({ w, why: `Le mot va avec le même thème, mais un thème n'est pas une catégorie.` })));
  const words = shuffle(rng, [...bons.map((w) => ({ w, ok: true })), ...faux]);
  return clic({
    notion: id, level, label: c.classe === 'nom' ? c.sorte : `${c.sorte}`, key: `01|clic|${c.k}|${bons.slice().sort()}|${faux.map((x) => x.w).sort()}`,
    instr: `Clique sur les mots de la catégorie ${q(c.nom)} (il y en a ${bons.length}).`,
    qPlain: `${maj(c.nom)} : ${words.map((x) => x.w).join(' – ')}`, hint: pas(), solution: etapes(c, bons),
  }, words);
}
function intrus(level, i, rng) {
  const c = CATS[KEYS[i]], bons = shuffle(rng, c.mots).slice(0, 3);
  const near = c.pres.filter((x) => CATS[x].classe === c.classe && !proche(c.k, x));
  let w, why;
  if (level === 1 || (level === 2 && !near.length)) { const a = CATS[loin(c.k, rng, 1)[0]]; w = pick(rng, a.mots); why = `c'est ${a.sorte}`; }
  else if (level === 2) { const a = CATS[pick(rng, near)]; w = pick(rng, a.mots); why = `c'est ${a.sorte}`; }
  else { w = pick(rng, c.theme); why = 'il a un lien avec le même thème, mais un thème n\'est pas une catégorie'; }
  return choix({
    notion: id, level, key: `01|intrus|${c.k}|${bons.slice().sort()}|${w}`, instr: 'Quel mot est l\'intrus ?',
    q: `<span class="phrase">Trois de ces mots appartiennent à la même catégorie.</span>`, qPlain: `Intrus : ${[...bons, w].sort().join(' – ')}`,
    hint: 'Cherche le nom de la catégorie qui convient à trois mots.',
    solution: [...etapes(c, bons).slice(0, 3), `<b>Je vérifie :</b> ${q(w)} est l'intrus : ${why}.`],
  }, [{ t: w, ok: true }, ...bons.map((t) => ({ t, why: `${q(t)} fait partie des ${c.nom}, comme deux autres mots.` }))], rng);
}
function ordre(level, i, rng) {
  const [a, b, c] = CHAINES[i], s = (x) => x.join(' → ');
  return choix({
    notion: id, level, stack: true, key: `01|ordre|${i}`, instr: 'Range du plus générique au plus spécifique.',
    q: `<span class="phrase">${shuffle(rng, [a, b, c]).join(' – ')}</span>`, qPlain: `Du plus générique au plus spécifique : ${[a, b, c].sort().join(' – ')}`,
    hint: 'La plus grande boîte contient toutes les autres.',
    solution: ['<b>Je lis les mots</b> et je comprends le sens de chacun.', `<b>Je compare :</b> ${q(c)} est une sorte de ${q(b)}.`, `<b>Je continue :</b> ${q(b)} est une sorte de ${q(a)}.`, `<b>Je range :</b> ${s([a, b, c])}.`],
    viz: [{ t: 'html', html: `<figure class="boites"><div>${a.toUpperCase()}<div>${b.toUpperCase()}<div>${c.toUpperCase()}</div></div></div></figure>` }],
  }, [{ t: s([a, b, c]), ok: true }, { t: s([c, b, a]), why: 'C\'est l\'ordre inverse : tu es parti du mot le plus spécifique.' }, { t: s([b, a, c]), why: `${q(a)} est plus générique que ${q(b)}.` }, { t: s([a, c, b]), why: `${q(b)} est plus générique que ${q(c)}.` }], rng);
}
function hyper(level, i, rng) {
  const [a, b, c] = CHAINES[i % CHAINES.length], up = i >= CHAINES.length;
  // Un vêtement ou un véhicule est aussi un objet, un fruit est aussi un végétal : ces réponses justes sont écartées.
  const EVITE = { aliment: ['végétal', 'animal'], végétal: ['aliment'], animal: ['personne', 'aliment'], personne: ['animal'] };
  const faux = up ? shuffle(rng, ['animal', 'végétal', 'personne', 'sport', 'bâtiment'].filter((x) => x !== a && !(EVITE[a] || []).includes(x))).slice(0, 2)
    : shuffle(rng, CHAINES.filter((r) => r[0] !== a)).slice(0, 2).map((r) => r[2]);
  const ok = up ? a : c;
  return choix({
    notion: id, level, key: `01|hyper|${i}`, instr: 'Complète la phrase.',
    q: `<span class="phrase">${q(b)} est un ${up ? '<b>hyponyme</b>' : '<b>hyperonyme</b>'} de…</span>`, qPlain: `« ${b} » est un ${up ? 'hyponyme' : 'hyperonyme'} de…`,
    hint: 'Hyperonyme = mot générique. Hyponyme = mot spécifique.',
    solution: ['<b>Je lis les mots</b> et je comprends le sens de chacun.', '<b>Je me rappelle :</b> le mot générique est l\'hyperonyme, le mot spécifique est l\'hyponyme.', `<b>Je compare :</b> ${q(c)} est une sorte de ${q(b)}, et ${q(b)} est une sorte de ${q(a)}.`, `<b>Je conclus :</b> ${q(b)} est un ${up ? 'hyponyme' : 'hyperonyme'} de ${q(ok)}.`],
  }, [{ t: ok, ok: true }, { t: up ? c : a, why: up ? `C'est l'inverse : ${q(b)} est plus générique que ${q(c)}.` : `C'est l'inverse : ${q(b)} est plus spécifique que ${q(a)}.` }, ...faux.map((t) => ({ t, why: 'Ce mot appartient à une autre catégorie.' }))], rng);
}

const FAB = {
  nommer: { poids: [3, 2, 0], n: () => KEYS.length, make: nommer },
  cliquer: { poids: [4, 4, 4], n: () => KEYS.length, make: cliquer },
  intrus: { poids: [3, 3, 2], n: () => KEYS.length, make: intrus },
  ordre: { poids: [0, 1, 2], n: () => CHAINES.length, make: ordre },
  hyper: { poids: [0, 0, 2], n: () => CHAINES.length * 2, make: hyper },
};
export const random = (level, rng) => tirer(FAB, level, rng);
export const all = () => tous(FAB);
export { CATS };
export function model() {
  const W = ['fémur', 'rectangle', 'tibia', 'triangle', 'humérus', 'carré'];
  const os = ['fémur', 'tibia', 'humérus'];
  return clic({
    notion: id, key: '01|model', label: 'une sorte d\'os', instr: 'Quels mots appartiennent à la catégorie « os » ?', qPlain: W.join(' – '),
    solution: ['<b>Je lis les mots</b> et je comprends le sens de chacun.', '<b>Je repère les points communs :</b> fémur, tibia, humérus sont des parties du squelette ; rectangle, triangle, carré sont des figures géométriques formées de segments.', '<b>Je regroupe et je nomme :</b> <b>os</b> : fémur, tibia, humérus ; <b>polygones</b> : rectangle, triangle, carré.', '<b>Je vérifie :</b> un fémur est un os ; un rectangle est un polygone.'],
  }, W.map((w) => ({ w, ok: os.includes(w) })));
}
