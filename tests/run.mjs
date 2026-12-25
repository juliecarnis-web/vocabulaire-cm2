// Tests : npm test. Corpus, générateurs (chaque exercice possible), séries, banque de QCM.
import { createRng, norm, typo, deepTypo, plain } from '../public/js/lib.js';
import { GENS, makeExercise, makeModel, makeSet, check } from '../public/js/gen/index.js';
import { CATS } from '../public/js/gen/n01.js';
import { renderViz } from '../public/js/viz.js';
import { QCM, buildConcept, buildConceptSet } from '../public/js/content/qcm.js';
import { NOTIONS, READY } from '../public/js/content/notions.js';
import { LISTES } from '../public/js/content/corpus.js';
import { buildGroups, buildSession } from '../public/js/session.js';

let failures = 0, total = 0;
const ok = (c, where, msg) => { total++; if (!c && ++failures <= 40) console.error(`✗ ${where} — ${msg}`); };
const texte = (s) => String(s ?? '').replace(/<[^>]*>/g, '');
const typoOk = (s, where) => {
  const t = texte(s);
  ok(!t.includes("'"), where, `apostrophe droite : ${t.slice(0, 80)}`);
  ok(!/ [?!:;»]|« /.test(t), where, `espace insécable attendue : ${t.slice(0, 80)}`);
  ok(!/undefined|NaN|\[object|\*|\|/.test(t), where, `texte cassé : ${t.slice(0, 80)}`);
};

// ───── 1. Corpus de l'enseignante : 10 listes de 20 mots, numérotées de 0 à 9 ─────
ok(LISTES.length === 10 && LISTES.every((l, i) => l.id === String(i)), 'corpus', '10 listes numérotées de 0 à 9');
for (const l of LISTES) { ok(l.mots.length === 20, `corpus ${l.id}`, `${l.mots.length} mots`); for (const m of l.mots) ok(/^[mfvad]$/.test(m.c) && m.mot, `corpus ${l.id}`, 'classe'); }
{ const t = LISTES.flatMap((l) => l.mots.map((m) => m.mot)); ok(new Set(t).size === 200, 'corpus', 'mot en double'); }

// ───── 2. Notions : leçon complète, méthode en 4 étapes ─────
ok(NOTIONS.length === 14, 'notions', '14 notions');
ok(READY.map((n) => n.id).join() === Object.keys(GENS).sort().join(), 'notions', 'une notion prête = une leçon + un générateur');
for (const n of READY) {
  ok(n.procedure.length === 4, n.id, 'méthode en 4 étapes'); ok(n.retiens.points.length >= 3 && n.retiens.traps.length && n.retiens.idea, n.id, 'leçon');
  for (const s of [n.title, n.short, ...n.retiens.points, n.retiens.idea, ...n.retiens.traps, ...n.procedure.flatMap((p) => [p.title, p.text]), ...n.retiens.viz.map(renderViz)]) typoOk(s, n.id);
}

// Illustrations : chaque image citée existe, chaque leçon en a au moins une (portrait compris).
{
  const { existsSync } = await import('node:fs');
  const existe = (nom) => existsSync(new URL(`../public/assets/img/${nom}.webp`, import.meta.url));
  for (const n of READY) {
    const noms = [...JSON.stringify(n).matchAll(/assets\/img\/([\w-]+)\.webp/g)].map((m) => m[1]);
    for (const nom of [`eleve-${n.id}`, ...(n.modele ? [n.modele] : []), ...noms]) ok(existe(nom), n.id, `image absente : ${nom}`);
  }
}

// ───── 3. Exercices ─────
function verifier(ex, where) {
  ok(ex.solution.length === 4, where, `correction en ${ex.solution.length} étapes`);
  ok(ex.notion && ex.key && ex.instr && ex.qPlain && ex.answerHtml, where, 'champ manquant');
  for (const s of [ex.instr, ex.q, ex.qPlain, ex.answerHtml, ex.hint, ex.fallback, ...ex.solution, ...(ex.choices || []), ...(ex.choiceMsgs || []), ...(ex.traps || []).map((t) => t.msg)]) if (s) typoOk(s, where);
  if (ex.kind === 'choice') {
    ok(ex.choices.length >= (/^10\|(pf|phrase)/.test(ex.key) ? 2 : 3) && ex.choices.length <= 4, where, 'nombre de propositions');
    ok(new Set(ex.choices.map(norm)).size === ex.choices.length, where, `propositions en double : ${ex.choices}`);
    ok(ex.correct.length === 1 && check(ex, ex.correct[0]).ok, where, 'une seule bonne réponse');
    ex.choices.forEach((_, i) => { if (i !== ex.correct[0]) { const r = check(ex, i); ok(!r.ok && r.msg, where, `piège sans message : ${ex.choices[i]}`); } });
  } else if (ex.kind === 'input') {
    ok(check(ex, ex.answer).ok && check(ex, ` ${ex.answer.toLocaleUpperCase('fr')} `).ok, where, 'bonne réponse refusée');
    ok(!check(ex, 'zzz').ok && !check(ex, '').valid, where, 'mauvaise réponse acceptée');
    for (const t of ex.traps || []) { const r = check(ex, t.f); ok(!r.ok && r.msg, where, `piège accepté : ${t.f}`); }
  } else if (ex.kind === 'pick') {
    const P = ex.pick, w = P.toks.map((t) => norm(t.w));
    ok(new Set(w).size === w.length, where, `mot en double : ${w}`);
    ok(check(ex, P.correct).ok && P.correct.length < w.length, where, 'bonne réponse refusée');
    const faux = w.map((_, k) => k).filter((k) => !P.correct.includes(k));
    for (const k of faux) { const r = check(ex, [...P.correct, k]); ok(!r.ok && r.msg, where, 'piège sans message'); }
    ok(!check(ex, P.correct.slice(1)).ok || P.correct.length === 1, where, 'réponse incomplète acceptée');
  } else ok(false, where, `type inconnu ${ex.kind}`);
}
const nb = {};
for (const id of Object.keys(GENS)) {
  const all = GENS[id].all(); nb[id] = all.length;
  for (const ex of all) verifier(ex, ex.key);
  { const m = makeModel(id); ok(m.solution.length === 4 && m.answerHtml && m.qPlain, `${id} modèle`, 'exemple guidé'); }
  for (const lv of [1, 2, 3]) {
    const rng = createRng(Number(id) * 10 + lv), keys = new Set();
    for (let t = 0; t < 1500; t++) { const ex = makeExercise(id, lv, rng); ok(ex.level === lv, ex.key, 'niveau'); verifier(ex, ex.key); keys.add(ex.key); }
    ok(keys.size >= 20, `${id} niveau ${lv}`, `${keys.size} exercices différents (20 au moins)`);
    const set = makeSet(id, Array(20).fill(lv), rng); ok(set.length === 20, `${id} niveau ${lv}`, 'série de 20 sans doublon');
  }
}
// Catégories : un mot ne peut appartenir à deux catégories proposées ensemble (contrôle indépendant du générateur).
for (const a of Object.values(CATS)) {
  ok(a.mots.length >= 5 && a.theme.length === 4, a.k, 'taille de la catégorie');
  for (const t of a.theme) ok(!a.mots.includes(t), a.k, `« ${t} » est à la fois dans la catégorie et dans le thème`);
  for (const b of Object.values(CATS)) if (a !== b) for (const m of a.mots) ok(!b.mots.includes(m), a.k, `« ${m} » est aussi dans ${b.k}`);
}

// ───── 4. Séries ─────
{
  const ids = READY.map((n) => n.id), rng = createRng(5);
  for (const level of ['mix', 1, 2, 3]) { const s = buildSession({ ids, count: 20, level, rng }); ok(s.length === 20 && new Set(s.map((e) => e.key)).size === 20, `série ${level}`, 'doublon'); }
  for (const g of buildGroups({ ids, count: 20, rng })) ok(g.cards.length === 3 && g.cards.every((c, i) => c.level === i + 1), 'TNI', 'niveaux côte à côte');
}

// ───── 5. QCM (mêmes règles que l'application modèle) ─────
{
  const n = (s) => norm(texte(s)).replace(/[.,;:!?…«»"()]/g, '').replace(/\s+/g, ' ').trim();
  const mots = (s) => new Set(n(s).split(' '));
  const jacc = (a, b) => { const A = mots(a), B = mots(b); let i = 0; for (const x of A) if (B.has(x)) i++; return i / (A.size + B.size - i); };
  const toutes = Object.entries(QCM).flatMap(([id, qs]) => qs.map((x, i) => ({ id, i, x, lab: `qcm ${id}-${i + 1}` })));
  // Mots à double orthographe admise : ils ne doivent jamais décider de la réponse.
  const DOUBLE = /\b(entra[iî]n|conna[iî]tr|para[iî]t|m[uû]rier|s[eéè]cheresse|porte-?voix|év[eéè]nement|aigu[eë]|bo[iî]te\b)/i;
  for (const id of READY.map((x) => x.id)) {
    const qs = QCM[id] || []; ok(qs.length >= 40, `qcm ${id}`, `${qs.length} questions`);
    ok(qs.filter((x) => x[4] === 'v').length * 3 >= qs.length, `qcm ${id}`, `vocabulaire : ${qs.filter((x) => x[4] === 'v').length} sur ${qs.length}`);
  }
  for (const { x: [q, bon, mauv, why], lab } of toutes) {
    ok(mauv.length === 3 && new Set([bon, ...mauv].map(n)).size === 4, lab, `propositions : ${[bon, ...mauv].join(' / ')}`);
    ok(!!n(why), lab, 'explication vide'); for (const t of [q, bon, ...mauv, why]) typoOk(t, lab);
    ok(q.split(/\s+/).length <= 40, lab, 'énoncé trop long'); for (const o of [bon, ...mauv]) ok(o.split(/\s+/).length <= 15, lab, 'proposition trop longue');
    ok(!DOUBLE.test(bon), lab, `réponse à double orthographe : ${bon}`);
    // Un énoncé doit se comprendre SEUL (QCM qui mélange les chapitres) : pas de renvoi à une leçon ou à une méthode non nommée.
    const Q = texte(q).replace(/\u00a0/g, ' ');
    ok(!/(la|cette) méthode|(première|dernière) étape|dans la leçon|cette leçon|la fiche|cet exercice|ces mots \?$|^que (fait|vérifie)-t-on/i.test(Q), lab, `énoncé qui dépend du chapitre : ${Q}`);
    ok(Q.length >= 28, lab, `énoncé trop court pour être compris seul : ${Q}`);
    if (/…/.test(Q)) ok(/complète|manqu|\? *$|faut-il|convient|choisir|donc…$|toujours…$|est…$/i.test(Q), lab, `phrase à trou sans consigne : ${Q}`);
  }
  for (let a = 0; a < toutes.length; a++) for (let b = a + 1; b < toutes.length; b++) {
    const A = toutes[a], B = toutes[b], js = jacc(A.x[0], B.x[0]);
    if (n(A.x[1]) === n(B.x[1]) && js >= 0.6 || (js >= 0.9 && jacc([A.x[1], ...A.x[2]].join(' '), [B.x[1], ...B.x[2]].join(' ')) >= 0.5) || (A.id === B.id && n(A.x[0]) === n(B.x[0]))) ok(false, `${A.lab} / ${B.lab}`, 'questions trop proches');
  }
  const longue = toutes.filter(({ x }) => n(x[1]).length > Math.max(...x[2].map((m) => n(m).length)));
  ok(longue.length <= 0.35 * toutes.length, 'qcm', `bonne réponse la plus longue : ${longue.length} sur ${toutes.length} : ${longue.map((t) => t.lab.slice(4)).join(' ')}`);
  for (const { id, i } of toutes) { const e = buildConcept(id, i); ok(check(e, e.correct[0]).ok && e.choices.length === 4, `qcm ${id}-${i + 1}`, 'question'); }
  const s = buildConceptSet({ ids: Object.keys(QCM), count: 20 }); ok(s.length === 20 && new Set(s.map((e) => e.key)).size === 20, 'série QCM', 'doublon');
}
ok(typo("l'eau : « oui » !") === 'l’eau\u00a0: «\u00a0oui\u00a0»\u00a0!' && deepTypo([1, { a: "d'" }])[1].a === 'd’', 'typo', 'typographie');

// ───── 6. Bonus : lexique, dictée, définitions, inducteurs ─────
{
  const { LEXIQUE, parMot, GROUPES, classe, avecDet } = await import('../public/js/content/lexique.js');
  const { SITUATIONS, PASSE, convient, REGISTRES } = await import('../public/js/content/situations.js');
  const T = await import('../public/js/bonus/tirage.js'), F = await import('../public/js/bonus/formes.js');
  const { plain, createRng } = await import('../public/js/lib.js'), { LISTES } = await import('../public/js/content/corpus.js');
  const r = createRng(20261224), tous = LISTES.flatMap((l) => l.mots.map((m) => m.mot));
  ok(LEXIQUE.length === 200 && tous.every((m) => parMot[m]), 'lexique', 'il faut une fiche par mot du corpus');
  for (const e of LEXIQUE) {
    const L = `lexique ${e.mot}`;
    ok(e.def.length > 8 && e.def.split(' ').length <= 18, L, `définition : ${e.def}`); ok(e.ch.length && e.ch.every((c) => /^(0\d|1[0-3])$/.test(c)), L, 'aucun chapitre du manuel');
    ok(!plain(e.def).includes(plain(e.mot).replace(/^(se |s')/, '').slice(0, 5)), L, `la définition donne le mot : ${e.def}`);
    ok(/^[A-ZÀÉÊ].*[.!?]$/.test(e.phrase) && e.phrase.toLowerCase().includes(e.mot), L, `phrase : ${e.phrase}`); ok(e.phrase.split(' ').length <= 16, L, 'phrase trop longue');
    ok(!!e.det === (classe(e.c) === 'n'), L, 'déterminant'); if (e.det) ok((e.c === 'm' ? ['un', 'le', 'l’'] : ['une', 'la', 'l’']).includes(e.det) && (e.det === 'l’') === (/^(l’)$/.test(e.det) && /^[aeiouéèêhœ]/.test(e.mot)), L, 'genre du déterminant');
    typoOk(e.def, L); typoOk(e.phrase, L); if (e.sens) ok(/^Sens étudié/.test(e.sens), L, 'sens étudié');
    for (const s of e.syn) ok(!e.ant.includes(s) && s !== e.mot, L, `synonyme ${s}`);
    // Dictée : le mot, avec ou sans déterminant, en majuscules, est juste ; une lettre changée est fausse.
    for (const x of [e.mot, avecDet(e), e.mot.toUpperCase()]) ok(F.corriger(x, e).ok, L, `dictée : ${x}`);
    ok(!F.corriger(e.mot.slice(0, -1) + 'z', e).ok && !F.corriger('', e).ok, L, 'dictée : erreur acceptée');
    if (e.variante) { const c = F.corriger(e.variante, e); ok(c.ok && c.parVariante, L, 'autre orthographe refusée'); }
    ok(F.reponseAdmise(plain(e.mot), e).ok && F.reponseAdmise(avecDet(e).toUpperCase(), e).ok, L, 'réponse écrite');
    ok(F.employe(`Voici : ${e.phrase}`, e) === 'oui', L, 'mot non repéré dans sa phrase');
    for (let k = 0; k < 15; k++) {
      const d = T.distracteurs(r, e); ok(d.length === 3 && new Set([e, ...d]).size === 4 && new Set([e, ...d].map((x) => x.def)).size === 4, L, 'distracteurs distincts');
      ok(d.every((x) => classe(x.c) === classe(e.c) && !T.tropProches(x, e) && !e.syn.includes(x.mot) && !x.syn.includes(e.mot)), L, `distracteur : ${d.map((x) => x.mot)}`);
      const memeListe = LEXIQUE.filter((x) => x !== e && x.liste === e.liste && classe(x.c) === classe(e.c) && !T.tropProches(x, e)).length;
      ok(d.filter((x) => x.liste === e.liste).length === Math.min(3, memeListe), L, 'distracteurs hors du corpus');
    }
  }
  for (const [m, v] of [['entraînement', 'entrainement'], ['mûrier', 'murier'], ['porte-voix', 'portevoix'], ['sécheresse', 'sècheresse']]) ok(parMot[m].variante === v, m, 'double orthographe');
  for (const m of ['teint', 'pâle', 'serein', 'hôte', 'mythe', 'tyran', 'raisonner']) ok(parMot[m].homophone, m, 'homophone : phrase obligatoire');
  for (const m of GROUPES.flat()) ok(parMot[m], 'groupes', m);
  // Accords et conjugaisons repérés dans un texte ; mots voisins non comptés.
  const oui = { 'oasis': 'Deux oasis brillent.', 'torrent': 'Les torrents grondent.', 'loyal': 'des amis loyaux', 'cruel': 'une reine cruelle', 'généreux': 'elles sont généreuses', 'moqueur': 'une voix moqueuse', 'longue-vue': 'les longues-vues', 'colonne vertébrale': 'des colonnes vertébrales', 'accueillir': 'Il accueillera ses amis.', 'découvrir': 'Nous avons découvert une île.', 'comprendre': 'Ils comprirent tout.', 'vaincre': 'Elle vainquit le dragon.', 'renforcer': 'Nous renforçons le mur.', 'héberger': 'Il hébergeait un voyageur.', 'désespérer': 'Il désespère.', 'rejeter': 'On le rejette.', 'gravir': 'Ils gravissaient la pente.', 'se hâter': 'Je me hâte.', 'se réconcilier': 'Ils se sont réconciliés.', 'effrayer': 'Cela m\u2019effraie.', 'prévoir': 'On prévoyait la pluie.', 'conclure': 'Il conclut.', 'déduire': 'J\u2019en déduis cela.', 'démentir': 'Il dément.', 'contredire': 'Vous contredisez.', 'mûrier': 'un murier', 'murmurer': '« Viens », murmura-t-elle.', 'angoisse': 'Il est pris d\u2019angoisse.', 'tarir': 'La source a tari.', 'se réjouir': 'Ils se réjouirent.' };
  for (const [m, t] of Object.entries(oui)) ok(F.employe(t, parMot[m]) === 'oui', `emploi ${m}`, t);
  for (const [m, t] of Object.entries({ 'astre': 'un désastre', 'pâle': 'une palette', 'fable': 'affable', 'germer': 'un germain', 'aride': 'la charité', 'hôte': 'un hôtel' })) ok(F.employe(t, parMot[m]) === '', `emploi ${m}`, t);
  ok(F.employe('un mythe et une enigme', parMot['énigme']) === 'accent', 'emploi', 'accent manquant à signaler');
  ok(F.aligner('chagin', 'chagrin').filter((c) => c.t !== 'ok').length === 1 && F.aligner('effrois', 'effroi').at(-1).t === 'trop', 'dictée', 'alignement');
  ok(F.corriger('une chagrin', parMot['chagrin']).detFaux && F.corriger('le chagrin', parMot['chagrin']).ok, 'dictée', 'déterminant');
  // Situations : mots connus, chaque mot utilisable dans son corpus, toutes les paires de listes couvertes.
  for (const s of SITUATIONS) { typoOk(s.texte, `situation ${s.id}`); ok(s.registres.length && s.registres.every((g) => REGISTRES[g]), `situation ${s.id}`, 'registre'); for (const m of s.sans) ok(parMot[m], `situation ${s.id}`, m); ok(LEXIQUE.filter((e) => e.liste === s.home && convient(s, e)).length >= 11, `situation ${s.id}`, 'trop peu de mots'); }
  for (const m of Object.values(PASSE).flat()) ok(parMot[m], 'passe-partout', m);
  for (const l of LISTES) ok(SITUATIONS.filter((s) => s.home === l.id).length >= 4, `liste ${l.id}`, 'au moins 4 situations');
  for (const e of LEXIQUE) ok(SITUATIONS.some((s) => s.home === e.liste && convient(s, e)), `écriture ${e.mot}`, 'jamais tiré');
  for (const a of LISTES) for (const b of LISTES) if (a.id < b.id) ok(SITUATIONS.filter((s) => (s.home === a.id && s.autres.includes(b.id)) || (s.home === b.id && s.autres.includes(a.id))).length >= 2, `listes ${a.id}+${b.id}`, 'situations communes');
  // Tirages : toujours cohérents avec le corpus coché.
  const ch = [...Array(14)].map((_, i) => String(i).padStart(2, '0'));
  const essai = (sel, n, plusieurs) => {
    const k = ['syn', 'fam', 'fig', 'reg'].filter(() => r() < 0.7), nbc = Math.floor(r() * 3), i = T.inducteur(r, { sel, n, plusieurs, contraintes: k, nbc });
    const L = `tirage ${sel.par} ${sel.ids} n${n}`;
    ok(i, L, 'aucun tirage'); if (!i) return null;
    const pool = T.motsDe(sel);
    ok(i.mots.every((e) => pool.includes(e) && convient(i.sit, e)), L, `mot hors du corpus ou de la situation : ${i.mots.map((e) => e.mot)}`);
    ok(i.mots.length <= n && i.mots.length + i.manque === n && i.mots.length >= 3, L, `${i.mots.length} mots`);
    for (let a = 0; a < i.mots.length; a++) for (let b = a + 1; b < i.mots.length; b++) ok(!T.tropProches(i.mots[a], i.mots[b]), L, `${i.mots[a].mot} / ${i.mots[b].mot}`);
    ok(i.contraintes.length <= nbc && i.lignes >= 5, L, 'contraintes'); for (const c of i.contraintes) { typoOk(c.texte, L); if (c.mot) ok(i.mots.some((e) => e.mot === c.mot), L, 'contrainte sur un mot absent'); if (c.pistes) ok(c.pistes.length && c.pistes.every((p) => !i.mots.some((e) => e.mot === p)), L, 'piste déjà imposée'); if (c.k === 'reg') ok(i.sit.registres.includes(c.reg), L, 'registre inadapté'); }
    if (sel.par === 'liste') { ok(sel.ids.includes(i.sit.home), L, 'situation étrangère au corpus'); if (!plusieurs) ok(new Set(i.mots.map((e) => e.liste)).size === 1, L, 'un seul corpus'); else if (sel.ids.length > 1) ok(new Set(i.mots.map((e) => e.liste)).size >= 2, L, 'plusieurs corpus'); }
    // Mots bloqués : toujours gardés au tirage suivant.
    const g = i.mots.slice(0, 2).map((e) => e.mot), j = T.inducteur(r, { sel, n, plusieurs, contraintes: k, nbc, bloques: g, avant: i.sit.id });
    ok(j && g.every((m) => j.mots.some((e) => e.mot === m)), L, 'mot bloqué perdu');
    return i;
  };
  for (const n of [3, 5, 8]) {
    for (const l of LISTES) for (let k = 0; k < 40; k++) { const i = essai({ par: 'liste', ids: [l.id] }, n, k % 2 > 0); ok(i?.manque === 0, `liste ${l.id}`, `il manque ${i?.manque} mot(s) sur ${n}`); }
    for (const a of LISTES) for (const b of LISTES) if (a.id < b.id) for (let k = 0; k < 6; k++) essai({ par: 'liste', ids: [a.id, b.id] }, n, k % 2 > 0);
    for (const c of ch) for (let k = 0; k < 15; k++) essai({ par: 'chapitre', ids: [c] }, n, false);
    for (let k = 0; k < 60; k++) { essai({ par: 'liste', ids: LISTES.map((l) => l.id) }, n, true); essai({ par: 'chapitre', ids: ch.filter(() => r() < 0.4).concat('05') }, n, true); }
  }
  for (const format of ['qcm', 'ecrit']) for (const sens of ['def', 'mot', 'deux']) { const Q = T.questions(r, { par: 'liste', ids: ['3', '7'] }, 20, { sens, format }); ok(Q.length === 20 && new Set(Q.map((x) => x.e)).size === 20 && Q.every((x) => format === 'ecrit' ? x.sens === 'mot' : x.choix.length === 4 && x.mots[x.bon] === x.e.mot), 'questions', `${format} ${sens}`); }
  ok(T.serie(r, { par: 'liste', ids: ['0'] }, 5, 'liste').map((e) => e.mot).join() === LEXIQUE.slice(0, 5).map((e) => e.mot).join(), 'dictée', 'ordre de la liste');
}

// ───── Vocabulaire exact des leçons : « radical », jamais « base » ─────
{
  const { NOTIONS: N } = await import('../public/js/content/notions.js'), { QCM: Q } = await import('../public/js/content/qcm.js'), { readFileSync, readdirSync } = await import('node:fs');
  const dit = (t) => /(^|[^\p{L}])bases?($|[^\p{L}])/iu.test(String(t).replace(/<[^>]+>/g, ''));
  ok(!/sens principal/i.test(JSON.stringify([N, Q])), 'radical', '« sens principal » au lieu de « sens commun aux mots de la famille »');
  ok(!dit(JSON.stringify(N)), 'leçons', 'le mot « base » est employé au lieu de « radical »');
  for (const [k, l] of Object.entries(Q)) for (const x of l) ok(!dit(JSON.stringify(x)), `QCM ${k}`, `« base » : ${x[0]}`);
  for (const f of readdirSync(new URL('../public/js/gen/', import.meta.url))) ok(!/(mots? de|la|une|sens de) base/i.test(readFileSync(new URL(`../public/js/gen/${f}`, import.meta.url), 'utf8').replace(/^\s*\/\/.*$/gm, '')), f, '« base » au lieu de « radical »');
}

// ───── 7. Espace enseignant : contenu privé (prive/, absent du dépôt) et fichiers chiffrés (public/prof/) ─────
{
  const { readFileSync, existsSync } = await import('node:fs');
  const U = (f) => new URL(`../${f}`, import.meta.url), lire = (f) => readFileSync(U(f), 'utf8');
  const { parseSelection, chapOf, cahierLine } = await import('../public/js/prof.js');
  ok(/^prive\/$/m.test(lire('.gitignore')) && /^dist\/$/m.test(lire('.gitignore')), '.gitignore', 'prive/ et dist/ doivent être ignorés par git');
  ok(lire('public/index.html').includes('href="#prof"'), 'index.html', 'lien « Espace enseignant »');
  ok(/cm2-voc-prof/.test(lire('public/js/coffre.js')) && /cm2-voc-prof:/.test(lire('tools/chiffrer.mjs')) && !/edl/.test(lire('public/js/coffre.js') + lire('tools/chiffrer.mjs')), 'coffre', 'clé de stockage et sel propres à l’appli');
  if (existsSync(U('prive/exercices.mjs'))) {
    const { EXERCICES: EX, CHAPITRES: CH } = await import('../prive/exercices.mjs');
    const nu = (h) => h.replace(/<[^>]+>/g, ''), plat = (t) => t.replace(/[’‘]/g, "'").replace(/\s+/g, ''), PDF = plat(lire('prive/manuel.txt'));
    ok(EX.length === 140 && EX.every((e, k) => e.n === String(k).padStart(2, '0')), 'manuel', '140 exercices, 00 à 139'); ok(Object.keys(CH).length === 14, 'manuel', '14 chapitres');
    for (const c of Object.values(CH)) ok(PDF.includes(plat(c.consigne)), 'manuel', `consigne différente : ${c.consigne}`);
    const publies = ['app.js', 'prof.js', 'content/lexique.js', 'content/notions.js', 'content/qcm.js', 'content/qcm-suite.js', 'content/qcm-fin.js'].map((f) => plat(lire(`public/js/${f}`))).join('');
    for (const e of EX) {
      const c = Number(chapOf(e.n)), L = `manuel ${e.n}`;
      ok(e.items.length === (c === 1 ? 1 : 3), L, 'nombre de questions');
      ok(!!e.liste === [2, 3, 5, 8, 9, 10, 11, 13].includes(c), L, 'liste'); if (e.liste) ok(PDF.includes(plat(e.liste)), L, `liste différente du manuel : ${e.liste}`);
      if ([2, 3, 8, 9, 11, 13].includes(c)) { // chaque élément de la liste sert une fois et une seule
        const el = e.liste.split(' – ').map((x) => plain(x).replace(/^-|-$/g, '')), rep = e.items.map((i) => plain(nu(i.c.split('<br>')[0])));
        const forme = (x) => (c === 9 ? x.replace(/^(eux|ite|te)$/, '$1') : x.replace(/^se /, '')), dans = (x, t) => t.includes(forme(x)) || (x === 'grand' && t.includes('grand-'));
        for (const x of el) ok(rep.some((t) => dans(x, t)), L, `« ${x} » n'est jamais employé`);
      }
      if ([5, 10].includes(c)) ok(new Set(e.items.map((i) => i.c.split(' : ').pop())).size === 3, L, 'chaque définition sert une fois');
      if (c === 10) ok(e.items.every((i) => /→ sens (propre|figuré) : /.test(i.c)), L, 'propre ou figuré');
      if (c === 11) ok(new Set(e.items.map((i) => i.c.match(/registre (familier|courant|soutenu)/)?.[1])).size === 3, L, 'les trois registres');
      e.items.forEach((it, k) => {
        const W = `${L}${'abc'[k]}`;
        ok((PDF.includes(plat(nu(it.q))) || PDF.includes(plat(nu(it.q).replace('Malgré les cristaux magiques', 'À la lumière des cristaux magiques').replace('En apprenant le sort de son compagnon', 'En apprenant la disparition de son compagnon').replace('Depuis le retour de son frère', 'Rassurée par le retour de son frère')))), W, `texte différent du manuel : ${nu(it.q)}`); ok(nu(it.c).length > 5 && !/…/.test(nu(it.c)), W, 'correction incomplète');
        const cl = cahierLine(e, it); ok(!/class="alt"|Aussi possible/.test(cl), W, 'cahier : remarque pour l’enseignant'); ok(/[.!?»][\s\u00a0]*$/.test(nu(cl)), W, `ponctuation finale : ${nu(cl)}`);
        if (![1, 4, 6].includes(c)) ok(/<b>/.test(it.c), W, 'réponse en gras');
        if (![1, 4, 6, 7].includes(c)) ok(!publies.includes(plat(nu(it.q))), W, 'phrase du manuel publiée en clair');
      });
    }
    ok(parseSelection('00, 13, 25', EX).list.join() === '00,13,25' && parseSelection('20-25', EX).list.join() === '20,21,22,23,24,25' && parseSelection('ch1', EX).list.join() === '10,11,12,13,14,15,16,17,18,19' && parseSelection('ch13', EX).list.length === 10, 'sélection', 'lecture');
    ok(parseSelection('x 140 7', EX).unknown.join() === 'x,140' && parseSelection('7', EX).list[0] === '07', 'sélection', 'numéro inconnu');
  }
  for (const f of ['exos.bin', 'manuel.bin', 'cle.json']) if (existsSync(U(`public/prof/${f}`))) ok(!/%PDF|onsigne|VOCABULAIRE|Recopie|phrase/.test(readFileSync(U(`public/prof/${f}`)).toString('latin1')), `public/prof/${f}`, 'fichier en clair');
}

console.log(`${failures ? '✗' : '✓'} ${total} contrôles, ${failures} échec(s). Exercices par notion : ${JSON.stringify(nb)}`);
process.exit(failures ? 1 : 0);
