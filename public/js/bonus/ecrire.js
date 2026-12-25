// Bonus c) Inducteurs de production écrite.
import { createRng, esc, typo } from '../lib.js';
import { inducteur, CONTRAINTES } from './tirage.js';
import { employe, undeCeux } from './formes.js';
import { chargerSel, selActive, brancherCorpus, puces, compteur, brancherReglages, entete, lanceurs, surClic, activer, ecranTni, ecranFiche, pluriel } from './commun.js';
import { $, $$ } from '../ui.js';
import * as store from '../store.js';

const DEF = { n: 5, plusieurs: false, nbc: 1, contraintes: ['syn', 'fam', 'fig', 'reg'], lignes: 0 };
const rng = () => createRng((Math.random() * 2 ** 32) >>> 0);
const CAR = 50; // une ligne de cahier : environ 50 signes
export const lignesDe = (t) => String(t).split('\n').reduce((a, p) => a + (p.trim() ? Math.ceil(p.trim().length / CAR) : 0), 0);
const NOM_C = { syn: 'synonyme ou antonyme', fam: 'même famille', fig: 'sens figuré', reg: 'registre' };

/** Un tirage garde ses mots bloqués ; relancer() en propose un autre. */
function creer(sel, cfg) {
  const T = { bloques: new Set(), t: null, sel, cfg };
  T.relancer = () => {
    const o = { sel, n: cfg.n, plusieurs: cfg.plusieurs, contraintes: cfg.contraintes, nbc: cfg.nbc, lignes: cfg.lignes, bloques: [...T.bloques], avant: T.t?.sit.id ?? -1 };
    const t = inducteur(rng(), o);
    if (t) T.t = t;
    return !!t;
  };
  T.basculer = (m) => (T.bloques.has(m) ? T.bloques.delete(m) : T.bloques.add(m));
  T.relancer();
  return T;
}
const notes = (T) => [T.t.manque > 0 ? `Seuls ${T.t.mots.length} mots de ce corpus vont bien ensemble dans cette situation.` : '',
  T.t.contraintes.length < Math.min(T.cfg.nbc, T.cfg.contraintes.length) && T.t.refus.length ? `Contrainte impossible avec ces mots : ${T.t.refus.map((k) => NOM_C[k]).join(', ')}.` : ''].filter(Boolean).join(' ');
const etiquette = (T, e, extra = '') => `<button type="button" class="etq ${extra}" data-m="${e.mot}" aria-pressed="${T.bloques.has(e.mot)}" title="${T.bloques.has(e.mot) ? 'Mot bloqué : il restera au prochain tirage' : 'Bloquer ce mot pour le garder'}"><span class="em">${e.mot}</span><span class="cad" aria-hidden="true">${T.bloques.has(e.mot) ? '🔒' : '🔓'}</span></button>`;

