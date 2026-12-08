"""(nur-seo METADATA.md § 7) probe: the dates a search engine reads (nur-seo METADATA.md § 7): G1, each article's own datePublished and dateModified;
G2, each sitemap <lastmod> is the day the address's words last changed, never the build day; G3, hreflang in one place,
each page's head, and none in the sitemap.
Builds a copy of these sources in a temporary folder (blog_build.py, then site_build.py with an empty short-link table and
the build day set by hand), reads the built pages, and prints PASS or FAIL per check. Nothing here touches the working tree.
No browser, no network. Usage: python demos/probes/dates.py [g1] [g2] [g3]   (none: all)   exit 0 when every named check passes"""
import io, json, os, re, shutil, subprocess, sys, tempfile
sys.stdout.reconfigure(encoding='utf-8')
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))

# runs site_build.py with datetime.date.today() set by hand, so a builder that read the clock again would show in g2
RUN_ON = r'''
import datetime as _real, runpy, sys, types
DAY = sys.argv[1]
fake = types.ModuleType('datetime'); fake.__dict__.update(_real.__dict__)
class date(_real.date):
    @classmethod
    def today(cls): return cls.fromisoformat(DAY)
fake.date = date; sys.modules['datetime'] = fake
sys.argv = [sys.argv[2]]; runpy.run_path(sys.argv[0], run_name='__main__')
'''


def copy_sources():
    tmp = tempfile.mkdtemp(prefix='sefyr-dates-')
    for name in ('blog', 'pages', 'demos'):
        shutil.copytree(os.path.join(ROOT, name), os.path.join(tmp, name), ignore=shutil.ignore_patterns('__pycache__', 'probes'))
    table = os.path.join(tmp, 'go-table.json')
    io.open(table, 'w', encoding='utf-8').write('{}')
    return tmp, table


def build(tmp, table, day):
    env = {**os.environ, 'NUR_GO_TABLE': table, 'PYTHONIOENCODING': 'utf-8'}
    for args in ([os.path.join(tmp, 'demos', 'blog_build.py')], ['-c', RUN_ON, day, os.path.join(tmp, 'demos', 'site_build.py')]):
        r = subprocess.run([sys.executable, *args], capture_output=True, env=env, cwd=tmp)
        if r.returncode:
            sys.exit('build failed: ' + r.stdout.decode('utf-8', 'replace')[-600:] + r.stderr.decode('utf-8', 'replace')[-600:])
    return os.path.join(tmp, 'site')


def articles(tmp):
    return [json.load(io.open(os.path.join(tmp, 'blog', f), encoding='utf-8')) for f in sorted(os.listdir(os.path.join(tmp, 'blog'))) if f.endswith('.json')]


def posting(site, lang, slug):
    p = os.path.join(site, *(['en'] if lang == 'en' else []), 'blog', slug, 'index.html')
    ld = json.loads(re.search(r'<script type="application/ld\+json">(.*?)</script>', io.open(p, encoding='utf-8').read(), re.S).group(1).replace('<\\/', '</'))
    return next(x for x in ld['@graph'] if x['@type'] == 'BlogPosting')


def g1(tmp, table):
    """each article page prints its own file's two days; an article with no `published` day fails"""
    site, bad = build(tmp, table, '2026-12-08'), []
    for a in articles(tmp):
        if not a.get('published'):
            bad.append(f"{a['id']}: no `published` day in blog/{a['id']}.json"); continue
        want = (a['published'], a.get('modified') or a['published'])
        for lang in ('fr', 'en'):
            b = posting(site, lang, a[lang]['slug'])
            got = (b.get('datePublished'), b.get('dateModified'))
            if got != want: bad.append(f"{a['id']} ({lang}): the page says {got}, the file says {want}")
    return bad


def lastmods(site):
    sm = io.open(os.path.join(site, 'sitemap.xml'), encoding='utf-8').read()
    return sm, dict(re.findall(r'<loc>([^<]+)</loc><lastmod>([^<]+)</lastmod>', sm))


def g2(tmp, table):
    """two builds on two days with no change of words write the same sitemap.xml; an article's <lastmod> is its modified, else its published day; the blog index's is its newest article's"""
    one, lm = lastmods(build(tmp, table, '2026-12-08'))
    two, _ = lastmods(build(tmp, table, '2026-12-09'))
    bad = [] if one == two else ['the sitemap of 2026-12-08 and the sitemap of 2026-12-09 differ, with no word changed']
    origin = re.match(r'https://[^/]+', next(iter(lm), 'https://x')).group(0)
    days = []
    for a in articles(tmp):
        day = a.get('modified') or a.get('published'); days.append(day)
        for lang in ('fr', 'en'):
            u = origin + ('/en' if lang == 'en' else '') + '/blog/' + a[lang]['slug'] + '/'
            if lm.get(u) != day: bad.append(f'{u}: <lastmod> {lm.get(u)}, the article says {day}')
    for u in (origin + '/blog/', origin + '/en/blog/'):
        if lm.get(u) != max(days): bad.append(f'{u}: <lastmod> {lm.get(u)}, the newest article is {max(days)}')
    words = re.search(r"^WORDS_CHANGED = '([\d-]+)'", io.open(os.path.join(tmp, 'demos', 'site_build.py'), encoding='utf-8').read(), re.M)
    for u, d in lm.items():
        if '/blog/' not in u and d != (words and words.group(1)): bad.append(f'{u}: <lastmod> {d}, WORDS_CHANGED is {words and words.group(1)}')
    return bad


def g3(tmp, table):
    """the sitemap carries no xhtml:link, and every page's head still names its fr, en and x-default alternates"""
    site = build(tmp, table, '2026-12-08')
    sm, lm = lastmods(site)
    bad = [f'the sitemap still names xhtml ({sm.count("<xhtml:link")} xhtml:link)'] if 'xhtml' in sm else []
    origin = re.match(r'https://[^/]+', next(iter(lm), 'https://x')).group(0)
    for u in lm:
        head = io.open(os.path.join(site, *u[len(origin):].strip('/').split('/'), 'index.html'), encoding='utf-8').read().split('</head>')[0]
        langs = sorted(re.findall(r'<link rel="alternate" hreflang="([\w-]+)"', head))
        if langs != ['en', 'fr', 'x-default']: bad.append(f'{u}: the head names {langs}')
    return bad


CHECKS = {'g1': g1, 'g2': g2, 'g3': g3}

if __name__ == '__main__':
    names = sys.argv[1:] or list(CHECKS)
    tmp, table = copy_sources()
    failed = 0
    try:
        for n in names:
            bad = CHECKS[n](tmp, table)
            print(('PASS ' if not bad else 'FAIL ') + n + ': ' + CHECKS[n].__doc__)
            for b in bad: print('   ', b)
            failed += bool(bad)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    sys.exit(1 if failed else 0)
