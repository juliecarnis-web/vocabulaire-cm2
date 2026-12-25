#!/usr/bin/env python3
"""Espace enseignant dans un vrai navigateur (mobile, portable, TNI) : mot de passe, sélection, projection, correction, impression, BEX.
Le coffre doit être chiffré avec le mot de passe de test : MDP=apercu-voc-2026 npm run chiffrer (ou PROF_MDP=…)."""
import os, re, shutil, sys
from collections import Counter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from e2e import ok, serve, nav, no_overflow, errors, checks, PORT, SIZES
from playwright.sync_api import sync_playwright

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


def bex_versos_check(page, where, full=False):
    """Versos des BEX : zoom adaptatif, titre rouge en 1re ligne, alignement sur le Seyès (pas de 8 mm × zoom)."""
    R = page.evaluate(BEX_JS)
    ok(len(R) > 0, where, 'BEX : aucun verso')
    for r in R:
        w = f"{where} BEX verso {r['n']}"
        z = r['z']
        ok(z in ZOOMS, w, f'zoom hors des crans ×1 à ×4 : {z}')
        ok(not r['over'], w, f'la correction déborde du verso (zoom ×{z})')
        ok(r['isT'] and re.fullmatch(r'Vocabulaire[ \xa0]: .+ \(\d{2,3}\)', r['titre']) and r['titre'].endswith(f"({r['n']})"), w, f"titre de la leçon en 1re ligne, au bon format : {r['titre']!r}")
        ok(r['color'] == 'rgb(198, 40, 40)' and 'underline' in r['deco'] and r['decoColor'] == 'rgb(198, 40, 40)', w, 'titre en rouge #c62828, souligné en rouge')
        ok(r['font'] and r['size'], w, 'titre en cursive, de la même taille que l’écriture')
        ok(r['step'] is not None and abs(r['step'] - 8 * z) < 0.01, w, f"Seyès : grandes lignes tous les 8 mm × {z} ({r['step']})")
        ok(r['marge'] is not None and abs(r['marge'] - min(24 * z, 32)) < 0.01, w, f"marge = 24 mm × {z}, 32 mm au plus ({r['marge']})")
        first = (1 if z >= 2 else 2) * 8 * z
        ok(abs(r['lines'][0]['y'] - first) <= 0.3, w, f"1re ligne sur la {'1re' if z >= 2 else '2e'} grande ligne ({r['lines'][0]['y']:.2f} mm au lieu de {first} mm)")
        for k, l in enumerate(r['lines']):
            res = l['y'] % (8 * z)
            ok(min(res, 8 * z - res) <= 0.3, w, f"ligne {k + 1} posée sur une grande ligne (écart {min(res, 8 * z - res):.2f} mm, pas {8 * z} mm)")
            n = l['h'] / (8 * z)
            ok(abs(n - round(n)) <= 0.04, w, f"ligne {k + 1} : hauteur multiple de 8 mm × {z} ({l['h']:.2f} mm)")
    rep = Counter(r['z'] for r in R)
    if full and len(R) >= 140:  # manuel complet : les exercices courts (groupes nominaux…) atteignent ×3
        ok(max(rep) >= 2, where, f'au moins une fiche doit atteindre ×2 : {dict(rep)}')
        print(f"  {where} BEX, répartition des agrandissements ({len(R)} versos) : " + ', '.join(f'×{str(z).replace(".", ",")} : {rep[z]}' for z in ZOOMS if rep[z]))
    return rep


