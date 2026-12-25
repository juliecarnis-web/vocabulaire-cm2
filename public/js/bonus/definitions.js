// Bonus b) Du terme à la définition, et l'inverse.
import { createRng, esc, typo, cap } from '../lib.js';
import { avecDet, NOM_CLASSE, A_VALIDER } from '../content/lexique.js';
import { questions, tropProches } from './tirage.js';
import { reponseAdmise, couper, formes } from './formes.js';
import { LEXIQUE } from '../content/lexique.js';
import { chargerSel, selActive, brancherCorpus, puces, compteur, brancherReglages, entete, lanceurs, surClic, activer, ecranTni, ecranFiche, pluriel } from './commun.js';
import { $, $$, stars, letter } from '../ui.js';
import * as store from '../store.js';

const DEF = { n: 10, sens: 'deux', format: 'qcm' };
const rng = () => createRng((Math.random() * 2 ** 32) >>> 0);
const fin = (d) => `${cap(d)}.`;
const nbLettres = (e) => e.mot.replace(/[^\p{L}]/gu, '').length;
const enonce = (x) => (x.sens === 'def' ? { q: 'Quel est le sens de ce mot ?', t: x.e.mot, d: NOM_CLASSE[x.e.c] } : { q: 'Quel mot correspond à cette définition ?', t: fin(x.e.def), d: `${NOM_CLASSE[x.e.c]}${x.format === 'ecrit' ? `, ${nbLettres(x.e)} lettres` : ''}` });
const choixTxt = (x, c) => (x.sens === 'def' ? cap(c) : c);
const bilanMot = (e) => `<b>${avecDet(e)}</b> : ${e.def}.${e.sens ? ` <span class="bsens">${e.sens}</span>` : ''}${e.variante ? ` <span class="bsens">On peut aussi écrire « ${e.variante} » (rectifications de 1990).</span>` : ''}`;

export function reglages(ctx) {
  ctx.mount(null);
  const S = chargerSel(), cfg = { ...DEF, ...store.getPref('bonusDefs', {}) };
  let nb = 0;
  ctx.setView(`${entete('Mots et définitions', ctx.classe ? "Questions sur le sens des mots, à projeter ou à imprimer." : "Je trouve le sens d'un mot, ou le mot qui correspond à une définition.", ctx.classe)}
    <div class="two-col"><div><h2>1. Les mots</h2><div id="corpus"></div></div><div id="panel"></div></div>
    ${lanceurs(ctx.classe, "✏️ Je m'entraîne", 'Fiche à imprimer')}`, { title: 'Mots et définitions' });
  const boutons = () => { activer(!!nb); };
  function panel(focus) {
    store.setPref('bonusDefs', cfg);
    $('#panel').innerHTML = typo(`<div class="panel"><h2>2. Réglages</h2>
      ${puces(cfg, 'format', 'Format des réponses', [['qcm', 'QCM à 4 propositions'], ['ecrit', 'Réponse écrite']], cfg.format === 'ecrit' ? "L'élève lit la définition et écrit le mot. Les majuscules, les accents oubliés et le déterminant ne comptent pas comme des erreurs." : '')}
      ${cfg.format === 'qcm' ? puces(cfg, 'sens', 'Sens', [['def', 'Le mot → sa définition'], ['mot', 'La définition → le mot'], ['deux', 'Les deux']]) : ''}
      ${compteur(cfg, 'n', 'Nombre de questions')}</div>`);
    brancherReglages($('#panel'), cfg, { n: [1, 40] }, panel);
    if (focus) $(focus)?.focus();
  }
  brancherCorpus($('#corpus'), S, (n) => { nb = n; boutons(); });
  panel();
  const Q = () => questions(rng(), selActive(S), cfg.n, cfg);
  surClic('#eleve', () => modeEleve(ctx, Q()));
  surClic('#tni', () => modeTni(ctx, Q()));
  surClic('#fiche', () => { const go = () => fiche(ctx, Q(), () => reglages(ctx), go); go(); });
}

