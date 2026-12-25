#!/usr/bin/env python3
"""Tests du Bonus dans un vrai navigateur : 3 générateurs × mode élève, TNI et fiche, sur mobile, portable et TNI."""
import os, shutil, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import e2e
from e2e import ok, serve, no_overflow, errors, checks, PORT, SIZES
from playwright.sync_api import sync_playwright

SHOTS = os.environ.get('SHOTS')
# Lecteur audio simulé : note les fichiers demandés et se termine aussitôt.
VOIX = """(() => { window.__dit = [];
  window.Audio = class { play() { window.__dit.push([this.src, this.playbackRate]); setTimeout(() => this.onended && this.onended(), 5); return Promise.resolve(); } pause() {} };
  window.print = () => { window.__print = document.body.dataset.imp; window.dispatchEvent(new Event('beforeprint')); }; })()"""
LEX = "async () => { const m = await import('./js/content/lexique.js'), { nomFichier } = await import('./js/bonus/voix.js'); return Object.fromEntries(m.LEXIQUE.map((e) => [e.mot, { d: m.avecDet(e), v: e.variante, p: e.phrase, o: e.homophone || !!e.sens || (e.c === 'v' && e.mot.endsWith('er')), f: nomFichier(e.mot), def: e.def }])); }"
MES = """() => { const m = document.querySelector('.bmain'); const t = [...document.querySelectorAll('.bflash .bmain *, .bflash .ftop *, .bflash .fctrl .btn')].filter((e) => !e.closest('[aria-hidden]') && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())).map((e) => parseFloat(getComputedStyle(e).fontSize));
  const droite = Math.max(...[...m.querySelectorAll('*')].map((e) => e.getBoundingClientRect().right));
  return [m.scrollHeight - m.clientHeight, Math.max(m.scrollWidth - m.clientWidth, droite - innerWidth), document.documentElement.scrollHeight - innerHeight, Math.min(...t)]; }"""


def shot(page, nom):
    if SHOTS:
        page.screenshot(path=f'{SHOTS}/{nom}.png')


def aller(page, h):
    page.evaluate("(h) => { location.hash = '#accueil'; setTimeout(() => { location.hash = h; }, 30); }", h)
    page.wait_for_selector('.corpus')


def cocher(page, par, ids):
    page.click(f'[data-par="{par}"]')
    page.click('[data-tout="0"]')
    ok(page.locator('#eleve, #tni').is_disabled(), 'corpus', 'bouton actif sans mot')
    for i in ids:
        page.check(f'.corpus input[value="{i}"]')


def regler(page, g, v):
    page.click(f'.chip[data-g="{g}"][data-v="{v}"]')


def nombre(page, g, n):
    while True:
        v = page.locator(f'.stepper:has([data-step="{g}"]) output').inner_text().split()[0]
        v = 0 if v == 'Auto' else int(v)
        if v == n:
            return
        page.click(f'[data-step="{g}"][data-d="{1 if v < n else -1}"]')


def tni(page, ou, petit=16, defile=False):
    page.wait_for_timeout(110)
    a, b, c, t = page.evaluate(MES)
    ok(b <= 2 and (defile or (a <= 2 and c <= 1)), ou, f'défilement au TNI : {a} / {b} / {c}')
    ok(t >= petit, ou, f'texte de {t} px')


def place(page, size, ou):
    """L'exercice de l'élève occupe la fenêtre : pas de grande zone vide sous la carte ni sur les côtés."""
    r = page.evaluate("() => { const b = document.querySelector('.bcarte').getBoundingClientRect(), e = document.querySelector('.bex').getBoundingClientRect(); return [b.height, innerHeight, e.width, innerWidth, document.documentElement.scrollHeight]; }")
    if size != 'mobile':
        ok(r[0] >= .55 * r[1], ou, f'carte trop petite : {r[0]:.0f} px sur {r[1]}'); ok(r[2] >= .88 * r[3], ou, f'largeur inutilisée : {r[2]:.0f} sur {r[3]}')


