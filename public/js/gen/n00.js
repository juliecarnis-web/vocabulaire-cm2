// 00 — Je trouve un mot grâce au contexte. Phrases inventées (à valider).
import { gras, sansMarque, lire, sep, choix, saisie, tirer, tous, niveaux, q, liste, shuffle } from './common.js';

export const id = '00';

// niveau | phrase | mot attendu | mots proposés faux | indices de sens (2 mots de la phrase) | faux indices (2 paires de mots de la phrase)
const MOTS = niveaux(lire(`
1|Mardi, la maîtresse écrit la date au ___ avec une craie blanche.|tableau|plafond;jardin;cahier|écrit, craie|mardi, la date;avec, blanche
1|Samedi matin, mon oncle a mis la clé dans la ___ pour ouvrir la porte.|serrure|chaussure;fenêtre;valise|clé, ouvrir|samedi, matin;mon, oncle
1|En hiver, Inès enfile ses ___ pour garder les mains bien au chaud.|gants|bottes;chaussettes;lunettes|enfile, mains|Inès, bien;ses, pour
1|Hier soir, Papi a allumé une ___ parce qu'il faisait noir dans le grenier.|lampe|radio;télévision;musique|allumé, noir|hier, soir;Papi, grenier
1|Le pompier déroule son long ___ pour éteindre l'incendie de la grange.|tuyau|manteau;chemin;crayon|pompier, éteindre|son, long;pour, grange
1|Dimanche, Hugo a cueilli des ___ rouges au verger pour faire une tarte.|cerises|carottes;tomates;feuilles|verger, tarte|dimanche, Hugo;a, pour
1|Dans la rue, le facteur glisse une ___ dans la boîte de notre voisine.|lettre|pomme;chaise;roue|facteur, boîte|dans, rue;notre, voisine
1|Ce jour-là, le plongeur porte un ___ pour bien voir les poissons sous l'eau.|masque|chapeau;casque;gilet|plongeur, voir|ce, jour-là;porte, bien
1|Depuis lundi, Lina a de la fièvre et tousse beaucoup : elle est ___ .|malade|joyeuse;pressée;gourmande|fièvre, tousse|depuis, lundi;Lina, elle
1|Au spectacle, le public a tellement aimé la pièce qu'il ___ très longtemps.|applaudit|siffle;boude;s'ennuie|spectacle, aimé|public, longtemps;au, la
1|Pour couper la planche en deux, le menuisier prend une ___ bien aiguisée.|scie|lime;brosse;échelle|couper, planche|bien, deux;pour, prend
1|Au bord de la mer, les enfants construisent un ___ de sable avec un seau.|château|gâteau;garage;immeuble|sable, seau|les, enfants;au, avec
2|Hier, le guide a perdu sa ___ : sans elle, il ne sait plus où se trouve le nord.|boussole|gourde;montre;lampe|guide, nord|hier, perdu;sans, plus
2|Comme il n'a pas plu depuis trois mois, le lit de la rivière est complètement ___ .|asséché|inondé;gelé;boueux|pas plu, trois mois|comme, il;complètement, est
2|Ce matin, Marius a menti à sa sœur ; il se sent maintenant ___ et lui demande pardon.|coupable|fier;tranquille;courageux|menti, pardon|ce, matin;maintenant, lui
2|L'architecte déplie le ___ de la future école pour montrer l'emplacement des salles.|plan|menu;journal;drapeau|architecte, emplacement|pour, montrer;déplie, la
2|Au marché, la cliente trouve ces melons trop chers et essaie de ___ leur prix.|négocier|augmenter;payer;oublier|cliente, trop chers|au, ces;trouve, essaie
2|Le vieux pont de bois est ___ : plusieurs planches sont pourries et il grince à chaque pas.|dangereux|solide;moderne;récent|pourries, grince|le, vieux;il, chaque
2|Après l'orage, la famille allume des bougies, car il y a une ___ d'électricité.|panne|prise;facture;centrale|orage, bougies|la, famille;après, il y a
2|En classe, Noé lève la main et ___ la parole, puis il attend l'accord du maître.|demande|coupe;refuse;perd|lève la main, attend|en, classe;Noé, il
2|Pour son exposé, Aya a noté ses idées au ___ ; elle les recopiera ensuite au propre.|brouillon|tableau;hasard;complet|recopiera, au propre|pour, son;Aya, elle
2|Le vétérinaire pose un ___ sur la patte cassée du chien pour qu'elle ne bouge plus.|plâtre|collier;tapis;jouet|cassée, ne bouge plus|le, chien;pose, sur
2|Les alpinistes atteignent enfin le ___ : ils ne peuvent pas monter plus haut.|sommet|refuge;sentier;village|alpinistes, plus haut|enfin, ils;les, peuvent
2|Le témoin a vu le voleur de près ; il donne au policier une ___ très précise de son visage.|description|punition;récompense;amende|vu, visage|le, très;donne, au
3|Le naufragé, seul sur son île, vit dans la ___ : il ne parle à personne depuis des mois.|solitude|richesse;foule;compagnie|seul, ne parle à personne|le, sur;dans, depuis
3|D'habitude si bavard, Paul est resté ___ pendant tout le repas ; personne n'a entendu sa voix.|muet|bruyant;affamé;poli|bavard, voix|pendant, repas;tout, resté
3|Le chat s'est glissé derrière le buffet avec ___ : aucun bruit n'a trahi son passage.|discrétion|fracas;maladresse;colère|glissé, aucun bruit|le, avec;derrière, buffet
3|Ce remède est ___ : une heure après l'avoir pris, la malade n'avait plus mal à la tête.|efficace|inutile;nocif;périmé|remède, plus mal|ce, est;une, l'avoir
3|Les fouilles ont permis de découvrir des ___ : des poteries, des outils et une mosaïque romaine.|vestiges|nuages;fossiles;recettes|fouilles, romaine|les, ont;permis, une
3|La lave coule le long du volcan : son ___ a commencé pendant la nuit.|éruption|ascension;construction;exploration|lave, volcan|la, nuit;long, commencé
3|Le funambule garde l'___ sur son fil grâce à une longue perche qu'il tient à deux mains.|équilibre|horizon;appétit;espoir|funambule, perche|le, longue;sur, à
3|Ce champignon est ___ ; en manger un seul morceau suffit pour s'empoisonner.|vénéneux|comestible;délicieux;précieux|manger, s'empoisonner|ce, seul;un, pour
3|Chaque automne, les hirondelles ___ vers les pays chauds et ne reviennent qu'au printemps.|migrent|hibernent;nichent;chassent|vers, reviennent|chaque, les;et, qu'au
3|Au tribunal, le ___ raconte tout ce qu'il a vu le jour de l'accident.|témoin|juge;greffier;coupable|raconte, a vu|le, jour;au, tout
3|Le comédien répète son ___ devant la glace jusqu'à le savoir par cœur.|texte|visage;costume;salaire|répète, par cœur|le, glace;devant, jusqu'à
3|La navigatrice consulte la ___ : si une tempête est annoncée, elle restera au port.|météo|recette;musique;monnaie|navigatrice, tempête|la, si;elle, est
`));