function modeEleve(ctx, Q) {
  const ok = [];
  let i = 0;
  ctx.mount(null);
  function ecran() {
    const x = Q[i], n = enonce(x);
    let essai = 0, fini = false;
    ctx.setView(`<div class="bex"><p class="bprog"><b>Question ${i + 1} sur ${Q.length}</b><progress max="${Q.length}" value="${i}" aria-label="Questions faites"></progress></p>
      <div class="bcarte"><h1 class="bq">${n.q}</h1><p class="benonce ${x.sens === 'def' ? 'mot' : ''}">${n.t}</p><p class="bcl">(${n.d})</p>
        ${x.format === 'qcm' ? `<div class="bchoix">${x.choix.map((c, k) => `<button type="button" class="bch" data-k="${k}"><b aria-hidden="true">${letter(k)}</b><span>${choixTxt(x, c)}</span></button>`).join('')}</div>`
    : '<form id="f"><label for="ans">J\'écris le mot.</label><input id="ans" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"><button class="btn" type="submit">Valider</button><button type="button" class="btn ghost" id="indice">💡 Un indice</button></form>'}
        <div id="fb" role="status"></div></div>
      <div class="actions"><button class="btn ghost small" id="quit">Quitter</button><span class="spacer"></span><button class="btn" id="suiv" hidden>${i === Q.length - 1 ? 'Voir mon bilan' : 'Question suivante →'}</button></div></div>`, { title: 'Mots et définitions' });
    const clore = (juste, msg) => { fini = true; ok.push(juste); $('#fb').innerHTML = typo(`<div class="bfb ${juste ? 'ok' : 'non'}"><p><b>${juste ? "✓ Bravo, c'est juste !" : '✗ Ce n\'est pas la bonne réponse.'}</b></p>${msg ? `<p>${msg}</p>` : ''}<p>${bilanMot(x.e)}</p></div>`); $('#suiv').hidden = false; $('#suiv').focus(); };
    $$('.bch').forEach((b) => b.addEventListener('click', () => {
      if (fini) return;
      const k = Number(b.dataset.k);
      $$('.bch').forEach((c, j) => { c.disabled = true; if (j === x.bon) c.classList.add('ok'); else if (j === k) c.classList.add('non'); });
      const autre = x.mots[k], eA = LEXIQUE.find((z) => z.mot === autre);
      clore(k === x.bon, k === x.bon ? '' : x.sens === 'def' ? `Tu as choisi le sens de « ${autre} ».` : `« ${autre} » veut dire : ${eA.def}.`);
    }));
    $('#f')?.addEventListener('submit', (ev) => {
      ev.preventDefault(); if (fini) return;
      const v = $('#ans').value, r = reponseAdmise(v, x.e);
      if (!v.trim()) { $('#fb').textContent = typo('Écris un mot avant de valider.'); return; }
      if (r.ok) { $('#ans').readOnly = true; $('#indice').disabled = true; return clore(true, r.accent ? `Regarde bien l'orthographe : ${x.e.mot}.` : ''); }
      const m = couper(v).mot, autre = LEXIQUE.find((z) => formes(z).includes(m)), proche = autre && autre !== x.e && tropProches(autre, x.e) || x.e.syn.map((s) => s.toLowerCase()).includes(m);
      if (!essai) { essai = 1; $('#fb').innerHTML = typo(`<div class="bfb non"><p>${proche ? `« ${esc(m)} » a un sens proche, mais ce n'est pas le mot cherché.` : 'Ce n\'est pas le mot cherché.'} Relis la définition et essaie encore. Le mot commence par « ${x.e.mot.replace(/^(se |s’)/, '')[0]} ».</p></div>`); $('#ans').select(); return; }
      $('#ans').readOnly = true; $('#indice').disabled = true; clore(false, '');
    });
    $('#indice')?.addEventListener('click', () => { if (!fini) { $('#fb').textContent = typo(`Le mot commence par « ${x.e.mot.slice(0, /^se /.test(x.e.mot) ? 5 : 2)}… » et compte ${nbLettres(x.e)} lettres.`); $('#ans').focus(); } });
    $('#ans')?.focus();
    $('#suiv').addEventListener('click', () => { if (i === Q.length - 1) return bilan(); i++; ecran(); });
    $('#quit').addEventListener('click', () => reglages(ctx));
  }
  function bilan() {
    const n = ok.filter(Boolean).length, err = Q.filter((_, k) => !ok[k]);
    ctx.setView(`<div class="bex"><h1>Mon bilan</h1><p class="lead">${stars(n / Q.length)} ${pluriel(n, 'réponse')} juste${n > 1 ? 's' : ''} sur ${Q.length}.</p>
      <ol class="bliste">${Q.map((x, k) => `<li class="${ok[k] ? 'ok' : 'non'}">${ok[k] ? '✓' : '✗'} ${bilanMot(x.e)}</li>`).join('')}</ol>
      <div class="actions">${err.length ? `<button class="btn" id="err">Refaire mes erreurs (${err.length})</button>` : ''}<button class="btn ghost" id="re">Nouvelle série</button></div></div>`, { title: 'Mon bilan' });
    $('#err')?.addEventListener('click', () => modeEleve(ctx, err));
    $('#re').addEventListener('click', () => reglages(ctx));
  }
  ecran();
}

function modeTni(ctx, Q) {
  let i = 0, rep = false, recap = false;
  const go = (k) => { i = k; rep = false; recap = false; ui.maj(); };
  const actions = {
    ok: () => { if (recap) return; if (!rep) { rep = true; ui.maj(); } else if (i < Q.length - 1) go(i + 1); else { recap = true; ui.maj(); } },
    suiv: () => { if (!recap && i < Q.length - 1) go(i + 1); }, prec: () => { if (recap) { recap = false; rep = true; ui.maj(); } else if (i) go(i - 1); },
    refaire: () => go(0), fiche: () => { ctx.mount(null); fiche(ctx, Q, () => reglages(ctx)); },
  };
  let ui = { maj() {} };
  ui = ecranTni(ctx, {
    titre: 'Mots et définitions', quitter: () => reglages(ctx), touches: { ' ': actions.ok, ArrowRight: actions.suiv, ArrowLeft: actions.prec },
    dessiner() {
      if (recap) return { actions, max: 1.3, droite: pluriel(Q.length, 'mot'), corps: `<h2 class="bgt">Les mots de la séance</h2><ol class="bcorr" style="--col:${Q.length > 24 ? 4 : Q.length > 12 ? 3 : Q.length > 5 ? 2 : 1}">${Q.map((x) => `<li>${avecDet(x.e)}</li>`).join('')}</ol>`, boutons: '<button class="btn ghost" data-act="prec">◀</button><button class="btn go" data-act="refaire">↺ Recommencer</button><button class="btn ghost" data-act="fiche">🖨 Fiche et corrigé</button>' };
      const x = Q[i], n = enonce(x);
      return { actions, max: 1.6, droite: `${i + 1} / ${Q.length}`, corps: `<p class="bgt">${n.q}</p><p class="${x.sens === 'def' ? 'bgeant' : 'bdef'}">${n.t}</p><p class="bpt">(${n.d})</p>
        ${x.format === 'qcm' ? `<div class="btchoix ${x.sens === 'def' ? 'un' : ''}">${x.choix.map((c, k) => `<span class="${rep ? (k === x.bon ? 'ok' : 'off') : ''}"><b>${letter(k)}</b>${choixTxt(x, c)}</span>`).join('')}</div>` : ''}
        ${rep ? `<p class="brep">${x.format === 'qcm' ? (x.e.sens || `${avecDet(x.e)} : réponse ${letter(x.bon)}.`) : `${avecDet(x.e)}${x.e.sens ? ` <small>${x.e.sens}</small>` : ''}`}</p>` : ''}`,
      boutons: `<button class="btn ghost" data-act="prec" ${i ? '' : 'disabled'} title="Question précédente (←)" aria-label="Question précédente">◀</button><button class="btn go" data-act="ok">${rep ? (i === Q.length - 1 ? 'Terminer' : 'Question suivante →') : 'Montrer la réponse'} <kbd>Espace</kbd></button><button class="btn ghost" data-act="suiv" ${i === Q.length - 1 ? 'disabled' : ''} title="Passer (→)" aria-label="Question suivante">▶</button>` };
    },
  });
}

function fiche(ctx, Q, retour, autre) {
  const it = (x, c) => { const n = enonce(x); return `<li><p>${x.sens === 'def' ? `Quel est le sens du mot « <b>${n.t}</b> » <small>(${n.d})</small> ?` : `<b>${n.t}</b> <small>(${n.d})</small>`}</p>${x.format === 'qcm' ? `<ul class="bqc ${x.sens === 'mot' ? 'court' : ''}">${x.choix.map((t, k) => `<li${c && k === x.bon ? ' class="bon"' : ''}>${c && k === x.bon ? '☒' : '☐'} ${choixTxt(x, t)}</li>`).join('')}</ul>` : c ? `<p class="bon">→ ${avecDet(x.e)}</p>` : '<span class="ligne"></span>'}</li>`; };
  const cons = Q[0]?.format === 'ecrit' ? 'Écris le mot qui correspond à chaque définition.' : 'Coche la bonne réponse.';
  ecranFiche(ctx, { titre: 'Mots et définitions', retour, autre, feuilles: [
    { role: 'eleve', titre: 'Mots et définitions', html: `<p class="bcons">${cons}</p><ol class="bquest">${Q.map((x) => it(x, false)).join('')}</ol>` },
    { role: 'corrige', titre: 'Mots et définitions', html: `<ol class="bquest">${Q.map((x) => it(x, true)).join('')}</ol>${A_VALIDER ? '<p class="bnote">Définitions rédigées pour l\'application : à valider par l\'enseignante.</p>' : ''}` },
  ] });
}
