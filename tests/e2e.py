#!/usr/bin/env python3
"""Tests dans un vrai navigateur (Playwright) : les 4 modes, plusieurs tailles d'écran.

    python3 tests/e2e.py            (sert le dossier public/ sur un port local)

Vérifie : aucune erreur JavaScript, aucun débordement horizontal, chaque bonne réponse acceptée,
le clavier (Tab → focus visible, Entrée), et le contraste des textes principaux.
Prérequis : pip install playwright && playwright install chromium (ou Chrome installé).
"""
import functools, http.server, os, re, shutil, socketserver, sys, threading
from collections import Counter
from playwright.sync_api import sync_playwright

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public')
PORT = 8777
SIZES = {'mobile': (390, 844), 'portable': (1280, 800), 'tni': (1920, 1080)}
errors, checks = [], [0]


def serve():
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass
    h = functools.partial(Quiet, directory=ROOT)
    http.server.ThreadingHTTPServer.daemon_threads = True
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', PORT), h)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


def ok(cond, where, msg):
    checks[0] += 1
    if not cond:
        errors.append(f'{where} : {msg}')
        print('  ✗', where, msg)


# Répond à l'exercice affiché (juste, ou faux si wrong=True) en lisant l'objet exercice attaché au DOM.
ANSWER_JS = r"""
([wrong]) => {
  const root = document.querySelector('.ex'); if (!root) return 'pas d\'exercice';
  const ex = root.__ex;
  if (ex.kind === 'input') { const i = root.querySelector('#ans'); i.value = wrong ? 'zzz' : ex.answer; root.querySelector('form').requestSubmit(); return ex.kind; }
  if (ex.kind === 'table') { root.querySelectorAll('.cell').forEach((c, k) => { c.value = wrong ? 'zzz' : ex.rows[k].answer; }); root.querySelector('form').requestSubmit(); return ex.kind; }
  if (ex.kind === 'pick') {
    const ks = wrong ? [ex.pick.toks.findIndex((t, k) => t.word && !ex.pick.correct.includes(k) && !(ex.pick.optional || []).includes(k))] : ex.pick.correct;
    ks.forEach((k) => root.querySelector(`button.tok[data-k="${k}"]`).click()); root.querySelector('[data-validate]').click(); return ex.kind; }
  const i = wrong ? ex.choices.findIndex((_, j) => !ex.correct.includes(j)) : ex.correct[0];
  const b = root.querySelector(`button.choice[data-i="${i}"]`); if (b.disabled) { root.querySelector(`button.choice[data-i="${ex.correct[0]}"]`).click(); } else b.click(); return ex.kind;
}"""


def nav(page, hash_):
    """Change d'écran (même si l'adresse est déjà la bonne)."""
    page.evaluate("(h) => { location.hash = '#accueil'; setTimeout(() => { location.hash = h; }, 30); }", hash_)
    page.wait_for_timeout(150)


READY = []


def select(page, ids, scope=''):
    for nid in [f'{i:02d}' for i in range(14)]:
        if page.locator(f'{scope}.ncard[data-id="{nid}"]').count() == 0:
            continue
        on = page.locator(f'{scope}.ncard[data-id="{nid}"][aria-pressed="true"]').count() > 0
        if on != (nid in ids):
            page.click(f'{scope}.ncard[data-id="{nid}"]')


def no_overflow(page, where):
    w = page.evaluate('() => [document.documentElement.scrollWidth, window.innerWidth]')
    if w[0] > w[1] + 1:
        culprit = page.evaluate('''() => [...document.querySelectorAll('body *')].filter((e) => e.getBoundingClientRect().right > innerWidth + 1).map((e) => e.tagName + '.' + e.className + ' ' + Math.round(e.getBoundingClientRect().right) + ' ' + (e.textContent || '').slice(0, 40)).slice(-4).join(' | ')''')
        ok(False, where, f'débordement horizontal ({w[0]} px > {w[1]} px) : {culprit}')
    else:
        ok(True, where, '')