export function reglages(ctx) {
  ctx.mount(null);
  const S = chargerSel(), cfg = { ...DEF, ...store.getPref('bonusEcrire', {}) };
  if (!Array.isArray(cfg.contraintes)) cfg.contraintes = DEF.contraintes;
  let nb = 0;
  ctx.setView(`${entete("J'écris un texte", 'Des mots tirés au sort et une consigne pour inventer un texte. La situation est toujours choisie pour aller avec les mots du corpus.', ctx.classe)}
    <div class="two-col"><div><h2>1. Les mots</h2><div id="corpus"></div></div><div id="panel"></div></div>
    <p class="vnote" id="emsg" role="status"></p>
    ${lanceurs(ctx.classe, "✏️ J'écris", 'Fiche à imprimer')}`, { title: "J'écris un texte" });
  const boutons = () => { activer(nb >= 3); };
  function panel(focus) {
    store.setPref('bonusEcrire', cfg);
    const plusieurs = S[S.par].length > 1;
    $('#panel').innerHTML = typo(`<div class="panel"><h2>2. Réglages</h2>
      ${compteur(cfg, 'n', 'Nombre de mots imposés')}
      ${puces(cfg, 'plusieurs', 'Les mots viennent', [[false, "d'un seul corpus"], [true, 'de plusieurs corpus à la fois']], cfg.plusieurs && !plusieurs ? 'Coche au moins deux corpus pour les mélanger.' : !cfg.plusieurs && plusieurs ? 'À chaque tirage, un seul des corpus cochés est utilisé.' : '')}
      ${puces(cfg, 'nbc', 'Nombre de contraintes', [[0, 'Aucune'], [1, 'Une'], [2, 'Deux']])}
      ${cfg.nbc ? `<div class="field" role="group" aria-label="Contraintes possibles"><span class="lab">Contraintes possibles</span>${CONTRAINTES.map(([k, t]) => `<label class="switch"><input type="checkbox" data-k="${k}" ${cfg.contraintes.includes(k) ? 'checked' : ''}> ${t}</label>`).join('')}</div>` : ''}
      ${compteur(cfg, 'lignes', 'Longueur attendue', { suffixe: ' lignes', zero: 'Auto' })}<p class="vnote">« Auto » : la longueur dépend du nombre de mots.</p></div>`);
    brancherReglages($('#panel'), cfg, { n: [3, 8], lignes: [0, 25] }, panel);
    $$('[data-k]', $('#panel')).forEach((i) => i.addEventListener('change', () => { cfg.contraintes = $$('[data-k]:checked', $('#panel')).map((x) => x.dataset.k); store.setPref('bonusEcrire', cfg); }));
    if (focus) $(focus)?.focus();
  }
  brancherCorpus($('#corpus'), S, (n) => { nb = n; boutons(); if ($('#panel').innerHTML) panel(); });
  panel();
  const lancer = (f) => () => { const T = creer(selActive(S), { ...cfg }); if (!T.t) { $('#emsg').textContent = typo('Ce corpus ne contient pas assez de mots pour une même situation. Coche un autre corpus.'); return; } f(T); };
  surClic('#eleve', lancer((T) => modeEleve(ctx, T)));
  surClic('#tni', lancer((T) => modeTni(ctx, T)));
  surClic('#fiche', lancer((T) => fiche(ctx, T, () => reglages(ctx))));
}
const consigne = (t) => `<p class="etype">${t.sit.type}</p><p class="esit">${t.sit.texte}</p>`;
const contraintesHtml = (t) => (t.contraintes.length ? `<ul class="econ">${t.contraintes.map((c, k) => `<li data-c="${k}">${c.texte}</li>`).join('')}</ul>` : '');

