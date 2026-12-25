// 08 — Je construis des mots avec des préfixes. Phrases inventées (à valider).
import { gras, sansMarque, lire, sep, choix, saisie, tirer, tous, niveaux, q } from './common.js';

export const id = '08';

// niveau | phrase (___ = mot à construire) | base | réponse | préfixe | 2 autres préfixes proposés | sens du préfixe
const PHRASES = niveaux(lire(`
1|Le jardinier a mal attaché la corde : elle s'est ___ .|nouée|dénouée|dé-|re-;pré-|action inverse
1|J'ai tant aimé ce livre que je vais le ___ une deuxième fois.|lire|relire|re-|dé-;in-|de nouveau
1|Voler le goûter des petits, c'est vraiment ___ !|juste|injuste|in-|re-;sur-|contraire
1|J'ai trop chaud : je vais ___ mon gilet.|boutonner|déboutonner|dé-|re-;pré-|action inverse
1|La tour de cubes est tombée, Lisa va la ___ .|construire|reconstruire|re-|dé-;in-|de nouveau
1|Ce trésor est ___ : personne n'a jamais pu le voir.|visible|invisible|in-|re-;pré-|contraire
1|Avant de partir, il faut ___ la tente et la ranger dans son sac.|monter|démonter|dé-|re-;sur-|action inverse
1|Le ballon est dégonflé : prends la pompe pour le ___ .|gonfler|regonfler|re-|in-;dé-|de nouveau
1|Dans cette grotte, l'écho est étrange et la voix semble ___ .|connue|inconnue|in-|re-;dé-|contraire
1|Avant de laver la vitre, il faut ___ l'affiche.|coller|décoller|dé-|re-;in-|action inverse
2|Ce puzzle de mille pièces est ___ à finir en dix minutes.|possible|impossible|im-|in-;il-|contraire
2|Mets le four à chauffer à l'avance : il faut le ___ .|chauffer|préchauffer|pré-|sur-;dé-|avant
2|Son écriture est si mauvaise que sa lettre est ___ .|lisible|illisible|il-|in-;ir-|contraire
2|Le client n'aime pas son repas : il est très ___ .|content|mécontent|mé-|in-;dé-|idée négative
2|Le pouls du malade est ___ : tantôt rapide, tantôt lent.|régulier|irrégulier|ir-|in-;il-|contraire
2|L'enfant n'écoute pas ses parents : il ose ___ .|obéir|désobéir|dés-|re-;in-|contraire
2|Attendre calmement ? Impossible, Léo est trop ___ !|patient|impatient|im-|in-;il-|contraire
2|Ne mets pas trop de sacs sur l'âne, tu vas le ___ .|charger|surcharger|sur-|re-;pré-|excès
2|Grâce aux nuages noirs, le marin a pu ___ la tempête avant son arrivée.|voir|prévoir|pré-|re-;sur-|avant
2|Le maître demande à Inès de ___ ses lacets avant d'enlever ses bottes.|attacher|détacher|dé-|re-;pré-|action inverse
3|Rouler sans casque à moto est ___ : la loi l'interdit.|légal|illégal|il-|in-;ir-|contraire
3|Dans cette colocation, trois étudiants doivent ___ dans le même logement.|habiter|cohabiter|co-|re-;contre-|ensemble
3|Il dit toujours l'inverse de ce que je dis : il aime me ___ .|dire|contredire|contre-|re-;pré-|opposition
3|Une dent qui pousse sur le front ? C'est tout à fait ___ !|normal|anormal|a-|dé-;in-|absence, contraire
3|Ce champion est meilleur qu'on ne le croit : il ne faut pas le ___ .|estimer|sous-estimer|sous-|sur-;pré-|insuffisance
3|Cet avion va plus vite que le son : il est ___ .|sonique|supersonique|super-|sous-;in-|au-dessus
3|Sans casque ni lumière la nuit, ce cycliste est ___ .|responsable|irresponsable|ir-|in-;il-|contraire
3|Les deux équipes décident de ___ pour nettoyer la plage.|opérer|coopérer|co-|dé-;sur-|ensemble
3|Pour voir la ville d'en haut, l'hélicoptère va la ___ .|voler|survoler|sur-|sous-;co-|au-dessus
3|Les deux frères se disputent : ils sont en ___ sur les règles du jeu.|accord|désaccord|dés-|re-;co-|contraire
`));

