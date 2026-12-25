// 02 — J'utilise des mots de sens proche. Phrases inventées (à valider).
import { gras, sansMarque, lire, sep, choix, saisie, tirer, tous, niveaux, q, pick, shuffle } from './common.js';

export const id = '02';

// niveau | phrase, mot à remplacer entre * * | synonyme (déjà accordé) | autres propositions : mot = pourquoi c'est faux
const PHRASES = niveaux(lire(`
1|Notre voisin a acheté un *petit* bateau à voile.|minuscule|énorme=c'est le sens contraire;rapide=il parle de la vitesse, pas de la taille
1|La fermière *parle* longtemps avec le vétérinaire.|discute|écoute=ce n'est pas la même action;marche=il parle de déplacement
1|Ce gâteau au chocolat est *très bon*.|délicieux|affreux=c'est le sens contraire;brûlant=il parle de la chaleur
1|Le chien *court* derrière la balle.|galope|aboie=il parle d'un cri;dort=ce n'est pas la même action
1|Mes cousins habitent une *grande* maison.|vaste|étroite=c'est le sens contraire;ancienne=il parle de l'âge
1|Le clown *amuse* tout le public.|divertit|ennuie=c'est le sens contraire;salue=ce n'est pas la même action
1|Ma sœur est *contente* de son dessin.|satisfaite|déçue=c'est le sens contraire;fatiguée=il parle de fatigue
1|Le vent a *cassé* la branche du cerisier.|brisé|réparé=c'est le sens contraire;arrosé=il parle d'eau
1|Le *copain* de Tom arrive demain.|camarade|voisin=un voisin habite à côté, ce n'est pas forcément un ami;frère=c'est un membre de la famille
1|Il faut *finir* ce travail avant midi.|terminer|commencer=c'est le sens contraire;oublier=ce n'est pas la même idée
1|Le *docteur* examine la gorge de Lucie.|médecin|malade=c'est la personne soignée;pharmacien=il vend les médicaments
1|Le film était vraiment *drôle*.|amusant|triste=c'est le sens contraire;court=il parle de la durée
2|Cet exercice de géométrie est *dur*.|difficile|solide=« solide » convient à un matériau dur;sévère=« sévère » convient à une personne dure;facile=c'est le sens contraire
2|Le pain d'hier est devenu *dur*.|rassis|difficile=« difficile » convient à un exercice dur;sévère=« sévère » convient à une personne dure;tendre=c'est le sens contraire
2|Ce couteau a une lame très *fine*.|mince|rusée=« rusée » convient à une personne fine;délicate=« délicate » convient à un goût ou à un parfum;épaisse=c'est le sens contraire
2|Le brouillard est si *épais* qu'on ne voit plus la route.|dense|gros=« gros » convient à un livre épais;clair=c'est le sens contraire;humide=il parle d'eau
2|La reine porte une robe *claire*.|pâle|évidente=« évidente » convient à une réponse claire;limpide=« limpide » convient à une eau claire;foncée=c'est le sens contraire
2|L'explication du guide est *claire*.|compréhensible|pâle=« pâle » convient à une couleur claire;lumineuse=« lumineuse » convient à une pièce claire;confuse=c'est le sens contraire
2|Le pêcheur *tire* le filet jusqu'à la barque.|traîne|vise=« viser » convient à un tir au but;dessine=on tire un trait, on dessine une ligne;pousse=c'est le sens contraire
2|Mon oncle a une *grave* maladie.|sérieuse|basse=« basse » convient à une voix grave;légère=c'est le sens contraire;contagieuse=il dit que la maladie s'attrape
2|Le chanteur a une voix *grave*.|basse|sérieuse=« sérieuse » convient à une maladie grave;aiguë=c'est le sens contraire;forte=il parle du volume
2|Au loin, on aperçoit le *haut* de la montagne.|sommet|pied=c'est le sens contraire;versant=c'est un côté de la montagne;étage=« étage » convient à un immeuble
2|La lionne *défend* ses petits contre les hyènes.|protège|interdit=« interdire » convient à une chose défendue;attaque=c'est le sens contraire;nourrit=ce n'est pas la même action
2|Le train *quitte* la gare à midi pile.|part de|abandonne=« abandonner » convient à une personne qu'on quitte pour toujours;rejoint=c'est le sens contraire;traverse=ce n'est pas la même action
3|Un *léger* bruit réveille le gardien.|faible|mince=« mince » convient à un tissu léger;digeste=« digeste » convient à un repas léger;assourdissant=c'est le sens contraire
3|Après la marche, on sert aux enfants un repas *léger*.|frugal|faible=« faible » convient à un bruit léger;copieux=c'est le sens contraire;savoureux=il parle du goût
3|La maîtresse *relève* une erreur dans la copie de Théo.|remarque|redresse=« redresser » convient à une personne tombée;augmente=« augmenter » convient à un prix qu'on relève;corrige=corriger, c'est changer l'erreur
3|Le passant *relève* la vieille dame tombée sur le trottoir.|redresse|remarque=« remarquer » convient à une erreur relevée;remplace=« remplacer » convient à un gardien qu'on relève;bouscule=ce n'est pas la même action
3|Le cuisinier *prépare* une sauce au poivre.|élabore|organise=« organiser » convient à un voyage;entraîne=« entraîner » convient à un sportif;goûte=ce n'est pas la même action
3|Le club *prépare* un voyage en Espagne.|organise|cuisine=« cuisiner » convient à un plat;entraîne=« entraîner » convient à un sportif;annule=c'est le sens contraire
3|Le détective cherche la *clé* de ce mystère.|solution|serrure=c'est ce qu'on ouvre avec une clé;preuve=une preuve aide à trouver, ce n'est pas la réponse;question=c'est le sens contraire
3|Ce tissu *doux* est agréable pour la peau.|soyeux|tempéré=« tempéré » convient à un climat doux;tendre=« tendre » convient à un regard doux;rugueux=c'est le sens contraire
3|Sur cette côte, le climat est *doux* toute l'année.|tempéré|soyeux=« soyeux » convient à un tissu doux;tendre=« tendre » convient à un regard doux;glacial=c'est le sens contraire
3|La *source* de cette rumeur est inconnue.|origine|fontaine=« fontaine » se rapporte à l'eau;rivière=« rivière » se rapporte à l'eau;conséquence=c'est ce qui vient après
3|Ce garçon *perd* son temps à regarder les mouches.|gaspille|égare=« égarer » convient à un objet perdu;gagne=c'est le sens contraire;mesure=ce n'est pas la même idée
3|Ce vieux château *domine* toute la plaine.|surplombe|gouverne=« gouverner » convient à un roi;bat=« battre » convient à une équipe qui domine l'autre;longe=ce n'est pas la même position
`));

