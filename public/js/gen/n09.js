// 09 — Je construis des mots avec des suffixes. Phrases inventées (à valider).
import { gras, sansMarque, lire, sep, choix, saisie, tirer, tous, niveaux, q } from './common.js';

export const id = '09';

// niveau | phrase | mot de départ | réponse | suffixe | 2 autres suffixes | classe attendue | indice grammatical
const PHRASES = niveaux(lire(`
1|Cette route de montagne est très ___ .|danger|dangereuse|-euse|-ment;-age|adjectif|le mot caractérise « route »
1|La tortue avance ___ vers la salade.|lente|lentement|-ment|-eur;-eux|adverbe|le mot précise comment elle avance
1|Le ___ salue le public à la fin du concert.|chant|chanteur|-eur|-able;-ment|nom|« le » annonce un nom de personne
1|Le ___ de la voiture a pris une heure.|laver|lavage|-age|-able;-eux|nom|« le » annonce un nom d'action
1|Mamie a une grande ___ : elle attend toujours sans se plaindre.|patient|patience|-ence|-ment;-able|nom|« une grande » annonce un nom
1|Il parle ___ pour ne pas réveiller le chat.|douce|doucement|-ment|-eur;-age|adverbe|le mot précise comment il parle
1|Mon oncle répare des dents : il est ___ .|dent|dentiste|-iste|-ment;-eux|nom|le mot désigne une personne
1|Ce pull ne rétrécit pas : il est ___ en machine.|laver|lavable|-able|-age;-ment|adjectif|le mot caractérise « pull »
1|Le chevalier est ___ : il n'a peur de rien.|courage|courageux|-eux|-ment;-iste|adjectif|le mot caractérise « chevalier »
1|Le petit chat, ou ___ , dort dans son panier.|chat|chaton|-on|-eux;-ment|nom|le mot désigne un petit animal
2|La ___ du château surprend les visiteurs.|beau|beauté|-té|-ment;-eux|nom|« la » annonce un nom de qualité
2|Son écriture est nette et bien ___ .|lire|lisible|-ible|-age;-eur|adjectif|le mot caractérise « écriture »
2|Le ___ des meubles nous a fatigués.|déplacer|déplacement|-ment|-eux;-ible|nom|« le » annonce un nom d'action
2|Cette recette est trop longue : il faut la ___ .|simple|simplifier|-ifier|-ité;-ment|verbe|après « il faut la », on attend un verbe à l'infinitif
2|La ___ de ce tissu est agréable sur la peau.|doux|douceur|-eur|-eux;-ment|nom|« la » annonce un nom de qualité
2|Les élèves écoutent ___ le conteur.|attentif|attentivement|-ment|-ion;-eux|adverbe|le mot précise comment ils écoutent
2|Grâce à sa baguette ___ , la fée ouvre la porte.|magie|magique|-ique|-ment;-eur|adjectif|le mot caractérise « baguette »
2|Une ___ attentive du ciel permet de repérer Vénus.|observer|observation|-ation|-able;-eux|nom|« une » annonce un nom d'action
2|Éprouver une grande ___ après un départ, c'est normal.|triste|tristesse|-esse|-ment;-eux|nom|« une grande » annonce un nom de sentiment
2|La ___ court autour du stade chaque matin.|sport|sportive|-ive|-ment;-able|nom|« la » annonce un nom de personne au féminin
3|Le maire veut ___ la vieille gare du village.|moderne|moderniser|-iser|-ité;-ment|verbe|après « veut », on attend un verbe à l'infinitif
3|La ___ de ce verre oblige à le porter avec précaution.|fragile|fragilité|-ité|-ment;-iser|nom|« la » annonce un nom de qualité
3|Il a répondu ___ à la question du juge.|franche|franchement|-ment|-ise;-ir|adverbe|le mot précise comment il a répondu
3|Le guerrier est ___ : il ne recule jamais.|valeur|valeureux|-eux|-iser;-ment|adjectif|le mot caractérise « guerrier »
3|L'___ de la salle a coûté cher à la mairie.|agrandir|agrandissement|-issement|-able;-eux|nom|« l' » annonce un nom d'action
3|La danseuse se déplace avec ___ .|élégant|élégance|-ance|-ment;-iser|nom|après « avec », on attend ici un nom de qualité
3|Cette erreur est ___ : je te pardonne.|excuser|excusable|-able|-ment;-eur|adjectif|le mot caractérise « erreur »
3|Il faut ___ les murs pour résister aux attaques.|fort|fortifier|-ifier|-esse;-ement|verbe|après « il faut », on attend un verbe à l'infinitif
3|La ___ de ce mur blesse les mains.|rugueux|rugosité|-ité|-ment;-iser|nom|« la » annonce un nom de qualité
3|L'___ explique les règles du jeu aux enfants.|animer|animatrice|-atrice|-ation;-able|nom|« l' » annonce un nom de personne
`));
// mot | classe | suffixe ; niveau
const CLASSES = niveaux(lire(`
1|joyeux|adjectif|-eux|joie
1|nettoyage|nom|-age|nettoyer
1|calmement|adverbe|-ment|calme
1|danseuse|nom|-euse|danser
1|mangeable|adjectif|-able|manger
1|rapidement|adverbe|-ment|rapide
1|jardinet|nom|-et|jardin
1|fleuriste|nom|-iste|fleur
2|richesse|nom|-esse|riche
2|purifier|verbe|-ifier|pur
2|changement|nom|-ment|changer
2|héroïque|adjectif|-ique|héros
2|poliment|adverbe|-ment|poli
2|préparation|nom|-ation|préparer
2|solidité|nom|-ité|solide
2|courageuse|adjectif|-euse|courage
3|terroriser|verbe|-iser|terreur
3|engourdissement|nom|-issement|engourdir
3|résolument|adverbe|-ment|résolu
3|persévérance|nom|-ance|persévérer
3|amplifier|verbe|-ifier|ample
3|audible|adjectif|-ible|audition
3|laideur|nom|-eur|laid
3|discrètement|adverbe|-ment|discret
`));
const INDICE = { nom: 'on peut mettre un déterminant devant : un, une, le, la', verbe: 'on peut le conjuguer', adjectif: 'il caractérise un nom et s\'accorde avec lui', adverbe: 'il est invariable et précise souvent comment se fait l\'action' };

