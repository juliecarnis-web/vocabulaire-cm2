// Contenus pédagogiques : leçon (« Je retiens ») et méthode en 4 étapes, repris des fiches et des mémos de l'enseignante.
// À modifier librement : le texte est du HTML simple (<b>, <i>, <br>). La typographie (’, espaces insécables) est posée par typo().
// Une notion sans contenu ici est affichée « Bientôt ».
import { deepTypo } from '../lib.js';
import { img } from '../viz.js';

// Progression de la classe (00 à 13), titres repris du sommaire du manuel.
const PROG = [
  ['00', 'Je trouve un mot grâce au contexte', 'Le contexte'],
  ['01', 'Je regroupe les mots par catégories', 'Les catégories de mots'],
  ['02', "J'utilise des mots de sens proche", 'Les synonymes'],
  ['03', "J'utilise des mots de sens contraire", 'Les antonymes'],
  ['04', "Je reconnais les mots d'une même famille", 'Les familles de mots'],
  ['05', "Je distingue les différents sens d'un mot", "Les différents sens d'un mot"],
  ['06', "J'utilise le dictionnaire", 'Le dictionnaire'],
  ['07', 'Je réemploie les mots appris', 'Le réemploi des mots'],
  ['08', 'Je construis des mots avec des préfixes', 'Les préfixes'],
  ['09', 'Je construis des mots avec des suffixes', 'Les suffixes'],
  ['10', 'Je comprends les expressions imagées', 'Sens propre et sens figuré'],
  ['11', "J'adapte mon vocabulaire à la situation", 'Les registres de langue'],
  ['12', 'Je transforme les mots en changeant leur classe grammaticale', 'Changer de classe grammaticale'],
  ['13', 'Je comprends et je construis des mots composés', 'Les mots composés'],
];

const viz = (html, caption = '') => ({ t: 'phrase', html, caption });
const tree = (top, sub, leaves) => ({ t: 'html', html: `<figure class="arbre"><div class="top"><b>${top}</b><small>${sub}</small></div><ul>${leaves.map((l) => `<li>${l}</li>`).join('')}</ul></figure>` });
/** Mots illustrés : [image, mot ou phrase, explication]. */
const cartes = (rows, { larges = false, titre = '' } = {}) => ({ t: 'html', html: `${titre ? `<p class="viz-titre">${titre}</p>` : ''}<div class="cartes${larges ? ' larges' : ''}">${rows.map(([i, m, s]) => `<div class="carte"><span class="cimg">${img(i)}</span><span><b class="cm">${m}</b></span>${s ? `<small>${s}</small>` : ''}</div>`).join('')}</div>` });
const tableau = (tete, rows) => ({ t: 'html', html: `<table class="vtab"><thead><tr>${tete.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>` });
/** Feuille d'arbre illustrée. */
const fi = (i, m) => `<span class="aimg">${img(i)}</span>${m}`;
const nest = (a, b, c) => ({ t: 'html', html: `<figure class="boites"><div>${a}<div>${b}<div>${c}</div></div></div></figure>` });
const fan = (word, rows) => ({ t: 'html', html: `<figure class="eventail"><b>${word}</b><ul>${rows.map((r) => `<li>${r}</li>`).join('')}</ul></figure>` });

const dico = { t: 'html', html: `<div class="dico"><div class="rep"><span>souffle</span><span>214</span><span>souris</span></div><div class="art"><span class="ent">source</span> <i>n. f.</i><br><b>1.</b> Endroit où l'eau jaillit naturellement du sol.<br><b>2.</b> Origine de quelque chose.<br><b>3.</b> Document ou personne qui fournit une information.</div></div><p><b>souffle</b> et <b>souris</b> sont les mots-repères ; <b>214</b> est le numéro de page ; <b>source</b> est l'entrée ; <b>n. f.</b> indique la classe grammaticale : nom féminin. <i>(Article reconstitué)</i></p>` };