// ───────── Mode élève ─────────
function modeEleve(ctx, T, texte = '') {
  ctx.mount(null);
  const t = T.t, aides = t.contraintes.filter((c) => c.pistes || c.aide);
  ctx.setView(`<div class="bex ecran-ecrire"><h1 class="sr-only">J'écris un texte</h1>
    <div class="bcarte econs">${consigne(t)}<p class="elong">Longueur attendue : environ ${t.lignes} lignes.</p>${contraintesHtml(t)}
      <h2>Les mots à employer</h2><p class="vnote">Tu peux les accorder ou les conjuguer. Clique sur un mot pour le bloquer : il restera au prochain tirage.</p>
      <div class="etqs">${t.mots.map((e) => etiquette(T, e)).join('')}</div>
      <p class="vnote" id="emsg" role="status">${notes(T)}</p>
      <button type="button" class="btn ghost small" id="autre">↻ Autre tirage</button>
      <details><summary>Le sens des mots</summary><ul>${t.mots.map((e) => `<li><b>${e.mot}</b> : ${e.def}.</li>`).join('')}</ul></details>
      ${aides.length ? `<details><summary>Un coup de pouce pour la contrainte</summary><ul>${aides.map((c) => `<li>${c.aide ? `Exemple : ${c.aide}.` : `« ${c.mot} » : tu peux penser à un mot comme « ${c.pistes[0]} ».`}</li>`).join('')}</ul></details>` : ''}</div>
    <div class="ezone"><label class="elab" for="texte">Mon texte</label>
    <textarea id="texte" rows="12" spellcheck="true" lang="fr">${esc(texte)}</textarea>
    <p class="ecompte" id="compte" role="status"></p>
    <div class="actions"><button class="btn" id="imp">🖨 Imprimer mon texte</button><span class="spacer"></span><button class="btn ghost small" id="quit">Quitter</button></div></div></div>`, { title: "J'écris un texte" });
  const zone = $('#texte');
  let dernier = '';
  function suivre() {
    const v = zone.value;
    let n = 0, acc = [];
    $$('.etq').forEach((b) => {
      const e = t.mots.find((x) => x.mot === b.dataset.m), r = employe(v, e);
      b.classList.toggle('fait', r === 'oui'); b.classList.toggle('presque', r === 'accent');
      if (r === 'oui') n++; if (r === 'accent') acc.push(e.mot);
    });
    $$('.econ li').forEach((li) => { const c = t.contraintes[li.dataset.c]; if (c.pistes) li.classList.toggle('fait', !!undeCeux(v, c.pistes)); });
    const l = lignesDe(v), msg = typo(`${pluriel(n, 'mot')} employé${n > 1 ? 's' : ''} sur ${t.mots.length} · ${pluriel(l, 'ligne')} sur ${t.lignes} environ${l >= t.lignes ? ' ✓' : ''}${acc.length ? ` · Vérifie l'orthographe : ${acc.join(', ')}` : ''}${n === t.mots.length ? ' · Tous les mots y sont, bravo !' : ''}`);
    if (msg !== dernier) { dernier = msg; $('#compte').textContent = msg; }
  }
  zone.addEventListener('input', suivre); suivre();
  $$('.etq').forEach((b) => b.addEventListener('click', () => { T.basculer(b.dataset.m); const on = T.bloques.has(b.dataset.m); b.setAttribute('aria-pressed', on); $('.cad', b).textContent = on ? '🔒' : '🔓'; }));
  $('#autre').addEventListener('click', () => { if (T.relancer()) { modeEleve(ctx, T, zone.value); $('#autre').focus(); } });
  $('#imp').addEventListener('click', () => { const v = zone.value; ecranFiche(ctx, { titre: 'Mon texte', retour: () => modeEleve(ctx, T, v), feuilles: [{ role: 'eleve', titre: "J'écris un texte", html: `${enTeteFiche(t)}<div class="emon">${esc(v).split('\n').map((p) => `<p>${p}</p>`).join('')}</div>` }] }); });
  $('#quit').addEventListener('click', () => reglages(ctx));
}

// ───────── Mode TNI ─────────
function modeTni(ctx, T) {
  let ui = { maj() {} }, sens = false;
  const actions = { autre: () => { T.relancer(); sens = false; ui.maj(); }, sens: () => { sens = !sens; ui.maj(); }, fiche: () => { ctx.mount(null); fiche(ctx, T, () => modeTni(ctx, T)); } };
  ui = ecranTni(ctx, {
    titre: "J'écris un texte", quitter: () => reglages(ctx), touches: { ' ': actions.autre, d: actions.sens },
    dessiner() {
      const t = T.t;
      setTimeout(() => $$('.etq').forEach((b) => b.addEventListener('click', () => { T.basculer(b.dataset.m); ui.maj(); $(`.etq[data-m="${b.dataset.m}"]`)?.focus(); })), 0);
      return { actions, cls: 'ecrire', max: 1.35, droite: `environ ${t.lignes} lignes`, corps: `${consigne(t)}${sens ? `<ul class="esens">${t.mots.map((e) => `<li><b>${e.mot}</b> : ${e.def}.</li>`).join('')}</ul>` : `<div class="etqs">${t.mots.map((e) => etiquette(T, e, 'grand')).join('')}</div>`}${contraintesHtml(t)}${notes(T) ? `<p class="bpt">${notes(T)}</p>` : ''}`,
        boutons: `<button class="btn go" data-act="autre">↻ Autre tirage <kbd>Espace</kbd></button><button class="btn ghost" data-act="sens" aria-pressed="${sens}" title="Sens des mots (D)">${sens ? 'Voir les étiquettes' : 'Sens des mots'}</button><button class="btn ghost" data-act="fiche">🖨 Fiche</button>` };
    },
  });
}

// ───────── Fiche ─────────
const enTeteFiche = (t) => `<div class="fcons">${consigne(t)}<p>Longueur attendue : environ ${t.lignes} lignes.</p></div><p class="fmots"><b>Mots à employer</b> (je peux les accorder ou les conjuguer) :</p><p class="fetq">${t.mots.map((e) => `<span>☐ ${e.mot}</span>`).join('')}</p>${t.contraintes.length ? `<ul class="econ">${t.contraintes.map((c) => `<li>☐ ${c.texte}</li>`).join('')}</ul>` : ''}`;
function fiche(ctx, T, retour) {
  const t = T.t;
  ecranFiche(ctx, { titre: "Fiche d'écriture", retour, autre: () => { T.relancer(); fiche(ctx, T, retour); }, feuilles: [
    { role: 'eleve', titre: "J'écris un texte", html: `${enTeteFiche(t)}<div class="flignes">${'<span class="ligne"></span>'.repeat(Math.min(t.lignes + 2, 18))}</div>` },
    { role: 'corrige', titre: "J'écris un texte", html: `<ul class="bcorfiche">${t.mots.map((e) => `<li><b>${e.mot}</b> : ${e.def}.</li>`).join('')}</ul>${t.contraintes.length ? `<p><b>Contraintes, réponses possibles</b></p><ul class="bcorfiche">${t.contraintes.map((c) => `<li>${c.texte} ${c.pistes ? `→ ${c.pistes.join(', ')}` : c.aide ? `→ ${c.aide}` : ''}</li>`).join('')}</ul>` : ''}` },
  ] });
}