def answer_until_next(page, where, wrong=False):
    """Répond, puis clique sur « suivant » quand il apparaît."""
    kind = page.evaluate(ANSWER_JS, [wrong])
    if wrong:  # 2e essai éventuel (Apprendre : 2 essais) → bonne réponse
        if page.locator('[data-next]').count() == 0:
            page.evaluate(ANSWER_JS, [False])
    page.wait_for_selector('[data-next]', timeout=4000)
    fb = page.locator('.ex-fb .fb').first
    ok(fb.count() > 0, where, f'pas de retour après la réponse ({kind})')
    if not wrong:
        ok('ok' in (fb.get_attribute('class') or ''), where, f'bonne réponse refusée ({kind}) : {fb.inner_text()[:120]}')
    no_overflow(page, where)
    page.click('[data-next]')
    return kind


def flow_learn(page, size, nid):
    where = f'[{size}] Apprendre {nid}'
    nav(page, f'#apprendre?n={nid}')
    page.wait_for_selector('#go:not([disabled])')
    page.click('#go')
    page.wait_for_selector('.lesson')
    no_overflow(page, where + ' leçon')
    page.click('#next')
    for _ in range(4):
        no_overflow(page, where + ' méthode')
        page.click('#next')
    for _ in range(4):
        page.click('#step')
    no_overflow(page, where + ' exemple guidé')
    page.click('#next')
    kinds = set()
    for k in range(5):
        page.wait_for_selector('.ex')
        kinds.add(answer_until_next(page, f'{where} ex{k + 1}', wrong=(k == 2)))
    page.wait_for_selector('.score')
    ok(page.locator('.score').inner_text().endswith('/ 5'), where, 'bilan absent')
    return kinds


def flow_revise(page, size):
    where = f'[{size}] Réviser'
    nav(page, '#reviser')
    page.wait_for_selector('#go')
    select(page, tuple(READY))
    page.click('.chip[data-g="count"][data-v="10"]')
    page.click('#go')
    for k in range(10):
        page.wait_for_selector('.ex')
        answer_until_next(page, f'{where} q{k + 1}', wrong=(k % 4 == 1))
    page.wait_for_selector('.score')
    ok(page.locator('.why, .score').count() > 0, where, 'bilan absent')
    no_overflow(page, where + ' bilan')


def flow_train(page, size):
    where = f'[{size}] S\'entraîner'
    nav(page, '#entrainer')
    page.wait_for_selector('#go')
    select(page, tuple(READY))
    page.click('.chip[data-g="count"][data-v="10"]')
    page.click('.chip[data-g="level"][data-v="mix"]')
    no_overflow(page, where + ' réglages')
    page.click('#go')
    for k in range(10):
        page.wait_for_selector('.ex')
        answer_until_next(page, f'{where} ex{k + 1}', wrong=(k in (1, 6)))
    page.wait_for_selector('#redo-wrong')
    page.click('#redo-wrong')
    page.wait_for_selector('.ex')
    answer_until_next(page, f'{where} refaire')


def flow_class(page, size, mode='calcul', ids=None):
    where = f'[{size}] En classe ({mode})'
    nav(page, '#classe')
    page.wait_for_selector('#launch')
    select(page, tuple(READY), '#pk ')
    if page.locator(f'.chip[data-g="mode"][data-v="{mode}"]').count():
        page.click(f'.chip[data-g="mode"][data-v="{mode}"]')
    page.click('#launch')
    page.wait_for_selector('.flash')
    for k in range(4):
        no_overflow(page, f'{where} écran {k + 1}')
        if size == 'tni':  # le zoom doit remplir l'écran sans défilement vertical
            h = page.evaluate('() => [document.documentElement.scrollHeight, window.innerHeight]')
            ok(h[0] <= h[1] + 2, f'{where} écran {k + 1}', f'défilement vertical ({h[0]} > {h[1]})')
        page.keyboard.press('Space')
        page.wait_for_selector('.fans')
        no_overflow(page, f'{where} réponse {k + 1}')
        page.keyboard.press('ArrowRight')
    # aller à la fin
    for _ in range(30):
        if page.locator('.fend').count():
            break
        page.keyboard.press('ArrowRight')
    page.wait_for_selector('.recap', timeout=5000)
    ok(page.locator('.recap > div').count() >= 4, where, 'récapitulatif incomplet')