def dictee(page, size, lex):
    ou = f'[{size}] dictée'
    aller(page, '#dictee'); cocher(page, 'liste', ['0', '8', '3']); no_overflow(page, ou)
    ok(page.locator('#tni, #fiche').count() == 0, ou, "depuis l'accueil : ni TNI ni fiche")
    nombre(page, 'n', 3); regler(page, 'vitesse', '0.8'); regler(page, 'rep', '2'); regler(page, 'ordre', 'hasard'); shot(page, f'{size}-dictee-reglages')
    page.evaluate('() => { window.__dit = []; }'); page.click('#eleve'); parf = {v['f']: v for v in lex.values()}
    for k in range(3):
        page.wait_for_function('() => window.__dit.length >= 1'); page.wait_for_timeout(120)
        dit = page.evaluate('() => window.__dit.at(0)'); ok(dit[1] == 0.8 and '-m.mp3' in dit[0], ou, f'son ou vitesse : {dit}')
        e = parf[dit[0].split('/')[-1][:-6]]
        if e['o']:
            page.wait_for_function('() => window.__dit.length >= 2'); ok('-p.mp3' in page.evaluate('() => window.__dit[1][0]'), ou, 'phrase obligatoire absente')
        ok(e['d'] not in page.locator('#app').inner_text().replace('\u00a0', ' '), ou, 'le mot est affiché avant la réponse'); place(page, size, ou)
        if k == 0: shot(page, f'{size}-dictee-eleve')
        page.fill('#ans', (e['v'] or e['d']) if k == 2 else e['d'][:-2] + 'q'); page.keyboard.press('Enter')
        page.wait_for_selector('.bfb'); juste = page.locator('.bfb.ok').count() == 1
        ok(juste == (k == 2), ou, f'correction de {e["d"]}')
        if k < 2: ok(page.locator('.diff .faux, .diff .manque').count() >= 1, ou, "l'erreur n'est pas montrée")
        no_overflow(page, ou)
        if k == 0: shot(page, f'{size}-dictee-correction')
        page.evaluate('() => { window.__dit = []; }'); page.click('#ecouter'); page.wait_for_function('() => window.__dit.length >= 1')
        page.click('#stop'); page.evaluate('() => { window.__dit = []; }'); page.click('#suiv')
    ok(page.locator('.bliste li').count() == 3 and page.locator('.bliste li.ok').count() == 1, ou, 'bilan'); no_overflow(page, ou + ' bilan'); shot(page, f'{size}-dictee-bilan')
    ok(page.locator('#fiche').count() == 0, ou, 'pas de fiche en mode élève')
    page.click('#err'); page.wait_for_selector('#ans'); page.click('#suiv'); page.click('#prec'); page.click('#quit')
    # TNI (page « En classe ») : la liste des mots, sans aucun son
    aller(page, '#classe-dictee'); ok(page.locator('#eleve').count() == 0, ou, 'en classe : pas de mode élève'); page.click('[data-tout="1"]'); page.evaluate('() => { window.__dit = []; }')
    for n in ((5, 10, 20, 40) if size == 'tni' else (10,)):
        nombre(page, 'n', n); page.click('#tni'); page.wait_for_selector('.bmot'); tni(page, ou + f' TNI {n}', defile=size == 'mobile'); shot(page, f'{size}-dictee-tni-{n}')
        ok(page.locator('.bmot').count() == n, ou, 'liste de mots'); page.keyboard.press(' '); ok(page.locator('.bmot.cache').count() == n, ou, 'masquer'); page.locator('.bmot').nth(1).click(); ok(page.locator('.bmot.cache').count() == n - 1, ou, 'montrer un mot')
        page.keyboard.press(' '); page.keyboard.press(' '); ok(page.locator('.bmot.cache').count() == 0, ou, 'montrer'); 
        if n <= 20: page.keyboard.press('p'); tni(page, ou + f' TNI {n} phrases', defile=size == 'mobile'); shot(page, f'{size}-dictee-phrases-{n}')
        page.click('[data-act="autre"]'); page.click('[data-act="quit"]'); page.wait_for_selector('.corpus')
    ok(page.evaluate('() => window.__dit.length') == 0, ou, 'aucun son au tableau')
    nombre(page, 'n', 10); page.click('#tni'); page.click('[data-act="fiche"]'); fiche(page, ou, f'{size}-dictee-fiche'); page.click('#fretour'); page.wait_for_selector('.corpus')


