// Situations d'écriture du Bonus « J'écris un texte ». RÉDIGÉ POUR L'APPLICATION → À VALIDER.
// Cohérence avec le corpus : chaque situation est écrite pour UNE liste (la première). Elle n'accepte d'autres listes que si leurs mots y ont leur place,
// et seulement leurs mots « passe-partout » (PASSE). Les mots de la dernière colonne sont écartés du tirage, car ils obligeraient à une phrase artificielle.
// liste;listes compatibles | type d'écrit | situation de départ | registres possibles (c courant, s soutenu, f familier) | mots écartés
import { typo } from '../lib.js';

const L = `
0;1,2,3,8|Récit|Pendant une randonnée, un promeneur fait une mauvaise chute. Un médecin vient à son secours. Raconte la scène.|c,s|odorat,ouïe,oculaire,rugosité
0;1,6,8,9|Description|Sa lampe vient de s'éteindre : au fond d'une grotte, un explorateur ne voit plus rien. Décris ce que son corps ressent et ce qu'il perçoit grâce à ses autres sens.|c,s|auscultation,ausculter,teint,oculaire,colonne vertébrale,vertèbre,pâle,sortilège,légende
0;1,4,5|Dialogue|Un malade imaginaire, persuadé d'être très souffrant, arrive chez le médecin. Écris leur conversation pendant l'examen.|c,s,f|rugosité,énigme,proclamer
0;1,2,3,6|Lettre|Après trois jours de course en montagne, un sportif écrit à sa famille pour lui raconter tout ce que son corps a supporté.|c,f|rugosité,odorat,ouïe,cruel,avare,rejeter
0;1,3,7|Récit|Enfermé dans un cachot sans lumière, un prisonnier malade reçoit la visite d'une guérisseuse. Raconte cette rencontre.|c,s|oculaire,joyeux,allégresse
1;0,3,4,9|Récit|Un enfant se perd au milieu d'une immense fête foraine. Raconte ce qu'il ressent, jusqu'au moment où il retrouve sa famille.|c,s|jalouser,remords,manipuler,palper,héberger,hôte,sortilège,légende,proclamer
1;2,3,4,5|Journal intime|Ton meilleur ami déménage demain, très loin. Écris dans ton journal ce que tu ressens.|c,f|effroi,effrayer,incrédule,cruel,avare,énigme,proclamer,robuste,vigoureux
1;2,3,4,5,7|Lettre|Un personnage a blessé son ami par des paroles trop dures. Il lui écrit pour lui demander pardon.|c,s|effroi,effrayer,allégresse,incrédule,énigme,robuste,vigoureux,héberger,hôte,proclamer,privilège
1;0,2,4|Portrait|Fais le portrait d'un personnage dont l'humeur change sans cesse, du matin jusqu'au soir.|c,s|sang-froid,palper,manipuler
2;1,3,4,7|Portrait|Fais le portrait physique et moral d'un roi ou d'une reine de conte.|c,s|attentivement
2;3,6,7|Petite annonce|Un seigneur cherche un chevalier pour protéger son château. Rédige l'annonce qui décrit la personne idéale… et celles qui ne doivent pas se présenter !|c,s|laideur,disgracieux,embellir,beauté,rougir,épuisement,exténué,rejeter,se réconcilier,désobéir
2;1,3,5,6,8,9|Récit|Deux frères que tout oppose partent ensemble chercher un trésor. Raconte leur aventure en montrant bien leurs différences de caractère.|c,s|embellir,laideur
2;0,1,9|Description|Un peintre fait le portrait d'un vieux marin. Décris ce marin tel que le peintre le voit.|c,s|renforcer,palper,sortilège,effrayer
3;1,2,6,8|Article de journal|Une tempête a détruit plusieurs maisons. Les habitants du village voisin s'organisent pour aider les familles. Rédige l'article du journal local.|c|savoir-vivre,parenté,apparenté,parental,se réconcilier,rougir,cruel,avare,arrogant,victoire,bondir,dévorer,féroce,aride
3;1,2,8,9|Lettre|Un voyageur a été reçu pendant une semaine par une famille qu'il ne connaissait pas. Il lui écrit pour la remercier.|c,s|rejeter,reloger,se réconcilier,apparenté,parental,cruel,avare,arrogant,effroi,effrayer,dévorer,féroce,sortilège
3;1,2,4,7|Récit|Deux familles fâchées depuis des années doivent passer la nuit sous le même toit à cause d'une tempête de neige. Raconte.|c,s|reloger,proclamer
3;1,2,4,5|Dialogue|Un nouvel élève, venu d'un pays lointain, arrive dans l'école. Écris sa conversation avec les élèves qui le reçoivent.|c,f|hébergement,héberger,reloger,hôte,parenté,apparenté,effroi,cruel,avare,proclamer
4;1,2,3,7|Dialogue|Deux voisins se disputent à cause d'un perroquet beaucoup trop bavard. Écris leur conversation.|c,f|porte-voix,proclamer,effroi,héberger,privilège,courageusement
4;1,5,7,9|Récit|Une étrange rumeur se répand dans le village. Raconte comment elle passe d'un habitant à l'autre, et ce qui arrive ensuite.|c,s|
4;1,2,5,6,7,8|Discours|Un animal de la forêt prend la parole devant tous les autres pour les convaincre de changer une règle. Écris son discours.|c,s|susurrer,se hisser,rougir,exténué
4;0,1,3,9|Description|C'est jour de marché. Décris la place du village en faisant entendre toutes les voix et tous les bruits.|c,s|démentir,argumenter,sortilège,légende,effroi,désespérer,angoisse,invisible,héberger,se réconcilier,douloureux
5;0,1,4,7,9|Récit policier|Le gâteau d'anniversaire a disparu juste avant la fête. Un jeune détective mène l'enquête. Raconte.|c,f|sortilège,légende,proclamer,douloureux
5;0,1,4,9|Dialogue|Dans un laboratoire, toutes les horloges se mettent à tourner à l'envers ! Un savant et son assistante cherchent pourquoi. Écris leur conversation.|c,s|chagrin,tristesse,odorat,légende
5;3,4,8,9|Lettre|Une exploratrice a trouvé un vieux message codé. Elle écrit à un ami savant pour lui demander son aide.|c,s|rejeter,se réconcilier,dévorer,féroce,moqueur
5;1,2,3,4,6|Portrait|Fais le portrait d'un vieux sage que tout le village vient consulter.|c,s|lisible,mémoriser,cruel,avare,arrogant,téméraire,bondir,se hisser,effroi,bruyant,moqueur
6;0,1,2,3,8,9|Récit|Une équipe tente d'atteindre un sommet où personne n'est jamais allé. Raconte cette expédition.|c,s|fortifier,avare,sortilège,odorat
6;0,1,2,4|Article de journal|Une jeune sportive inconnue arrive première à la grande course de montagne de la région. Rédige l'article.|c|fortifier,se hisser,cruel,avare,arrogant,effroi,effrayer,odorat,palper,manipuler,chuchoter
6;0,1,5,8,9|Journal de bord|Tu traverses l'océan, seul à bord d'une barque à rames. Écris une page de ton journal de bord.|c,f|ascension,escalader,gravir,victoire,torrent,boueux,marécage,aride,sortilège
6;1,2,3,4,5,7|Lettre|Un entraîneur écrit à son équipe, découragée après une défaite, pour lui redonner confiance.|c,f|ascension,escalader,gravir,effroi,cruel,avare,hôte,héberger,énigme,privilège,punir
7;0,1,2,3,4,5|Récit|Dans un royaume lointain, un serviteur est accusé d'un vol qu'il n'a pas commis. Raconte son histoire.|c,s|législation,couvre-feu,odorat
7;1,2,3,6|Lettre|Les habitants d'un royaume écrivent à leur roi pour lui demander de changer une loi.|s|innocence,rougir,avare,cruel,arrogant,bondir,se hisser,invincible,victoire,hôte,héberger
7;2,4,5,8|Dialogue|Au tribunal des animaux, un renard est accusé d'avoir vidé le garde-manger de l'ours. Écris la conversation entre le juge, le renard et l'ours.|c,s|couvre-feu,législation,proclamer
7;1,2,3,6|Portrait|Fais le portrait de deux rois : l'un est aimé de son peuple, l'autre est craint de tous.|c,s|innocence,législation,bondir,se hisser,exténué,hôte
7;1,8,9|Récit|Un royaume manque d'eau depuis des mois, et le roi garde la dernière source pour lui seul. Raconte ce que décident les habitants.|c,s|innocence,torrent,boueux,humide,marécage
8;0,1,9|Description|Décris un même paysage au fil des saisons, du printemps jusqu'à l'hiver.|c,s|oasis,dévorer,féroce,reboiser,prédateur,sortilège,palper,manipuler,douloureux,effroi,sang-froid
8;0,1,2,3,5,6,9|Récit|Une caravane traverse le désert. Il ne reste presque plus d'eau. Raconte la suite du voyage.|c,s|marécage,mûrier,reboiser,aquatique,boueux,éclosion,torrent,humide,déborder,avare,rejeter
8;3,5,6,9|Article documentaire|Une vallée abîmée par un incendie revit peu à peu. Explique dans un article comment la nature et les habitants lui redonnent vie.|c|oasis,féroce,dévorer,énigme,bondir,se hisser,hôte,héberger,sortilège,légende,rejeter,se réconcilier
8;0,1,2,4,9|Récit|Un petit animal quitte son nid pour la première fois et part à la rencontre du monde. Raconte cette grande journée.|c,s|reboiser,oasis,tarir,proclamer,avare,sortilège,légende
8;4,5,7|Dialogue|Le castor a construit un barrage : la moitié de la vallée est inondée, l'autre n'a plus d'eau. Les animaux se réunissent pour en parler. Écris leur conversation.|c,f|oasis,éclosion
9;1,2,4,7|Conte|Une magicienne maladroite transforme par erreur tous les habitants d'un village. Raconte.|c,s|télescope,longue-vue,astre,céleste,fable
9;0,1,4,5,6|Récit|Une nuit, une jeune astronome aperçoit dans le ciel une lumière que personne n'a jamais vue. Raconte.|c,s|fable,douloureux,palper,manipuler,odorat,vaincre,victoire
9;1,2,3,5,6,8|Carnet de voyage|Un navire approche d'une île qui n'existe sur aucune carte. Rédige une page du carnet du capitaine.|c,s|fable,télescope,avare,rougir,se réconcilier,sortilège
9;0,2,8|Portrait|Fais le portrait d'une créature imaginaire que personne n'a encore jamais rencontrée.|c,s|télescope,longue-vue,se hâter,fable,pâle
9;1,3,4,5|Dialogue|Au coin du feu, une grand-mère raconte une vieille histoire à son petit-fils, qui n'en croit pas un mot. Écris leur conversation.|c,f|télescope,longue-vue,sortilège,proclamer
`.trim().split('\n').map((l) => l.split('|'));