def keyboard_and_contrast(page, size):
    where = f'[{size}] clavier / contraste'
    nav(page, '#accueil')
    page.wait_for_selector('.modes')
    page.keyboard.press('Tab')
    page.keyboard.press('Tab')
    outline = page.evaluate('() => { const e = document.activeElement; const s = getComputedStyle(e); return [e.tagName, s.outlineStyle, s.outlineWidth, s.boxShadow]; }')
    ok(outline[0] in ('A', 'BUTTON') and (outline[1] != 'none' or outline[3] != 'none'), where, f'focus non visible {outline}')
    # contraste des textes et boutons principaux
    ratios = page.evaluate(r"""() => {
      const lum = (c) => { const m = c.match(/\d+(\.\d+)?/g).map(Number); const v = m.slice(0, 3).map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
      const bgOf = (e) => { while (e) { const b = getComputedStyle(e).backgroundColor; if (b && !/rgba\(0, 0, 0, 0\)|transparent/.test(b)) return b; e = e.parentElement; } return 'rgb(255,255,255)'; };
      return [...document.querySelectorAll('h1, h2, p, .btn, .mode .go, .nstate, .ntitle, .nnum, .brand span, .nav a')].filter((e) => e.offsetParent).slice(0, 80).map((e) => {
        const a = lum(getComputedStyle(e).color), b = lum(bgOf(e)); const r = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
        return [e.tagName + '.' + e.className, Math.round(r * 100) / 100, parseFloat(getComputedStyle(e).fontSize)];
      });
    }""")
    for tag, r, fs in ratios:
        need = 3 if fs >= 24 else 4.5
        ok(r >= need, where, f'contraste {r} < {need} pour {tag}')


BEX_JS = r"""() => {
  // Mesure à l'échelle réelle (à l'écran, la feuille est réduite pour tenir dans la fenêtre ; à l'impression, non).
  const paper = document.getElementById('xpaper'), zoom = paper.style.zoom; paper.style.zoom = '';
  const R = [];
  for (const v of document.querySelectorAll('.bverso')) {
    const z = Number(v.dataset.z), t = v.querySelector('.btext'), sey = v.querySelector('.bseyes');
    const box = sey.getBoundingClientRect(), mm = box.height / 170, step = 8 * z;
    const lines = [...t.querySelectorAll('.bline')].map((b) => {
      const p = document.createElement('span'); p.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline'; b.prepend(p);
      const y = (p.getBoundingClientRect().top - box.top) / mm; p.remove();
      const h = b.getBoundingClientRect().height / mm;
      return { y, h };
    });
    const ti = t.querySelector('.bline'), cs = getComputedStyle(ti), ct = getComputedStyle(t);
    const mains = [...v.querySelectorAll('.bsvg line.bmain')].map((l) => Number(l.getAttribute('y1')));
    const red = v.querySelector('.bsvg line[stroke="#d9403a"]');
    R.push({ n: v.dataset.c, z, over: t.scrollHeight > t.clientHeight + 1 || t.scrollWidth > t.clientWidth + 1,
      lines, titre: ti.textContent, isT: ti.classList.contains('btitre'), color: cs.color, deco: cs.textDecorationLine, decoColor: cs.textDecorationColor,
      font: cs.fontFamily === ct.fontFamily && /Playwrite/.test(cs.fontFamily), size: cs.fontSize === ct.fontSize,
      step: mains.length > 1 ? mains[1] - mains[0] : null, marge: red ? Number(red.getAttribute('x1')) : null });
  }
  paper.style.zoom = zoom;
  return R;
}"""
ZOOMS = [4, 3.5, 3, 2.5, 2, 1.75, 1.5, 1.25, 1]