def prof_check(page, size):
    """Espace enseignant : mot de passe, sélection, projection (question par question, correction), impression, verrouillage."""
    import os
    where = f'[{size}] espace enseignant'
    if not os.path.exists(os.path.join(os.path.dirname(__file__), '..', 'public', 'prof', 'cle.json')):
        print(f'  {where} : pas encore chiffré, test sauté'); return
    nav(page, '#accueil')
    ok(page.locator('.site-foot a[href="#prof"]').count() == 1, where, 'lien « Espace enseignant » absent du bas de page')
    nav(page, '#prof')
    page.wait_for_selector('#pw')
    page.fill('#pw', 'pas-le-bon-mot-de-passe'); page.click('#pweye')
    ok(page.get_attribute('#pw', 'type') == 'text', where, 'le bouton 👁 n’affiche pas le mot de passe')
    page.click('#pweye'); page.click('#pgo')
    page.wait_for_function("document.querySelector('#pmsg').textContent.includes('incorrect')", timeout=20000)
    ok(page.locator('#pnums').count() == 0, where, 'un mauvais mot de passe ne doit pas ouvrir l’espace')
    page.fill('#pw', os.environ.get('PROF_MDP', 'apercu-voc-2026')); page.click('#pgo')
    try:
        page.wait_for_selector('#pnums', timeout=20000)
    except Exception:
        print(f'  {where} : mot de passe de test refusé (coffre chiffré avec votre mot de passe), test sauté'); return
    no_overflow(page, where)
    n_all = page.locator('.pex').count()
    page.click('#pclear')
    page.fill('#pnums', '00, 13, 25, 140'); page.click('#psel button')
    ok(page.locator('#pcart li').count() == 3, where, 'sélection « 00, 13, 25 » non prise en compte')
    ok('140' in page.inner_text('#punk'), where, 'numéro inconnu non signalé')
    page.click('[data-g="order"][data-v="num"]')
    ok([t.strip()[:2] for t in page.locator('#pcart li b').all_inner_texts()] == ['00', '13', '25'], where, 'ordre des numéros')
    page.click('#pplay'); page.wait_for_selector('.pplay')
    ok(page.locator('.pql li').count() == 0, where, 'les questions doivent apparaître une par une')
    page.keyboard.press(' '); page.wait_for_timeout(80)
    ok(page.locator('.pql li').count() == 1, where, 'Espace n’affiche pas la première question')
    page.keyboard.press('c'); page.wait_for_timeout(80)
    ok(page.locator('.pcorr').count() >= 1, where, 'C n’affiche pas la correction')
    page.keyboard.press('Escape'); page.wait_for_selector('#pprint')
    # Tous les exercices, toutes les corrections : aucun défilement au TNI, texte jamais sous 16 px.
    page.click('#pclear'); page.fill('#pnums', '0-139'); page.click('#psel button')
    page.click('#pplay'); page.wait_for_selector('.pplay')
    for i in range(n_all):
        page.keyboard.press('c'); page.wait_for_timeout(120)
        r = page.evaluate("""() => { const q = document.querySelector('.pq'), d = document.querySelector('.pdocs');
            const fs = Math.min(...[...document.querySelectorAll('.psup p, .pqq, .pcorr, .pconsigne')].map((e) => parseFloat(getComputedStyle(e).fontSize)));
            return [document.querySelector('.fnotion b').textContent, Math.max(q.scrollHeight - q.clientHeight, d.scrollHeight - d.clientHeight, document.documentElement.scrollHeight - innerHeight), fs, document.querySelectorAll('.pcorr').length]; }""")
        ok(r[3] >= 1, where, f'correction absente sur l’exercice {r[0]}')
        bad = page.evaluate(r"""() => { const t = document.querySelector('.pq').innerText; return (t.match(/[^\u00a0\u202f(«][?!;:](\s|$)/g) || []).concat(t.match(/ [?!;:»]/g) || []); }""")
        ok(not bad, where, f'espace ordinaire avant ? ! : ; sur l’exercice {r[0]} : {bad}')
        ok(r[2] >= 15.9, where, f'texte trop petit ({r[2]} px) sur l’exercice {r[0]}')
        if size == 'tni':
            ok(r[1] <= 2, where, f'défilement au TNI ({r[1]} px) sur l’exercice {r[0]} avec sa correction')
        page.keyboard.press('ArrowRight'); page.wait_for_timeout(60)
    page.keyboard.press('Escape'); page.wait_for_selector('#pprint')
    # Impression : sans correction, puis avec la correction au verso ; lignes à fond blanc (pas de transparence).
    page.click('#pclear'); page.fill('#pnums', '00, 13, 25'); page.click('#psel button')
    page.click('#pprint'); page.wait_for_selector('#xpaper')
    if page.is_checked('#xcorr'): page.click('#xcorr'); page.wait_for_selector('#xpaper')
    if not page.is_checked('#xlines'): page.click('#xlines'); page.wait_for_selector('#xpaper')
    ok(page.locator('.xex').count() == 3 and page.locator('.xcorr').count() == 0, where, 'impression : 3 exercices, sans correction')
    ok(page.locator('.xtop .logo-img').count() == 1 and 'Prénom' in page.inner_text('.xtop'), where, 'impression : logo et ligne « Prénom / Date »')
    bg = page.evaluate("() => [...document.querySelectorAll('.xline, .xlines, .xex, .xpaper')].map((e) => getComputedStyle(e).backgroundColor)")
    ok(len(bg) > 3 and all(b == 'rgb(255, 255, 255)' for b in bg), where, f'lignes : fond blanc opaque attendu ({set(bg)})')
    ok(page.evaluate("getComputedStyle(document.querySelector('.xn')).backgroundColor") == 'rgb(214, 0, 92)' and page.evaluate("getComputedStyle(document.querySelector('.xsf')).color") == 'rgb(161, 0, 69)', where, 'PDF A4 : numéro et titre en fuchsia')
    page.click('#xcorr'); page.wait_for_selector('.xcorr')
    ok(page.locator('.xcorr').count() == 3 and page.locator('.xverso').count() == 3, where, 'impression : une correction au verso de chaque exercice')
    # Banque d'exercices : A4 paysage, un exercice par page, correction au verso en cursive bleue sur Seyès.
    page.click('[data-g="layout"][data-v="bex"]'); page.wait_for_selector('.bsheet'); page.wait_for_timeout(300)
    ok(page.locator('.brecto').count() == 3 and page.locator('.bverso').count() == 3, where, 'BEX : 3 rectos et 3 versos')
    ok('landscape' in page.evaluate("document.getElementById('xpagesize').textContent"), where, 'BEX : page A4 paysage')
    ok(page.locator('.bverso .bsvg').count() == 3 and page.locator('.bverso .bsvg rect[fill="#ffffff"]').count() == 3, where, 'BEX : papier Seyès dessiné (fond blanc opaque)')
    ok(page.evaluate("getComputedStyle(document.querySelector('.btext')).color") == 'rgb(29, 63, 166)', where, 'BEX : correction en bleu')
    # Couleur de la matière partout (aucun reste de la charte d'une autre appli)
    bleu = """() => { const R = []; for (const e of document.querySelectorAll('.xpaper *')) { if (e.closest('.bseyes')) continue; const c = getComputedStyle(e); for (const k of ['color', 'backgroundColor', 'borderTopColor', 'borderBottomColor', 'borderLeftColor']) { const m = c[k].match(/\\d+(\\.\\d+)?/g).map(Number); if ((m[3] ?? 1) > 0 && m[2] > m[0] + 25) R.push(e.className + ' ' + k + ' ' + c[k]); } } return [...new Set(R)]; }"""
    ok(page.evaluate(bleu) == [], where, f'BEX : du bleu hors du cahier {page.evaluate(bleu)[:4]}')
    ok(page.evaluate("getComputedStyle(document.querySelector('.bnum')).backgroundColor") == 'rgb(214, 0, 92)', where, 'BEX : numéro en fuchsia')
    ok(page.locator('#xover').is_hidden(), where, 'BEX : aucun exercice ne doit dépasser une page')
    ok(page.locator('.brecto img.logo-img').count() == 3, where, 'BEX : logo en image (imprimé même sans les fonds)')
    bex_versos_check(page, where)
    page.click('[data-g="layout"][data-v="page"]'); page.wait_for_selector('#xcorr')
    ok('portrait' in page.evaluate("document.getElementById('xpagesize').textContent"), where, 'retour en A4 portrait')
    if not page.is_checked('#xcorr'): page.click('#xcorr'); page.wait_for_selector('.xcorr')
    page.emulate_media(media='print')
    ok(page.locator('.pbar').is_hidden() and page.locator('.site-foot').is_hidden(), where, 'impression : les réglages ne doivent pas être imprimés')
    page.emulate_media(media='screen')
    page.click('#xcorr'); page.wait_for_selector('#xpaper')
    page.click('#xback'); page.wait_for_selector('#plock')
    if size == 'tni':
        # Tous les exercices en banque d'exercices : aucun verso ne déborde, zoom ×1 à ×4, répartition affichée.
        page.click('#pclear'); page.fill('#pnums', '0-139'); page.click('#psel button')
        page.click('#pprint'); page.wait_for_selector('#xpaper')
        page.click('[data-g="layout"][data-v="bex"]'); page.wait_for_selector('.bsheet'); page.wait_for_timeout(500)
        ok(page.locator('.bverso').count() == n_all and page.locator('#xover').is_hidden(), where, f'BEX : {n_all} versos, aucun dépassement')
        bex_versos_check(page, where, full=True)
        page.click('[data-g="layout"][data-v="page"]'); page.wait_for_selector('#xpaper')
        page.click('#xback'); page.wait_for_selector('#plock')
    page.click('#plock'); page.wait_for_timeout(100)
    nav(page, '#prof'); page.wait_for_selector('#pw')
    page.reload(); page.wait_for_selector('#pw')
    ok(page.evaluate("() => !localStorage.getItem('cm2-voc-prof') && !sessionStorage.getItem('cm2-voc-prof')"), where, 'Verrouiller doit oublier le mot de passe')


def main():
    srv = serve(); exe = shutil.which('google-chrome') or shutil.which('chromium')
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=exe) if exe else p.chromium.launch()
        for size, (w, h) in SIZES.items():
            ctx = b.new_context(viewport={'width': w, 'height': h}, locale='fr-FR'); page = ctx.new_page()
            page.on('pageerror', lambda e, s=size: errors.append(f'[{s}] erreur JS : {e}'))
            page.on('request', lambda r, s=size: '127.0.0.1' not in r.url and not r.url.startswith(('data:', 'blob:')) and errors.append(f'[{s}] requête extérieure : {r.url}'))
            page.goto(f'http://127.0.0.1:{PORT}/#accueil'); page.wait_for_selector('.modes')
            prof_check(page, size); print(f'  {size} : espace enseignant terminé'); ctx.close()
        b.close()
    srv.shutdown()
    print(f"{'✗' if errors else '✓'} Espace enseignant : {checks[0]} contrôles, {len(errors)} problème(s).")
    for e in errors[:40]: print('  •', e)
    sys.exit(1 if errors else 0)


if __name__ == '__main__':
    main()