function construire(level, i, rng) {
  const [, p, base, ok, suf, autres, cl, ind] = PHRASES[level][i], S = [suf, ...sep(autres)].sort();
  const com = {
    notion: id, level, key: `09|construire|${level}|${i}`, qPlain: `${sansMarque(p)} (${base} + ${S.join(' / ')})`, hint: `De quelle classe de mot as-tu besoin ? Indice : ${ind}.`,
    solution: ['<b>Je lis la phrase</b> pour comprendre le sens attendu.', `<b>J'observe les indices grammaticaux :</b> ${ind}. J'ai besoin d'un ${cl}.`, `<b>Je choisis le suffixe adapté :</b> <b>${suf}</b>.`, `<b>Je construis le mot :</b> ${base} → <b>${ok}</b>. ${gras(p.replace('___', `*${ok}*`))}`],
  };
  if (level === 1) return choix({ ...com, instr: `Quel suffixe ajouter à ${q(base)} pour compléter la phrase ?`, q: `<span class="phrase">${gras(p)}</span>` }, S.map((t) => ({ t, ok: t === suf, why: `Le suffixe ${q(t)} ne donne pas l'${cl === 'nom' ? 'e nom' : cl} attendu : ${ind}.`.replace("l'e nom", 'le nom') })), rng);
  return saisie({ ...com, instr: `Ajoute le bon suffixe à ${q(base)} et écris le mot obtenu.`, q: `<span class="phrase">${gras(p)}<span class="liste">Suffixes : <b>${S.join('</b> · <b>')}</b></span></span>`, answer: ok, accepted: [ok], traps: [{ f: base, msg: 'Il manque le suffixe.' }], fallback: `J'ai besoin d'un ${cl} : ${ind}. Suffixe à utiliser : ${q(suf)}. Modifie la fin du mot si nécessaire.` });
}
function classe(level, i, rng) {
  const [, m, cl, suf, base] = CLASSES[level][i];
  return choix({
    notion: id, level, key: `09|classe|${m}`, instr: 'Quelle est la classe grammaticale de ce mot formé avec un suffixe ?', q: m, long: false, qPlain: `Classe grammaticale de « ${m} »`, hint: 'Essaie : peut-on mettre un déterminant devant ? Peut-on le conjuguer ? S\'accorde-t-il ?',
    solution: [`<b>Je lis le mot</b> ${q(m)}, formé sur ${q(base)}.`, `<b>Je repère le suffixe :</b> <b>${suf}</b>.`, `<b>Je teste :</b> ${INDICE[cl]}.`, `<b>Je conclus :</b> ${q(m)} est un ${cl}.`],
  }, ['nom', 'verbe', 'adjectif', 'adverbe'].map((t) => ({ t, ok: t === cl, why: `Ce n'est pas un ${t} : ${INDICE[cl]}.` })), rng);
}
function base(level, i, rng) {
  const L = CLASSES[level], [, m, , suf, b] = L[i], faux = [L[(i + 1) % L.length], L[(i + 3) % L.length]].map((r) => r[4]);
  return choix({
    notion: id, level, key: `09|base|${m}`, instr: 'À partir de quel mot ce mot dérivé est-il construit ?', q: m, long: false, qPlain: `Radical de « ${m} »`, hint: 'Enlève le suffixe et cherche un mot qui a un lien de sens.',
    solution: [`<b>Je lis le mot</b> ${q(m)}.`, `<b>Je repère le suffixe :</b> <b>${suf}</b>.`, '<b>Je l\'enlève</b> et je cherche un mot qui a un lien de sens. Le radical peut s\'être transformé.', `<b>Je conclus :</b> ${b} → ${m}.`],
  }, [{ t: b, ok: true }, { t: suf, why: `${q(suf)} est le suffixe, pas le radical.` }, ...faux.map((t) => ({ t, why: `${q(t)} n'a pas de lien de sens avec ${q(m)}.` }))], rng);
}
const FAB = {
  construire: { poids: [5, 5, 5], n: (l) => PHRASES[l].length, make: construire },
  classe: { poids: [3, 3, 3], n: (l) => CLASSES[l].length, make: classe },
  base: { poids: [3, 2, 2], n: (l) => CLASSES[l].length, make: base },
};
export const random = (level, rng) => tirer(FAB, level, rng);
export const all = () => tous(FAB);
export function model() {
  const p = 'La princesse éprouve une grande ___ après son départ.';
  return choix({
    notion: id, key: '09|model', instr: 'Quel suffixe ajouter à « triste » pour compléter la phrase ?', q: `<span class="phrase">${gras(p)}</span>`, qPlain: sansMarque(p),
    solution: ['<b>Je lis la phrase :</b> elle parle du sentiment de la princesse.', '<b>J\'observe les indices grammaticaux :</b> « une grande » annonce un nom féminin.', '<b>Je choisis le suffixe adapté :</b> <b>-esse</b>.', '<b>Je construis le mot</b> en modifiant la fin du mot de départ : triste → <b>tristesse</b>. La princesse éprouve une grande <b>tristesse</b> après son départ.'],
  }, [{ t: '-eux' }, { t: '-esse', ok: true }, { t: '-ment' }], () => 0.9999);
}