// Écrire le synonyme à la bonne forme : niveau | phrase | mot donné (forme de base) | réponse | piège=message | ce qu'il faut faire
const ACCORD = niveaux(lire(`
2|Les *grandes* tours dominent la ville.|haut|hautes|haut;haute;hauts|féminin pluriel, comme « tours »
2|Les spectateurs sont *contents*.|satisfait|satisfaits|satisfait;satisfaite|masculin pluriel, comme « spectateurs »
2|Elle porte une valise *lourde*.|pesant|pesante|pesant;pesants|féminin singulier, comme « valise »
2|Ses histoires sont *drôles*.|amusant|amusantes|amusant;amusants;amusante|féminin pluriel, comme « histoires »
2|Les élèves *finissent* leur affiche.|terminer|terminent|terminer;termine;terminés|3e personne du pluriel, avec « les élèves »
2|Nous *regardons* les étoiles.|observer|observons|observer;observont|1re personne du pluriel, avec « nous »
3|Des fleurs *jolies* poussent près du puits.|ravissant|ravissantes|ravissant;ravissants;ravissante|féminin pluriel, comme « fleurs »
3|La reine était *courageuse*.|valeureux|valeureuse|valeureux;valeureuses|féminin singulier, comme « reine »
3|Les loups *mangent* leur proie.|dévorer|dévorent|dévorer;dévore;dévorés|3e personne du pluriel, avec « les loups »
3|Tu *caches* ta tristesse.|dissimuler|dissimules|dissimuler;dissimule;dissimulent|2e personne du singulier, avec « tu »
3|Les nuits *froides* de janvier durent longtemps.|glacial|glaciales|glacial;glaciaux;glaciale|féminin pluriel, comme « nuits »
3|Vos réponses sont *exactes*.|correct|correctes|correct;corrects;correcte|féminin pluriel, comme « réponses »
3|Les pompiers *commencent* leur ronde.|débuter|débutent|débuter;débute;débutés|3e personne du pluriel, avec « les pompiers »
3|Elle a une peur *forte* de l'orage.|intense|intense|intenses|« intense » ne change pas au féminin singulier
`));