// niveau | phrase avec le mot difficile entre * * | sens | sens faux | indice
const SENS = niveaux(lire(`
2|Le jardinier *élague* le pommier : il coupe les branches trop longues.|couper des branches|arroser;planter;cueillir des fruits|il coupe les branches trop longues
2|Ce vieux chien est *docile* : il obéit tout de suite à sa maîtresse.|qui obéit facilement|qui aboie beaucoup;qui a faim;qui se cache|il obéit tout de suite
2|La route est *sinueuse* : elle tourne sans arrêt entre les collines.|qui a de nombreux virages|qui est très large;qui est toute neuve;qui est interdite|elle tourne sans arrêt
2|Il *savoure* sa glace : il la déguste lentement, les yeux fermés de plaisir.|manger avec plaisir|manger très vite;refuser;partager|il la déguste lentement, de plaisir
2|Le hangar est *vétuste* : ses murs s'effritent et son toit a plus de cent ans.|vieux et abîmé|propre et neuf;très grand;bien chauffé|ses murs s'effritent
2|Ma grand-mère est *loquace* : elle parle du matin au soir.|qui parle beaucoup|qui dort beaucoup;qui marche vite;qui écoute bien|elle parle du matin au soir
2|Le blessé *boite* : il s'appuie seulement sur sa jambe droite pour marcher.|marcher en penchant d'un côté|courir vite;sauter sur place;rester assis|il s'appuie seulement sur sa jambe droite
2|Cette soupe est *insipide* : on dirait de l'eau, elle n'a aucun goût.|sans goût|trop salée;brûlante;très épaisse|elle n'a aucun goût
3|Le roi veut *dissimuler* sa peur : il sourit pour que personne ne la remarque.|cacher|montrer;raconter;comprendre|pour que personne ne la remarque
3|Le vieil homme est *taciturne* : il répond par un signe de tête et ne dit presque rien.|qui parle peu|qui rit souvent;qui voit mal;qui se fâche vite|il ne dit presque rien
3|Cette plante est *vivace* : elle disparaît en hiver et repousse chaque année.|qui vit plusieurs années|qui meurt au bout d'un mois;qui n'a pas de fleurs;qui pousse dans l'eau|elle repousse chaque année
3|Le capitaine *ajourne* le départ : le bateau ne quittera le port que demain.|remettre à plus tard|annoncer avec joie;avancer d'une heure;oublier|le bateau ne partira que demain
3|L'enfant est *subjugué* par le conteur : il l'écoute bouche bée, sans bouger.|fasciné|ennuyé;effrayé;fatigué|il l'écoute bouche bée
3|Les vivres sont *rationnés* : chacun ne reçoit qu'un petit morceau de pain par jour.|distribués en quantité limitée|jetés à la mer;vendus très cher;donnés à volonté|chacun ne reçoit qu'un petit morceau
3|Son discours était *concis* : en trois phrases, tout était dit.|bref et précis|long et confus;drôle et léger;triste et lent|en trois phrases, tout était dit
3|La brume *s'estompe* : peu à peu, on aperçoit de nouveau la côte.|disparaître peu à peu|s'épaissir;tomber en pluie;changer de couleur|peu à peu, on aperçoit la côte
`));