// Sens d'un mot dérivé : niveau | mot | sens | faux sens
const SENS = niveaux(lire(`
1|revoir|voir de nouveau|voir avant;ne plus voir
1|défaire|faire l'action inverse|faire de nouveau;faire trop
1|injuste|qui n'est pas juste|qui est très juste;qui redevient juste
1|repeindre|peindre de nouveau|enlever la peinture;peindre avant les autres
1|déplier|faire le contraire de plier|plier une deuxième fois;plier trop fort
1|incapable|qui n'est pas capable|qui est très capable;qui est de nouveau capable
2|préhistoire|période située avant l'histoire|histoire racontée de nouveau;période sans aucune date connue
2|surchauffer|chauffer trop|chauffer de nouveau;chauffer avant;ne plus chauffer
2|irréel|qui n'est pas réel|qui est plus que réel;qui redevient réel;qui est réel avant l'heure
2|mésentente|mauvaise entente|très bonne entente;entente de longue durée;entente retrouvée
2|recoudre|coudre de nouveau|coudre trop serré;enlever une couture;coudre ensemble
2|prénom|nom placé avant le nom de famille|nom que l'on a perdu;nom donné deux fois;nom trop long
3|copilote|personne qui pilote avec une autre|personne qui pilote mal;personne qui a déjà piloté;personne qui refuse de piloter
3|surnaturel|au-dessus de ce qui est naturel|qui redevient naturel;un peu naturel;naturel depuis longtemps
3|contre-attaquer|attaquer en réponse à une attaque|attaquer avant les autres;attaquer ensemble;attaquer trop souvent
3|sous-évaluer|donner une valeur trop faible|donner une valeur trop forte;évaluer de nouveau;évaluer avec quelqu'un
3|cohabiter|habiter ensemble|habiter ailleurs;habiter de nouveau;habiter trop loin
3|sous-alimenté|qui ne mange pas assez|qui mange trop;qui mange avec d'autres;qui mange avant les autres
`));
// niveau | début | mots où c'est un préfixe | mots où ce n'est pas un préfixe
const VRAIS = niveaux(lire(`
1|re-|relire;refaire;recoller|renard;repas;regard;rebelle
1|dé-|décoller;démonter;déplier|désert;désir;déluge;décor
1|in-|injuste;incapable;invisible|insecte;index;indien;incendie
2|re-|replanter;revendre;recompter|requin;repos;religion;rein
2|dé-|débrancher;dégonfler;déboutonner|dégât;délice;démon;détail
2|im-|impoli;imprudent;impossible|image;imiter;immense;impôt
2|in-|insensible;inégal;incomplet|infirmier;insigne;indice;inviter
3|co-|cohabiter;coéquipier;copilote|colère;couteau;corbeau;colline
3|sur-|surcharger;surpeuplé;survoler|surdité;sûreté;surface;surprise
3|a-|anormal;asymétrique|abeille;avocat;ananas;abricot
3|pré-|préhistoire;prévoir;préchauffer|présent;prêter;précieux;prétendre
3|dés-|désobéir;désordre;déshabiller|désert;désir;désigner;dessert
`));
const SENSP = { 're-': 'de nouveau', 'dé-': "l'action inverse", 'dés-': 'le contraire', 'in-': 'le contraire', 'im-': 'le contraire', 'co-': 'ensemble', 'sur-': 'au-dessus ou trop', 'a-': "l'absence, le contraire", 'pré-': 'avant' };