// Groupes de synonymes : classe | mots | (pour « l'intrus » : sens commun)
const GROUPES = lire(`
adjectif|content;satisfait;ravi;heureux|le bonheur
adjectif|courageux;brave;vaillant;valeureux|le courage
adjectif|robuste;vigoureux;solide;fort|la force
adjectif|avare;radin;pingre;chiche|le fait de ne pas aimer dépenser
adjectif|minuscule;petit;infime;microscopique|la petite taille
adjectif|immense;gigantesque;énorme;colossal|la grande taille
adjectif|fatigué;épuisé;exténué;las|la fatigue
adjectif|étrange;bizarre;insolite;curieux|ce qui surprend
nom|peur;crainte;effroi;frayeur|la peur
nom|joie;allégresse;bonheur;gaieté|la joie
nom|demeure;maison;habitation;logis|l'endroit où l'on habite
nom|tristesse;chagrin;peine;mélancolie|la tristesse
nom|chef;dirigeant;responsable;patron|celui qui commande
verbe|regarder;observer;contempler;examiner|l'action de regarder
verbe|dissimuler;cacher;masquer;camoufler|l'action de cacher
verbe|détruire;démolir;anéantir;ravager|l'action de détruire
verbe|gravir;escalader;grimper;monter|l'action de monter
verbe|terminer;finir;achever;conclure|l'action de finir
`).map(([classe, m, idee]) => ({ classe, mots: sep(m), idee }));
// Ces groupes se ressemblent trop pour fournir l'intrus l'un de l'autre.
const VOISINS = [[1, 2], [3, 0]];

// Du moins fort au plus fort
const ECHELLES = lire(`inquiet;effrayé;terrifié
mécontent;irrité;furieux
content;ravi;fou de joie
tiède;chaud;brûlant
frais;froid;glacial
fatigué;épuisé;à bout de forces
grand;immense;gigantesque
joli;beau;magnifique
murmurer;parler;hurler
goutter;couler;jaillir
gêne;douleur;torture
brise;vent;ouragan
averse;orage;déluge
sourire;rire;éclater de rire`).map(([l]) => sep(l));

const etapes = (p, m, ok) => [
  `<b>Je lis et je comprends</b> le sens de ${q(m)} dans la phrase.`,
  `<b>Je choisis un synonyme</b> adapté au contexte : ${q(ok)}.`,
  `<b>Je remplace le mot :</b> ${gras(p.replace(/\*[^*]+\*/, `*${ok}*`))}`,
  '<b>Je vérifie :</b> le sens général est conservé et la phrase reste correcte.',
];
const motDe = (p) => p.match(/\*([^*]+)\*/)[1];

