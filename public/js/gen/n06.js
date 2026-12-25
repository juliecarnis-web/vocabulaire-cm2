// 06 — J'utilise le dictionnaire. Articles reconstitués, rédigés pour l'application (à valider).
import { gras, sansMarque, lire, sep, choix, saisie, tirer, tous, niveaux, q, shuffle, pick } from './common.js';
import { norm } from '../lib.js';

export const id = '06';
const cle = (w) => norm(w).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/[^a-z]/g, '');
export const alpha = (a, b) => (cle(a) < cle(b) ? -1 : cle(a) > cle(b) ? 1 : 0);

// Groupes de mots pour l'ordre alphabétique : de plus en plus de lettres communes au début.
const GROUPES = {
  1: lire('ancre;brume;chaise;domino;étoile;fusée;girafe;hibou|igloo;jardin;koala;lampe;mouton;nuage;orage;piano|quartier;rivière;soleil;tortue;usine;valise;wagon;zèbre|abeille;ballon;citron;dragon;fenêtre;guitare;lézard;moulin').flat().map(sep),
  2: lire('cabane;cerise;chemin;citron;cloche;colline;cuisine|marche;melon;minute;montre;musique;mystère|pirate;plume;poire;prune;puzzle;panier;pelle|sable;semaine;singe;soupe;sucre;stylo;statue|tapis;tempête;timbre;tonnerre;tuile;trésor|balance;berger;bijou;bouquet;brouette;bulle;blouse|fable;ferme;ficelle;flèche;forge;fromage;fumée').flat().map(sep),
  3: lire('carnet;carotte;carré;carton;casque;castor|parade;parapluie;parent;parfum;parole;partir|tranche;tranquille;transport;trappe;travail;traverser|montagne;montre;monument;moquette;morceau;mosaïque|grain;grammaire;grand;grange;grave;gravir|planche;planète;plante;plaque;plastique;plateau|compagnon;comparer;compas;compliquer;comprendre;compter|présent;président;presque;prestige;prêter;prévoir').flat().map(sep),
};
// niveau | mot dans la phrase | forme à rechercher | classe | erreurs fréquentes
const FORMES = niveaux(lire(`
1|voyageurs|voyageur|nom|voyage
1|maisons|maison|nom|
1|grandes|grand|adjectif|grande;grands
1|chantait|chanter|verbe|chant;chante
1|petites|petit|adjectif|petite;petits
1|marchons|marcher|verbe|marche
1|contentes|content|adjectif|contente
1|danseront|danser|verbe|danse
2|chevaux|cheval|nom|chevau
2|heureuses|heureux|adjectif|heureuse;heureu
2|bondissaient|bondir|verbe|bondire;bond
2|blanches|blanc|adjectif|blanche
2|travaux|travail|nom|travau;traval
2|finissent|finir|verbe|finire;fini
2|douces|doux|adjectif|douce;dou
2|rougissait|rougir|verbe|rouge;rougire
2|actives|actif|adjectif|active
2|genoux|genou|nom|genous
3|yeux|œil|nom|yeu
3|allaient|aller|verbe|allaier;alle
3|vieilles|vieux|adjectif|vieille;vieil
3|prirent|prendre|verbe|prire;prir
3|publiques|public|adjectif|publique
3|sèches|sec|adjectif|sèche
3|vécut|vivre|verbe|vécure
3|sachant|savoir|verbe|sacher
3|vitraux|vitrail|nom|vitral;vitrau
3|folles|fou|adjectif|folle
3|craignait|craindre|verbe|craigner
3|seraient|être|verbe|serer;serai
`));
const REGLE = { nom: 'le nom au singulier', adjectif: "l'adjectif au masculin singulier", verbe: "le verbe à l'infinitif" };
const ABR = lire(`n. m.|nom masculin
n. f.|nom féminin
v.|verbe
adj.|adjectif
adv.|adverbe
syn.|synonyme
contr.|contraire`);
// niveau | entrée | abréviation | définitions | phrase | n° de la bonne définition
const ARTICLES = niveaux(lire(`
2|plume|n. f.|Élément léger qui recouvre le corps des oiseaux.;Petite pièce de métal qui sert à écrire.;Catégorie de boxeurs légers.|Le vieil écrivain trempe sa *plume* dans l'encrier.|2
2|coque|n. f.|Enveloppe dure d'une noix ou d'un œuf.;Partie d'un bateau en contact avec l'eau.;Petit coquillage.|Le navire a heurté un rocher : sa *coque* est percée.|2
2|note|n. f.|Son musical.;Résultat donné à un devoir.;Court texte.|La pianiste a joué une fausse *note* au début du morceau.|1
2|ampoule|n. f.|Objet de verre qui produit de la lumière.;Petite poche de liquide sous la peau.;Petit tube de verre qui contient un médicament.|Après cette longue marche, j'ai une *ampoule* au talon.|2
2|pointe|n. f.|Bout piquant d'un objet.;Clou.;Chausson de danse à bout dur.|La danseuse attache le ruban de sa *pointe*.|3
2|bec|n. m.|Bouche dure des oiseaux.;Partie d'un récipient par où l'on verse.;Embout d'un instrument à vent.|Le thé coule par le *bec* de la théière.|2
2|dossier|n. m.|Partie d'un siège où l'on appuie le dos.;Ensemble de documents sur un même sujet.;Affaire à étudier.|Assieds-toi bien au fond et pose ton dos contre le *dossier*.|1
3|abattre|v.|Faire tomber.;Tuer un animal.;Ôter le courage, les forces.|Le bûcheron doit *abattre* ce chêne malade.|1
3|poste|n. m.|Emploi, travail.;Appareil de radio ou de télévision.;Lieu où se tient un soldat ou un policier.|Ma tante a obtenu un *poste* d'ingénieure.|1
3|éclat|n. m.|Morceau d'un objet brisé.;Lumière vive.;Bruit soudain.|Attention aux pieds nus, il reste un *éclat* de verre par terre !|1
3|charger|v.|Placer un poids sur.;Donner une mission à quelqu'un.;Attaquer en courant.|Le taureau baisse la tête, prêt à *charger*.|3
3|relever|v.|Remettre debout.;Noter une information.;Donner plus de goût.|Une pincée de poivre suffit à *relever* cette sauce.|3
3|aigu|adj.|Terminé en pointe.;Haut, en parlant d'un son.;Très vif, en parlant d'une douleur.|Le sifflet de l'arbitre produit un son *aigu*.|2
3|sauvage|adj.|Qui vit en liberté dans la nature.;Que personne n'habite ni ne cultive.;Qui fuit la compagnie.|La biche est un animal *sauvage*.|1
`));
const dico = (e, a, defs) => `<span class="dico"><span class="art"><span class="ent">${e}</span> <i>${a}</i><br>${defs.map((d, k) => `<b>${k + 1}.</b> ${d}`).join('<br>')}</span></span>`;

