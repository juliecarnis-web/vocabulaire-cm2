import { LEXIQUE, avecDet } from '../../public/js/content/lexique.js';
import { nomFichier } from '../../public/js/bonus/voix.js';
const d = (s) => s.replace(/’/g, "'");
console.log(JSON.stringify(LEXIQUE.map((e) => ({ f: nomFichier(e.mot), m: d(avecDet(e)), p: d(e.phrase), v: e.c === 'v' }))));