def tni_all(page, nom='tni'):
    """Tous les exercices et toutes les questions au TNI (question et réponse) : aucun défilement, texte ≥ 16 px."""
    res = page.evaluate(r"""async () => {
      const out = []; const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      const { NOTIONS, READY } = await import('./js/content/notions.js');
      for (const m of ['calcul', 'qcm']) for (const n of READY) {
        location.hash = '#accueil'; await wait(60);
        location.hash = `#classe?n=${n.id}&m=${m}&l=1,2,3&s=1&c=${m === 'qcm' ? 40 : 30}&t=0`; await wait(150);
        document.querySelector('#launch').click(); await wait(150);
        for (let k = 0; k < 200 && !document.querySelector('.fend'); k++) {
          await wait(75);
          for (const avec of [false, true]) {
          if (avec) { if (m === 'qcm' || !document.querySelector('.fans')) break; document.dispatchEvent(new KeyboardEvent('keydown', { key: 'm', bubbles: true })); await wait(75); }
          const f = document.querySelector('.fmain'); if (!f) break;
          const min = Math.min(...[...f.querySelectorAll('*')].filter((e) => e.offsetParent && [...e.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim())).map((e) => parseFloat(getComputedStyle(e).fontSize)));
          const meth = !!f.querySelector('.fmethod');
          out.push([`${m} ${n.id} ${document.querySelector('.fcount').textContent} ${document.querySelector('.fans') ? 'réponse' : 'question'}${meth ? '+méthode' : ''}`, f.scrollHeight - f.clientHeight, f.scrollWidth - f.clientWidth, Math.round(min * 10) / 10]);
          }
          document.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }));
        }
        document.querySelector('[data-act="home"]')?.click(); await wait(60);
      }
      return out; }""")
    ok(len(res) > 200, f'[{nom}] tous les écrans', f'{len(res)} écrans vus')
    for lab, dv, dh, mn in res:
        ok(dv <= 2 and dh <= 2, f'[{nom}] {lab}', f'défilement {dv}/{dh}')
        ok(mn >= 16, f'[{nom}] {lab}', f'texte de {mn} px')
    print(f'  {nom} : {len(res)} écrans contrôlés, plus petit texte {min(r[3] for r in res)} px')


def main():
    srv = serve()
    exe = shutil.which('google-chrome') or shutil.which('chromium')
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=exe) if exe else p.chromium.launch()
        for size, (w, h) in SIZES.items():
            ctx = browser.new_context(viewport={'width': w, 'height': h}, locale='fr-FR')
            page = ctx.new_page()
            page.on('pageerror', lambda e, s=size: errors.append(f'[{s}] erreur JS : {e}'))
            page.on('console', lambda m, s=size: m.type == 'error' and 'fonts.g' not in m.text and errors.append(f'[{s}] console : {m.text}'))
            page.goto(f'http://127.0.0.1:{PORT}/#accueil')
            page.wait_for_selector('.modes')
            READY[:] = page.evaluate("async () => (await import('./js/content/notions.js')).READY.map((n) => n.id)")
            ok(page.locator('.picker .ncard:not(.soon):not(.bcard)').count() == len(READY), f'[{size}] accueil', f'il faut {len(READY)} notions prêtes')
            ok(page.locator('.picker .ncard.soon:not(.bcard)').count() == 14 - len(READY), f'[{size}] accueil', 'notions « Bientôt »')
            no_overflow(page, f'[{size}] accueil')
            keyboard_and_contrast(page, size)
            kinds = set()
            for nid in (READY if size == 'portable' else READY[::2]):
                kinds |= flow_learn(page, size, nid)
            flow_revise(page, size)
            flow_train(page, size)
            flow_class(page, size)
            flow_class(page, size, mode='qcm')
            if size == 'tni':
                tni_all(page)
                for w2, h2 in ((1280, 720), (1024, 768)):
                    page.set_viewport_size({'width': w2, 'height': h2}); tni_all(page, f'tni {w2}')
            print(f'  {size} : parcours terminés (types vus en Apprendre : {", ".join(sorted(kinds))})')
            ctx.close()
        browser.close()
    srv.shutdown()
    print(f"\n{'✗' if errors else '✓'} {checks[0]} contrôles dans le navigateur, {len(errors)} problème(s).")
    for e in errors[:40]:
        print('  •', e)
    sys.exit(1 if errors else 0)


if __name__ == '__main__':
    main()
