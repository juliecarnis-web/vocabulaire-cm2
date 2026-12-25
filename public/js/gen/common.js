// Outils partagés par les générateurs : tirage pondéré, mélange des propositions, mise en forme.
import { pick, shuffle, deepTypo, q } from '../lib.js';

export const TROU = '<span class="trou" role="img" aria-label="mot manquant"></span>';
export const gras = (s) => s.replace(/\*([^*]+)\*/g, '<b>$1</b>').replace(/_{3}/g, TROU).replace(/<\/b> (?=[.,])/g, '</b>');
export const sansMarque = (s) => s.replace(/\*/g, '').replace(/_{3}/g, '…');
export const liste = (a) => a.join(', ');
export { q };

/** Lit une banque écrite en texte : une ligne par exercice, colonnes séparées par « | ». Les lignes vides sont ignorées. */
export const lire = (txt) => txt.trim().split('\n').map((l) => l.trim()).filter(Boolean).map((l) => l.split('|').map((c) => c.trim()));
export const sep = (s) => (s || '').split(';').map((x) => x.trim()).filter(Boolean);

/** QCM : options = [{ t, ok, why }] (la bonne réponse en premier ou non, l'ordre est mélangé). */
export function choix(base, options, rng) {
  const opts = shuffle(rng, options), good = opts.find((o) => o.ok);
  return deepTypo({
    level: 1, long: true, viz: [], ...base, kind: 'choice',
    choices: opts.map((o) => o.t), correct: [opts.indexOf(good)], choiceMsgs: opts.map((o) => (o.ok ? null : o.why || null)),
    answer: good.t, answerHtml: good.t,
  });
}
/** Réponse écrite. */
export const saisie = (base) => deepTypo({ level: 1, long: true, viz: [], ...base, kind: 'input', answerHtml: base.answer });

/** Clic sur les mots d'une liste : words = [{ w, ok, why }]. */
export function clic(base, words) {
  const correct = words.flatMap((x, k) => (x.ok ? [k] : []));
  return deepTypo({
    level: 1, viz: [], long: true, ...base, kind: 'pick', q: '',
    pick: { mode: 'classe', label: base.label, toks: words.map((x) => ({ w: x.w, sp: true, word: true })), bold: [], correct, optional: [], what: Object.fromEntries(words.flatMap((x, k) => (x.ok || !x.why ? [] : [[k, x.why]]))) },
    answer: correct.join(','), answerHtml: words.filter((x) => x.ok).map((x) => x.w).join(', '),
  });
}

/** Fabriques : { nom: { poids: [n1, n2, n3], n(niveau) → nombre d'éléments, make(niveau, rang, rng) } } */
export function tirer(fab, level, rng) {
  const kinds = Object.values(fab).filter((f) => f.poids[level - 1] && f.n(level));
  let r = rng() * kinds.reduce((a, f) => a + f.poids[level - 1], 0), f = kinds[0];
  for (const k of kinds) { f = k; if ((r -= k.poids[level - 1]) < 0) break; }
  return f.make(level, Math.floor(rng() * f.n(level)), rng);
}
/** Tous les exercices (un tirage par élément), pour les tests. */
export function tous(fab, rng = Math.random) {
  const out = [];
  for (const l of [1, 2, 3]) for (const f of Object.values(fab)) if (f.poids[l - 1]) for (let i = 0; i < f.n(l); i++) out.push(f.make(l, i, rng));
  return out;
}
export const niveaux = (rows) => { const B = { 1: [], 2: [], 3: [] }; for (const r of rows) B[r[0]].push(r); return B; };
export { pick, shuffle };
