// Outils communs aux trois générateurs du Bonus : choix du corpus, écran TNI, fiches à imprimer.
import { LISTES } from '../content/corpus.js';
import { NOTIONS } from '../content/notions.js';
import { motsDe } from './tirage.js';
import { typo } from '../lib.js';
import { $, $$ } from '../ui.js';
import * as store from '../store.js';

/** Boutons sous les réglages : l'élève s'entraîne ; en classe, on projette ou on imprime. */
export const lanceurs = (classe, eleve, fiche) => `<div class="actions">${classe ? `<button class="btn big" id="tni">▶ Projeter au TNI</button><button class="btn ghost big" id="fiche">🖨 ${fiche}</button>` : `<button class="btn big" id="eleve">${eleve}</button>`}</div>`;
/** Active ou non les boutons présents, et branche leurs clics. */
export const surClic = (id, f) => $(id)?.addEventListener('click', f);
export const activer = (oui, ids = ['#eleve', '#tni', '#fiche']) => ids.forEach((i) => { const b = $(i); if (b) b.disabled = !oui; });
export const app = () => document.getElementById('app');
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const pluriel = (n, s) => `${n} ${s}${n > 1 ? 's' : ''}`;

// ───────── Choix du corpus (commun aux trois générateurs) ─────────
export function chargerSel() {
  const s = store.getPref('bonusSel', null);
  return { par: s?.par === 'chapitre' ? 'chapitre' : 'liste', liste: Array.isArray(s?.liste) ? s.liste : ['0'], chapitre: Array.isArray(s?.chapitre) ? s.chapitre : ['00'] };
}
export const selActive = (S) => ({ par: S.par, ids: S[S.par] });
const ENTREES = { liste: () => LISTES.map((l) => ({ id: l.id, n: l.id, t: l.titre })), chapitre: () => NOTIONS.map((x) => ({ id: x.id, n: x.n, t: x.short })) };

export function corpusHtml(S) {
  const ch = (v, t) => `<button type="button" class="chip" data-par="${v}" aria-pressed="${S.par === v}">${t}</button>`;
  return `<div class="chips" role="group" aria-label="Façon de choisir les mots">${ch('liste', 'Par liste de mots')}${ch('chapitre', 'Par chapitre du manuel')}</div>
    <div class="corpus" role="group" aria-label="${S.par === 'liste' ? 'Listes de mots' : 'Chapitres du manuel'}">${ENTREES[S.par]().map((x) => `<label class="cbox"><input type="checkbox" value="${x.id}" ${S[S.par].includes(x.id) ? 'checked' : ''}>
      <span class="nnum" aria-hidden="true">${x.n}</span><span class="ct">${x.t}<small>${pluriel(motsDe({ par: S.par, ids: [x.id] }).length, 'mot')}</small></span></label>`).join('')}</div>
    <div class="picker-tools"><button type="button" class="btn ghost small" data-tout="1">Tout cocher</button><button type="button" class="btn ghost small" data-tout="0">Tout décocher</button><span class="count" id="nmots" aria-live="polite"></span></div>
    ${S.par === 'chapitre' ? '<p class="vnote">Un mot peut se trouver dans plusieurs chapitres : il n\'est compté qu\'une fois.</p>' : ''}`;
}
export function brancherCorpus(zone, S, change) {
  const dessiner = () => {
    zone.innerHTML = typo(corpusHtml(S));
    const maj = () => { store.setPref('bonusSel', S); const n = motsDe(selActive(S)).length; $('#nmots', zone).textContent = n ? pluriel(n, 'mot') : 'Aucun mot choisi'; change(n); };
    $$('[data-par]', zone).forEach((b) => b.addEventListener('click', () => { S.par = b.dataset.par; dessiner(); $(`[data-par="${S.par}"]`, zone).focus(); }));
    $$('.corpus input', zone).forEach((i) => i.addEventListener('change', () => { S[S.par] = $$('.corpus input:checked', zone).map((x) => x.value); maj(); }));
    $$('[data-tout]', zone).forEach((b) => b.addEventListener('click', () => { $$('.corpus input', zone).forEach((i) => { i.checked = b.dataset.tout === '1'; }); S[S.par] = $$('.corpus input:checked', zone).map((x) => x.value); maj(); }));
    maj();
  };
  dessiner();
}

