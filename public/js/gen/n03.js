// 03 — J'utilise des mots de sens contraire. Phrases inventées (à valider).
import { gras, sansMarque, lire, sep, choix, saisie, tirer, tous, niveaux, q, shuffle } from './common.js';

export const id = '03';

// niveau | phrase, mot à remplacer entre * * | antonyme (déjà accordé) | autres propositions : mot = pourquoi c'est faux
const PHRASES = niveaux(lire(`
1|Le magasin *ouvre* à neuf heures.|ferme|vend=ce n'est pas le contraire;débute=c'est un mot de sens proche
1|Cette valise est *lourde*.|légère|grande=il parle de la taille;pesante=c'est un mot de sens proche
1|Mon frère est *monté* au grenier.|descendu|grimpé=c'est un mot de sens proche;resté=rester n'est pas le contraire de monter
1|La piscine est *profonde* à cet endroit.|peu profonde|creuse=c'est un mot de sens proche;froide=il parle de la température
1|Notre équipe a *gagné* le match.|perdu|remporté=c'est un mot de sens proche;joué=ce n'est pas le contraire
1|Il fait très *chaud* ce matin.|froid|brûlant=c'est un mot de sens proche;sombre=il parle de la lumière
1|La pièce est *pleine* de meubles.|vide|remplie=c'est un mot de sens proche;grande=il parle de la taille
1|Léa est *arrivée* avant midi.|partie|venue=c'est un mot de sens proche;pressée=ce n'est pas le contraire
1|Cette maison est très *vieille*.|récente|ancienne=c'est un mot de sens proche;jolie=il parle de la beauté
1|Le film est vraiment *long*.|court|interminable=c'est un mot de sens proche;drôle=il ne parle pas de la durée
1|Le chat noir est *dehors*.|dedans|dessus=c'est le contraire de « dessous »;loin=c'est le contraire de « près »
1|Samir parle toujours *lentement*.|rapidement|doucement=c'est un mot de sens proche;souvent=il parle du nombre de fois
2|Cette peinture a une couleur *claire*.|foncée|confuse=« confuse » est le contraire d'une explication claire;trouble=« trouble » est le contraire d'une eau claire;pâle=c'est un mot de sens proche
2|L'eau du lac est *claire*.|trouble|foncée=« foncée » est le contraire d'une couleur claire;confuse=« confuse » est le contraire d'une explication claire;limpide=c'est un mot de sens proche
2|Mets la viande *fraîche* au réfrigérateur.|avariée|chaude=« chaude » est le contraire d'une boisson fraîche;ancienne=« ancienne » est le contraire d'une nouvelle fraîche;récente=c'est un mot de sens proche
2|Ce pain est encore *tendre*.|dur|froid=il parle de la température;cruel=« cruel » est le contraire d'une personne tendre;moelleux=c'est un mot de sens proche
2|La chanteuse atteint une note *aiguë*.|grave|légère=ce n'est pas la hauteur du son;pointue=c'est un mot de sens proche, pour un objet;fausse=« fausse » est le contraire de « juste »
2|La blessure du cycliste est *grave*.|légère|aiguë=« aiguë » est le contraire d'une voix grave;sérieuse=c'est un mot de sens proche;douloureuse=ce n'est pas le contraire
2|Le chemin est *sec* après trois jours de soleil.|humide|aimable=« aimable » est le contraire d'un ton sec;aride=c'est un mot de sens proche;étroit=il parle de la largeur
2|La directrice lui répond d'un ton *sec*.|aimable|humide=« humide » est le contraire d'un chemin sec;froid=c'est un mot de sens proche;bas=il parle du volume de la voix
2|Le coffre contient un *vrai* diamant.|faux|gros=il parle de la taille;authentique=c'est un mot de sens proche;ancien=il parle de l'âge
2|La voisine *accepte* notre invitation.|refuse|reçoit=ce n'est pas le contraire;approuve=c'est un mot de sens proche;oublie=oublier n'est pas dire non
2|Le conducteur *accélère* avant le virage.|ralentit|dépasse=ce n'est pas le contraire;se dépêche=c'est un mot de sens proche;tourne=il parle de la direction
2|Hier, le directeur a *augmenté* le prix des places.|baissé|relevé=c'est un mot de sens proche;payé=ce n'est pas le contraire;affiché=ce n'est pas le contraire
3|Le comptable fait un calcul *juste*.|erroné|injuste=« injuste » est le contraire d'une décision juste;large=« large » est le contraire d'un vêtement trop juste;exact=c'est un mot de sens proche
3|L'arbitre a pris une décision *juste*.|injuste|large=« large » est le contraire d'un vêtement trop juste;équitable=c'est un mot de sens proche;rapide=il parle de la durée
3|Ce fromage a un goût *fort*.|fade|faible=« faible » est le contraire d'un homme fort;prononcé=c'est un mot de sens proche;peureux=il parle d'une personne
3|Cette salle est *bruyante*.|silencieuse|sombre=il parle de la lumière;assourdissante=c'est un mot de sens proche;muette=« muette » convient à une personne qui ne parle pas
3|Après le pont, la rivière s'est *élargie*.|rétrécie|agrandie=c'est un mot de sens proche;asséchée=il dit qu'il n'y a plus d'eau;calmée=il ne parle pas de la largeur
3|Le roi se montre *indulgent* avec le voleur.|sévère|clément=c'est un mot de sens proche;pauvre=il parle de l'argent;honnête=il parle d'une autre qualité
3|Le règlement *interdit* les jeux de ballon.|autorise|empêche=c'est un mot de sens proche;explique=ce n'est pas le contraire;oublie=oublier n'est pas permettre
3|Cette ville est très *peuplée*.|déserte|habitée=c'est un mot de sens proche;étendue=il parle de la taille;lointaine=il parle de la distance
3|Le marchand est connu pour sa *franchise*.|hypocrisie|sincérité=c'est un mot de sens proche;richesse=il parle de l'argent;timidité=ce n'est pas le contraire
3|Le plateau de ce jeu est *lisse*.|rugueux|poli=c'est un mot de sens proche, pour une surface;plat=il parle de la forme;brillant=il parle de l'aspect
3|L'archéologue *dévoile* sa découverte.|cache|révèle=c'est un mot de sens proche;étudie=ce n'est pas le contraire;perd=perdre n'est pas cacher
3|La récolte de blé fut *abondante*.|maigre|importante=c'est un mot de sens proche;tardive=il parle du moment;grosse=c'est un mot de sens proche
`));

