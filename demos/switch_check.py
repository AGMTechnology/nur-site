"""#507, the one check for the switch to sefyr.app. Run it after the three builders (blog, docs, site):

    python demos/switch_check.py           the built site and the full redirect map, offline
    python demos/switch_check.py --live    also asks the old hosts and sefyr.app themselves (on the Switch day, once live)

It writes redirects/map.json, every old address and its new one, from:
  - every file the published site serves today (the clone of `main`, NUR_SITE_CLONE; `origin/main` after a fetch);
  - every short link the dashboard knows (`links.py map`, NUR_DASHBOARD);
on the four old hosts (getnurapp.com, getnurapp.fr, with and without www), over https and http, each folder address with
and without its slash. Then it fails (exit 1) on any of these:
  - ORIGIN is not https://sefyr.app, or the build's CNAME does not say sefyr.app;
  - an old address whose new one is not a page or file of the built site (a redirect that would land on a 404);
  - a new address that is off sefyr.app or carries « Nūr / Nur / Nour »;
  - an old address the forwarding rules (redirects/forwarding.json) would not send to its new one;
  - a home page that does not name Sefyr or link to the privacy policy on its own domain, an About page without the
    contact e-mail;
  - the name sweep (nur-docs name-sweep/sweep.py, NUR_DOCS) finding an old name left on the built site.
--live adds: each old address answers 301 or 308 with the new address as Location (one hop from http to https on the same
old host is followed), and each new address answers 200.
Exit 0: GREEN. Exit 1: RED, each failure named. Exit 2: the check could not run (no build, no clone, links.py or the sweep
could not read its sources): a check that read nothing must never pass."""
import concurrent.futures, http.client, io, json, os, re, subprocess, sys, urllib.parse, urllib.request
sys.stdout.reconfigure(encoding='utf-8')
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, '..'))
SITE = os.path.join(ROOT, 'site')
REDIR = os.path.join(ROOT, 'redirects')
CLONE = os.environ.get('NUR_SITE_CLONE', r'C:\Users\ahmed\Desktop\nur-site')
DASHBOARD = os.environ.get('NUR_DASHBOARD', r'C:\Users\ahmed\tools\nur-dashboard')
DOCS = os.environ.get('NUR_DOCS', r'C:\Users\ahmed\Desktop\nur')
NEW = 'https://sefyr.app'
OLD_HOSTS = ('getnurapp.com', 'www.getnurapp.com', 'getnurapp.fr', 'www.getnurapp.fr')   # fixed here, not read from the file under test
LETTER = r'[^\W\d_]'   # the name sweep's own pattern (name-sweep/sweep.py NAME)
NAME = re.compile(rf'(?<!{LETTER})(?:get)?n(?:ū|u|ou|oo|oū)r(?:app)?(?!{LETTER})', re.I)
FILE_ID = re.compile(r'nur-[a-z0-9-]+\.(?:webp|png|jpg|svg|mp3|mp4)')   # allow.json's hidden-id entry: a file's own name (nur-icon.webp), never read
fails = []
def fail(msg): fails.append(msg)
def stop(msg): print('switch_check: ' + msg); sys.exit(2)

origin = re.search(r"^ORIGIN = '([^']+)'", io.open(os.path.join(HERE, 'site_build.py'), encoding='utf-8').read(), re.M).group(1)
if origin != NEW: fail(f'site_build.py ORIGIN is {origin}, not {NEW}')
if not os.path.isfile(os.path.join(SITE, 'index.html')): stop('no built site in ' + SITE + ' (run the three builders first)')
cname = io.open(os.path.join(SITE, 'CNAME'), encoding='utf-8').read().strip()
if cname != 'sefyr.app': fail(f'site/CNAME says {cname}')

# ---- the old addresses
subprocess.run(['git', '-C', CLONE, 'fetch', '-q', 'origin'], capture_output=True)   # remote refs only; the clone's files are untouched
run = subprocess.run(['git', '-C', CLONE, 'ls-tree', '-r', '--name-only', 'origin/main'], capture_output=True, text=True, encoding='utf-8')
if run.returncode: stop('cannot list the published site in ' + CLONE + ': ' + run.stderr[-300:])
served = [f for f in run.stdout.split('\n') if f and f not in ('CNAME', '.nojekyll', '404.html')]
run = subprocess.run([sys.executable, os.path.join(DASHBOARD, 'links.py'), 'map'], capture_output=True, cwd=DASHBOARD)
if run.returncode: stop('links.py map failed: ' + run.stderr.decode('utf-8', 'replace')[-300:])
gomap = json.loads(run.stdout.decode('utf-8'))
codes = {u.rstrip('/').rsplit('/', 1)[1] for u in gomap} | {f.split('/')[1] for f in served if f.startswith('go/')}
for old, new in gomap.items():   # #506's map says the same thing as the rule
    if new != NEW + urllib.parse.urlsplit(old).path: fail(f'links.py map: {old} → {new}, not the same path on {NEW}')

paths = set()
for f in served:
    if f.startswith('go/'): continue   # from the codes, below
    if f == 'index.html': paths.add('/')
    elif f.endswith('/index.html'): d = '/' + f[:-len('index.html')]; paths.update({d, d.rstrip('/')})
    else: paths.add('/' + f)
