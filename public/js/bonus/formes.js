// Formes d'un mot (pluriel, féminin, conjugaison) et repérage des mots employés dans un texte.
const uniq = (a) => [...new Set(a)];
const clean = (s) => String(s ?? '').normalize('NFC').toLowerCase().replace(/[’‘`´]/g, "'").replace(/[\u00a0\s]+/g, ' ').replace(/œ/g, 'oe');
const nu = (s) => clean(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');

const accorder = (p) => uniq([p, p + 'e', /[sx]$/.test(p) ? p : p + 's', p + 'es']);
const pluriel = (n) => (/[sxz]$/.test(n) ? [n] : /(eau|eu)$/.test(n) ? [n, n + 'x'] : /al$/.test(n) ? [n, n.replace(/al$/, 'aux')] : [n, n + 's']);

const COMPOSES = { 'colonne vertébrale': ['colonnes vertébrales'], 'longue-vue': ['longues-vues'], 'porte-voix': ['portevoix'], 'couvre-feu': ['couvre-feux'], 'franc-parler': ['francs-parlers'], 'savoir-vivre': [], 'sang-froid': [] };
const AUTRES = { souverain: ['souveraine', 'souveraines'], hôte: ['hôtesse', 'hôtesses'] };

function adjectif(a) {
  let f;
  if (/eux$/.test(a)) f = a.replace(/eux$/, 'euse');
  else if (/eur$/.test(a)) f = a.replace(/eur$/, 'euse');
  else if (/el$/.test(a)) f = a + 'le';
  else if (/e$/.test(a)) f = a;
  else f = a + 'e';
  return uniq([...pluriel(a), f, f + 's']);
}

// ---------- Conjugaison ----------
const PLUS = (r, t) => t.split(' ').map((x) => r + x);
const FUT = 'ai as a ons ez ont ais ait ions iez aient', IMP = 'ais ait ions iez aient ant';
const PS = { i: 'is it îmes îtes irent ît isse isses issions issiez issent', u: 'us ut ûmes ûtes urent ût' };
function er(inf) {
  const r = inf.slice(0, -2);
  let o = r; // devant a, o
  if (/g$/.test(r)) o = r + 'e'; else if (/c$/.test(r)) o = r.slice(0, -1) + 'ç';
  const muets = /é[bcdfglmnprstv]$/.test(r) ? [r.replace(/é([^é]*)$/, 'è$1')] : /ay$/.test(r) ? [r, r.slice(0, -1) + 'i'] : /jet$/.test(r) ? [r + 't'] : [r];
  return [inf, ...muets.flatMap((m) => [...PLUS(m, 'e es ent'), ...PLUS(m + 'er', FUT)]), ...PLUS(r, 'ez ions iez èrent'), ...PLUS(r + 'er', FUT),
    ...PLUS(o, 'ons ais ait aient ant ai as a âmes âtes ât asse asses assions assiez assent'), ...accorder(r + 'é')];
}
const ir = (inf) => { const r = inf.slice(0, -2); return [inf, ...PLUS(r, PS.i), ...PLUS(r + 'iss', 'ons ez ent e es ' + IMP), ...PLUS(inf, FUT), ...accorder(r + 'i')]; };
/** Verbes irréguliers : présent, radical de l'imparfait, radicaux du subjonctif, futur, passé simple, participe. */
const irr = (inf, pres, imp, subj, fut, ps, pp) => [inf, ...pres.split(' '), ...PLUS(imp, IMP), ...subj.split(' ').flatMap((s) => PLUS(s, 'e es ent')), ...PLUS(fut, FUT), ...ps, ...accorder(pp)];
const IRR = {
  accueillir: () => irr('accueillir', 'accueille accueilles accueillons accueillez accueillent', 'accueill', 'accueill', 'accueiller', PLUS('accueill', PS.i), 'accueilli'),
  découvrir: () => irr('découvrir', 'découvre découvres découvrons découvrez découvrent', 'découvr', 'découvr', 'découvrir', PLUS('découvr', PS.i), 'découvert'),
  contredire: () => irr('contredire', 'contredis contredit contredisons contredisez contredisent', 'contredis', 'contredis', 'contredir', PLUS('contred', PS.i), 'contredit'),
  déduire: () => irr('déduire', 'déduis déduit déduisons déduisez déduisent', 'déduis', 'déduis', 'déduir', PLUS('déduis', PS.i), 'déduit'),
  démentir: () => irr('démentir', 'démens dément démentons démentez démentent', 'dément', 'dément', 'démentir', PLUS('dément', PS.i), 'démenti'),
  comprendre: () => irr('comprendre', 'comprends comprend comprenons comprenez comprennent', 'compren', 'comprenn', 'comprendr', PLUS('compr', PS.i), 'compris'),
  conclure: () => irr('conclure', 'conclus conclut concluons concluez concluent', 'conclu', 'conclu', 'conclur', PLUS('concl', PS.u), 'conclu'),
  prévoir: () => irr('prévoir', 'prévois prévoit prévoyons prévoyez prévoient', 'prévoy', 'prévoi', 'prévoir', PLUS('prév', PS.i), 'prévu'),
  vaincre: () => irr('vaincre', 'vaincs vainc vainquons vainquez vainquent', 'vainqu', 'vainqu', 'vaincr', PLUS('vainqu', PS.i), 'vaincu'),
};

const cache = new Map();
/** Toutes les formes admises d'un mot du lexique. */
export function formes(e) {
  if (cache.has(e.mot)) return cache.get(e.mot);
  let f;
  if (e.c === 'v') { const inf = e.mot.replace(/^(se |s['’])/, ''); f = IRR[inf]?.() ?? (/er$/.test(inf) ? er(inf) : ir(inf)); }
  else if (COMPOSES[e.mot]) f = [e.mot, ...COMPOSES[e.mot]];
  else if (e.c === 'a') f = adjectif(e.mot);
  else if (e.c === 'd') f = [e.mot];
  else f = [...pluriel(e.mot), ...(AUTRES[e.mot] || [])];
  if (e.variante) f = [...f, ...pluriel(e.variante)];
  f = uniq(f.map(clean));
  cache.set(e.mot, f);
  return f;
}
// Pas de « lookbehind » (absent des anciens iPad) : on demande un caractère qui n'est pas une lettre avant et après.
const L = 'a-zà-öø-ÿ';
const contient = (texte, motif) => new RegExp(`(?:^|[^${L}])${motif}(?![${L}])`).test(texte);
/** 'oui' | 'accent' (mot reconnaissable, mais un accent manque ou se trompe) | '' */
export function employe(texte, e) {
  const t = clean(texte), f = formes(e);
  if (f.some((x) => contient(t, x))) return 'oui';
  const tn = nu(texte);
  return f.some((x) => contient(tn, nu(x))) ? 'accent' : '';
}
/** Un des mots donnés (synonymes, famille…), au moins par son radical, est-il dans le texte ? */
export const undeCeux = (texte, mots) => mots.find((m) => {
  const w = clean(m).replace(/^(se |s')/, ''), r = /(er|ir|re)$/.test(w) && w.length > 5 ? w.slice(0, -2) : w.replace(/[esx]+$/, '');
return contient(clean(texte), `${r}[${L}]{0,6}`);
});

// ---------- Dictée : comparaison lettre par lettre ----------
const DET = /^(un|une|le|la|les|des|du) |^(l|d)'/;
/** Sépare le déterminant et le mot. */
export function couper(rep) { const s = clean(rep).trim().replace(/[.!?,;]+$/, '').replace(/\s*-\s*/g, '-'); const m = s.match(DET); return { det: m ? m[0].trim() : '', mot: m ? s.slice(m[0].length) : s }; }
/** Alignement (distance d'édition) : [{t:'ok'|'faux'|'trop'|'manque', l, att}] */
export function aligner(rep, att) {
  const a = [...rep], b = [...att], D = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => (i ? (j ? 0 : i) : j)));
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) D[i][j] = Math.min(D[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1), D[i - 1][j] + 1, D[i][j - 1] + 1);
  const out = [];
  let i = a.length, j = b.length;
  while (i || j) {
    if (i && j && D[i][j] === D[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)) { out.unshift(a[i - 1] === b[j - 1] ? { t: 'ok', l: a[i - 1] } : { t: 'faux', l: a[i - 1], att: b[j - 1] }); i--; j--; }
    else if (i && D[i][j] === D[i - 1][j] + 1) { out.unshift({ t: 'trop', l: a[i - 1] }); i--; }
    else { out.unshift({ t: 'manque', l: '', att: b[j - 1] }); j--; }
  }
  return out;
}
/** Correction d'un mot écrit. */
export function corriger(rep, e) {
  const { det, mot } = couper(rep), att = clean(e.mot), v = e.variante ? clean(e.variante) : '';
  const nu2 = (x) => x.replace(/^(se |s')/, '');
  const ok = mot === att || (!!v && mot === v) || (e.c === 'v' && mot === nu2(att));
  const parVariante = !!v && mot === v;
  const attDet = { m: ['un', 'le', "l'", 'du', 'des', 'les', "d'"], f: ['une', 'la', "l'", 'des', 'les', "d'"] }[e.c];
  const detFaux = !!det && !!attDet && !attDet.includes(det);
  // On compare avec l'orthographe admise la plus proche de ce que l'élève a écrit.
  const cand = [att, v, e.c === 'v' ? nu2(att) : ''].filter(Boolean).map((x) => aligner(mot, x));
  const diff = cand.sort((x, y) => x.filter((c) => c.t !== 'ok').length - y.filter((c) => c.t !== 'ok').length)[0];
  return { ok, vide: !mot, parVariante, detFaux, accent: !ok && nu(mot) === nu(att), diff };
}
/** Réponse écrite « définition → mot » : majuscules, accents, déterminant et double orthographe sont tolérés. */
export function reponseAdmise(rep, e) {
  const { mot } = couper(rep);
  const s = (x) => nu(x).replace(/^(se |s')/, '').replace(/[-\s]/g, '');
  const ok = !!mot && [e.mot, e.variante].filter(Boolean).some((x) => s(x) === s(mot));
  return { ok, accent: ok && clean(mot).replace(/^(se |s')/, '') !== clean(e.mot).replace(/^(se |s')/, '') && mot !== clean(e.variante || '') };
}
