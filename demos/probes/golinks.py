"""#320 probe: the short links sefyr.app/go/<code> (getnurapp.com/go/<code> before #507). Serves a built site the way GitHub Pages does (a folder address
without its slash is redirected, a missing address gets 404.html with status 404), then opens short links as an iPhone,
an iPad in desktop mode, an Android phone, a computer and a browser without script. It prints where each one was sent,
every request that left the site before it was sent, and the cookies and storage it left.
Takes `<site folder> <port> <on|off> <code> <token>`: on = the build made with both store switches on, off = both off.
On Ahmed's machine it runs through tools\\heavy\\heavy.ps1."""
import sys, os, threading, functools, http.server, socketserver
sys.stdout.reconfigure(encoding='utf-8')
from playwright.sync_api import sync_playwright
folder, port, mode, code, token = sys.argv[1], int(sys.argv[2]), sys.argv[3], sys.argv[4], sys.argv[5]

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

def visit(label, path, ua, touch_points=None, js=True):
    """open B+path; every request leaving the site is recorded and stopped; returns (first outside URL, the rest, final local URL)"""
    with sync_playwright() as p:
        b = p.chromium.launch(); ctx = b.new_context(user_agent=ua, java_script_enabled=js)
        if touch_points: ctx.add_init_script(f"Object.defineProperty(Navigator.prototype, 'maxTouchPoints', {{get: () => {touch_points}}})")
        out = []
        def route(r):
            if r.request.url.startswith(B): return r.continue_()
            out.append((r.request.resource_type, r.request.url)); r.abort()
        ctx.route("**/*", route)
        pg = ctx.new_page(); statuses = []
        pg.on("response", lambda resp: statuses.append((resp.status, resp.url[len(B):])) if resp.url.startswith(B) else None)
        try: pg.goto(B + path, wait_until="load", timeout=15000)
        except Exception: pass                      # the page left for a stopped outside address: expected
        pg.wait_for_timeout(1500)
        state = ctx.storage_state(); final = pg.url
        b.close()
    left = state["cookies"] + [o for o in state["origins"] if o.get("localStorage")]
    print(f"{label:<34} {path:<14} statuses {statuses[:3]}")
    print(f"{'':<34} sent to: {out[0][1] if out else final}")
    if out[1:]: print(f"{'':<34} other outside requests: {out[1:]}")
    if left: print(f"{'':<34} left behind: {left}")
    return (out[0] if out else None), out[1:], final, left

def expect(label, got, want_start, want_in=None):
    url = got[0][1] if got[0] else ''
    ok = (got[0] is None or got[0][0] == 'document') and url.startswith(want_start) and (want_in is None or want_in in url) and not got[1] and not got[3]
    if not ok: fails.append(label)
    print(f"{'':<34} {'PASS' if ok else 'FAIL'}")

g = f"/go/{code}/"
expect("iPhone", visit("iPhone", g, IPHONE), APP_STORE if store else WEB, None if store else WEB_PART)
expect("iPad, desktop mode", visit("iPad, desktop mode", g, IPAD_DESKTOP, touch_points=5), APP_STORE if store else WEB, None if store else WEB_PART)
expect("Android phone", visit("Android phone", g, ANDROID), PLAY_START if store else WEB,
       f"utm_campaign%3D{token}" if store else WEB_PART)
expect("computer", visit("computer", g, DESKTOP), WEB, WEB_PART)
expect("Mac without touch", visit("Mac without touch", g, IPAD_DESKTOP), WEB, WEB_PART)
expect("no slash, computer", visit("no slash, computer", g.rstrip('/'), DESKTOP), WEB, WEB_PART)
expect("upper case, computer", visit("upper case, computer", g.upper(), DESKTOP), WEB, WEB_PART)
expect("no script, computer", visit("no script, computer", g, DESKTOP, js=False), WEB, WEB_PART)
for label, path in (("unknown code", "/go/zzzz/"), ("unknown code, upper case", "/go/ZZZZ/"), ("bare /go/", "/go/"), ("/go, no slash", "/go")):
    first, rest, final, left = visit(label, path, IPHONE)
    ok = final == B + "/" and first is None and not left
    if not ok: fails.append(label)
    print(f"{'':<34} {'PASS' if ok else 'FAIL'} (home page, nothing left the site)")
print("RESULT:", "all pass" if not fails else "FAILED: " + ", ".join(fails))
srv.shutdown()
sys.exit(1 if fails else 0)