const S = (s) => (s || '').split(',').map((x) => x.trim()).filter(Boolean);
/** Dans chaque liste, les mots qui trouvent leur place dans presque toutes les histoires. */
export const PASSE = Object.fromEntries(Object.entries({
  0: 'odorat,ouïe,frissonner,manipuler,palper,douloureux,immobile,pâle,délicatement',
  1: 'chagrin,effroi,sang-froid,allégresse,angoisse,inquiétude,sérénité,tristesse,désespérer,effrayer,se réjouir,incrédule,joyeux,mécontent,serein',
  2: 'courage,générosité,rougir,arrogant,avare,cruel,généreux,loyal,robuste,sévère,téméraire,vigoureux,attentivement,courageusement',
  3: 'hôte,amitié,entraide,solidarité,accueillir,héberger,rejeter,se réconcilier,amical,bienveillant,chaleureusement',
  4: 'murmure,explication,opinion,chuchoter,confirmer,contredire,murmurer,proclamer,bruyant,moqueur,discrètement',
  5: 'énigme,hypothèse,réflexion,comprendre,conclure,déduire,prévoir,raisonner,réfléchir,logique',
  6: 'épuisement,détermination,persévérance,ténacité,victoire,bondir,se hisser,vaincre,exténué,invincible,persévérant,résolu,résolument',
  7: 'privilège,désobéir,juger,punir,équitable,impartial,injuste',
  8: 'crépuscule,marécage,torrent,dévorer,aride,boueux,féroce,humide',
  9: 'sortilège,imagination,légende,découvrir,imaginer,observer,se hâter,invisible,merveilleux,mystérieux',
}).map(([k, v]) => [k, v.split(',')]));

export const SITUATIONS = L.map(([li, type, texte, reg, sans], k) => {
  const [home, autres] = li.split(';');
  return { id: k, home, autres: S(autres), type, texte: typo(texte), registres: S(reg), sans: S(sans) };
});
export const REGISTRES = { c: 'courant', s: 'soutenu', f: 'familier' };

/** Le mot a-t-il sa place dans cette situation ? */
export const convient = (sit, e) => !sit.sans.includes(e.mot) && (e.liste === sit.home || (sit.autres.includes(e.liste) && PASSE[e.liste].includes(e.mot)));
