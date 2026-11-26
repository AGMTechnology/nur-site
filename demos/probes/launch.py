"""(launch, t/site-launch) probe: every file the built site asks for, and the captures of what the launch rebuild changed.

Serves a built site folder (site_build.py's site/, or a clone of the live build, read only) and, in headless Chromium:
- the home, French at each size and English at the first: the hero, the push into the phone (the drawn Path), a tap on
  nūn, the run's two lesson stops played through (every tile, sound and button pressed until they close), the road,
  Bilal's scene and its take, the sky to its end and back to the start;
- the home once more with reduced motion;
- every other address in sitemap.xml, both languages: scrolled to its foot, every sound on it tapped.
Audio ends at once (HTMLMediaElement.play is patched in the page), so a playlist asks for each of its files; the
caption captures turn that off to hear the take at its own pace.
Writes <out>/<tag>-requests.json: every path under /assets/ the pages asked for, and every response >= 400.
Captures: <out>/<tag>-<w>-<name>.png.
Takes `<site folder> <port> <out dir> <tag> [WxH,…] [--no-shots] [--no-pages] [--only-changed]`. A browser job: run it through
C:/Users/ahmed/tools/heavy/heavy.ps1, one at a time."""
import sys, threading, functools, http.server, socketserver, time, json, os, re
sys.stdout.reconfigure(encoding='utf-8')
from urllib.parse import urlparse, unquote
from playwright.sync_api import sync_playwright
args = [a for a in sys.argv[1:] if not a.startswith('--')]
folder, port, out, tag = args[0], int(args[1]), args[2], args[3]
sizes = [tuple(map(int, s.split('x'))) for s in (args[4] if len(args) > 4 else '1440x900,360x780').split(',')]
SHOTS, PAGES, ONLY = '--no-shots' not in sys.argv, '--no-pages' not in sys.argv, '--only-changed' in sys.argv
os.makedirs(out, exist_ok=True)

class Q(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, '.html': 'text/html; charset=utf-8', '.js': 'text/javascript',
                      '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.wav': 'audio/wav'}
    def log_message(self, *a): pass
class S(socketserver.ThreadingTCPServer): allow_reuse_address = True; daemon_threads = True
srv = S(('127.0.0.1', port), functools.partial(Q, directory=folder)); threading.Thread(target=srv.serve_forever, daemon=True).start()
BASE = f'http://127.0.0.1:{port}'

INIT = """document.addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='[hidden]{display:none!important}';document.head.prepend(s);});
window.__fast = true;
(() => { const play = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { if (!window.__fast) return play.call(this);
    const el = this; setTimeout(() => el.dispatchEvent(new Event('ended')), 180); return Promise.resolve(); }; })();"""
ARGS = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required']
asked, bad, errors, retries = set(), [], [], []

# press what plays: the sounds, the verse words, the lesson's tiles and buttons (never a link, the language switch,
# the menu, the consent or the store badges)
MONKEY = """(scope) => { const vis = e => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e);
    return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth && cs.visibility !== 'hidden' && cs.display !== 'none'; };
  const sel = scope === 'lesson' ? '.lsn-stage button:not([disabled])' : '[data-sound], .w[data-src], .lsn-listen, .prose button, .art-body button';
  const els = [...document.querySelectorAll(sel)].filter(vis).filter(e => !e.closest('.hdr, .menu, .foot, .consent, .stores, [data-lang]'));
  els.sort(() => Math.random() - .5).forEach(e => { try { e.click(); } catch (x) {} }); return els.length; }"""
SEG = """(() => { const s = __press.state(); let o = 0, r = {}; for (const [id, len] of s.segs) { r[id] = [o, len]; o += len; } return { v: s.v, want: s.want, segs: r, H: innerHeight, active: __press.active() }; })()"""
ZOOM = """(() => { const t = (window.ScrollTrigger ? ScrollTrigger.getAll() : []).find(s => s.trigger && s.trigger.id === 'journey' && s.end > s.start); return t ? [t.start, t.end] : null; })()"""

