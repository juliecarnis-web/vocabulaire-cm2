// Tirages du Bonus : corpus cochés, séries de mots, questions sur les définitions, inducteurs d'écriture. Aucune dépendance au navigateur (testé avec Node).
import { LEXIQUE, parMot, proches, classe, avecDet } from '../content/lexique.js';
import { LISTES } from '../content/corpus.js';
import { SITUATIONS, REGISTRES, convient } from '../content/situations.js';
import { shuffle, pick, plain, typo } from '../lib.js';

/** Mots des corpus cochés, dans l'ordre des listes. sel = { par: 'liste' | 'chapitre', ids: [...] } */
export const motsDe = ({ par, ids }) => LEXIQUE.filter((e) => (par === 'liste' ? ids.includes(e.liste) : e.ch.some((c) => ids.includes(c))));
const fam = (e) => new Set([e.mot, ...e.fam].map((x) => plain(x).replace(/^(se |s')/, '')));
export const parents = (a, b) => { const A = fam(a), B = fam(b); return [...A].some((x) => B.has(x)); };
const synonymes = (a, b) => a.syn.includes(b.mot) || b.syn.includes(a.mot) || a.syn.some((s) => b.syn.includes(s));
/** Deux mots trop proches pour figurer dans la même question ou la même consigne. */
export const tropProches = (a, b) => proches(a.mot, b.mot) || parents(a, b) || synonymes(a, b);

export function serie(r, sel, n, ordre = 'hasard') {
  const pool = motsDe(sel), gardes = new Set(shuffle(r, pool).slice(0, n));
  return ordre === 'liste' ? pool.slice(0, n) : shuffle(r, [...gardes]);
}

// ───────── Définitions ─────────
export function distracteurs(r, e) {
  const ok = (x) => x !== e && classe(x.c) === classe(e.c);
  const cand = [...shuffle(r, LEXIQUE.filter((x) => ok(x) && x.liste === e.liste)), ...shuffle(r, LEXIQUE.filter((x) => ok(x) && x.liste !== e.liste))];
  const out = [];
  for (const x of cand) {
    if (out.length === 3) break;
    if (!tropProches(x, e) && !out.some((y) => y.def === x.def)) out.push(x);
  }
  return out;
}
/** sens : 'def' (mot → définition), 'mot' (définition → mot), 'deux' ; format : 'qcm' | 'ecrit' (toujours définition → mot) */
export function questions(r, sel, n, { sens = 'deux', format = 'qcm' } = {}) {
  return serie(r, sel, n).map((e, k) => {
    const s = format === 'ecrit' ? 'mot' : sens === 'deux' ? (k % 2 ? 'mot' : 'def') : sens;
    if (format === 'ecrit') return { e, sens: s, format };
    const items = shuffle(r, [e, ...distracteurs(r, e)]);
    return { e, sens: s, format, choix: items.map((x) => (s === 'def' ? x.def : x.mot)), mots: items.map((x) => x.mot), bon: items.indexOf(e) };
  });
}

// ───────── Inducteurs d'écriture ─────────
export const CONTRAINTES = [['syn', 'Un synonyme ou un antonyme'], ['fam', 'Un mot de la même famille'], ['fig', 'Le sens figuré'], ['reg', 'Un registre de langue imposé']];
const aData = (k, e) => (k === 'syn' ? e.syn.length + e.ant.length : k === 'fam' ? e.fam.length : k === 'fig' ? !!e.fig : false);

function contrainte(r, k, mots, sit, pris) {
  if (k === 'reg') { const g = pick(r, sit.registres); return { k, texte: typo(`Écris dans le registre de langue ${REGISTRES[g]}.`), reg: g }; }
  const libres = shuffle(r, mots.filter((e) => aData(k, e) && !pris.has(e.mot)));
  const imposes = mots.map((e) => plain(e.mot));
  for (const e of libres) {
    const bons = (l) => l.filter((x) => !imposes.includes(plain(x)));
    if (k === 'fig') { pris.add(e.mot); return { k, mot: e.mot, texte: typo(`Emploie « ${e.mot} » au sens figuré.`), aide: e.fig }; }
    if (k === 'fam') { const p = bons(e.fam); if (p.length) { pris.add(e.mot); return { k, mot: e.mot, pistes: p, texte: typo(`Emploie aussi un autre mot de la famille de « ${e.mot} ».`) }; } }
    if (k === 'syn') {
      const o = shuffle(r, [['synonyme', bons(e.syn)], ['antonyme', bons(e.ant)]]).find(([, p]) => p.length);
      if (o) { pris.add(e.mot); return { k, mot: e.mot, pistes: o[1], texte: typo(`Emploie aussi un ${o[0]} de « ${e.mot} ».`) }; }
    }
  }
  return null;
}

/** Choisit des mots deux à deux éloignés, en gardant les mots bloqués et en variant les classes et les corpus. */
function choisirMots(r, pool, n, gardes, groupe, theme) {
  const out = [...gardes];
  const reste = shuffle(r, pool.filter((e) => !out.includes(e)));
  const compte = (f, e) => out.filter((x) => f(x) === f(e)).length;
  while (out.length < n && reste.length) {
    const libres = reste.filter((e) => !out.some((x) => tropProches(x, e)));
    if (!libres.length) break;
    // On prend d'abord dans le corpus le moins représenté, sans laisser une classe de mots envahir le tirage.
    const trop = (e) => (compte((x) => classe(x.c), e) >= Math.ceil(n / 2) ? 1 : 0);
    // Le corpus pour lequel la situation est écrite fournit deux fois plus de mots que les autres.
    const poids = (e) => (e.liste === theme ? compte(groupe, e) / 2 : compte(groupe, e));
    libres.sort((a, b) => poids(a) - poids(b) || trop(a) - trop(b));
    const e = libres[0]; out.push(e); reste.splice(reste.indexOf(e), 1);
  }
  return out;
}

/**
 * opts : { sel, n (3 à 8), plusieurs (mots de plusieurs corpus), contraintes: ['syn',…], nbc: 0|1|2, lignes: 0 (automatique) ou nombre, bloques: [mots], avant: id de la situation précédente }
 * La situation est toujours choisie PARMI celles écrites pour les corpus cochés, et seuls les mots qui y ont leur place sont tirés.
 */
export function inducteur(r, opts) {
  const { sel, n, plusieurs = false, contraintes = [], nbc = 1, lignes = 0, bloques = [], avant = -1 } = opts;
  const gardes = bloques.map((m) => parMot[m]).filter(Boolean);
  const multi = plusieurs && sel.ids.length > 1;
  const groupes = multi ? [sel.ids] : sel.ids.map((x) => [x]);
  const cand = [];
  for (const ids of groupes) {
    const mots = motsDe({ par: sel.par, ids });
    if (!gardes.every((g) => mots.includes(g))) continue;
    for (const sit of SITUATIONS) {
      if (sel.par === 'liste' && !ids.includes(sit.home)) continue;
      const pool = mots.filter((e) => convient(sit, e));
      if (!gardes.every((g) => pool.includes(g))) continue;
      const corpus = sel.par === 'liste' ? new Set(pool.map((e) => e.liste)).size : new Set(pool.flatMap((e) => e.ch.filter((c) => ids.includes(c)))).size;
      if (multi && corpus < 2) continue;
      if (pool.length >= 3) cand.push({ sit, pool, corpus, ids });
    }
  }
  if (!cand.length) return null;
  const essais = [];
  for (const c of shuffle(r, cand)) {
    // En choix par chapitre, un mot peut appartenir à plusieurs chapitres cochés : on répartit sur le premier.
    const groupe = sel.par === 'liste' ? (e) => e.liste : (e) => e.ch.find((x) => c.ids.includes(x));
    let pool = c.pool, g = gardes;
    if (contraintes.includes('fig') && nbc && !g.some((e) => e.fig)) { const f = pool.filter((e) => e.fig && !g.some((x) => tropProches(x, e))); if (f.length && g.length < n) g = [...g, pick(r, f)]; }
    let mots = [];
    for (let k = 0; k < 6 && mots.length < n; k++) { const m = choisirMots(r, pool, n, g, groupe, c.sit.home); if (m.length > mots.length) mots = m; }
    const fig = !contraintes.includes('fig') || mots.some((e) => e.fig);
    const theme = Math.min(2, mots.filter((e) => e.liste === c.sit.home).length);
    essais.push({ ...c, mots, note: 3 * theme + Math.min(mots.length, n) * 10 + (fig ? 4 : 0) + (c.sit.id !== avant ? 5 : 0) + (multi ? Math.min(3, new Set(mots.map(groupe)).size) : 0) });
  }
  const max = Math.max(...essais.map((x) => x.note));
  const t = pick(r, essais.filter((x) => x.note === max));
  const mots = shuffle(r, t.mots), pris = new Set(), cs = [], refus = [];
  for (const k of shuffle(r, contraintes)) {
    if (cs.length >= nbc) break;
    const c = contrainte(r, k, mots, t.sit, pris);
    if (c) cs.push(c); else refus.push(k);
  }
  return { sit: t.sit, mots, contraintes: cs, refus, manque: n - mots.length, lignes: lignes || Math.min(20, 5 + mots.length + (t.sit.type === 'Petite annonce' ? 0 : 2)), corpus: [...new Set(mots.map((e) => e.liste))].map((id) => LISTES.find((l) => l.id === id).titre) };
}
export { avecDet };
