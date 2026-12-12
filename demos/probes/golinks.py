"""#320 probe: the short links sefyr.app/go/<code> (getnurapp.com/go/<code> before #507). Serves a built site the way GitHub Pages does (a folder address
without its slash is redirected, a missing address gets 404.html with status 404), then opens short links as an iPhone,
an iPad in desktop mode, an Android phone, a computer and a browser without script. It prints where each one was sent,
every request that left the site before it was sent, and the cookies and storage it left.
(#541) Each page with script sends one tap to our Supabase (`count_short_link_tap`) as it sends the phone on: the
probe checks it is exactly one, with the link's code and the kind of phone, and that the phone is sent on when the
tap is refused or never answered. A tap is stopped here and answered by the probe, unless GOLINKS_TAP=live lets it
through to the project the build names (the read-back on the dev project).
Takes `<site folder> <port> <on|off> <code> <token>`: on = the build made with both store switches on, off = both off.
On Ahmed's machine it runs through tools\\heavy\\heavy.ps1."""
import sys, os, threading, functools, http.server, socketserver
sys.stdout.reconfigure(encoding='utf-8')
from playwright.sync_api import sync_playwright
folder, port, mode, code, token = sys.argv[1], int(sys.argv[2]), sys.argv[3], sys.argv[4], sys.argv[5]
TAP_PATH = "/rest/v1/rpc/count_short_link_tap"   # (#541) the one door a page has into our Supabase
LIVE = os.environ.get("GOLINKS_TAP") == "live"
if LIVE and "yttgwkqvzpwrtrodosun" in open(os.path.join(folder, "go", code, "index.html"), encoding="utf-8").read():
    sys.exit("golinks: GOLINKS_TAP=live refused: this build sends its taps to nur-prod, where they would be counted "
             "(build with NUR_TAP_URL naming the dev project)")

def exact_case(path):
    """GitHub Pages reads addresses case by case; Windows does not, so each part is checked against the folder"""
    cur = folder
    for part in os.path.relpath(path, folder).split(os.sep):
        if part in ('.', ''): continue
        if part not in os.listdir(cur): return False
        cur = os.path.join(cur, part)
    return True

class Pages(http.server.SimpleHTTPRequestHandler):
    """GitHub Pages: /x → 301 /x/ when x is a folder; a folder without index.html is not listed; case counts;
    a missing file → 404.html, status 404"""
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, ".html": "text/html; charset=utf-8"}
    def log_message(self, *a): pass
    def send_head(self):
        p = self.translate_path(self.path)
        if os.path.exists(p) and not exact_case(p): self.send_error(404); return None
        return super().send_head()
    def list_directory(self, path): self.send_error(404); return None
    def send_error(self, code, message=None, explain=None):
        if code != 404: return super().send_error(code, message, explain)
        body = open(os.path.join(folder, '404.html'), 'rb').read()
        self.send_response(404); self.send_header('Content-Type', 'text/html; charset=utf-8'); self.send_header('Content-Length', str(len(body)))
        self.end_headers(); self.wfile.write(body)
class S(socketserver.ThreadingTCPServer):
    allow_reuse_address = True; daemon_threads = True
    def handle_error(self, *a): pass   # a page that leaves mid-download (the 404 guard) aborts its connection: expected
srv = S(("127.0.0.1", port), functools.partial(Pages, directory=folder)); threading.Thread(target=srv.serve_forever, daemon=True).start()
B = f"http://127.0.0.1:{port}"

IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1"
IPAD_DESKTOP = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15"
ANDROID = "Mozilla/5.0 (Linux; Android 14; RMX3741) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36"
DESKTOP = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"

store = mode == 'on'
APP_STORE = f"https://apps.apple.com/fr/app/apple-store/id6839282197?pt=128701662&ct={token}&mt=8"
PLAY_START = "https://play.google.com/store/apps/details?id=com.agmtechnology.nur&referrer="
WEB_PART = f"utm_campaign={token}"
WEB = "https://sefyr.app/?"   # the website link starts so, its tags after
fails = []