def watch(page):
    def req(r):
        p = unquote(urlparse(r.url).path)
        if p.startswith('/assets/'): asked.add(p)
    def resp(r):
        if r.status >= 400: bad.append([r.status, unquote(urlparse(r.url).path), page.url])
    page.on('request', req); page.on('response', resp)
    page.on('pageerror', lambda e: errors.append([page.url, str(e)[:200]]))

def decline(page):
    # the cookie banner, answered « Refuser » (kept for the visit), so it covers no capture
    page.evaluate("(() => { const b = document.querySelector('[data-c=\"no\"]'); if (b) b.click(); })()"); time.sleep(.6)

def shot(page, w, name):
    if SHOTS: page.screenshot(path=f'{out}/{tag}-{w}-{name}.png')

def monkey(page, scope, rounds, pause=.3):
    n = 0
    for _ in range(rounds):
        n += page.evaluate(MONKEY, scope); time.sleep(pause)
    return n

def home(b, lang, w, h, shots=True, reduced=False):
    page = b.new_page(viewport={'width': w, 'height': h}, reduced_motion='reduce' if reduced else 'no-preference'); page.add_init_script(INIT); watch(page)
    page.goto(BASE + ('/en/' if lang == 'en' else '/'), wait_until='networkidle'); time.sleep(2.6)
    decline(page)
    nm = lambda s: f'{lang}{"-reduced" if reduced else ""}-{s}'
    if shots: shot(page, w, nm('0-hero'))
    if reduced:   # the page as reduced motion draws it, to its foot
        for y in range(0, 40000, 400): page.evaluate(f'window.scrollTo(0, {y})'); time.sleep(.05)
        time.sleep(1.5); page.close(); return
    # the Sunnah card in the orbit (D2): its words, measured, and a look where the page shows it before the push starts
    z0 = page.evaluate(ZOOM)
    card = page.evaluate("""(() => { const c = document.querySelector('#orbit .orb--sunnah, #orbit-front .orb--sunnah'); if (!c) return null;
      const l = c.querySelector('.orb-lbl'), r = c.getBoundingClientRect(), q = l.getBoundingClientRect(), lh = parseFloat(getComputedStyle(l).lineHeight) || 13.75;
      return { text: l.innerText.replace(/\\n/g, ' | '), cardW: Math.round(r.width), lblH: Math.round(q.height), lines: Math.round((q.height - 15) / lh), overflowX: l.scrollWidth > l.clientWidth,
        font: getComputedStyle(l).fontFamily.split(',')[0] }; })()""")
    print(tag, w, lang, 'sunnah card', json.dumps(card, ensure_ascii=False), 'zoom', z0, flush=True)
    if shots and z0 and z0[0] > 120:
        page.evaluate(f'window.scrollTo(0, {z0[0] - 20})'); time.sleep(1.6); shot(page, w, nm('0b-orbit')); page.evaluate('window.scrollTo(0, 0)'); time.sleep(1.2)
    # a tap on nūn in the phone: its sound and its card (scr-path-card)
    page.evaluate(MONKEY, 'page'); time.sleep(1.2)
    if shots: shot(page, w, nm('1-nun-card'))
    # the push into the phone: the drawn Path (D1), frames along the zoom (ScrollTrigger's own start and end)
    z = page.evaluate(ZOOM)
    if z and shots:
        for k, target in enumerate((.36, .44, .52, .6, .68)):
            page.evaluate(f'window.scrollTo(0, {z[0] + target * (z[1] - z[0])})'); time.sleep(2.2); shot(page, w, nm(f'2-dive-{k}'))
        page.evaluate('window.scrollTo(0, 0)'); time.sleep(2)
    for y in range(0, 6000, 90): page.evaluate(f'window.scrollTo(0, {y})'); time.sleep(.03)
    time.sleep(2)
    bb = page.query_selector('#hero-node').bounding_box()
    page.mouse.move(bb['x'] + bb['width'] / 2, bb['y'] + bb['height'] / 2); page.mouse.down(); time.sleep(.1); page.mouse.up(); page.mouse.move(w * .97, h * .5)
    time.sleep(12)
    if shots: shot(page, w, nm('3-stop1'))
    monkey(page, 'lesson', 40); monkey(page, 'page', 3)
    page.keyboard.press('End'); time.sleep(7)
    if shots: shot(page, w, nm('4-stop2-hear'))
    page.evaluate("(() => { const g = document.querySelector('.lsn-stage .lsn-go:not([disabled])'); if (g) g.click(); })()"); time.sleep(1.2)
    if shots: shot(page, w, nm('5-stop2-find'))
    monkey(page, 'lesson', 50); monkey(page, 'page', 3)
    for _ in range(4):
        st = page.evaluate(SEG)
        if 'voy' in st['segs']: break
        page.keyboard.press('End'); time.sleep(3)
    st = page.evaluate(SEG); vo = st['segs'].get('voy')
    if vo:
        page.mouse.wheel(0, -(st['want'] - (vo[0] + 220))); time.sleep(4)
        for k in range(14): page.mouse.wheel(0, 150); time.sleep(.6)
        st = page.evaluate(SEG); page.mouse.wheel(0, (vo[0] + vo[1]) - st['want'] + 2); time.sleep(5)
        if shots: shot(page, w, nm('6-scene'))
        if page.query_selector('.lsn-listen'):   # Bilal's take at its own pace: each line as it is read (D3)
            page.evaluate('window.__fast = false'); page.evaluate("document.querySelector('.lsn-listen').click()")
            time.sleep(2.5)
            if shots: shot(page, w, nm('7-scene-take-0'))
            time.sleep(6.5)
            if shots: shot(page, w, nm('7-scene-take-1'))
            time.sleep(6); page.evaluate('window.__fast = true')
        for _ in range(6):
            st = page.evaluate(SEG)
            if 'sky' in st['segs']: break
            page.keyboard.press('End'); time.sleep(2)
        st = page.evaluate(SEG); sk = st['segs'].get('sky')
        if sk:   # the sky, frames along it (the review cards and their flight, for L4), to the end
            # (launch) each review card at its reading moment: the way's f runs 0 -> 1 over SKY.draw, and card k of n is read at
            # f = U0 + (U1 - U0) k / (n - 1) (makeStars: U0 .14, U1 .70 on wide screens; .13 and .72 on tall ones)
            way = page.evaluate(r"(() => { const m = /draw: \[([\d.]+), ([\d.]+)\]/.exec([...document.scripts].map(s => s.textContent).join('')); return m ? [+m[1], +m[2]] : null; })()")
            n = page.evaluate("__press.skyRaw() && __press.skyRaw().gl ? __press.skyRaw().gl.cards.length : 0")
            U0, U1 = (.14, .70) if w / h >= 1.1 else (.13, .72)
            marks = [(q, f'8-sky-{i:02d}-q{q}') for i, q in enumerate((2.15, 2.3, 2.5, 3.5, 4.5, 5.5, 6.5, 7.5, 8.95, 9.9, 12.5, 15))]
            if way and n > 1: marks += [(round(way[0] + (U0 + (U1 - U0) * k / (n - 1)) * (way[1] - way[0]), 3), f'9-card-{k + 1}-of-{n}') for k in range(n)]
            print(tag, w, lang, 'sky: way', way, 'cards', n, flush=True)
            for q, name in sorted(marks):
                st = page.evaluate(SEG)
                if 'sky' not in st['segs']: break
                page.mouse.wheel(0, sk[0] + q * h - st['want']); time.sleep(4)
                if shots: shot(page, w, nm(name if name.startswith('9-') else name))
                if name.startswith('9-'):   # the card on screen: its corners projected with the live camera
                    k = int(name.split('-')[2]) - 1
                    box = page.evaluate("""(k) => { const g = __press.skyRaw().gl, c = g.cards[k], T = g.T, m = c.mesh; m.updateMatrixWorld();
                      const hw = m.geometry.parameters.width / 2, hh = m.geometry.parameters.height / 2;
                      const p = [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]].map(([x, y]) => new T.Vector3(x, y, 0).applyMatrix4(m.matrixWorld).project(g.cam));
                      const xs = p.map(v => (v.x + 1) / 2 * innerWidth), ys = p.map(v => (1 - v.y) / 2 * innerHeight);
                      return { l: Math.round(Math.min(...xs)), r: Math.round(Math.max(...xs)), t: Math.round(Math.min(...ys)), b: Math.round(Math.max(...ys)), op: +m.material.opacity.toFixed(2), vis: m.visible }; }""", k)
                    print(tag, w, lang, name, 'card box', json.dumps(box), 'on screen' if box['l'] >= 0 and box['r'] <= w and box['t'] >= 0 and box['b'] <= h else 'PARTLY OFF', flush=True)
            for _ in range(30): page.mouse.wheel(0, h * .3); time.sleep(.15)
            time.sleep(4)
    page.close()

