// Corpus de mots du manuel : les 10 listes des fiches « Bonus » de l'enseignante (recopiées telles quelles),
// numérotées de 0 à 9 comme sur l'affiche de présentation du manuel (décision du 24/12).
// Classes : m / f = nom masculin / féminin, v = verbe, a = adjectif, d = adverbe.
const L = (m, f, v, a, d) => [['m', m], ['f', f], ['v', v], ['a', a], ['d', d]].flatMap(([c, s]) => s.split(',').map((x) => x.trim()).filter(Boolean).map((mot) => ({ mot, c })));

export const LISTES = [
  { id: '0', titre: 'Le corps et les sensations', mots: L('engourdissement, odorat, poumon, teint', 'auscultation, colonne vertébrale, ouïe, rugosité, vertèbre', 'ausculter, frissonner, manipuler, palper, se réhydrater, se sustenter', 'douloureux, immobile, oculaire, pâle', 'délicatement') },
  { id: '1', titre: 'Les émotions et les sentiments', mots: L('chagrin, effroi, remords, sang-froid', 'allégresse, angoisse, inquiétude, mélancolie, sérénité, tristesse', 'attrister, désespérer, effrayer, jalouser, se réjouir', 'incrédule, joyeux, mécontent, serein', 'tendrement') },
  { id: '2', titre: 'Le portrait physique et moral', mots: L('courage, franc-parler', 'beauté, générosité, laideur', 'embellir, renforcer, rougir', 'arrogant, avare, cruel, disgracieux, généreux, loyal, robuste, sévère, téméraire, vigoureux', 'attentivement, courageusement') },
  { id: '3', titre: 'Les relations humaines et la société', mots: L('hébergement, hôte, savoir-vivre', 'amitié, entraide, fraternité, parenté, solidarité', 'accueillir, fraterniser, héberger, rejeter, reloger, se réconcilier', 'amical, apparenté, bienveillant, fraternel, parental', 'chaleureusement') },
  { id: '4', titre: 'La parole et la communication', mots: L('argument, murmure, porte-voix', 'explication, opinion, rengaine', 'argumenter, chuchoter, clamer, confirmer, contredire, démentir, murmurer, proclamer, susurrer, vociférer', 'bruyant, criard, moqueur', 'discrètement') },
  { id: '5', titre: 'La pensée et les connaissances', mots: L('raisonnement', 'compréhension, conclusion, déduction, énigme, hypothèse, lucidité, réflexion', 'analyser, comprendre, conclure, déduire, mémoriser, prévoir, raisonner, réfléchir', 'lisible, logique, pertinent', 'logiquement') },
  { id: '6', titre: 'L’action et le dépassement de soi', mots: L('entraînement, épuisement', 'ascension, détermination, endurance, persévérance, ténacité, victoire', 'bondir, escalader, fortifier, gravir, se hisser, vaincre', 'endurant, exténué, invincible, persévérant, résolu', 'résolument') },
  { id: '7', titre: 'La justice, le pouvoir et les valeurs', mots: L('couvre-feu, jugement, monarque, privilège, souverain, tyran', 'geôle, impartialité, innocence, législation', 'bannir, désobéir, emprisonner, juger, punir, relâcher', 'équitable, illégal, impartial, injuste', '') },
  { id: '8', titre: 'La nature et le monde du vivant', mots: L('crépuscule, marécage, mûrier, prédateur, torrent', 'éclosion, floraison, germination, oasis, sécheresse', 'déborder, dévorer, germer, reboiser, tarir', 'aquatique, aride, boueux, féroce, humide', '') },
  { id: '9', titre: 'L’imaginaire et la découverte du monde', mots: L('astre, dragon, mythe, sortilège, télescope', 'fable, imagination, légende, longue-vue, métamorphose', 'découvrir, imaginer, métamorphoser, observer, se hâter', 'céleste, invisible, légendaire, merveilleux, mystérieux', '') },
];