const CONTENT = {
  // ───────────────────────── 00
  '00': {
    modele: 'telescope',
    retiens: {
      points: [
        "Le <b>contexte</b>, c'est l'ensemble des mots, des phrases et des informations qui entourent un mot et qui aident à comprendre son sens.",
        "Un <b>indice</b> est un élément qui aide à trouver ou à comprendre une information.",
        "Les <b>indices de sens</b> m'aident à comprendre la situation. Les <b>indices grammaticaux</b> m'aident à déterminer la classe grammaticale et la forme du mot attendu.",
        "Le contexte m'aide aussi à comprendre un mot inconnu : <i>Le voyageur est <b>exténué</b> : il n'a plus la force d'avancer.</i> → <i>exténué</i> signifie extrêmement fatigué.",
      ],
      idea: "<b>1.</b> Je lis → <b>2.</b> je repère les indices → <b>3.</b> je trouve le mot → <b>4.</b> je vérifie et j'écris.",
      traps: [
        "Un mot peut aller avec le début de la phrase, mais pas avec la fin : je lis <b>toute</b> la phrase.",
        "Le petit mot placé devant le trou est un indice : <i>une …</i> annonce un nom féminin singulier.",
      ],
      viz: [viz('Le <b>marin</b> utilise <u>une</u> <span class="trou"></span> pour <b>s\'orienter</b> et trouver le <b>nord</b>.', "Indices de sens : marin, s'orienter, nord. Indice grammatical : « une » annonce un nom féminin singulier. Mot trouvé : boussole."), cartes([['boussole', 'une boussole', 'Mot trouvé grâce aux indices : marin, s\'orienter, nord.'], ['extenue', 'exténué', 'Il n\'a plus la force d\'avancer : extrêmement fatigué.']], { larges: true })],
    },
    procedure: [
      { title: 'Je lis.', text: 'Je lis toute la phrase pour comprendre la situation.' },
      { title: 'Je repère les indices.', text: "Je recherche les mots qui m'aident à trouver le sens et la forme grammaticale attendus." },
      { title: 'Je trouve le mot.', text: 'Je choisis un mot qui correspond aux indices et qui convient à la phrase.' },
      { title: "Je vérifie et j'écris.", text: "Je relis la phrase complétée, puis je la recopie et j'indique les indices utilisés." },
    ],
  },
  // ───────────────────────── 01
  '01': {
    retiens: {
      points: [
        "Une <b>catégorie</b> est un ensemble d'éléments possédant une ou plusieurs caractéristiques communes.",
        "Le <b>mot générique</b> (hyperonyme) désigne une catégorie générale : <i>oiseau</i>.",
        "Les <b>mots spécifiques</b> (hyponymes) désignent des sortes particulières d'éléments de cette catégorie : <i>merle, hirondelle, mésange, aigle</i>.",
        "Les catégories peuvent s'emboîter : <i>oiseau</i> est un hyponyme d'<i>animal</i>, mais un hyperonyme de <i>merle</i>.",
        "On peut aussi catégoriser des verbes et des adjectifs : <i>marcher, courir, ramper</i> sont des manières de se déplacer.",
      ],
      idea: "Pour les noms, je peux utiliser : « <b>Un(e) … est une sorte de …</b> » : un merle est une sorte d'oiseau.",
      traps: [
        "Un <b>thème</b> n'est pas une catégorie : <i>chien, laisse</i> et <i>niche</i> appartiennent au même <b>champ lexical</b>, mais une laisse et une niche ne sont pas des animaux.",
        "Je donne un nom <b>précis</b> à la catégorie : <i>polygones</i> plutôt que <i>choses</i>.",
      ],
      viz: [tree('OISEAU', 'mot générique / hyperonyme', [fi('merle', 'merle'), fi('hirondelle', 'hirondelle'), fi('mesange', 'mésange'), fi('aigle', 'aigle')]), tree('ARBRE', 'mot générique / hyperonyme', [fi('chene', 'chêne'), fi('bouleau', 'bouleau'), fi('hetre', 'hêtre'), fi('erable', 'érable')]), nest('ANIMAL', 'OISEAU', 'MERLE')],
    },
    procedure: [
      { title: 'Je lis les mots.', text: 'Je comprends le sens de chacun.' },
      { title: 'Je repère leurs points communs.', text: 'Je recherche les caractéristiques qui rapprochent certains mots.' },
      { title: 'Je regroupe et je nomme.', text: 'Je rassemble les mots par catégories et je donne un nom précis à chaque groupe.' },
      { title: 'Je vérifie.', text: "Je m'assure que chaque mot correspond bien à sa catégorie et qu'aucun mot n'a été oublié.<br>Pour les noms : <i>« Un(e) … est une sorte de … »</i>" },
    ],
  },
  // ───────────────────────── 02
  '02': {
    modele: 'pont',
    retiens: {
      points: [
        "Les <b>synonymes</b> sont des mots qui ont un sens identique ou proche dans un contexte donné.",
        "Pour remplacer un mot par un synonyme, je respecte sa <b>classe grammaticale</b> : <i>maison – demeure</i> (noms), <i>marcher – cheminer</i> (verbes), <i>joli – beau</i> (adjectifs).",
        "Le choix du synonyme dépend du <b>contexte</b> : un homme <i>fort</i> est <i>robuste</i>, un vent <i>fort</i> est <i>violent</i>.",
        "Une <b>nuance de sens</b> est une légère différence de signification. Les synonymes peuvent exprimer des <b>intensités</b> différentes : <i>mécontent → irrité → furieux</i>.",
      ],
      idea: "Je comprends le sens, je tiens compte du contexte, je remplace le mot, puis je vérifie le sens et les accords.",
      traps: [
        "Deux mots synonymes ne peuvent pas toujours être utilisés l'un à la place de l'autre.",
        "Après le remplacement, je vérifie le <b>déterminant</b> et les <b>accords</b>.",
      ],
      viz: [cartes([['fleur', 'joli – beau', 'adjectifs'], ['marcher', 'marcher – cheminer', 'verbes'], ['maison', 'maison – demeure', 'noms']]), cartes([['tissu', 'un tissu <u>doux</u>', '→ soyeux'], ['climat', 'un climat <u>doux</u>', '→ tempéré'], ['regard', 'un regard <u>doux</u>', '→ tendre']], { titre: 'Un même mot a des synonymes différents selon le contexte :' }), fan('FORT', ['un homme <b>fort</b> → robuste', 'un vent <b>fort</b> → violent', 'une odeur <b>forte</b> → intense']), viz('mécontent <b>→</b> irrité <b>→</b> furieux', "De moins fort à plus fort : une nuance d'intensité.")],
    },
    procedure: [
      { title: 'Je lis et je comprends.', text: 'Je lis toute la phrase pour comprendre le sens du mot en gras.' },
      { title: 'Je choisis un synonyme.', text: 'Je recherche dans la liste le mot de sens proche le mieux adapté au contexte.' },
      { title: 'Je remplace le mot.', text: 'Je recopie la phrase en utilisant le synonyme choisi. Je modifie si nécessaire le déterminant ou les accords.' },
      { title: 'Je vérifie.', text: "Je m'assure que le sens général de la phrase est conservé et que la phrase reste grammaticalement correcte." },
    ],
  },
  // ───────────────────────── 03
  '03': {
    modele: 'conteur',
    retiens: {
      points: [
        "Les <b>antonymes</b> sont des mots qui ont un sens contraire dans un contexte donné.",
        "Ils appartiennent à la même <b>classe grammaticale</b> : <i>victoire ↔ défaite</i> (noms), <i>entrer ↔ sortir</i> (verbes), <i>généreux ↔ avare</i> (adjectifs).",
        "Certains antonymes se forment avec un <b>préfixe</b> : <i>possible ↔ <b>im</b>possible, obéir ↔ <b>dés</b>obéir, régulier ↔ <b>ir</b>régulier</i>.",
        "Le choix de l'antonyme dépend du <b>contexte</b> : une couleur <i>claire</i> ↔ <i>foncée</i>, une explication <i>claire</i> ↔ <i>confuse</i>.",
      ],
      idea: "Je comprends le sens, je choisis le contraire adapté, je remplace le mot, puis je vérifie le sens et les accords.",
      traps: [
        "Tous les antonymes ne se construisent pas avec un préfixe : <i>grand ↔ petit</i>.",
        "<b>Nier</b> n'est pas toujours exprimer le contraire : un objet qui n'est pas grand n'est pas nécessairement petit, il peut être de taille moyenne.",
      ],
      viz: [cartes([['porte-ouverte', 'ouverte', 'La porte est ouverte.'], ['porte-fermee', 'fermée', 'ouverte ↔ fermée'], ['sentier-etroit', 'étroit', 'Le sentier est étroit.'], ['sentier-large', 'large', 'étroit ↔ large']]), cartes([['soleil', 'un ciel clair', ''], ['nuage', 'un ciel couvert', 'clair ↔ couvert']]), fan('CLAIR', ['un ciel <b>clair</b> ↔ couvert', 'une couleur <b>claire</b> ↔ foncée', 'une explication <b>claire</b> ↔ confuse'])],
    },
    procedure: [
      { title: 'Je lis et je comprends.', text: 'Je lis toute la phrase pour comprendre le sens du mot en gras.' },
      { title: 'Je choisis un antonyme.', text: 'Je recherche dans la liste le mot de sens contraire adapté au contexte.' },
      { title: 'Je remplace le mot.', text: "Je recopie la phrase en utilisant l'antonyme choisi. Je modifie si nécessaire le déterminant ou les accords." },
      { title: 'Je vérifie.', text: "Je m'assure que le mot exprime bien le sens contraire et que la phrase reste grammaticalement correcte." },
    ],
  },
  // ───────────────────────── 04
  '04': {
    modele: 'jumelles',
    retiens: {
      points: [
        "Une <b>famille de mots</b> est un ensemble de mots qui ont une origine commune et un lien de sens.",
        "Le <b>radical</b> est l'élément central d'un mot : il porte le sens commun aux mots de la famille.",
        "Le radical peut rester identique : <i><b>jardin</b> – <b>jardin</b>ier – <b>jardin</b>age</i>, ou se transformer : <i><b>fleur</b> – <b>flor</b>al – <b>flor</b>aison</i>.",
        "Certaines transformations sont plus importantes : <i>lire – lecture – lecteur – lisible</i>.",
        "Un <b>mot dérivé</b> est formé en ajoutant un préfixe ou un suffixe à un radical.",
      ],
      idea: "Pour identifier une famille de mots, je tiens compte de la <b>construction</b> des mots <b>et</b> de leur <b>sens</b>.",
      traps: [
        "<b>Ressemblance de forme uniquement :</b> <i>terre / terrible</i>. Ces mots se ressemblent, mais n'ont pas la même origine.",
        "<b>Proximité de sens uniquement :</b> <i>terre / sol</i>. Ces mots ont un sens proche, mais n'appartiennent pas à la même famille.",
      ],
      viz: [cartes([['jardinier', '<u>jardin</u> – <u>jardin</u>ier – <u>jardin</u>age', 'Radical stable'], ['fleurs', '<u>fleur</u> – <u>flor</u>al – <u>flor</u>aison', 'Radical transformé'], ['livre', '<u>li</u>re – <u>lec</u>ture – <u>lec</u>teur – <u>lis</u>ible', 'Transformation plus importante']], { larges: true }), cartes([['chanteur', 'chant – chanson – chanteur – chanter', 'Même famille : l\'idée de chanter.'], ['champ', 'champ', 'Intrus ! Il ressemble à « chant », mais n\'a pas le même sens.']], { larges: true })],
    },
    procedure: [
      { title: 'Je lis et je comprends.', text: 'Je lis le mot en gras et je comprends son sens.' },
      { title: "J'observe la morphologie.", text: 'Je regarde comment les mots sont construits : je recherche un radical commun ou une forme transformée du radical.' },
      { title: 'Je vérifie le lien de sens.', text: "Je m'assure que les mots partagent un sens commun." },
      { title: 'Je sélectionne et je recopie.', text: "J'écarte les intrus et je recopie uniquement les mots appartenant à la même famille.<br><i>En cas de doute, je consulte un dictionnaire.</i>" },
    ],
  },
  // ───────────────────────── 05
  '05': {
    modele: 'journaliste',
    retiens: {
      points: [
        "Un même mot peut avoir plusieurs sens : on dit qu'il est <b>polysémique</b>.",
        "La <b>polysémie</b> est la propriété d'un mot qui possède plusieurs sens.",
        "C'est le <b>contexte</b> qui permet de déterminer le sens dans lequel le mot est employé.",
        "Dans un dictionnaire, les différents sens d'un mot sont souvent <b>numérotés</b>.",
      ],
      idea: "Le mot reste le même, mais sa <b>signification change</b> : les indices du contexte permettent de choisir le sens qui convient.",
      traps: ["Je ne choisis pas systématiquement le sens que je connais le mieux !", "Je relis la phrase avec la définition choisie : si elle n'a plus de sens, je change de définition."],
      viz: [cartes([['bouton-rose', 'un <u>bouton</u> de rose', 'Une fleur qui ne s\'est pas encore ouverte.'], ['bouton-chemise', 'un <u>bouton</u> de chemise', 'Une petite pièce servant à fermer un vêtement.'], ['bouton-sonnette', 'un <u>bouton</u> de sonnette', 'Une commande sur laquelle on appuie.']], { larges: true, titre: 'Le mot « bouton »' }), cartes([['rayon-soleil', 'un <u>rayon</u> de soleil', 'Un faisceau de lumière.'], ['rayon-roue', 'un <u>rayon</u> de roue', 'Une tige reliant le moyeu à la jante.'], ['rayon-magasin', 'un <u>rayon</u> de magasin', 'Un espace où sont présentés des produits.']], { larges: true, titre: 'Le mot « rayon »' })],
    },
    procedure: [
      { title: 'Je lis la phrase en entier.', text: 'Je repère le mot dont je dois déterminer le sens.' },
      { title: 'Je recherche les indices du contexte.', text: "J'observe les mots qui l'entourent et je comprends la situation." },
      { title: 'Je compare les différentes définitions.', text: "J'élimine celles qui ne correspondent pas au contexte." },
      { title: "Je vérifie mon choix et j'écris.", text: "Je reformule la phrase pour vérifier que le sens est conservé, puis j'indique la définition qui convient." },
    ],
  },
  // ───────────────────────── 06
  '06': {
    modele: 'scientifique',
    retiens: {
      points: [
        "Dans le dictionnaire, les mots sont classés dans l'<b>ordre alphabétique</b>. Les <b>mots-repères</b>, en haut de la page, facilitent la recherche.",
        "L'<b>entrée</b> est la forme sous laquelle un mot est répertorié : le nom au singulier, l'adjectif au masculin singulier, le verbe à l'infinitif.",
        "Un <b>article</b> réunit les informations données à propos d'un mot : sa classe grammaticale, ses définitions, des exemples.",
        "Les <b>abréviations</b> sont des formes raccourcies : <b>n. m.</b> nom masculin, <b>n. f.</b> nom féminin, <b>v.</b> verbe, <b>adj.</b> adjectif, <b>adv.</b> adverbe, <b>syn.</b> synonyme, <b>contr.</b> contraire.",
      ],
      idea: "Je retrouve la forme de référence, je recherche dans l'ordre alphabétique, puis je choisis la <b>définition adaptée au contexte</b>.",
      traps: ["Je ne cherche pas <i>généreuses</i>, mais <b>généreux</b> ; je ne cherche pas <i>gravissent</i>, mais <b>gravir</b>.", "La première définition n'est pas toujours la bonne : je les lis toutes."],
      viz: [dico, tableau(['Classe grammaticale', 'Mot dans la phrase', 'Forme à rechercher'], [['Nom', 'voyageurs', '<b>voyageur</b> (singulier)'], ['Verbe', 'bondissaient', '<b>bondir</b> (infinitif)'], ['Adjectif', 'courageuses', '<b>courageux</b> (masculin singulier)'], ['Adverbe', 'prudemment', '<b>prudemment</b> (invariable)']])],
    },
    procedure: [
      { title: 'Je retrouve la forme du mot à rechercher.', text: "Je cherche le singulier, l'infinitif ou le masculin singulier si nécessaire." },
      { title: 'Je le cherche.', text: "J'utilise l'ordre alphabétique et les mots-repères." },
      { title: 'Je note les informations.', text: 'Je note le numéro de page, le mot recherché et sa classe grammaticale.' },
      { title: 'Je choisis la définition.', text: 'Je choisis la définition qui correspond au contexte.' },
    ],
  },
  // ───────────────────────── 07
  '07': {
    modele: 'cavalier',
    retiens: {
      points: [
        "<b>Réemployer</b> un mot, c'est l'utiliser dans une nouvelle situation en respectant son sens.",
        "Le <b>vocabulaire passif</b> : l'ensemble des mots que je comprends. Le <b>vocabulaire actif</b> : l'ensemble des mots que je suis capable d'utiliser.",
        "Le <b>contexte</b> doit contenir suffisamment d'indices pour permettre au lecteur de comprendre le mot.",
        "Pour bien réemployer un mot, je dois connaître son sens, respecter sa classe grammaticale et les accords, et donner des indices.",
      ],
      idea: "Connaître un mot, c'est aussi <b>savoir l'utiliser</b>.",
      traps: ["<i>Le guide est vigoureux.</i> : la phrase est correcte, mais elle ne donne <b>aucun indice</b> sur le sens du mot.", "Je vérifie la <b>cohérence</b>, c'est-à-dire le lien logique entre les informations de ma phrase ou de mon texte."],
      viz: [cartes([['passif', 'vocabulaire passif', 'Je reconnais et je comprends le mot.'], ['actif', 'vocabulaire actif', 'Je sais utiliser le mot à bon escient.']], { larges: true }), cartes([['randonneurs', 'ascension – vigoureux – franchir', 'Le guide est <b>vigoureux</b> : <u>il soulève sans difficulté de lourds sacs</u>. Les voyageurs commencent leur <b>ascension</b> : <u>ils montent vers le sommet</u>.']], { larges: true })],
    },
    procedure: [
      { title: 'Je me rappelle le sens.', text: 'Je me rappelle le sens des mots proposés. En cas de doute, je consulte le dictionnaire.' },
      { title: "J'imagine une situation.", text: 'J\'imagine une situation dans laquelle je peux les utiliser.' },
      { title: "J'écris.", text: "J'écris en donnant des indices sur leur sens." },
      { title: 'Je me relis.', text: 'Je me relis et je vérifie le sens, les accords et la conjugaison.' },
    ],
  },
  // ───────────────────────── 08
  '08': {
    modele: 'juge',
    retiens: {
      points: [
        "Un <b>préfixe</b> se place avant le radical. Il permet de former un nouveau mot dont le sens est différent.",
        "<b>re-</b> + construire → <b>re</b>construire : construire de nouveau.",
        "Le préfixe modifie le sens du mot, mais conserve le plus souvent sa <b>classe grammaticale</b> : <i>patient → <b>im</b>patient</i> (adjectifs).",
        "Le préfixe <b>in-</b> devient souvent <b>im-</b> devant m, b ou p, <b>il-</b> devant l et <b>ir-</b> devant r.",
      ],
      idea: "Le préfixe se place au <b>début</b> du mot et modifie son <b>sens</b>.",
      traps: ["Les premières lettres d'un mot ne constituent pas toujours un préfixe : <i><b>re</b>lire</i> (oui), <i>renard</i> (non).", "Je vérifie que le mot construit <b>existe</b> et convient à la phrase."],
      viz: [cartes([['mur', '<u>re</u>construire', 'construire de nouveau'], ['planter', '<u>re</u>planter', 'planter une nouvelle fois']], { larges: true }), tableau(['Préfixes', 'Sens', 'Exemples'], [['<b>in-, im-, il-, ir-</b>', 'contraire, absence', 'injuste, impatient, illisible, irrégulier'], ['<b>a-</b>', 'absence, contraire', 'anormal, asymétrique'], ['<b>dé-, dés-</b>', 'action inverse, contraire', 'défaire, désobéir'], ['<b>mé-</b>', 'idée négative', 'mécontent'], ['<b>re-, ré-</b>', 'de nouveau', 'relire, réécrire'], ['<b>pré-</b>', 'avant', 'prévoir, préchauffer'], ['<b>sur-, super-</b>', 'au-dessus, excès', 'surcharger, supersonique'], ['<b>co-</b>', 'ensemble', 'cohabiter, coopérer'], ['<b>contre-</b>', 'opposition', 'contredire'], ['<b>sous-</b>', 'en dessous, insuffisance', 'sous-estimer, sous-alimenté']])],
    },
    procedure: [
      { title: 'Je lis la phrase.', text: 'Je lis la phrase pour comprendre le sens attendu.' },
      { title: 'Je choisis le préfixe.', text: 'Je choisis le préfixe qui convient.' },
      { title: 'Je construis le mot.', text: "Je l'ajoute au mot et je vérifie son orthographe." },
      { title: 'Je relis.', text: 'Je relis la phrase pour vérifier son sens.' },
    ],
  },
  // ───────────────────────── 09
  '09': {
    modele: 'princesse',
    retiens: {
      points: [
        "Un <b>suffixe</b> se place après le radical pour former un nouveau mot.",
        "Il modifie son sens et peut changer sa <b>classe grammaticale</b> : <i>danger</i> (nom) → <i>danger<b>eux</b></i> (adjectif).",
        "Parfois, la classe ne change pas : <i>jardin → jardin<b>et</b></i> (deux noms).",
        "Le radical peut se transformer : <i>triste → trist<b>esse</b>, joie → joy<b>eux</b>, doux → douce<b>ment</b></i>.",
      ],
      idea: "J'observe les indices grammaticaux : <b>de quelle classe de mot ai-je besoin ?</b>",
      traps: ["Un même suffixe peut former un nom (<i>déplace<b>ment</b></i>) ou un adverbe (<i>douce<b>ment</b></i>).", "Je modifie la fin du radical si nécessaire et je vérifie l'orthographe."],
      viz: [cartes([['pont-fragile', 'fragile → fragil<u>ité</u>', 'La <b>fragilité</b> du pont inquiète le voyageur : « la » annonce un nom.<br>Ce pont est <b>dangereux</b> : adjectif.<br>Le voyageur avance <b>lentement</b> : adverbe.']], { larges: true }), tableau(['Classe / sens', 'Suffixes', 'Exemples'], [['Nom : action', '<b>-age, -ment, -ation</b>', 'lavage, déplacement, observation'], ['Nom : qualité', '<b>-ité, -té, -esse, -eur, -ance</b>', 'fragilité, beauté, richesse, lenteur, élégance'], ['Nom : personne', '<b>-eur, -ateur, -iste</b>', 'chanteur, animateur, cycliste'], ['Adjectif', '<b>-eux, -able, -ible, -ique</b>', 'dangereux, lavable, lisible, magique'], ['Adverbe', '<b>-ment</b>', 'calmement, doucement'], ['Verbe', '<b>-ifier, -iser</b>', 'simplifier, moderniser']])],
    },
    procedure: [
      { title: 'Je lis la phrase.', text: 'Je lis la phrase pour comprendre le sens attendu.' },
      { title: "J'observe les indices grammaticaux.", text: 'De quelle classe de mot ai-je besoin ?' },
      { title: 'Je choisis le suffixe adapté.', text: 'Je tiens compte de la classe grammaticale et du sens recherché.' },
      { title: 'Je construis le mot.', text: 'Je modifie sa forme si nécessaire et je vérifie son orthographe.' },
    ],
  },
  // ───────────────────────── 10
  '10': {
    modele: 'glace-figure',
    retiens: {
      points: [
        "Le <b>sens propre</b> est le sens littéral d'un mot ou d'une expression, sans image.",
        "Le <b>sens figuré</b> est un emploi qui utilise une image pour exprimer une autre idée.",
        "Une <b>expression imagée</b> est un ensemble de mots employés au sens figuré : <i>donner sa langue au chat</i> → renoncer à trouver la réponse.",
        "C'est le <b>contexte</b> qui permet de distinguer le sens propre du sens figuré.",
      ],
      idea: "Sens propre : sens <b>littéral</b>. Sens figuré : idée exprimée par une <b>image</b>.",
      traps: ["On ne peut pas toujours comprendre une expression imagée <b>mot à mot</b>.", "Une même expression peut être employée au sens propre dans une phrase et au sens figuré dans une autre."],
      viz: [cartes([['glace-propre', 'Le pêcheur <u>brise la glace</u>.', '<b>Sens propre</b> : il casse réellement la glace.'], ['glace-figure', 'La nouvelle élève <u>brise la glace</u>.', '<b>Sens figuré</b> : elle fait disparaître la gêne entre les personnes.'], ['loup', 'Le loup <u>dévore</u> sa proie.', '<b>Sens propre</b> : manger avec avidité.'], ['lecteur', 'L\'élève <u>dévore</u> un roman.', '<b>Sens figuré</b> : lire avec passion.'], ['tendre-main', 'Elle <u>tend la main</u> pour attraper le panier.', '<b>Sens propre</b> : elle avance réellement sa main.'], ['aider', 'Les habitants <u>tendent la main</u> aux familles.', '<b>Sens figuré</b> : ils leur viennent en aide.']], { larges: true })],
    },
    procedure: [
      { title: "Je repère l'expression.", text: "Je lis la phrase et je repère l'expression en gras." },
      { title: 'Je recherche les indices.', text: 'Je recherche les indices donnés par le contexte.' },
      { title: 'Sens propre ou sens figuré ?', text: "Je détermine si l'expression est employée au sens propre ou au sens figuré." },
      { title: 'Je choisis sa signification.', text: "Je choisis sa signification et je vérifie qu'elle convient au contexte." },
    ],
  },
  // ───────────────────────── 11
  '11': {
    modele: 'oasis',
    retiens: {
      points: [
        "On peut exprimer une même idée avec des mots différents selon son <b>interlocuteur</b> (la personne à laquelle on s'adresse) et la situation : ce sont les <b>registres de langue</b>.",
        "<b>Registre familier</b> : échanges détendus avec des personnes proches.",
        "<b>Registre courant</b> : la plupart des situations quotidiennes, à l'oral comme à l'écrit.",
        "<b>Registre soutenu</b> : vocabulaire recherché, notamment dans les situations formelles ou les textes littéraires.",
      ],
      idea: "Aucun registre n'est meilleur qu'un autre : je choisis celui qui <b>convient à la situation</b>.",
      traps: ["Pour choisir, je me pose trois questions : <b>À qui</b> est-ce que je m'adresse ? <b>Où et quand</b> ? <b>Pourquoi</b> ?", "Les trois registres peuvent être employés à l'oral comme à l'écrit."],
      viz: [cartes([['fringuer', 'Je vais <u>me fringuer</u> pour la fête !', '<b>Familier</b> : entre amis.'], ['habiller', 'Va <u>t\'habiller</u> pour la fête.', '<b>Courant</b> : situation habituelle.'], ['vetir', 'Le prince <u>se vêtit</u> de ses plus beaux habits.', '<b>Soutenu</b> : récit littéraire.'], ['reg-familier', '« Il faut <u>se grouiller</u> ! »', '<b>Familier</b>'], ['reg-courant', '« Il faut <u>se dépêcher</u>. »', '<b>Courant</b>'], ['reg-soutenu', '« Il nous faut nous <u>hâter</u>. »', '<b>Soutenu</b>']], { larges: true }), tableau(['Familier', 'Courant', 'Soutenu'], [['un bouquin', 'un livre', 'un ouvrage'], ['bouffer', 'manger', 'se sustenter'], ['moche', 'laid', 'disgracieux'], ['crevé', 'épuisé', 'exténué'], ['une baraque', 'une maison', 'une demeure'], ['piger', 'comprendre', 'appréhender']])],
    },
    procedure: [
      { title: "J'identifie la situation.", text: 'Qui parle ? À qui ? Dans quelles circonstances ?' },
      { title: 'Je repère le sens attendu.', text: 'Je repère le sens attendu du mot à choisir.' },
      { title: 'Je choisis le registre.', text: 'Je choisis le registre adapté à la situation.' },
      { title: 'Je complète et je vérifie.', text: "Je complète la phrase, j'indique le registre employé et je vérifie mon choix." },
    ],
  },
  // ───────────────────────── 12
  '12': {
    modele: 'roi',
    retiens: {
      points: [
        "Les mots d'une même famille partagent une origine et un sens commun. Ils peuvent appartenir à des <b>classes grammaticales</b> différentes : <i>courage</i> (nom), <i>encourager</i> (verbe), <i>courageux</i> (adjectif), <i>courageusement</i> (adverbe).",
        "Pour transformer un mot, je peux ajouter un suffixe (<i>lent → lentement</i>), retirer un suffixe (<i>calmement → calme</i>), modifier la terminaison (<i>observation → observer</i>) ou modifier le radical (<i>lire → lecture</i>).",
        "La <b>nominalisation</b> permet notamment de passer d'un verbe ou d'un adjectif à un nom : <i>observer → l'observation, triste → la tristesse</i>.",
        "Un <b>nom abstrait</b> désigne une idée, une qualité, un sentiment ou un état : <i>la générosité</i>.",
      ],
      idea: "Le mot obtenu doit <b>exister</b>, appartenir à la <b>classe demandée</b> et garder un <b>lien de sens</b> avec le mot de départ.",
      traps: ["Changer de forme n'est pas changer de classe : <i>courageux → courageuse</i> reste un adjectif ; <i>courageux → courage</i> change de classe.", "J'adapte le mot aux accords ou à la conjugaison."],
      viz: [cartes([['riviere', 'lenteur – lent – ralentir – lentement', '<b>Nom</b> : la <b>lenteur</b> du courant. <b>Adjectif</b> : le courant est <b>lent</b>.<br><b>Verbe</b> : les rochers <b>ralentissent</b> le courant. <b>Adverbe</b> : l\'eau s\'écoule <b>lentement</b>.']], { larges: true }), tableau(['Classe', 'Indices pour la reconnaître'], [['<b>Nom</b>', 'Peut généralement être accompagné d\'un déterminant.'], ['<b>Verbe</b>', 'Peut se conjuguer.'], ['<b>Adjectif</b>', 'Caractérise un nom et s\'accorde avec lui.'], ['<b>Adverbe</b>', 'Précise notamment un verbe, un adjectif ou un autre adverbe. Il est invariable.']])],
    },
    procedure: [
      { title: 'Je repère la classe demandée.', text: 'Je lis la phrase et je repère la classe grammaticale demandée.' },
      { title: 'Je recherche un mot de la même famille.', text: 'Je recherche un mot de la même famille qui correspond au sens attendu.' },
      { title: 'Je transforme le mot.', text: 'Je transforme le mot en modifiant sa forme si nécessaire.' },
      { title: 'Je complète et je vérifie.', text: "Je complète la phrase et je vérifie le sens, la classe grammaticale, l'orthographe et les accords." },
    ],
  },
  // ───────────────────────── 13
  '13': {
    modele: 'arc-en-ciel',
    retiens: {
      points: [
        "Un <b>mot composé</b> est formé en associant plusieurs mots ou éléments porteurs de sens : <i>chou + fleur → chou-fleur</i>.",
        "Un <b>mot dérivé</b> est formé en ajoutant un préfixe ou un suffixe à un radical : <i>re- + lire → relire</i>.",
        "Un mot composé peut s'écrire de différentes façons : éléments <b>soudés</b>, avec un <b>trait d'union</b>, avec un <b>mot de liaison</b>.",
        "Certains mots sont formés d'éléments d'origine grecque ou latine : <i>micro-</i> (petit) + <i class=nw>-scope</i> (observer) → <i>microscope</i>.",
      ],
      idea: "Un mot composé constitue une <b>unité de sens</b> : une pomme de terre ≠ une pomme du jardin.",
      traps: ["Le sens du mot composé ne correspond pas toujours à la simple addition du sens de ses éléments : un <i>poisson-chat</i> n'est pas un chat.", "Je respecte les traits d'union et les mots de liaison : <i>arc-en-ciel</i>, <i>pomme de terre</i>."],
      viz: [cartes([['portefeuille', 'portefeuille', 'Éléments soudés'], ['cerf-volant', 'cerf-volant', 'Trait d\'union'], ['pomme-de-terre', 'pomme de terre', 'Mot de liaison'], ['arc-en-ciel', 'arc-en-ciel', 'Mot de liaison et traits d\'union']]), cartes([['chou-fleur', 'chou-fleur', 'chou + fleur'], ['rouge-gorge', 'rouge-gorge', 'Un oiseau au poitrail orangé.'], ['poisson-chat', 'poisson-chat', 'Ses barbillons rappellent les moustaches d\'un chat.'], ['microscope', 'microscope', 'micro- (petit) + -scope (observer)']]), tableau(['Élément', 'Signification', 'Exemple'], [['<b>micro-</b>', 'petit', 'microscope'], ['<b>télé-</b>', 'à distance', 'télescope'], ['<b>chrono-</b>', 'temps', 'chronomètre'], ['<b>géo-</b>', 'terre', 'géographie'], ['<b>-mètre</b>', 'mesure', 'chronomètre'], ['<b>-graphie</b>', 'écriture, description', 'géographie'], ['<b>aqua-</b>', 'eau', 'aquaculture'], ['<b>horti-</b>', 'jardin', 'horticulture']])],
    },
    procedure: [
      { title: 'Je lis la phrase.', text: 'Je lis la phrase pour comprendre le sens attendu.' },
      { title: "J'associe les éléments.", text: "J'associe les éléments pour former un mot composé qui existe." },
      { title: 'Je respecte son orthographe.', text: "Mots soudés ou séparés, traits d'union et mots de liaison." },
      { title: 'Je complète et je vérifie.', text: 'Je complète la phrase et je vérifie que le mot composé convient au contexte.' },
    ],
  },
};

export const NOTIONS = deepTypo(PROG.map(([id, title, short]) => ({ id, n: id, title, short, ready: !!CONTENT[id], ...(CONTENT[id] || {}) })));
export const byId = Object.fromEntries(NOTIONS.map((n) => [n.id, n]));
export const READY = NOTIONS.filter((n) => n.ready);