def fiche(page, ou, nom, corrige=True):
    page.wait_for_selector('.bfiche.eleve'); no_overflow(page, ou + ' fiche')
    ok(page.locator('.bfiche.corrige').count() == (1 if corrige else 0), ou, 'corrigé à part')
    if SHOTS: page.screenshot(path=f'{SHOTS}/{nom}.png', full_page=True)
    page.click('[data-imp="eleve"]'); ok(page.evaluate('() => window.__print') == 'eleve', ou, 'impression')
    page.emulate_media(media='print'); page.evaluate("() => { document.body.dataset.imp = 'eleve'; }")
    ok(not page.locator('.bfiche.corrige').is_visible() if corrige else True, ou, 'le corrigé sort avec la fiche élève')
    ok(not page.locator('.fichetools').is_visible() and page.locator('.bfiche.eleve').is_visible(), ou, 'boutons imprimés')
    if SHOTS and 'portable' in nom: page.evaluate("() => { document.body.dataset.imp = 'tout'; }"); page.pdf(path=f'{SHOTS}/{nom}.pdf', prefer_css_page_size=True)
    page.emulate_media(media='screen'); page.evaluate('() => { delete document.body.dataset.imp; }'); page.wait_for_timeout(520)


def definitions(page, size, lex):
    ou = f'[{size}] définitions'
    aller(page, '#definitions'); cocher(page, 'chapitre', ['05', '10']); no_overflow(page, ou)
    regler(page, 'format', 'qcm'); regler(page, 'sens', 'deux'); nombre(page, 'n', 6); ok(page.locator('#tni, #fiche').count() == 0, ou, "depuis l'accueil : ni TNI ni fiche"); shot(page, f'{size}-defs-reglages'); page.click('#eleve')
    faux = 0
    for k in range(6):
        page.wait_for_selector('.bch'); t = page.locator('.benonce').inner_text().replace('\u00a0', ' '); c = [x.replace('\u00a0', ' ') for x in page.locator('.bch span').all_inner_texts()]
        ok(len(set(c)) == 4, ou, 'quatre propositions'); place(page, size, ou); no_overflow(page, ou)
        mot = page.locator('.benonce.mot').count() == 1
        bon = next(i for i, x in enumerate(c) if (lex[t]['def'].lower() == x.lower() if mot else lex[x]['def'].lower() + '.' == t.lower()))
        page.locator('.bch').nth(bon if k % 3 else (bon + 1) % 4).click(); ok(page.locator('.bfb.ok').count() == (1 if k % 3 else 0), ou, 'correction'); faux += k % 3 == 0
        if k == 0: shot(page, f'{size}-defs-eleve')
        page.click('#suiv')
    ok(page.locator('.bliste li.non').count() == faux, ou, 'bilan'); page.click('#re')
    regler(page, 'format', 'ecrit'); nombre(page, 'n', 3); page.click('#eleve')
    inv = {v['def'].lower() + '.': (m, v) for m, v in lex.items()}
    for k in range(3):
        m, v = inv[page.locator('.benonce').inner_text().replace('\u00a0', ' ').lower()]
        page.fill('#ans', 'zzz'); page.keyboard.press('Enter'); ok('Le mot commence par' in page.locator('#fb').inner_text().replace('\u00a0', ' '), ou, '2e essai')
        page.fill('#ans', v['d'].upper() if k else 'zzz'); page.keyboard.press('Enter'); ok(page.locator('.bfb.ok').count() == (1 if k else 0), ou, f'réponse écrite {m}')
        if k == 1: shot(page, f'{size}-defs-ecrit')
        page.click('#suiv')
    aller(page, '#classe-definitions'); shot(page, f'{size}-defs-classe')
    page.click('[data-par="liste"]'); page.click('[data-tout="1"]')
    for f in ('ecrit', 'qcm'):
        regler(page, 'format', f); n = 40 if size == 'tni' else 5; nombre(page, 'n', n); page.click('#tni')
        for k in range(n):
            tni(page, ou + f' TNI {f}', defile=size == 'mobile')
            page.keyboard.press(' '); tni(page, ou + f' TNI {f} réponse', defile=size == 'mobile')
            if k == 1: shot(page, f'{size}-defs-tni-{f}')
            page.keyboard.press(' ')
        tni(page, ou + ' récapitulatif', defile=size == 'mobile'); page.click('[data-act="fiche"]'); fiche(page, ou, f'{size}-defs-fiche-{f}'); page.click('#fretour'); page.wait_for_selector('.corpus')


