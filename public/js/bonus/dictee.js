// Bonus a) Dictée de mots audio.
import { createRng, esc, typo } from '../lib.js';
import { avecDet, NOM_CLASSE } from '../content/lexique.js';
import { serie } from './tirage.js';
import { corriger, couper } from './formes.js';
import { VOIX, direSuite, taire, precharger } from './voix.js';
import { chargerSel, selActive, brancherCorpus, puces, compteur, brancherReglages, entete, lanceurs, surClic, activer, ecranTni, ecranFiche, pluriel } from './commun.js';
import { $, $$, stars } from '../ui.js';
import * as store from '../store.js';

const DEF = { n: 10, vitesse: 1, rep: 2, ordre: 'hasard', facon: 'mot', voix: '' };
// Homophones, mots à plusieurs sens, et verbes en -er (« ausculter » et « ausculté » s'entendent de la même façon).
const phraseObligatoire = (e) => e.homophone || !!e.sens || (e.c === 'v' && e.mot.endsWith('er'));
const avecPhrase = (e, cfg) => cfg.facon === 'phrase' || phraseObligatoire(e);
/** Ce qui est dit : le mot ; ou le mot, la phrase, puis le mot. Les répétitions s'ajoutent à la fin. 'm' = mot, 'p' = phrase. */
export function aDire(e, cfg) {
  const base = avecPhrase(e, cfg) ? ['m', 'p', 'm'] : ['m'];
  return [...base, ...Array(Math.max(0, cfg.rep - 1)).fill('m')].map((k) => ({ mot: e.mot, k }));
}
const rng = () => createRng((Math.random() * 2 ** 32) >>> 0);
const noteVariante = (e) => (e.variante ? `Les deux orthographes sont admises : ${e.mot} et ${e.variante} (rectifications de 1990).` : '');

export function reglages(ctx) {
  ctx.mount({ destroy: taire });
  const S = chargerSel(), cfg = { ...DEF, ...store.getPref('bonusDictee', {}) };
  if (!VOIX.some((v) => v.id === cfg.voix)) cfg.voix = VOIX[0].id;
  if (![0.8, 1].includes(cfg.vitesse)) cfg.vitesse = 1;
  let nb = 0;
  ctx.setView(`${entete('Dictée de mots', ctx.classe ? "La liste de mots s'affiche au tableau : on la mémorise, on la masque, vous dictez, puis on corrige." : "J'écoute le mot, puis je l'écris.", ctx.classe)}
    <div class="two-col"><div><h2>1. Les mots</h2><div id="corpus"></div></div><div id="panel"></div></div>
    ${lanceurs(ctx.classe, "🎧 Je m'entraîne", 'Fiche de dictée')}`, { title: 'Dictée de mots' });
  function panel(focus) {
    store.setPref('bonusDictee', cfg);
    $('#panel').innerHTML = typo(`<div class="panel"><h2>2. Réglages</h2>${compteur(cfg, 'n', 'Nombre de mots')}
      ${ctx.classe ? '' : `${VOIX.length > 1 ? puces(cfg, 'voix', 'Voix', VOIX.map((v) => [v.id, v.nom])) : ''}<p><button type="button" class="btn ghost small" id="essai">🔊 Écouter un exemple</button></p>
      ${puces(cfg, 'facon', 'Façon de dicter', [['mot', 'Le mot seul'], ['phrase', 'Mot, phrase, mot']], 'La phrase est toujours dite pour les mots qui se prononcent comme un autre (teint, hôte…), pour les mots à plusieurs sens et pour les verbes en -er.')}
      ${puces(cfg, 'vitesse', 'Vitesse', [[0.8, 'Lente'], [1, 'Normale']])}
      ${puces(cfg, 'rep', 'Le mot est dit', [[1, '1 fois'], [2, '2 fois'], [3, '3 fois']])}`}
      ${puces(cfg, 'ordre', 'Ordre', [['hasard', 'Au hasard'], ['liste', 'Ordre de la liste']])}</div>`);
    brancherReglages($('#panel'), cfg, { n: [1, 40] }, panel);
    $('#essai')?.addEventListener('click', () => direSuite([{ mot: 'courage', k: 'm' }, { mot: 'courage', k: 'p' }], cfg));
    if (focus) $(focus)?.focus();
  }
  brancherCorpus($('#corpus'), S, (n) => { nb = n; activer(!!nb); });
  panel();
  const mots = () => serie(rng(), selActive(S), cfg.n, cfg.ordre);
  surClic('#eleve', () => modeEleve(ctx, mots(), cfg));
  surClic('#tni', () => modeTni(ctx, mots, cfg));
  surClic('#fiche', () => { const go = () => fiche(ctx, mots(), () => reglages(ctx), go); go(); });
}

