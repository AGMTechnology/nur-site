# Nūr's website: the sources

## TL;DR

- This branch (`source`) holds what builds the website: https://getnurapp.com until the Switch day, https://sefyr.app from it (Nūr #507; `ORIGIN` in `site_build.py`). The `main` branch holds the built files that GitHub Pages serves; never edit `main` by hand.
- **The page** is one file, `demos/option-d/index.html`, plus its `assets/`. It runs as the demo (with `#/` addresses) and as the built site (real paths).
- **Build:** `python demos/blog_build.py`, then `python demos/docs_build.py`, then `python demos/site_build.py`. The result is written to `site/`, which is not kept here. The build reads the short links (`/go/<code>/`, Nūr #320) from the marketing dashboard's `links.py site`, and stops if it cannot.
- **Publish:** `powershell -File demos/publish_site.ps1 -Message "…"` mirrors `site/` into a clone of `main` and pushes it. Then `python demos/indexnow_ping.py` tells Bing what changed.
- Made in Nūr issue #257 (AGMTechnology/nur). The lane's build notes, with every decision and Ahmed's words, are in nur-docs once /lead has moved them.

## What is where

| Path | What |
|---|---|
| `demos/option-d/index.html` | The whole site: markup, styles, script. `ARTICLES` and `DOCS` are written into it by the two builders below. |
| `demos/option-d/assets/` | Pictures, the store badges, the app's sounds, the icon. |
| `blog/<id>.json` | The articles, FR and EN: slug, titles, description, excerpt, body (HTML), and two days: `published`, the day it went live, and `modified`, the day its words last changed (absent until they do). |
| `demos/blog_build.py` | Checks the articles (lengths, dashes, banned words, forbidden markup) and writes `ARTICLES` into the page. |
| `pages/about.json`, `pages/legal.json`, `pages/privacy-site.json` | À propos, the mentions légales, and the website's section of the privacy policy. |
| `pages/legal-src/` | The privacy policy and the terms (Markdown, FR and EN), the site's own copy. |
| `demos/docs_build.py` | Turns those into `DOCS` in the page. |
| `demos/site_build.py` | Builds `site/`: one HTML file per page and language, with its head (title, description, canonical, hreflang, Open Graph, JSON-LD). Also writes `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt`, `CNAME`, `404.html`, `.nojekyll` and the IndexNow key file, and serves fonts and libraries from `/assets/vendor/`. Settings at its top: `ORIGIN`, and `WORDS_CHANGED`, the day the home page's and the site pages' words last changed (their sitemap `<lastmod>`; move it in the commit that changes those words). Each article's `datePublished` and `dateModified` are its own `published` and `modified` days, from its `blog/<id>.json` (`modified` only when its words changed). Near its end, the short links: one page per code at `/go/<code>/` (it shows nothing and sends an iPhone to the App Store, an Android phone to Google Play, anything else to this site, each with the link's token; as it leaves it sends one tap, the link's code and the kind of phone, to our own Supabase and never waits for the answer, Nūr #541), and a first script in `404.html` that sends an unknown `/go/` address to the home page. `NUR_DASHBOARD` changes where the dashboard is; `NUR_GO_TABLE` names a ready JSON table instead (probes); `NUR_TAP_URL` sends the taps to another Supabase project than production (the read-back on the dev project). A site published without the table would break every short link, so the build stops first. A new short link, or a store switch turned on, reaches the site at the next build and publish. |
| `demos/vendor/`, `demos/vendor_fetch.py` | Amiri and Nunito (SIL OFL), gsap, ScrollTrigger, lenis, three, downloaded once so no request leaves the site before the cookie banner is answered. |
| `demos/switch_check.py`, `redirects/` | (#507) The one check for the move to sefyr.app: it writes `redirects/map.json` (every address the published site serves and every short link, on getnurapp.com and getnurapp.fr, to the same path on sefyr.app), checks each lands on a page of the build, applies `redirects/forwarding.json` (the old domains' forwarding rules) to each, and runs the name sweep on the build. `--live` asks the hosts themselves on the Switch day. |
| `demos/indexnow_ping.py` | The IndexNow ping (all pages, or the paths given). |
| `demos/en_guard.py` | Checks an English rewrite of an article against its copy taken before. |
| `demos/probes/` | Browser and crawler checks (Playwright), and `dates.py`, which builds a copy in a temporary folder and checks the dates a search engine reads (no browser). On Ahmed's machine they run through `tools\heavy\heavy.ps1`, one at a time. `golinks.py` checks the short links on a build, served the way GitHub Pages serves it, and that each page sends exactly one tap and is sent on when the tap is refused or never answered; with `GOLINKS_TAP=live` the taps go through to the project the build names. |

## Settings inside the page

- `STORE = { ios: '', android: '' }`: the store listings' addresses. While empty, the badges read « Bientôt disponible ».
- `GA_ID`: Google Analytics, loaded only after « Accepter » and only on the built site.

## Paths

`publish_site.ps1` reads the build from `site/` beside `demos/` (wherever the sources are checked out) and publishes through the clone at `C:\Users\ahmed\Desktop\nur-site`. Change the clone's path if it moves.