// Antonymes formés avec un préfixe : niveau | mot | antonyme | erreurs fréquentes
const PREFIXES = niveaux(lire(`
1|heureux|malheureux|déheureux;inheureux
1|faire|défaire|refaire;desfaire
1|visible|invisible|imvisible;dévisible
1|possible|impossible|inpossible
1|juste|injuste|imjuste
1|monter|démonter|remonter
1|content|mécontent|incontent
1|habiller|déshabiller|déhabiller;rhabiller
1|connu|inconnu|imconnu
1|coller|décoller|recoller
1|obéir|désobéir|déobéir
1|capable|incapable|imcapable
2|patient|impatient|inpatient
2|prudent|imprudent|inprudent
2|légal|illégal|inlégal;ilégal
2|régulier|irrégulier|inrégulier;irégulier
2|lisible|illisible|inlisible;ilisible
2|adroit|maladroit|inadroit
2|poli|impoli|inpoli
2|ordre|désordre|déordre
2|brancher|débrancher|rebrancher
2|accord|désaccord|déaccord
2|parfait|imparfait|inparfait
2|chance|malchance|déchance
3|réel|irréel|inréel;iréel
3|limité|illimité|inlimité;ilimité
3|mobile|immobile|inmobile;imobile
3|approuver|désapprouver|déapprouver
3|normal|anormal|innormal
3|honnête|malhonnête|inhonnête
3|responsable|irresponsable|inresponsable;iresponsable
3|logique|illogique|inlogique;ilogique
3|mangeable|immangeable|inmangeable;imangeable
3|avantage|désavantage|déavantage
3|symétrique|asymétrique|insymétrique
3|équilibre|déséquilibre|déquilibre
`));

// Paires : classe | mot | antonyme | synonyme | autre mot du même thème
const PAIRES = lire(`
adjectif|généreux|avare|charitable|riche
adjectif|bruyant|silencieux|sonore|musical
adjectif|solide|fragile|résistant|lourd
adjectif|épais|mince|gros|carré
adjectif|poli|insolent|courtois|bavard
adjectif|large|étroit|ample|long
adjectif|modeste|orgueilleux|humble|pauvre
adjectif|rapide|lent|vif|court
nom|victoire|défaite|triomphe|match
nom|paix|guerre|calme|pays
nom|ami|ennemi|camarade|voisin
nom|départ|arrivée|sortie|voyage
nom|richesse|pauvreté|fortune|banque
nom|vérité|mensonge|réalité|parole
nom|courage|lâcheté|bravoure|danger
nom|présence|absence|compagnie|école
verbe|construire|détruire|bâtir|dessiner
verbe|avancer|reculer|progresser|tourner
verbe|allumer|éteindre|enflammer|chauffer
verbe|vendre|acheter|céder|compter
verbe|commencer|finir|débuter|travailler
verbe|réunir|séparer|rassembler|inviter
verbe|réussir|échouer|triompher|essayer
verbe|aimer|détester|adorer|connaître
`);

const etapes = (p, m, ok) => [
  `<b>Je lis et je comprends</b> le sens de ${q(m)} dans la phrase.`,
  `<b>Je choisis un antonyme</b> adapté au contexte : ${q(m)} ↔ ${q(ok)}.`,
  `<b>Je remplace le mot :</b> ${gras(p.replace(/\*[^*]+\*/, `*${ok}*`))}`,
  '<b>Je vérifie :</b> le mot exprime bien le sens contraire et la phrase reste correcte.',
];
const motDe = (p) => p.match(/\*([^*]+)\*/)[1];