def visit(label, path, ua, touch_points=None, js=True, tap="answered"):
    """open B+path; every request leaving the site is recorded and stopped, a tap included, which the probe answers
    as `tap` says: « answered » (204, as the server does), « refused » (401), « hung » (never answered) or « live »
    (let through, GOLINKS_TAP=live). Returns (first outside request that is not a tap, the rest, final local URL,
    what the page left behind, the taps as (method, content type, body, url))"""
    tap = "live" if LIVE else tap
    with sync_playwright() as p:
        b = p.chromium.launch(); ctx = b.new_context(user_agent=ua, java_script_enabled=js)
        if touch_points: ctx.add_init_script(f"Object.defineProperty(Navigator.prototype, 'maxTouchPoints', {{get: () => {touch_points}}})")
        out, taps, hung = [], [], []
        def route(r):
            q = r.request
            if q.url.startswith(B): return r.continue_()
            if TAP_PATH in q.url:
                taps.append((q.method, q.headers.get("content-type", ""), q.post_data or "", q.url))
                if tap == "live": return r.continue_()
                if tap == "hung": hung.append(r); return   # never answered: the page must not wait for it
                return r.fulfill(status=204 if tap == "answered" else 401, body="")
            out.append((q.resource_type, q.url)); r.abort()
        ctx.route("**/*", route)
        pg = ctx.new_page(); statuses = []
        pg.on("response", lambda resp: statuses.append((resp.status, resp.url[len(B):])) if resp.url.startswith(B) else None)
        try: pg.goto(B + path, wait_until="load", timeout=15000)
        except Exception: pass                      # the page left for a stopped outside address: expected
        # ⚠️ live, the browser stays open 6 s: a beacon still in flight dies with it (the first live run lost its first
        # tap at 1.5 s), and Playwright reports no answer for a beacon whose page has left, so the database read-back
        # is what counts the taps that landed
        pg.wait_for_timeout(6000 if tap == "live" else 1500)
        state = ctx.storage_state(); final = pg.url
        for r in hung:                              # the phone was sent on while it hung; now let it go, quietly
            try: r.abort()
            except Exception: pass
        b.close()
    left = state["cookies"] + [o for o in state["origins"] if o.get("localStorage")]
    print(f"{label:<34} {path:<14} statuses {statuses[:3]}")
    print(f"{'':<34} sent to: {out[0][1] if out else final}")
    for t in taps: print(f"{'':<34} tap ({tap}): {t[0]} {t[2]!r} as {t[1]!r} to {t[3].split('?')[0]}")
    if out[1:]: print(f"{'':<34} other outside requests: {out[1:]}")
    if left: print(f"{'':<34} left behind: {left}")
    return (out[0] if out else None), out[1:], final, left, taps

def one_tap(got, platform):
    """(#541) exactly one tap, a form POST with the public key in its address and the two facts as its body;
    no tap at all when `platform` is None (a browser without script)"""
    taps = got[4]
    if platform is None: return not taps
    return (len(taps) == 1 and taps[0][0] == "POST" and taps[0][1].startswith("application/x-www-form-urlencoded")
            and taps[0][2] == f"code={code}&platform={platform}" and "?apikey=sb_publishable_" in taps[0][3])

def expect(label, got, want_start, want_in=None, platform=None):
    url = got[0][1] if got[0] else ''
    ok = (got[0] is None or got[0][0] == 'document') and url.startswith(want_start) and (want_in is None or want_in in url) and not got[1] and not got[3]
    tapped = one_tap(got, platform)
    if not (ok and tapped): fails.append(label)
    print(f"{'':<34} {'PASS' if ok and tapped else 'FAIL'}" + ("" if tapped else f" (taps: want {'one, ' + platform if platform else 'none'}, got {len(got[4])})"))

g = f"/go/{code}/"
expect("iPhone", visit("iPhone", g, IPHONE), APP_STORE if store else WEB, None if store else WEB_PART, "ios")
expect("iPad, desktop mode", visit("iPad, desktop mode", g, IPAD_DESKTOP, touch_points=5), APP_STORE if store else WEB, None if store else WEB_PART, "ios")
expect("Android phone", visit("Android phone", g, ANDROID), PLAY_START if store else WEB,
       f"utm_campaign%3D{token}" if store else WEB_PART, "android")
expect("computer", visit("computer", g, DESKTOP), WEB, WEB_PART, "web")
expect("Mac without touch", visit("Mac without touch", g, IPAD_DESKTOP), WEB, WEB_PART, "web")
expect("no slash, computer", visit("no slash, computer", g.rstrip('/'), DESKTOP), WEB, WEB_PART, "web")
expect("upper case, computer", visit("upper case, computer", g.upper(), DESKTOP), WEB, WEB_PART, "web")
expect("no script, computer", visit("no script, computer", g, DESKTOP, js=False), WEB, WEB_PART, None)
if not LIVE:   # (#541) the phone is sent on whatever the tap's answer, and without waiting for one
    expect("iPhone, tap refused", visit("iPhone, tap refused", g, IPHONE, tap="refused"), APP_STORE if store else WEB, None if store else WEB_PART, "ios")
    expect("Android, tap never answered", visit("Android, tap never answered", g, ANDROID, tap="hung"), PLAY_START if store else WEB,
           f"utm_campaign%3D{token}" if store else WEB_PART, "android")
for label, path in (("unknown code", "/go/zzzz/"), ("unknown code, upper case", "/go/ZZZZ/"), ("bare /go/", "/go/"), ("/go, no slash", "/go")):
    first, rest, final, left, taps = visit(label, path, IPHONE)
    ok = final == B + "/" and first is None and not left and not taps
    if not ok: fails.append(label)
    print(f"{'':<34} {'PASS' if ok else 'FAIL'} (home page, nothing left the site, no tap)")
print("RESULT:", "all pass" if not fails else "FAILED: " + ", ".join(fails))
srv.shutdown()
sys.exit(1 if fails else 0)