// ───────── Mode élève ─────────
/** Comparaison lettre par lettre : ce que l'élève a écrit, erreurs montrées. */
export function diffHtml(diff) {
  const dit = { faux: (c) => `${c.l} au lieu de ${c.att}`, trop: (c) => `${c.l} en trop`, manque: (c) => `il manque ${c.att === ' ' ? 'une espace' : c.att}` };
  const nom = (x) => (x === ' ' ? '␣' : esc(x));
  return `<span class="diff" aria-hidden="true">${diff.map((c) => (c.t === 'ok' ? `<span>${c.l === ' ' ? '&nbsp;' : esc(c.l)}</span>` : c.t === 'faux' ? `<span class="faux">${nom(c.l)}<i>${nom(c.att)}</i></span>` : c.t === 'trop' ? `<span class="trop">${nom(c.l)}</span>` : `<span class="manque">_<i>${nom(c.att)}</i></span>`)).join('')}</span>
    <span class="sr-only">${diff.filter((c) => c.t !== 'ok').map((c) => dit[c.t](c)).join(', ')}</span>`;
}
function modeEleve(ctx, mots, cfg) {
  const rep = mots.map(() => null);
  precharger(mots, cfg);
  let i = 0;
  ctx.mount({ destroy: taire });
  const lire = () => { const b = $('#ecouter'); b?.classList.add('actif'); direSuite(aDire(mots[i], cfg), cfg).then((r) => { $('#ecouter')?.classList.remove('actif'); if (r === 'erreur' && $('#fb') && !rep[i]) $('#fb').textContent = typo("Le son n'a pas pu être lu. Vérifie le volume, puis clique sur « Écouter le mot »."); }); };
  function ecran(auto = true) {
    const e = mots[i], r = rep[i], c = r && corriger(r, e), dernier = i === mots.length - 1;
    ctx.setView(`<div class="bex"><p class="bprog"><b>Mot ${i + 1} sur ${mots.length}</b><progress max="${mots.length}" value="${rep.filter(Boolean).length}" aria-label="Mots écrits"></progress></p>
      <h1 class="sr-only">Dictée de mots</h1>
      <div class="bcarte"><button class="btn big" id="ecouter">🔊 ${c ? 'Réécouter' : 'Écouter le mot'}</button>
        <form id="f"><label for="ans">${e.det ? "J'écris le mot avec son déterminant." : "J'écris le mot."} <span class="bcl">(${e.c === 'v' ? "verbe à l'infinitif" : NOM_CLASSE[e.c]})</span></label>
          <input id="ans" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" value="${esc(r || '')}" ${c ? 'readonly' : ''}>
          ${c ? '' : '<button class="btn" type="submit">Valider</button>'}</form>
        <div id="fb" role="status">${c ? retour(e, c) : ''}</div></div>
      <div class="actions"><button class="btn ghost" id="prec" ${i ? '' : 'disabled'}>← Mot précédent</button><button class="btn ghost" id="stop">⏸ Arrêter la voix</button><button class="btn ghost" id="quit">Quitter</button><span class="spacer"></span>
        <button class="btn ${c ? '' : 'ghost'}" id="suiv">${dernier ? 'Voir mon bilan' : 'Mot suivant →'}</button></div>
      </div>`, { title: 'Dictée de mots' });
    $('#ecouter').addEventListener('click', lire);
    $('#stop').addEventListener('click', () => { taire(); $('#ecouter').classList.remove('actif'); });
    $('#f').addEventListener('submit', (ev) => { ev.preventDefault(); const v = $('#ans').value.trim(); if (c) return; if (!v) { $('#fb').textContent = typo("Écris le mot avant de valider. Tu peux l'écouter encore une fois."); $('#ans').focus(); return; } taire(); rep[i] = v; ecran(false); $('#suiv').focus(); });
    $('#prec').addEventListener('click', () => { i--; ecran(!rep[i]); });
    $('#suiv').addEventListener('click', () => { if (dernier) return bilan(); i++; ecran(!rep[i]); });
    $('#quit').addEventListener('click', () => { taire(); reglages(ctx); });
    if (auto) { $('#ans').focus(); lire(); }
  }
  function retour(e, c) {
    const plus = [c.parVariante || (c.ok && e.variante) ? noteVariante(e) : '', c.detFaux ? `Attention au déterminant : « ${e.mot} » est un ${NOM_CLASSE[e.c]}. On écrit « ${avecDet(e)} ».` : '', !c.ok && e.c === 'v' && /er$/.test(e.mot) && /(é|ée|és|ez|ai|è|e)$/.test(couper(rep[i] || '').mot) ? "À l'infinitif, ce verbe s'écrit avec -er." : '', c.accent ? 'Les lettres sont justes : regarde bien les accents.' : ''].filter(Boolean).map((x) => `<p>${x}</p>`).join('');
    return c.ok ? `<div class="bfb ok"><p><b>✓ Bravo, c'est juste !</b> ${avecDet(e)}</p>${plus}</div>`
      : `<div class="bfb non"><p><b>✗ Il y a une erreur.</b></p><p class="dl">Tu as écrit : ${diffHtml(c.diff)}</p><p class="dl">Il fallait écrire : <b class="juste">${avecDet(e)}</b></p>${!c.parVariante && e.variante ? `<p>${noteVariante(e)}</p>` : ''}${plus}</div>`;
  }
  function bilan() {
    taire();
    const cs = mots.map((e, k) => (rep[k] ? corriger(rep[k], e) : null)), n = cs.filter((c) => c?.ok).length;
    const err = mots.filter((_, k) => !cs[k]?.ok);
    ctx.setView(`<div class="bex"><h1>Mon bilan</h1><p class="lead">${stars(n / mots.length)} ${pluriel(n, 'mot')} juste${n > 1 ? 's' : ''} sur ${mots.length}.</p>
      <ol class="bliste">${mots.map((e, k) => `<li class="${cs[k]?.ok ? 'ok' : 'non'}"><b>${cs[k]?.ok ? '✓' : '✗'} ${avecDet(e)}</b> ${cs[k] ? (cs[k].ok ? '' : `<span>j'ai écrit : ${diffHtml(cs[k].diff)}</span>`) : '<span>pas de réponse</span>'}${e.variante ? `<small>${noteVariante(e)}</small>` : ''}</li>`).join('')}</ol>
      <div class="actions">${err.length ? `<button class="btn" id="err">Refaire mes erreurs (${err.length})</button>` : ''}<button class="btn ghost" id="re">Nouvelle dictée</button></div></div>`, { title: 'Mon bilan' });
    $('#err')?.addEventListener('click', () => modeEleve(ctx, err, cfg));
    $('#re').addEventListener('click', () => reglages(ctx));
  }
  ecran();
}