function ordre(level, i, rng) {
  const g = shuffle(rng, GROUPES[level][i]).slice(0, 4), tri = [...g].sort(alpha), prem = rng() < 0.5, ok = prem ? tri[0] : tri[3];
  let n = 0; while (tri.every((w) => cle(w)[n] === cle(tri[0])[n])) n++;
  return choix({
    notion: id, level, key: `06|ordre|${prem}|${tri}`, instr: `Dans le dictionnaire, quel mot vient en ${prem ? 'premier' : 'dernier'} ?`, q: '<span class="phrase">Range ces mots dans l\'ordre alphabétique.</span>', qPlain: `Mot qui vient en ${prem ? 'premier' : 'dernier'} : ${g.join(' – ')}`,
    hint: n ? `Les ${n > 1 ? `${n} premières lettres sont` : 'premières lettres sont'} les mêmes : compare la lettre suivante.` : 'Compare la première lettre de chaque mot.',
    solution: ['<b>Je compare</b> les premières lettres des mots.', n ? '<b>Si elles sont identiques,</b> je compare la lettre suivante, et ainsi de suite.' : '<b>Elles sont différentes :</b> je suis l\'ordre de l\'alphabet.', `<b>Je range les mots :</b> ${tri.join(' – ')}.`, `<b>Je conclus :</b> ${q(ok)} vient en ${prem ? 'premier' : 'dernier'}.`],
  }, g.map((t) => ({ t, ok: t === ok, why: `Dans l'ordre : ${tri.join(' – ')}.` })), rng);
}
function reperes(level, i, rng) {
  const L = [...GROUPES[level][i]].sort(alpha), n = L.length, a = 1 + Math.floor(rng() * (n - 4)), A = L[a], ok = L[a + 1], B = L[a + 2];
  const faux = shuffle(rng, L.filter((w) => ![A, B, ok].includes(w))).slice(0, 2);
  return choix({
    notion: id, level, key: `06|reperes|${A}|${B}|${faux.slice().sort()}`, instr: 'Quel mot se trouve sur cette page du dictionnaire ?',
    q: `<span class="phrase">Mots-repères : <b>${A}</b> – <b>${B}</b></span>`, qPlain: `Mot situé entre les mots-repères « ${A} » et « ${B} »`, hint: `Le mot vient après ${q(A)} et avant ${q(B)} dans l'ordre alphabétique.`,
    solution: ['<b>Je lis les mots-repères :</b> ce sont le premier et le dernier mot de la page.', `<b>Je cherche un mot</b> qui vient après ${q(A)} et avant ${q(B)}.`, `<b>Je range :</b> ${[A, ok, B].join(' – ')}.`, `<b>Je conclus :</b> ${q(ok)} est sur cette page.`],
  }, [{ t: ok, ok: true }, ...faux.map((t) => ({ t, why: alpha(t, A) < 0 ? `${q(t)} vient avant ${q(A)}.` : `${q(t)} vient après ${q(B)}.` }))], rng);
}
function forme(level, i) {
  const [, w, ok, cl, pieges] = FORMES[level][i];
  return saisie({
    notion: id, level, long: false, key: `06|forme|${w}`, instr: `Quel mot cherches-tu dans le dictionnaire pour trouver ${cl === 'adjectif' ? 'cet' : 'ce'} ${cl} ?`, q: w, qPlain: `Forme à rechercher pour « ${w} » (${cl})`, answer: ok, accepted: ok === 'œil' ? [ok, 'oeil'] : [ok],
    traps: sep(pieges).map((f) => ({ f, msg: `Ce n'est pas l'entrée du dictionnaire : on cherche ${REGLE[cl]}.` })), fallback: `On cherche ${REGLE[cl]}.`, hint: `On cherche ${REGLE[cl]}.`,
    solution: [`<b>Je repère la classe grammaticale :</b> ${q(w)} est un ${cl}.`, `<b>Je me rappelle la règle :</b> on cherche ${REGLE[cl]}.`, `<b>Je retrouve la forme de référence :</b> ${w} → <b>${ok}</b>.`, '<b>Je vérifie :</b> c\'est bien une entrée du dictionnaire.'],
  });
}
function abreviation(level, i, rng) {
  const [a, t] = ABR[i];
  return choix({
    notion: id, level, key: `06|abr|${a}`, instr: 'Que veut dire cette abréviation du dictionnaire ?', q: a, long: false, qPlain: `Abréviation « ${a} »`, hint: 'Lis les premières lettres de l\'abréviation.',
    solution: ['<b>Je lis l\'abréviation :</b> c\'est la forme raccourcie d\'un mot.', '<b>Je cherche le mot complet</b> qui commence par ces lettres.', `<b>Je trouve :</b> ${a} = ${t}.`, '<b>Je vérifie</b> dans la liste des abréviations, au début du dictionnaire.'],
  }, [{ t, ok: true }, ...shuffle(rng, ABR.filter((r) => r[0] !== a)).slice(0, 2).map((r) => ({ t: r[1], why: `${r[1]} s'écrit en abrégé ${q(r[0])}.` }))], rng);
}
function article(level, i, rng) {
  const [, e, a, defs, p, n] = ARTICLES[level][i], D = sep(defs), ok = Number(n) - 1;
  const ex = choix({
    notion: id, level, key: `06|article|${e}`, instr: 'Quelle définition convient au mot en gras ?', q: `<span class="phrase">${gras(p)}</span>${dico(e, a, D)}`, qPlain: `Définition de « ${e} » dans : ${sansMarque(p)}`, hint: 'Lis toutes les définitions, puis essaie chacune dans la phrase.',
    solution: [`<b>Je retrouve l'entrée :</b> ${e} (${a}).`, '<b>Je lis toutes les définitions</b> de l\'article.', `<b>Je compare avec la phrase :</b> ${gras(p)}`, `<b>Je choisis la définition ${n} :</b> ${D[ok]}`],
  }, D.map((t, k) => ({ t: `définition\u00a0${k + 1}`, ok: k === ok, why: `« ${t} » ne convient pas à la phrase.` })), () => 0.9999);
  return ex;
}
const FAB = {
  ordre: { poids: [3, 3, 3], n: (l) => GROUPES[l].length, make: ordre },
  reperes: { poids: [2, 3, 3], n: (l) => GROUPES[l].length, make: reperes },
  forme: { poids: [3, 3, 3], n: (l) => FORMES[l].length, make: forme },
  abreviation: { poids: [2, 0, 0], n: () => ABR.length, make: abreviation },
  article: { poids: [0, 3, 3], n: (l) => ARTICLES[l].length, make: article },
};
export const random = (level, rng) => tirer(FAB, level, rng);
export const all = () => tous(FAB);
export function model() {
  const p = 'Les scientifiques *relèvent* les températures chaque matin.', D = ['Remettre debout.', 'Noter, recueillir une information.', 'Donner davantage de goût.'];
  return choix({
    notion: id, key: '06|model', instr: 'Quelle définition convient au mot en gras ?', q: `<span class="phrase">${gras(p)}</span>${dico('relever', 'v.', D)}`, qPlain: sansMarque(p),
    solution: ['<b>Je retrouve la forme de référence :</b> relèvent → relever.', '<b>Je cherche le mot</b> grâce à l\'ordre alphabétique et aux mots-repères (relancer – remettre).', '<b>Je note les informations :</b> page 742, relever, verbe. <i>Le numéro de page dépend du dictionnaire utilisé.</i>', '<b>Je choisis la définition :</b> noter, recueillir une information.'],
  }, D.map((_, k) => ({ t: `définition\u00a0${k + 1}`, ok: k === 1 })), () => 0.9999);
}