// ───────── Réglages : petits composants ─────────
export const puces = (cfg, g, label, opts, aide = '') => `<div class="field"><span class="lab" id="l-${g}">${label}</span><div class="chips" role="group" aria-labelledby="l-${g}">${opts.map(([v, t]) => `<button type="button" class="chip" data-g="${g}" data-v="${v}" aria-pressed="${String(cfg[g]) === String(v)}">${t}</button>`).join('')}</div>${aide ? `<p class="vnote">${aide}</p>` : ''}</div>`;
export const compteur = (cfg, g, label, { suffixe = '', zero = '' } = {}) => `<div class="field"><span class="lab">${label}</span><div class="stepper"><button type="button" data-step="${g}" data-d="-1" aria-label="${label} : moins">−</button><output aria-live="polite">${!cfg[g] && zero ? zero : cfg[g] + suffixe}</output><button type="button" data-step="${g}" data-d="1" aria-label="${label} : plus">+</button></div></div>`;
/** Branche puces et compteurs ; bornes = { g: [min, max, pas] }. */
export function brancherReglages(zone, cfg, bornes, change) {
  $$('.chip[data-g]', zone).forEach((b) => b.addEventListener('click', () => { const v = b.dataset.v; cfg[b.dataset.g] = v === 'true' ? true : v === 'false' ? false : v !== '' && !Number.isNaN(Number(v)) ? Number(v) : v; change(`.chip[data-g="${b.dataset.g}"][data-v="${v}"]`); }));
  $$('[data-step]', zone).forEach((b) => b.addEventListener('click', () => { const g = b.dataset.step, [a, z, p = 1] = bornes[g]; cfg[g] = clamp(cfg[g] + Number(b.dataset.d) * p, a, z); change(`[data-step="${g}"][data-d="${b.dataset.d}"]`); }));
}
export const entete = (titre, texte, classe) => `<p class="retour"><a href="#${classe ? 'classe' : 'bonus'}">← ${classe ? 'En classe' : 'Bonus'}</a></p><h1>${titre}</h1><p class="lead">${texte}</p>`;

// ───────── Écran TNI ─────────
/**
 * Affichage plein écran sans défilement. `dessiner()` renvoie { gauche, droite, corps, boutons } ; `touches` : { ' ': fn, ArrowRight: fn… }.
 */
