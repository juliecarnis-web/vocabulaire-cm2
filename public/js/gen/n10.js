// 10 — Je comprends les expressions imagées : sens propre et sens figuré. Phrases inventées (à valider).
import { gras, sansMarque, lire, sep, choix, tirer, tous, niveaux, q } from './common.js';

export const id = '10';

// niveau | expression | signification | fausses significations | phrase au sens figuré | indices | phrase au sens propre (facultative)
const EXPR = niveaux(lire(`
1|avoir un chat dans la gorge|être enroué|avoir très faim;aimer les animaux|Ce matin, Lina ne peut pas chanter : elle a *un chat dans la gorge*.|ne peut pas chanter|
1|dévorer un livre|lire avec passion|déchirer un livre;manger en lisant|Impossible d'arrêter ma sœur : elle *dévore* ce roman depuis ce matin.|roman, impossible d'arrêter|Le lion *dévore* sa proie en quelques minutes.
1|avoir une faim de loup|avoir très faim|avoir peur du loup;manger comme un animal|Après la randonnée, nous avions *une faim de loup* : il n'est rien resté du repas.|repas, il n'est rien resté|
1|être dans la lune|être distrait|voyager dans l'espace;dormir très tard|Paul n'a pas entendu la consigne : il était encore *dans la lune*.|n'a pas entendu|En 1969, des hommes ont marché *sur la Lune*.
1|avoir la main verte|savoir s'occuper des plantes|avoir une main sale;aimer la peinture|Toutes les fleurs de Mamie sont magnifiques : elle a *la main verte*.|fleurs magnifiques|Après l'atelier de peinture, Noé a *la main verte* et doit la laver.
1|donner un coup de main|aider|frapper quelqu'un;applaudir|Mon voisin m'a donné *un coup de main* pour porter ce gros meuble.|pour porter ce meuble|
1|être rouge comme une tomate|rougir de honte ou de gêne|aimer les légumes;porter un pull rouge|Quand tout le monde l'a regardé, Hugo est devenu *rouge comme une tomate*.|tout le monde l'a regardé|
1|tomber dans les pommes|s'évanouir|glisser au marché;ramasser des fruits|À cause de la chaleur, un coureur *est tombé dans les pommes* ; le médecin l'a réveillé.|chaleur, médecin, réveillé|En descendant de l'échelle, le fermier *est tombé dans les pommes* de son panier.
1|poser un lapin|ne pas venir à un rendez-vous|offrir un animal;arriver en avance|Je l'ai attendu une heure devant le cinéma, mais il m'a *posé un lapin*.|attendu une heure|Le magicien *a posé un lapin* blanc sur la table.
1|avoir le cœur lourd|être très triste|peser trop lourd;être malade du cœur|Au moment des adieux, Inès avait *le cœur lourd* et les larmes aux yeux.|adieux, larmes|
2|couper la parole|interrompre quelqu'un|parler très vite;se taire longtemps|Laisse-le finir sa phrase au lieu de lui *couper la parole* !|laisse-le finir|
2|avoir les yeux plus gros que le ventre|prendre plus que ce qu'on peut manger|avoir de grands yeux;ne jamais avoir faim|Tu n'as pas fini ton assiette : tu avais *les yeux plus gros que le ventre* !|pas fini ton assiette|
2|jeter l'éponge|abandonner|faire le ménage;recommencer|Après dix essais ratés, le joueur découragé *a jeté l'éponge*.|découragé, essais ratés|La vaisselle finie, Papa *a jeté l'éponge* usée à la poubelle.
2|tourner la page|passer à autre chose|lire très lentement;recommencer un travail|Cette dispute est oubliée : ils ont décidé de *tourner la page*.|dispute, oubliée|Quand tu auras lu ce texte, tu pourras *tourner la page* du livre.
2|mettre la main à la pâte|participer au travail|faire un gâteau;salir la table|Pour repeindre l'école, tous les parents *ont mis la main à la pâte*.|repeindre, tous les parents|Le boulanger *a mis la main à la pâte* pour vérifier si elle avait levé.
2|avoir un cœur de pierre|être insensible|être très courageux;collectionner les cailloux|Rien ne l'émeut, même les larmes d'un enfant : il a *un cœur de pierre*.|rien ne l'émeut|Le sculpteur a taillé *un cœur de pierre* pour décorer la fontaine.
2|marcher sur des œufs|agir avec beaucoup de prudence|faire la cuisine;courir très vite|Il est vite vexé : quand je lui parle, je *marche sur des œufs*.|vite vexé|Attention, tu *marches sur des œufs* tombés du nid !
2|garder la tête froide|rester calme|mettre un bonnet;avoir de la fièvre|Malgré l'incendie, la pilote *a gardé la tête froide* et a sauvé tout le monde.|malgré l'incendie, sauvé|
2|avoir le bras long|avoir de l'influence|être très grand;être bon au lancer|Grâce à son oncle, un ministre qui a *le bras long*, il a vite obtenu ce poste.|ministre, obtenu ce poste|Ce basketteur a *le bras long* : il touche le panier sans sauter.
2|perdre le fil|ne plus savoir où l'on en est|casser son collier;coudre très mal|Interrompu trois fois, le conteur *a perdu le fil* de son histoire.|interrompu, histoire|La couturière *a perdu le fil* rouge dont elle avait besoin.
3|être au pied du mur|être obligé d'agir|se reposer à l'ombre;construire une maison|Il ne peut plus reculer sa décision : le voilà *au pied du mur*.|ne peut plus reculer|L'échelle est posée *au pied du mur* du jardin.
3|mettre de l'eau dans son vin|devenir plus raisonnable, moins exigeant|boire trop vite;servir ses invités|Pour se réconcilier, chacun a dû *mettre de l'eau dans son vin*.|se réconcilier|Au Moyen Âge, on pouvait *mettre de l'eau dans son vin* pour l'adoucir.
3|voir la vie en rose|être optimiste|avoir de nouvelles lunettes;repeindre sa chambre|Même les jours de pluie, elle sourit : elle voit toujours *la vie en rose*.|elle sourit|
3|prendre la mouche|se vexer, se fâcher brusquement|chasser un insecte;s'endormir d'un coup|Ce n'était qu'une plaisanterie, mais il *a pris la mouche* et a claqué la porte.|a claqué la porte|Le caméléon *a pris la mouche* avec sa langue.
3|baisser les bras|renoncer|se reposer après l'effort;dire bonjour|Malgré les difficultés, cette équipe refuse de *baisser les bras*.|malgré les difficultés|Le professeur de gymnastique nous demande de *baisser les bras* lentement.
3|avoir plusieurs cordes à son arc|avoir plusieurs talents|tirer à l'arc;être très prudent|Elle chante, elle peint, elle parle chinois : elle a *plusieurs cordes à son arc*.|chante, peint, parle chinois|
3|mettre les pieds dans le plat|dire maladroitement une chose gênante|manger sans fourchette;danser sur une table|En parlant du cadeau surprise devant Zoé, Tom *a mis les pieds dans le plat*.|surprise, devant Zoé|Le bébé, assis sur la table, *a mis les pieds dans le plat* de purée.
3|se jeter dans la gueule du loup|aller au-devant du danger|soigner un animal;fuir très loin|En entrant dans le repaire des bandits, l'espion *s'est jeté dans la gueule du loup*.|repaire des bandits|
3|battre le fer tant qu'il est chaud|agir sans attendre|se brûler les doigts;frapper son adversaire|Elle est d'accord aujourd'hui : demandons-lui vite, il faut *battre le fer tant qu'il est chaud*.|vite, aujourd'hui|Le forgeron doit *battre le fer tant qu'il est chaud* pour lui donner sa forme.
3|avoir la puce à l'oreille|se douter de quelque chose|avoir mal à l'oreille;porter un bijou|Ses mensonges répétés m'ont mis *la puce à l'oreille* : j'ai vite découvert la vérité.|mensonges, découvert|
`).map((r) => { while (r.length < 7) r.push(''); return r; }));
EXPR[1].find((r) => r[1] === 'être dans la lune')[6] = '';