def ecrire(page, size, lex):
    ou = f'[{size}] écriture'
    aller(page, '#ecrire'); cocher(page, 'liste', ['8']); no_overflow(page, ou)
    regler(page, 'plusieurs', 'false'); regler(page, 'nbc', '2'); nombre(page, 'n', 5); shot(page, f'{size}-ecrire-reglages'); ok(page.locator('#tni, #fiche').count() == 0, ou, "depuis l'accueil : ni TNI ni fiche"); page.click('#eleve'); page.wait_for_selector('#texte'); place(page, size, ou)
    mots = page.locator('.etq .em').all_inner_texts(); ok(len(mots) == 5, ou, f'{len(mots)} mots')
    formes = page.evaluate("async (m) => { const F = await import('./js/bonus/formes.js'), { parMot } = await import('./js/content/lexique.js'); return m.map((x) => F.formes(parMot[x]).at(-1)); }", mots)
    page.fill('#texte', 'Il était une fois une histoire. ' + ', '.join(formes[:3]) + '.\nEt puis voilà.'); ok(page.locator('.etq.fait').count() >= 3, ou, f'mots employés non cochés : {formes[:3]}')
    c = page.locator('#compte').inner_text(); ok('lignes' in c and 'mots employés sur 5' in c.replace('\u00a0', ' '), ou, f'compteur : {c}'); no_overflow(page, ou); shot(page, f'{size}-ecrire-eleve')
    page.locator('.etq').nth(0).click(); garde = mots[0]
    for _ in range(4):
        page.click('#autre'); ok(garde in page.locator('.etq .em').all_inner_texts(), ou, 'mot bloqué perdu'); ok('Il était une fois' in page.input_value('#texte'), ou, 'texte perdu')
    page.click('#imp'); fiche(page, ou, f'{size}-ecrire-montexte', corrige=False); page.click('#fretour'); ok('Il était' in page.input_value('#texte'), ou, 'texte perdu au retour')
    page.click('#quit'); aller(page, '#classe-ecrire'); page.click('#fiche'); fiche(page, ou, f'{size}-ecrire-fiche'); page.click('#fautre'); page.click('#fretour'); page.wait_for_selector('.corpus')
    page.click('[data-tout="1"]')
    for multi, n, tours in (('true', 8, 40 if size == 'tni' else 6), ('false', 8, 25 if size == 'tni' else 4), ('true', 3, 5)):
        regler(page, 'plusieurs', multi); nombre(page, 'n', n); page.click('#tni')
        for k in range(tours):
            tni(page, ou + ' TNI', defile=size == 'mobile'); page.keyboard.press('d'); tni(page, ou + ' TNI sens', defile=size == 'mobile')
            if k == 0: page.keyboard.press('d'); page.wait_for_timeout(100); page.locator('.etq').nth(1).click(); ok(page.locator('.etq[aria-pressed="true"]').count() == 1, ou, 'blocage au TNI'); shot(page, f'{size}-ecrire-tni-{n}-{multi}'); page.locator('.etq[aria-pressed="true"]').click()
            page.keyboard.press(' ')
        page.click('[data-act="quit"]'); page.wait_for_selector('.corpus')