export function ecranTni(ctx, { titre, dessiner, touches, quitter, nettoyer }) {
  document.documentElement.requestFullscreen?.().catch(() => {});
  let veille = null;
  navigator.wakeLock?.request('screen').then((w) => { veille = w; }).catch(() => {});
  function ajuster() {
    const m = $('.bmain');
    if (!m) return;
    const tient = (z) => { m.style.setProperty('--z', z); return m.scrollHeight <= m.clientHeight + 1 && m.scrollWidth <= m.clientWidth + 1; };
    let lo = 0.35, hi = Number(m.dataset.max) || 1.5;
    if (tient(hi)) return;
    for (let k = 0; k < 9; k++) { const mid = (lo + hi) / 2; if (tient(mid)) lo = mid; else hi = mid; }
    m.style.setProperty('--z', (lo * 0.985).toFixed(3));
  }
  function maj() {
    const v = dessiner();
    app().innerHTML = typo(`<div class="flash bflash"><div class="ftop"><span class="logo" aria-hidden="true"></span><span class="fnotion">${titre}</span><span class="fcount">${v.droite || ''}</span></div>
      <main class="bmain ${v.cls || ''}" data-max="${v.max || 1.5}">${v.corps}</main>
      <footer class="fctrl">${v.boutons}<button class="btn ghost" data-act="fs" title="Plein écran (F)" aria-label="Plein écran">⛶</button><button class="btn ghost" data-act="quit" title="Quitter (Échap)">✕ Quitter</button></footer></div>`);
    $$('[data-act]', app()).forEach((b) => b.addEventListener('click', () => { const a = b.dataset.act; if (a === 'fs') pleinEcran(); else if (a === 'quit') sortir(); else v.actions?.[a]?.(b); }));
    ajuster(); requestAnimationFrame(() => setTimeout(ajuster, 60));
  }
  const pleinEcran = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().catch(() => {}));
  function touche(e) {
    if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
    if ((e.key === ' ' || e.key === 'Enter') && e.target.closest?.('button')) return;
    if (e.key === 'f' || e.key === 'F') return pleinEcran();
    if (e.key === 'Escape' && !document.fullscreenElement) return sortir();
    const f = touches[e.key.length === 1 ? e.key.toLowerCase() : e.key] || (e.key === 'Enter' ? touches[' '] : null);
    if (f) { e.preventDefault(); f(); }
  }
  let t = 0;
  const re = () => { clearTimeout(t); t = setTimeout(ajuster, 80); };
  document.addEventListener('keydown', touche); window.addEventListener('resize', re); document.fonts?.ready.then(re);
  function fermer() {
    document.removeEventListener('keydown', touche); window.removeEventListener('resize', re); nettoyer?.();
    veille?.release?.().catch(() => {}); if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    document.body.classList.remove('tni-play');
  }
  const sortir = () => { ctx.mount(null); quitter(); };
  ctx.mount({ destroy: fermer });
  document.body.classList.add('tni-play'); document.title = `${typo(titre)} · Vocabulaire CM2`;
  maj();
  return { maj, sortir };
}

// ───────── Fiches à imprimer ─────────
/** feuilles : [{ role: 'eleve' | 'corrige', html }]. Le corrigé est toujours sur une feuille à part. */
export function ecranFiche(ctx, { titre, feuilles, retour, autre }) {
  const deux = feuilles.some((f) => f.role === 'corrige');
  ctx.mount(null);
  ctx.setView(`<div class="fichetools no-print"><h1>${titre}</h1>
      <div class="actions"><button class="btn" data-imp="eleve">🖨 Imprimer la fiche élève</button>${deux ? '<button class="btn" data-imp="corrige">🖨 Imprimer le corrigé</button><button class="btn ghost" data-imp="tout">Imprimer les deux</button>' : ''}
        ${autre ? '<button class="btn ghost" id="fautre">↻ Autre tirage</button>' : ''}<button class="btn ghost" id="fretour">← Retour</button></div>
      <p class="vnote" id="fmsg" role="status"></p></div>
    ${feuilles.map((f) => `<section class="bfiche ${f.role}" aria-label="${f.role === 'corrige' ? 'Corrigé' : 'Fiche de l\'élève'}">
      <header class="btete"><span class="logo" aria-hidden="true"></span><span class="bt">${f.titre}</span>${f.role === 'corrige' ? '<b class="bcor">Corrigé</b>' : '<span class="bnom">Prénom : ........................<br>Date : ...........................</span>'}</header>${f.html}</section>`).join('')}`, { title: titre });
  $$('[data-imp]').forEach((b) => b.addEventListener('click', () => imprimer(b.dataset.imp)));
  $('#fretour').addEventListener('click', retour);
  $('#fautre')?.addEventListener('click', autre);
}
export function imprimer(quoi = 'tout') {
  document.body.dataset.imp = quoi;
  let vu = false;
  const oui = () => { vu = true; };
  window.addEventListener('beforeprint', oui, { once: true });
  try { window.print(); } catch { /* bloqué */ }
  setTimeout(() => {
    window.removeEventListener('beforeprint', oui); delete document.body.dataset.imp;
    const m = $('#fmsg');
    if (m) m.textContent = vu ? '' : typo("L'impression est bloquée dans cet aperçu. Elle fonctionnera sur le site publié, avec la fenêtre d'impression du navigateur (ou « Enregistrer au format PDF »).");
  }, 500);
}