function remplacer(level, i, rng) {
  const [, p, ok, faux] = PHRASES[level][i], m = motDe(p);
  return choix({
    notion: id, level, key: `02|remplacer|${level}|${i}`, instr: 'Quel synonyme peut remplacer le mot en gras ?',
    q: `<span class="phrase">${gras(p)}</span>`, qPlain: `Synonyme de « ${m} » : ${sansMarque(p)}`,
    hint: 'Remplace le mot en gras par chaque proposition : le sens de la phrase doit rester le même.', solution: etapes(p, m, ok),
  }, [{ t: ok, ok: true }, ...sep(faux).map((f) => { const [t, why] = f.split('='); return { t, why: `${q(t)} ne convient pas : ${why.trim()}.` }; })], rng);
}
function accorder(level, i) {
  const [, p, base, ok, pieges, quoi] = ACCORD[level][i], m = motDe(p);
  return saisie({
    notion: id, level, key: `02|accorder|${level}|${i}`, instr: 'Remplace le mot en gras par le synonyme donné, à la bonne forme.',
    q: `<span class="phrase">${gras(p)}<span class="liste">Synonyme à utiliser : <b>${base}</b></span></span>`, qPlain: `${sansMarque(p)} (« ${m} » → ${base})`,
    answer: ok, accepted: [ok], traps: sep(pieges).map((f) => ({ f, msg: `C'est le bon mot, mais pas la bonne forme : ${quoi}.` })),
    hint: `Quelle forme faut-il ? Pense : ${quoi}.`, solution: etapes(p, m, ok).map((s, k) => (k === 3 ? `<b>Je vérifie la forme :</b> ${quoi}.` : s)),
  });
}
function intrus(level, i, rng) {
  const g = GROUPES[i], bons = shuffle(rng, g.mots).slice(0, 3);
  const autres = GROUPES.filter((x, k) => k !== i && x.classe === g.classe && !VOISINS.some((v) => v.includes(i) && v.includes(k)));
  const a = pick(rng, autres), w = pick(rng, a.mots);
  return choix({
    notion: id, level, key: `02|intrus|${i}|${bons.slice().sort()}|${w}`, instr: 'Quel mot est l\'intrus ?',
    q: '<span class="phrase">Trois de ces mots sont des synonymes.</span>', qPlain: `Intrus : ${[...bons, w].sort().join(' – ')}`,
    hint: 'Cherche l\'idée commune à trois mots.',
    solution: ['<b>Je lis</b> les quatre mots et je comprends leur sens.', `<b>Je cherche les mots de sens proche :</b> ${bons.join(', ')} expriment ${g.idee}.`, `<b>Je trouve l'intrus :</b> ${q(w)} exprime ${a.idee}.`, `<b>Je vérifie la classe grammaticale :</b> ce sont tous des ${g.classe}s ; c'est donc bien le sens qui change.`],
  }, [{ t: w, ok: true }, ...bons.map((t) => ({ t, why: `${q(t)} a un sens proche de ${q(bons.find((x) => x !== t))}.` }))], rng);
}
function intensite(level, i, rng) {
  const e = ECHELLES[i % ECHELLES.length], fort = i < ECHELLES.length, ok = fort ? e[2] : e[0];
  return choix({
    notion: id, level, key: `02|intensite|${i}`, instr: `Quel mot exprime l'intensité la plus ${fort ? 'forte' : 'faible'} ?`,
    q: '<span class="phrase">Compare ces mots de sens proche.</span>', qPlain: `Intensité la plus ${fort ? 'forte' : 'faible'} : ${[...e].sort().join(' – ')}`,
    hint: 'Range les mots du moins fort au plus fort.',
    solution: ['<b>Je lis</b> les mots : ils ont un sens proche.', '<b>Je cherche la nuance :</b> ils n\'ont pas la même intensité.', `<b>Je les range</b> du moins fort au plus fort : ${e.join(' → ')}.`, `<b>Je conclus :</b> ${q(ok)} est le plus ${fort ? 'fort' : 'faible'}.`],
  }, e.map((t) => ({ t, ok: t === ok, why: `Range les mots : ${e.join(' → ')}.` })), rng);
}

const FAB = {
  remplacer: { poids: [5, 5, 5], n: (l) => PHRASES[l].length, make: remplacer },
  intrus: { poids: [4, 2, 1], n: () => GROUPES.length, make: intrus },
  intensite: { poids: [0, 2, 2], n: () => ECHELLES.length * 2, make: intensite },
  accorder: { poids: [0, 2, 3], n: (l) => ACCORD[l].length, make: accorder },
};
export const random = (level, rng) => tirer(FAB, level, rng);
export const all = () => tous(FAB);
export function model() {
  const p = 'Le bois du pont est *solide* : il supporte sans se briser le poids des voyageurs.';
  return choix({
    notion: id, key: '02|model', instr: 'Quel synonyme peut remplacer le mot en gras ?', q: `<span class="phrase">${gras(p)}</span>`, qPlain: sansMarque(p),
    solution: ['<b>Je comprends le sens :</b> il s\'agit d\'un matériau qui ne se brise pas facilement.', '<b>Je choisis le synonyme adapté :</b> <i>résistant</i> convient à un matériau solide ; <i>convaincant</i> à un argument solide ; <i>consistant</i> à un repas solide.', '<b>Je remplace le mot :</b> Le bois du pont est <b>résistant</b> : il supporte sans se briser le poids des voyageurs.', '<b>Je vérifie</b> le sens et l\'accord de l\'adjectif.'],
  }, [{ t: 'résistant', ok: true }, { t: 'convaincant' }, { t: 'consistant' }], () => 0.99);
}