for c in codes: paths.update({f'/go/{c}', f'/go/{c}/'})
fwd = json.load(io.open(os.path.join(REDIR, 'forwarding.json'), encoding='utf-8'))
rules = fwd['rules']
if sorted(rules) != sorted(OLD_HOSTS): fail(f'forwarding.json covers {sorted(rules)}, not the four old hosts {sorted(OLD_HOSTS)}')
if fwd.get('status') not in (301, 308): fail(f'forwarding.json: status {fwd.get("status")}, not a permanent redirect')
if fwd.get('path') != 'kept': fail(f'forwarding.json: path {fwd.get("path")!r}; every old address needs its path kept')
MAP = {f'{scheme}://{host}{p}': NEW + p for host in OLD_HOSTS for scheme in ('https', 'http') for p in sorted(paths)}
os.makedirs(REDIR, exist_ok=True)
io.open(os.path.join(REDIR, 'map.json'), 'w', encoding='utf-8', newline='\n').write(json.dumps(MAP, indent=1, ensure_ascii=False) + '\n')

# ---- offline: every new address is a page of the build, on sefyr.app, without the old name
def exact(rel):
    """the file at rel exists with that exact case (GitHub Pages reads addresses case by case; Windows does not)"""
    cur = SITE
    for part in rel.split('/'):
        if part not in os.listdir(cur): return False
        cur = os.path.join(cur, part)
    return True
def in_build(path):
    p = path.strip('/')
    if path == '/': return exact('index.html')
    if path.endswith('/') or os.path.isdir(os.path.join(SITE, p)): return exact(p + '/index.html') if p else False
    return exact(p) and os.path.isfile(os.path.join(SITE, p))
for old, new in MAP.items():
    u = urllib.parse.urlsplit(old)
    if NAME.search(FILE_ID.sub('', new.replace(NEW, '', 1))): fail(f'{old} → {new}: the new address carries the old name')
    to = rules.get(u.hostname)
    if to is None or to + u.path != new: fail(f'{old}: the forwarding rule sends it to {to and to + u.path}, the map to {new}')
for p in sorted(paths):
    if not in_build(p): fail(f'{p}: no such page in the built site (every old address with this path would land on a 404)')

# ---- what Google and Apple check on the Switch day (#508, #505)
def page(rel): return io.open(os.path.join(SITE, rel), encoding='utf-8').read()
for rel, privacy in (('index.html', '/confidentialite/'), ('en/index.html', '/en/privacy/')):
    h = page(rel)
    if 'Sefyr' not in re.sub(r'<script\b.*?</script>', '', h, flags=re.S): fail(f'/{rel}: the home page does not name Sefyr')
    if f'href="{privacy}"' not in h: fail(f'/{rel}: no link to the privacy policy {privacy} on this domain')
for rel in ('a-propos/index.html', 'en/about/index.html'):
    h = re.sub(r'<script\b.*?</script>', '', page(rel), flags=re.S)
    if 'mailto:' not in h: fail(f'/{rel}: no contact e-mail on the About page')

# ---- the name sweep over the built site (nur-docs #502, its reviewed allow-list)
run = subprocess.run([sys.executable, os.path.join(DOCS, 'name-sweep', 'sweep.py'), '--root', f'siteSource={ROOT}', '--surface', 'site (built)'],
                     capture_output=True, cwd=DOCS)
print(run.stdout.decode('utf-8', 'replace').strip())
if run.returncode == 1: fail('the name sweep found an old name on the built site (above)')
elif run.returncode: stop(f'the name sweep could not read the build (exit {run.returncode}): ' + run.stderr.decode('utf-8', 'replace')[-400:])

# ---- live: the hosts themselves
def ask(url):
    u = urllib.parse.urlsplit(url)
    c = (http.client.HTTPSConnection if u.scheme == 'https' else http.client.HTTPConnection)(u.hostname, timeout=20)
    try:
        c.request('GET', u.path or '/', headers={'User-Agent': 'switch-check'}); r = c.getresponse()
        return r.status, r.getheader('Location') or ''
    except Exception as e: return 0, repr(e)
    finally: c.close()
def norm(loc):
    u = urllib.parse.urlsplit(loc)
    return f'{u.scheme}://{(u.hostname or "").lower()}{u.path or "/"}'   # host case and a default port do not matter
def ask_old(url):
    st, loc = ask(url)
    u, v = urllib.parse.urlsplit(url), urllib.parse.urlsplit(loc)
    if st in (301, 302, 307, 308) and u.scheme == 'http' and v.scheme == 'https' and (v.hostname or '').lower() == u.hostname:
        st, loc = ask(urllib.parse.urljoin(url, loc))   # the old host's own upgrade to https first: one hop followed
    return st, loc
def lands(url):
    try:
        r = urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'switch-check'}), timeout=20)
        return r.status, r.geturl()
    except Exception as e: return getattr(e, 'code', 0), repr(e)
if '--live' in sys.argv:
    with concurrent.futures.ThreadPoolExecutor(8) as ex:
        for (old, new), (st, loc) in zip(MAP.items(), ex.map(ask_old, MAP)):
            if st not in (301, 308) or norm(loc) != new: fail(f'live: {old} answers {st} {loc}, expected 301 or 308 → {new}')
        targets = sorted(set(MAP.values()))
        for new, (st, final) in zip(targets, ex.map(lands, targets)):
            if st != 200 or not final.startswith(NEW + '/'): fail(f'live: {new} answers {st} at {final}')

print(f'redirect map: {len(MAP)} old addresses ({len(paths)} paths, {sum(f.startswith("assets/") for f in served)} of them files under /assets/, '
      f'{len(codes)} short links; × {len(OLD_HOSTS)} hosts × 2 schemes) → redirects/map.json' + ('; live: asked' if '--live' in sys.argv else '; live: not asked (--live)'))
if fails:
    print(f'\nRED: {len(fails)}'); [print('  ' + f) for f in fails[:60]]
    if len(fails) > 60: print(f'  … and {len(fails) - 60} more')
    sys.exit(1)
print('GREEN: every old address lands on a page of the built site, and no old name is left.')