const etapes = (phrase, indices, mot) => [
  '<b>Je lis</b> toute la phrase pour comprendre la situation.',
  `<b>Je repère les indices :</b> ${indices}.`,
  `<b>Je trouve le mot :</b> ${mot}.`,
  `<b>Je vérifie :</b> ${gras(phrase.replace(/___/, `*${mot}*`))}`,
];

function mot(level, i, rng) {
  const [, p, ok, faux, ind] = MOTS[level][i];
  return choix({
    notion: id, level, key: `00|mot|${level}|${i}`, instr: 'Quel mot complète la phrase ?',
    q: `<span class="phrase">${gras(p)}</span>`, qPlain: sansMarque(p),
    hint: `Appuie-toi sur ces indices : ${ind}.`, solution: etapes(p, ind, ok),
  }, [{ t: ok, ok: true }, ...sep(faux).slice(0, level === 1 ? 2 : 3).map((t) => ({ t, why: `${q(t)} ne va pas avec les indices : ${ind}.` }))], rng);
}
function indices(level, i, rng) {
  const [, p, ok, , ind, faux] = MOTS[level][i];
  const pr = p.replace(/___/, `*${ok}*`);
  return choix({
    notion: id, level, stack: true, key: `00|indices|${level}|${i}`, instr: `Quels mots t'aident le plus à trouver ${q(ok)} ?`,
    q: `<span class="phrase">${gras(pr)}</span>`, qPlain: `Indices pour trouver « ${ok} » : ${sansMarque(pr)}`,
    hint: 'Cherche les mots qui ont un lien de sens avec le mot en gras.',
    solution: ['<b>Je lis</b> toute la phrase pour comprendre la situation.', `<b>Je repère les indices :</b> ${ind} ont un lien de sens avec ${q(ok)}.`, `<b>Je trouve le mot :</b> ces indices mènent à ${q(ok)}.`, '<b>Je vérifie :</b> les autres mots ne suffisent pas pour le deviner.'],
  }, [{ t: ind, ok: true }, ...sep(faux).map((t) => ({ t, why: `Avec seulement ${q(t)}, on ne peut pas deviner ${q(ok)}.` }))], rng);
}
function ecrire(level, i) {
  const [, p, ok, , ind] = MOTS[level][i];
  const n = [...ok].length;
  return saisie({
    notion: id, level, key: `00|ecrire|${level}|${i}`, instr: 'Écris le mot manquant.',
    q: `<span class="phrase">${gras(p)}<span class="liste">Première lettre : <b>${ok[0]}</b> · ${n} lettres</span></span>`, qPlain: `${sansMarque(p)} (${ok[0]}…, ${n} lettres)`,
    answer: ok, accepted: [ok], fallback: `Le mot commence par ${q(ok[0])} et compte ${n} lettres. Indices : ${ind}.`,
    hint: `Appuie-toi sur ces indices : ${ind}.`, solution: etapes(p, ind, ok),
  });
}
function sens(level, i, rng) {
  const [, p, ok, faux, ind] = SENS[level][i];
  const m = p.match(/\*([^*]+)\*/)[1];
  return choix({
    notion: id, level, stack: true, key: `00|sens|${level}|${i}`, instr: `Que veut dire le mot en gras ?`,
    q: `<span class="phrase">${gras(p)}</span>`, qPlain: `Sens de « ${m} » : ${sansMarque(p)}`,
    hint: `Relis : « ${ind} ».`,
    solution: ['<b>Je lis</b> toute la phrase pour comprendre la situation.', `<b>Je repère l'indice :</b> ${ind}.`, `<b>Je trouve le sens</b> de ${q(m)} : ${ok}.`, '<b>Je vérifie :</b> je remplace le mot par son sens, la phrase garde la même idée.'],
  }, [{ t: ok, ok: true }, ...sep(faux).map((t) => ({ t, why: `L'indice « ${ind} » ne va pas avec ce sens.` }))], rng);
}