def pages(b, w, h, addrs, shots_for):
    page = b.new_page(viewport={'width': w, 'height': h}); page.add_init_script(INIT); watch(page)
    for a in addrs:
        for attempt in range(4):   # (Windows can run short of socket buffers after the long run: wait and try again)
            try: page.goto(BASE + a, wait_until='networkidle'); break
            except Exception as e:
                retries.append([a, str(e)[:80]]); time.sleep(5)
        time.sleep(1.2); decline(page)
        key = a.strip('/').replace('/', '_') or 'home'
        if a in shots_for: shot(page, w, f'p-{key}-top')
        H = page.evaluate('document.documentElement.scrollHeight')
        for y in range(0, H + h, max(200, h // 2)):
            page.evaluate(f'window.scrollTo(0, {y})'); time.sleep(.08)
            page.evaluate(MONKEY, 'page')
        time.sleep(1)
        if a in shots_for.get('foot', ()): shot(page, w, f'p-{key}-foot')
    page.close()

sm = open(os.path.join(folder, 'sitemap.xml'), encoding='utf-8').read()
addrs = [urlparse(u).path for u in re.findall(r'<loc>([^<]+)</loc>', sm)]
others = [a for a in addrs if a not in ('/', '/en/')]
SHOT_PAGES = {'/a-propos/': 1, '/en/about/': 1, '/confidentialite/': 1, '/en/privacy/': 1, '/conditions/': 1,
              '/blog/que-dire-quand-quelqu-un-eternue-islam/': 1, '/en/blog/what-to-say-when-someone-sneezes-in-islam/': 1,
              '/mentions-legales/': 1, '/en/legal-notice/': 1, 'foot': ('/a-propos/', '/en/about/', '/mentions-legales/', '/en/legal-notice/')}
with sync_playwright() as p:
    b = p.chromium.launch(args=ARGS)
    if ONLY: others = [a for a in others if a in SHOT_PAGES]
    for i, (w, h) in enumerate(sizes):
        t0 = time.time(); home(b, 'fr', w, h); print(tag, w, 'home fr', round(time.time() - t0), 's', flush=True)
        if i == 0:
            t0 = time.time(); home(b, 'en', w, h, shots=SHOTS); print(tag, w, 'home en', round(time.time() - t0), 's', flush=True)
            if PAGES:
                home(b, 'fr', w, h, shots=False, reduced=True); print(tag, w, 'home fr reduced', flush=True)
                t0 = time.time(); pages(b, w, h, others, SHOT_PAGES); print(tag, w, len(others), 'pages', round(time.time() - t0), 's', flush=True)
        elif PAGES and SHOTS:
            pages(b, w, h, [a for a in others if a in SHOT_PAGES], SHOT_PAGES); print(tag, w, 'changed pages', flush=True)
    b.close()
srv.shutdown()
json.dump({'asked': sorted(asked), 'bad': bad, 'errors': errors[:40], 'retries': retries}, open(os.path.join(out, f'{tag}-requests.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(tag, 'asked', len(asked), 'files under /assets/; responses >= 400:', len(bad), '; page errors:', len(errors), '; page loads retried:', len(retries))
for x in bad[:20]: print('  ', x)
for x in errors[:8]: print('  ', x)