// ───────── Mode TNI : la liste des mots, sans voix (l'enseignant dicte) ─────────
function modeTni(ctx, tirer, cfg) {
  let mots = tirer(), phrases = false, caches = new Set(), ui = { maj() {} };
  const tout = () => caches.size === mots.length;
  const actions = {
    masquer: () => { caches = tout() ? new Set() : new Set(mots.map((e) => e.mot)); ui.maj(); },
    phrases: () => { phrases = !phrases; ui.maj(); },
    autre: () => { mots = tirer(); caches = new Set(); ui.maj(); },
    fiche: () => { ctx.mount(null); fiche(ctx, mots, () => reglages(ctx)); },
  };
  ui = ecranTni(ctx, {
    titre: 'Dictée de mots', quitter: () => reglages(ctx), touches: { ' ': actions.masquer, p: actions.phrases },
    dessiner() {
      setTimeout(() => $$('.bmot').forEach((b) => b.addEventListener('click', (ev) => { const m = b.dataset.m; if (!caches.delete(m)) caches.add(m); ui.maj(); if (!ev.detail) $(`.bmot[data-m="${m}"]`)?.focus(); /* clavier seulement : à la souris, Espace garde son rôle */ })), 0);
      const col = phrases ? (mots.length > 8 ? 2 : 1) : mots.length > 20 ? 4 : mots.length > 10 ? 3 : mots.length > 4 ? 2 : 1;
      return { actions, max: 2, droite: pluriel(mots.length, 'mot'), corps: `<ol class="bcorr bgrille${phrases ? ' avec' : ''}" style="--rang:${Math.ceil(mots.length / col)};--col:${col}">${mots.map((e) => { const c = caches.has(e.mot); return `<li><button type="button" class="bmot${c ? ' cache' : ''}" data-m="${e.mot}" aria-label="${c ? 'Mot masqué, cliquer pour le montrer' : `${avecDet(e)}, cliquer pour masquer`}">${avecDet(e)}${e.variante ? ` <small>ou ${e.variante}</small>` : ''}</button>${phrases && !c ? `<small class="bph">${e.phrase}</small>` : ''}</li>`; }).join('')}</ol>`,
        boutons: `<button class="btn go" data-act="masquer">${tout() ? 'Montrer les mots' : 'Masquer les mots'} <kbd>Espace</kbd></button><button class="btn ghost" data-act="phrases" aria-pressed="${phrases}" title="Phrases d'exemple (P)">${phrases ? 'Sans les phrases' : 'Avec une phrase'}</button><button class="btn ghost" data-act="autre">↻ Autre tirage</button><button class="btn ghost" data-act="fiche">🖨 Fiche</button>` };
    },
  });
}

// ───────── Fiche ─────────
function fiche(ctx, mots, retour, autre) {
  const col = mots.length > 12 ? 2 : 1;
  ecranFiche(ctx, { titre: 'Fiche de dictée', retour, autre, feuilles: [
    { role: 'eleve', titre: 'Dictée de mots', html: `<ol class="blignes" style="--col:${col}">${mots.map(() => '<li><span class="ligne"></span></li>').join('')}</ol>` },
    { role: 'corrige', titre: 'Dictée de mots', html: `<ol class="bcorfiche">${mots.map((e) => `<li><b>${avecDet(e)}</b>${e.variante ? ` (ou ${e.variante})` : ''} – ${e.phrase}${phraseObligatoire(e) ? ' <small>(phrase à lire obligatoirement)</small>' : ''}</li>`).join('')}</ol>` },
  ] });
}
