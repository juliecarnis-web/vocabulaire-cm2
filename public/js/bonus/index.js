// Bonus : trois générateurs sur les 200 mots des listes de la classe.
// #dictee (accueil) : l'élève s'entraîne ; #classe-dictee (page « En classe ») : projection au TNI et fiches à imprimer.
import * as dictee from './dictee.js';
import * as defs from './definitions.js';
import * as ecrire from './ecrire.js';
export const BONUS = [
  { id: 'dictee', titre: 'Dictée de mots', texte: "J'écoute le mot et je l'écris.", classe: 'Liste de mots à dicter, à montrer ou à masquer.', ouvrir: dictee.reglages },
  { id: 'definitions', titre: 'Mots et définitions', texte: "Je trouve le sens d'un mot, ou le mot qui correspond à une définition.", classe: "Questions à projeter pour l'ardoise.", ouvrir: defs.reglages },
  { id: 'ecrire', titre: "J'écris un texte", texte: 'Des mots tirés au sort et une consigne pour inventer un texte.', classe: 'Consigne et mots imposés, en grand.', ouvrir: ecrire.reglages },
];