function remplacer(level, i, rng) {
  const [, p, ok, faux] = PHRASES[level][i], m = motDe(p);
  return choix({
    notion: id, level, key: `03|remplacer|${level}|${i}`, instr: 'Quel antonyme peut remplacer le mot en gras ?',
    q: `<span class="phrase">${gras(p)}</span>`, qPlain: `Antonyme de « ${m} » : ${sansMarque(p)}`,
    hint: `Que veut dire ${q(m)} dans cette phrase ? Cherche l'idée opposée.`, solution: etapes(p, m, ok),
  }, [{ t: ok, ok: true }, ...sep(faux).map((f) => { const [t, why] = f.split('='); return { t, why: `${q(t)} ne convient pas : ${why.trim()}.` }; })], rng);
}
function prefixe(level, i) {
  const [, m, ok, pieges] = PREFIXES[level][i], pre = ok.slice(0, ok.length - m.length);
  return saisie({
    notion: id, level, long: false, key: `03|prefixe|${m}`, instr: 'Écris l\'antonyme de ce mot en ajoutant un préfixe.',
    q: m, qPlain: `Antonyme de « ${m} » avec un préfixe`, answer: ok, accepted: ok === 'asymétrique' ? [ok, 'dissymétrique'] : [ok],
    traps: sep(pieges).map((f) => ({ f, msg: /^(re|ré|rh)/.test(f) && f.endsWith(m.replace(/^h/, '')) ? `${q(f)} existe, mais le préfixe <b>re-</b> veut dire « de nouveau », ce n'est pas le contraire.` : `Ce n'est pas le bon préfixe ou la bonne orthographe : le préfixe attendu est <b>${pre}-</b>.` })),
    fallback: 'Pense aux préfixes : in-, im-, il-, ir-, dé-, dés-, mal-, mé-, a-.', hint: `Le préfixe commence par la lettre ${q(pre[0])}.`,
    solution: [`<b>Je lis et je comprends</b> le sens de ${q(m)}.`, '<b>Je cherche un préfixe</b> qui exprime le contraire : in-, im-, il-, ir-, dé-, dés-, mal-, mé-, a-.', `<b>Je l'ajoute devant le mot :</b> <b>${pre}</b> + ${m} → <b>${ok}</b>.`, '<b>Je vérifie :</b> le mot existe et exprime bien le sens contraire.'],
  });
}
function paire(level, i, rng) {
  const [classe, m, ok, syn, autre] = PAIRES[i];
  const faux = [{ t: syn, why: `${q(syn)} a un sens proche de ${q(m)} : c'est un synonyme.` }, { t: autre, why: `${q(autre)} n'est pas de sens contraire.` }];
  if (level > 1) { const x = shuffle(rng, PAIRES.filter((r) => r[0] === classe && r[1] !== m))[0]; faux.push({ t: x[2], why: `${q(x[2])} est l'antonyme de ${q(x[1])}.` }); }
  return choix({
    notion: id, level, long: false, key: `03|paire|${i}|${level}`, instr: 'Quel est l\'antonyme de ce mot ?', q: m, qPlain: `Antonyme de « ${m} »`,
    hint: `L'antonyme appartient à la même classe grammaticale : c'est un ${classe}.`,
    solution: [`<b>Je lis et je comprends</b> le sens de ${q(m)}.`, `<b>Je choisis un antonyme</b>, qui est aussi un ${classe} : ${q(ok)}.`, `<b>J'écarte</b> ${q(syn)}, qui est un synonyme.`, `<b>Je vérifie :</b> ${m} ↔ ${ok}, les sens sont bien contraires.`],
  }, [{ t: ok, ok: true }, ...faux], rng);
}

const FAB = {
  remplacer: { poids: [5, 5, 5], n: (l) => PHRASES[l].length, make: remplacer },
  prefixe: { poids: [2, 3, 4], n: (l) => PREFIXES[l].length, make: prefixe },
  paire: { poids: [3, 3, 0], n: () => PAIRES.length, make: paire },
};
export const random = (level, rng) => tirer(FAB, level, rng);
export const all = () => tous(FAB);
export function model() {
  const p = 'Le conteur prend une voix *grave* pour raconter son histoire.';
  return choix({
    notion: id, key: '03|model', instr: 'Quel antonyme peut remplacer le mot en gras ?', q: `<span class="phrase">${gras(p)}</span>`, qPlain: sansMarque(p),
    solution: ['<b>Je comprends le sens :</b> ici, <i>grave</i> caractérise la hauteur d\'une voix.', '<b>Je choisis l\'antonyme adapté :</b> une voix grave ↔ une voix <i>aiguë</i> ; une faute grave ↔ une faute <i>légère</i> ; une maladie grave ↔ une maladie <i>bénigne</i>.', '<b>Je remplace le mot :</b> Le conteur prend une voix <b>aiguë</b> pour raconter son histoire.', '<b>Je vérifie</b> le sens et l\'accord de l\'adjectif au féminin singulier.'],
  }, [{ t: 'aiguë', ok: true }, { t: 'légère' }, { t: 'bénigne' }], () => 0.99);
}