const FAB = {
  mot: { poids: [6, 4, 3], n: (l) => MOTS[l].length, make: mot },
  indices: { poids: [4, 2, 0], n: (l) => MOTS[l].length, make: indices },
  sens: { poids: [0, 3, 3], n: (l) => SENS[l].length, make: sens },
  ecrire: { poids: [0, 0, 3], n: (l) => MOTS[l].length, make: ecrire },
};
export const random = (level, rng) => tirer(FAB, level, rng);
export const all = () => tous(FAB);
export function model() {
  const p = "Pour observer les étoiles et les planètes, l'astronome utilise un ___ : cet instrument permet d'observer des objets très éloignés.";
  return choix({
    notion: id, key: '00|model', instr: 'Quel mot complète la phrase ?', q: `<span class="phrase">${gras(p)}</span>`, qPlain: sansMarque(p),
    solution: ["<b>Je lis</b> toute la phrase : elle parle d'une personne qui observe le ciel.", '<b>Je repère les indices :</b> astronome, observer, étoiles, planètes, instrument, objets très éloignés. « Un » annonce un nom masculin singulier.', "<b>Je trouve le mot :</b> je recherche le nom d'un instrument qui permet d'observer les astres → télescope.", "<b>Je vérifie :</b> cet instrument permet bien d'observer les astres."],
  }, [{ t: 'télescope', ok: true }, { t: 'microscope' }, { t: 'stéthoscope' }], () => 0.99);
}