const etapes = (p, ind, propre, sens) => [`<b>Je repère l'expression</b> en gras : ${gras(p)}`, `<b>Je recherche les indices</b> du contexte : ${ind}.`, `<b>Je détermine le sens :</b> l'expression est employée au <b>sens ${propre ? 'propre' : 'figuré'}</b>.`, `<b>Je choisis la signification :</b> ${sens}.`];
const avecPropre = (l) => EXPR[l].filter((r) => r[6]);

function sens(level, i, rng) {
  const [, e, ok, faux, p, ind] = EXPR[level][i];
  return choix({
    notion: id, level, stack: true, key: `10|sens|${e}`, instr: 'Que veut dire l\'expression en gras ?', q: `<span class="phrase">${gras(p)}</span>`, qPlain: `Sens de « ${e} » : ${sansMarque(p)}`, hint: `Appuie-toi sur le contexte : ${ind}.`, solution: etapes(p, ind, false, ok),
  }, [{ t: ok, ok: true }, ...sep(faux).map((t) => ({ t, why: `Ne prends pas l'expression mot à mot : regarde les indices (${ind}).` }))], rng);
}
function propreFigure(level, i, rng) {
  const L = EXPR[level], A = avecPropre(level), fig = i < L.length, r = fig ? L[i] : A[i - L.length], p = fig ? r[4] : r[6];
  return choix({
    notion: id, level, key: `10|pf|${r[1]}|${fig}`, instr: 'L\'expression en gras est-elle employée au sens propre ou au sens figuré ?', q: `<span class="phrase">${gras(p)}</span>`, qPlain: `Sens propre ou sens figuré ? ${sansMarque(p)}`, hint: 'Demande-toi : est-ce que cela se passe réellement ?',
    solution: etapes(p, fig ? r[5] : 'la situation décrite se passe réellement', !fig, fig ? r[2] : 'on comprend l\'expression mot à mot, sans image'),
  }, [{ t: 'sens propre', ok: !fig, why: `Cela ne se passe pas réellement : l'expression veut dire ${q(r[2])}.` }, { t: 'sens figuré', ok: fig, why: 'Ici, l\'action se passe réellement : il n\'y a pas d\'image.' }], () => 0.9999);
}
function phraseFig(level, i, rng) {
  const r = avecPropre(level)[i], vf = rng() < 0.5;
  return choix({
    notion: id, level, stack: true, key: `10|phrase|${r[1]}|${vf}`, instr: `Dans quelle phrase l'expression est-elle employée au sens ${vf ? 'figuré' : 'propre'} ?`, q: `<span class="phrase">${r[1]}</span>`, qPlain: `« ${r[1]} » au sens ${vf ? 'figuré' : 'propre'}`, hint: 'Au sens propre, l\'action se passe réellement. Au sens figuré, c\'est une image.',
    solution: etapes(vf ? r[4] : r[6], vf ? r[5] : 'la situation décrite se passe réellement', !vf, vf ? r[2] : 'on comprend l\'expression mot à mot, sans image'),
  }, [{ t: gras(r[4]), ok: vf, why: `Ici, l'expression est au sens figuré : elle veut dire ${q(r[2])}.` }, { t: gras(r[6]), ok: !vf, why: 'Ici, l\'expression est au sens propre : l\'action se passe réellement.' }], rng);
}
function trouver(level, i, rng) {
  const L = EXPR[level], r = L[i], faux = [L[(i + 2) % L.length], L[(i + 5) % L.length]];
  return choix({
    notion: id, level, stack: true, key: `10|trouver|${r[1]}`, instr: 'Quelle expression imagée correspond à cette signification ?', q: `<span class="phrase">${r[2]}</span>`, qPlain: `Expression imagée qui veut dire « ${r[2]} »`, hint: 'Pense à l\'idée exprimée par chaque image.', solution: etapes(r[4], r[5], false, r[2]),
  }, [{ t: r[1], ok: true }, ...faux.map((x) => ({ t: x[1], why: `Cette expression veut dire : ${x[2]}.` }))], rng);
}
const FAB = {
  sens: { poids: [4, 4, 4], n: (l) => EXPR[l].length, make: sens },
  propreFigure: { poids: [3, 3, 3], n: (l) => EXPR[l].length + avecPropre(l).length, make: propreFigure },
  phraseFig: { poids: [1, 1, 2], n: (l) => avecPropre(l).length, make: phraseFig },
  trouver: { poids: [2, 2, 2], n: (l) => EXPR[l].length, make: trouver },
};
export const random = (level, rng) => tirer(FAB, level, rng);
export const all = () => tous(FAB);
export function model() {
  const p = 'Au début de la rencontre, personne n\'ose parler. Léa *brise la glace* en racontant une anecdote amusante.';
  return choix({
    notion: id, stack: true, key: '10|model', instr: 'Que veut dire l\'expression en gras ?', q: `<span class="phrase">${gras(p)}</span>`, qPlain: sansMarque(p),
    solution: ['<b>Je repère l\'expression :</b> briser la glace.', '<b>Je recherche les indices :</b> rencontre, personne n\'ose parler, anecdote amusante.', '<b>Je détermine le sens :</b> Léa ne casse pas réellement de la glace. L\'expression est employée au <b>sens figuré</b>.', '<b>Je choisis la signification :</b> détendre l\'atmosphère et faciliter les échanges.'],
  }, [{ t: 'casser réellement de la glace' }, { t: 'détendre l\'atmosphère et faciliter les échanges', ok: true }, { t: 'refroidir une boisson' }], () => 0.9999);
}
