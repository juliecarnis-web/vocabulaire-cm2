// Voix de la dictée : enregistrements fabriqués à l'avance et rangés dans public/audio/ (tools/voix/). Aucun service extérieur,
// aucune voix à installer : tous les appareils entendent la même chose.
import { plain } from '../lib.js';
export const VOIX = [{ id: 'femme', nom: 'Voix de femme' }];
/** Nom de fichier d'un mot : « colonne vertébrale » → colonne-vertebrale */
export const nomFichier = (mot) => plain(mot).replace(/œ/g, 'oe').replace(/[^a-z]+/g, '-');
const cle = (voix, mot, k) => `${voix}/${nomFichier(mot)}-${k}.mp3`;
const url = (c) => globalThis.__AUDIO?.[c] || `audio/${c}`;

let tour = 0, lecteur = null;
const attendre = (ms, id) => new Promise((ok) => { setTimeout(() => ok(id === tour), ms); });
export function taire() { tour++; lecteur?.pause(); }
/** Charge à l'avance les sons d'une série, pour que l'écoute soit immédiate. */
export const precharger = (mots, { voix }) => { if (!globalThis.__AUDIO) for (const e of mots) fetch(url(cle(voix, e.mot, 'm'))).catch(() => {}); };

function jouer({ mot, k }, { voix, vitesse }, id) {
  return new Promise((ok) => {
    lecteur ??= new Audio(); // un seul lecteur, débloqué par le premier clic (iPad)
    const a = lecteur;
    const fin = (e) => { a.onended = a.onerror = null; ok(e === 'erreur' ? 'erreur' : id === tour); };
    a.onended = () => fin(); a.onerror = () => fin('erreur');
    a.src = url(cle(voix, mot, k)); a.preservesPitch = true; a.defaultPlaybackRate = vitesse; a.playbackRate = vitesse;
    a.play().catch((e) => { if (id === tour) fin(e.name === 'AbortError' ? '' : 'erreur'); else fin(); });
  });
}
/** Joue une suite de sons. Renvoie true à la fin, false si on l'a interrompue, 'erreur' si le son n'a pas pu être lu. */
export async function direSuite(suite, opts) {
  taire();
  const id = tour;
  for (let i = 0; i < suite.length; i++) {
    if (i && !(await attendre(600, id))) return false;
    const r = await jouer(suite[i], opts, id);
    if (r !== true) return r;
  }
  return true;
}