function construire(level, i, rng) {
  const [, p, base, ok, pre, autres, sens] = PHRASES[level][i], P = [pre, ...sep(autres)].sort(), nu = (x) => x.replace(/-$/, '');
  const com = {
    notion: id, level, key: `08|construire|${level}|${i}`, qPlain: `${sansMarque(p)} (${P.join(' / ')} + ${base})`, hint: `Quel sens faut-il ajouter à ${q(base)} ? Ici : ${sens}.`,
    solution: ['<b>Je lis la phrase</b> pour comprendre le sens attendu.', `<b>Je choisis le préfixe :</b> <b>${pre}</b> exprime ici : ${sens}.`, `<b>Je construis le mot :</b> <b>${nu(pre)}</b> + ${base} → <b>${ok}</b>.`, `<b>Je relis la phrase :</b> ${gras(p.replace('___', `*${ok}*`))}`],
  };
  if (level === 1) return choix({ ...com, instr: `Quel préfixe ajouter au mot ${q(base)} pour compléter la phrase ?`, q: `<span class="phrase">${gras(p)}</span>` }, P.map((t) => ({ t, ok: t === pre, why: `Avec ${q(t)}, le mot n'existe pas ou n'a pas le sens attendu : il faut exprimer : ${sens}.` })), rng);
  const pieges = [{ f: base, msg: 'Il manque le préfixe.' }, ...sep(autres).map((a) => ({ f: nu(a) + base, msg: `Le préfixe ${q(a)} ne convient pas : il faut exprimer : ${sens}.` })), ...(ok.includes('-') ? [{ f: ok.replace('-', ''), msg: 'C\'est le bon mot, mais il manque le trait d\'union.' }] : [])].filter((x) => x.f !== ok);
  return saisie({ ...com, instr: `Ajoute le bon préfixe au mot ${q(base)} et écris le mot obtenu.`, q: `<span class="phrase">${gras(p)}<span class="liste">Préfixes : <b>${P.join('</b> · <b>')}</b></span></span>`, answer: ok, accepted: [ok], traps: pieges, fallback: `Il faut exprimer : ${sens}. Vérifie aussi l'orthographe.` });
}
function sens(level, i, rng) {
  const [, m, ok, faux] = SENS[level][i];
  return choix({
    notion: id, level, stack: true, key: `08|sens|${m}`, instr: `Que veut dire le mot ${q(m)} ?`, q: m, long: false, qPlain: `Sens de « ${m} »`, hint: 'Sépare le préfixe et le radical.',
    solution: [`<b>Je lis le mot</b> ${q(m)}.`, '<b>Je repère le préfixe</b> au début du mot.', '<b>Je retrouve le radical</b> et j\'ajoute le sens du préfixe.', `<b>Je conclus :</b> ${m} = ${ok}.`],
  }, [{ t: ok, ok: true }, ...sep(faux).map((t) => ({ t, why: 'Ce n\'est pas le sens apporté par le préfixe.' }))], rng);
}
function vrai(level, i, rng) {
  const [, pre, oui, non] = VRAIS[level][i % VRAIS[level].length], ok = sep(oui)[Math.floor(i / VRAIS[level].length)] ?? sep(oui)[0], deb = pre.replace('-', '');
  return choix({
    notion: id, level, key: `08|vrai|${pre}|${ok}`, instr: `Dans quel mot ${q(pre)} est-il un préfixe ?`, q: pre, long: false, qPlain: `Mot formé avec le préfixe « ${pre} »`, hint: `Enlève ${q(deb)} : reste-t-il un mot qui a un lien de sens ?`,
    solution: ['<b>Je lis les mots</b> et je comprends leur sens.', `<b>J'enlève ${q(deb)}</b> au début de chaque mot.`, `<b>Je cherche un radical :</b> ${deb} + ${ok.replace(new RegExp(`^${deb}`), '')} → ${ok}.`, `<b>Je vérifie le sens :</b> ici, ${q(pre)} exprime ${SENSP[pre]}. Dans les autres mots, ce sont seulement les premières lettres.`],
  }, [{ t: ok, ok: true }, ...sep(non).slice(0, level === 1 ? 2 : 3).map((t) => ({ t, why: `Si on enlève ${q(deb)} de ${q(t)}, il ne reste pas un radical de sens proche.` }))], rng);
}
const FAB = {
  construire: { poids: [4, 5, 5], n: (l) => PHRASES[l].length, make: construire },
  sens: { poids: [3, 2, 2], n: (l) => SENS[l].length, make: sens },
  vrai: { poids: [3, 3, 3], n: (l) => VRAIS[l].length * 3, make: vrai },
};
export const random = (level, rng) => tirer(FAB, level, rng);
export const all = () => tous(FAB);
export function model() {
  const p = 'Cette décision est interdite par la loi : elle est ___ .';
  return choix({
    notion: id, key: '08|model', instr: 'Quel préfixe ajouter au mot « légale » pour compléter la phrase ?', q: `<span class="phrase">${gras(p)}</span>`, qPlain: sansMarque(p),
    solution: ['<b>Je lis la phrase :</b> l\'indice est « interdite par la loi ». Il faut le contraire de <i>légale</i>.', '<b>Je choisis le préfixe :</b> <i>re-</i> indique une répétition, <i>dé-</i> ne forme pas le mot attendu, <b>il-</b> exprime ici la négation.', '<b>Je construis le mot :</b> <b>il</b> + légale → <b>illégale</b>.', '<b>Je relis :</b> Cette décision est interdite par la loi : elle est <b>illégale</b>.'],
  }, [{ t: 're-' }, { t: 'il-', ok: true }, { t: 'dé-' }], () => 0.9999);
}