def main():
    srv = serve(); exe = shutil.which('google-chrome') or shutil.which('chromium')
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=exe) if exe else p.chromium.launch()
        for size, (w, h) in SIZES.items():
            ctx = b.new_context(viewport={'width': w, 'height': h}, locale='fr-FR'); ctx.add_init_script(VOIX); page = ctx.new_page(); page.set_default_timeout(8000)
            page.on('pageerror', lambda e, s=size: errors.append(f'[{s}] erreur JS : {e}'))
            page.on('request', lambda r, s=size: '127.0.0.1' not in r.url and not r.url.startswith('data:') and errors.append(f'[{s}] requête extérieure : {r.url}'))
            page.goto(f'http://127.0.0.1:{PORT}/#bonus'); page.wait_for_selector('a.bcard'); ok(page.locator('a.bcard').count() == 3, f'[{size}]', '3 générateurs'); shot(page, f'{size}-accueil')
            page.goto(f'http://127.0.0.1:{PORT}/#classe'); page.wait_for_selector('.bclasse'); ok(page.locator('.bclasse a.bcard').count() == 3, f'[{size}]', '3 activités dans « En classe »'); ok(page.evaluate("document.querySelector('.bclasse').getBoundingClientRect().top > document.querySelector('#launch').getBoundingClientRect().bottom"), f'[{size}]', 'Bonus en bas de « En classe »'); no_overflow(page, f'[{size}] en classe'); shot(page, f'{size}-classe')
            lex = {k.replace('\u00a0', ' '): v for k, v in page.evaluate(LEX).items()}
            for v in lex.values(): v['def'] = v['def'].replace('\u00a0', ' ')
            for f in (dictee, definitions, ecrire): f(page, size, lex)
            print(f'  {size} : Bonus terminé'); ctx.close()
        # Tous les sons existent et se lisent vraiment (aucune simulation ici)
        ctx = b.new_context(); page = ctx.new_page(); page.goto(f'http://127.0.0.1:{PORT}/#accueil'); page.wait_for_selector('.modes')
        r = page.evaluate("""async () => { const { LEXIQUE } = await import('./js/content/lexique.js'), { VOIX, nomFichier } = await import('./js/bonus/voix.js'); const C = new OfflineAudioContext(1, 1, 24000), out = [];
          for (const v of VOIX) for (const e of LEXIQUE) for (const k of 'mp') { try { const r = await fetch(`audio/${v.id}/${nomFichier(e.mot)}-${k}.mp3`); const a = await C.decodeAudioData(await r.arrayBuffer()); let p = 0; for (const x of a.getChannelData(0)) p = Math.max(p, Math.abs(x)); out.push([e.mot, k, a.duration, p]); } catch (x) { out.push([e.mot, k, 0, 0]); } } return out; }""")
        for m, k, d, pic in r: ok((.35 if k == 'm' else 1) < d < (4 if k == 'm' else 12) and pic > .25, f'son {m} ({k})', f'durée {d:.2f} s, volume {pic:.2f}')
        b.close()
    srv.shutdown()
    print(f"{'✗' if errors else '✓'} Bonus : {checks[0]} contrôles dans le navigateur, {len(errors)} problème(s).")
    for e in errors[:40]: print('  •', e)
    sys.exit(1 if errors else 0)


if __name__ == '__main__':
    main()
