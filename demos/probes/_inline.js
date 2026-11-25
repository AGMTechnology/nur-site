
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
/* ---------------- v73: English. French is the source, at #/; English lives under #/en (#/en/, #/en/blog, …). The FR | EN
   switch reloads the page in the other language: the run, the phone and the pages are built once, in one language.
   The static words are swapped from EN_TEXT before anything is measured; the script's own strings carry their English
   beside the French (tr). Lines from PLAYBOOK-MARKETING-WORDS are used as written; the app's English is used for its UI
   words, story titles and letter names; the rest is derived from the French */
// (v75) a built page (site_build.py) says data-static="1": real paths, the language from the path
const STATIC = document.documentElement.dataset.static === '1';
const LANG = (STATIC ? /^\/en(\/|$)/.test(location.pathname) : /^#\/en(\/|$)/.test(location.hash)) ? 'en' : 'fr', EN = LANG === 'en';
const tr = (fr, en) => (EN ? en : fr);
if (EN) {
  const EN_TEXT = { "Aller au contenu": "Skip to content", "Sunna": "Sunnah", "Répandre le salut": "Spread the salām", "Parcours": "Path", "Lecture": "Library", "Jardin": "Garden", "Ligue": "League", "Profil": "Profile", "À propos": "About", "Gérer les cookies": "Manage cookies", "Télécharger": "Download", "l’appli": "the app", "Télécharger l’appli": "Download the app", "Nūr t’apprend l’islam à partir du Coran : le lire, le mémoriser, écouter ses histoires et pratiquer les bonnes manières. Quelques minutes par jour.": "Nūr teaches you Islam through the Quran: read it, memorise it, listen to its stories, and put good manners into practice. A few minutes a day.", "Mentions légales": "Legal notice", "Confidentialité": "Privacy", "Conditions d’utilisation": "Terms of Service", "Fais défiler": "Scroll", "Quelle forme va ici ?": "Which shape goes here?", "Histoire": "Story", "À toi": "Your turn", "Nūr t’écoute": "Nūr is listening", "Commencer": "Start", "Faciliter les choses": "Make it easy", "ALIF BĀ · UNITÉ 2": "ALIF BĀ · UNIT 2", "Bā, Sīn, Noūn et Yā": "Bā, Sīn, Nūn and Yā", "Le blog": "The blog", "Lire le Coran, pas à pas.": "Read the Quran, step by step.", "Des articles pour lire, mémoriser et comprendre le Coran.": "Articles to help you read, memorise and understand the Quran.", "Derniers articles": "Latest articles", "Tous les articles": "All articles", "Apprendre à lire le Coran en partant de zéro : par où commencer": "Learning to read the Quran from zero: where to start", "8 min de lecture": "8 min read", "3 novembre 2026": "3 November 2026", "Par l’équipe Nūr": "By the Nūr team", "Tu n’as jamais lu une seule lettre arabe ? C’est le meilleur point de départ possible : tu n’as rien à désapprendre. Voici les quatre étapes, dans l’ordre où elles marchent.": "Never read a single Arabic letter? That is a good place to start: you have nothing to unlearn. Here are the four steps, in the order that works.", "Étape 1 : les lettres, une par une": "Step 1: the letters, one by one", "L’alphabet compte 28 lettres. Ne les apprends pas toutes d’un coup. Prends-en une, écoute son son, regarde sa forme, trace-la. Quand tu la reconnais sans hésiter, passe à la suivante. Certaines se ressemblent beaucoup :": "The alphabet has 28 letters. Do not learn them all at once. Take one, listen to its sound, look at its shape, trace it. When you recognise it without hesitating, move on to the next. Some look very alike:", "et": "and", "ne diffèrent que par leurs points. C’est normal de les confondre au début.": "differ only by their dots. Mixing them up at first is normal.", "Écoute la différence, de droite à gauche": "Hear the difference, from right to left", "Étape 2 : les voyelles": "Step 2: the vowels", "Une lettre seule ne se lit pas encore. Il lui faut une voyelle : la fatḥa (a), la kasra (i) ou la ḍamma (ou). Avec ces trois signes, tu lis tes premières syllabes : ba, bi, bou.": "A letter on its own cannot be read yet. It needs a vowel: the fatḥa (a), the kasra (i) or the ḍamma (u). With these three signs you read your first syllables: ba, bi, bu.", "Ba, bi, bou": "Ba, bi, bu", "bou": "bu", "Nūr suit exactement ces étapes.": "Nūr follows these exact steps.", "Les lettres, les voyelles, les mots, puis les versets, avec la vraie récitation.": "The letters, the vowels, the words, then the verses, with real recitation.", "Sur l’App Store et Google Play": "On the App Store and Google Play", "Étape 3 : les premiers mots": "Step 3: the first words", "Les lettres s’attachent entre elles et changent un peu de forme selon leur place. Commence par des mots courts, de deux ou trois lettres. Lis-les lentement, à voix haute.": "Letters join each other and change their shape a little with their place. Start with short words of two or three letters. Read them slowly, out loud.", "Étape 4 : un vrai verset": "Step 4: a real verse", "Choisis un verset que tu as souvent entendu, comme le premier d’al-Fātiḥa. Écoute-le récité, mot par mot, puis lis-le. Tu reconnaîtras des lettres, puis des mots entiers.": "Choose a verse you have often heard, like the first verse of al-Fātiḥa. Listen to it recited, word by word, then read it. You will recognise letters, then whole words.", "Mot par mot": "Word by word", "Le qāri": "The qāri", "Touche un mot pour l’entendre seul.": "Tap a word to hear it on its own.", "Quelques minutes chaque jour valent mieux qu’une heure de temps en temps.": "A few minutes every day are worth more than an hour now and then.", "Quelques minutes, chaque jour": "A few minutes, every day", "La régularité compte plus que la durée. Une courte séance par jour suffit pour avancer. Le jour où tu ouvres la page et que tu lis seul, tu sauras pourquoi tu as commencé.": "Regularity matters more than length. One short session a day is enough to move forward. The day you open the page and read it on your own, you will know why you started.", "À lire ensuite": "Read next", "Nūr · Moins de scroll. Plus de Coran.": "Nūr · Less scrolling. More Quran.", "Arrêter": "Stop", "Option D · démo": "Option D · demo", "Nūr t’apprend l’islam à partir du Coran : le lire, le mémoriser, écouter ses histoires et pratiquer les bonnes manières au quotidien.": "Nūr teaches you Islam through the Quran: read it, memorise it, listen to its stories, and put good manners into practice every day.", "Nūr, accueil": "Nūr, home", "Navigation principale": "Main navigation", "Langue": "Language", "Ouvrir le menu": "Open the menu", "Télécharger dans l’App Store": "Download on the App Store", "Disponible sur Google Play": "Get it on Google Play", "Liens légaux": "Legal links", "Écran réel de l’appli : le chemin, avec la lettre nūn. Touche la lettre pour l’entendre.": "A real app screen: the path, with the letter nūn. Tap the letter to hear it.", "Catégories": "Categories", "Fil d’Ariane": "Breadcrumb", "Un homme, vu de dos sur une colline, regarde des chemins qui serpentent entre des collines vertes.": "A man seen from behind on a hill looks at paths winding between green hills.", "Écouter trois lettres": "Listen to three letters", "Écouter bā’": "Listen to bā’", "Écouter tā’": "Listen to tā’", "Écouter thā’": "Listen to thā’", "Écouter trois syllabes": "Listen to three syllables", "Écouter ba": "Listen to ba", "Écouter bi": "Listen to bi", "Écouter bou": "Listen to bu", "L’appli Nūr": "The Nūr app", "Écran de l’appli : le chemin, avec la carte de la lettre nūn.": "App screen: the path, with the nūn letter card.", "Al-Fātiḥa, verset 1": "Al-Fātiḥa, verse 1", "verset 1": "verse 1", "Lecture en cours": "Now playing", "Masquer l’étiquette de démo": "Hide the demo label" };
  const EN_HTML = {"#h-home": "<span class=\"ln\"><span class=\"w\">Less</span> <span class=\"w\">scrolling.</span></span> <span class=\"ln\"><span class=\"w\">More</span> <span class=\"swash\"><span class=\"w\">Quran.</span></span></span>", ".crumbs ol": "<li><a href=\"#/blog\" data-link=\"blog\">Blog</a></li><li class=\"sep\" aria-hidden=\"true\">›</li><li><a href=\"#/blog\" data-link=\"blog\" data-cat=\"commencer\">Getting started</a></li>"};
  document.documentElement.lang = 'en';
  Object.entries(EN_HTML).forEach(([sel, h]) => { const el = document.querySelector(sel); if (el) el.innerHTML = h; });
  const fold = t => t.replace(/[\s\u00a0\u202f]+/g, ' ').trim();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: n => (n.parentElement && !n.parentElement.closest('script, style') ? 1 : 2) });
  for (let n; (n = walker.nextNode());) { const t = EN_TEXT[fold(n.nodeValue)]; if (t !== undefined) n.nodeValue = n.nodeValue.replace(/\S(?:[\s\S]*\S)?/, t); }
  $$('[aria-label], [alt], meta[name="description"]').forEach(el => ['aria-label', 'alt', 'content'].forEach(a => { const v = el.getAttribute(a); if (v && EN_TEXT[fold(v)] !== undefined) el.setAttribute(a, EN_TEXT[fold(v)]); }));
  // the stores' own English badges (Apple's US-UK artwork, Google's en_us), at the same 48 px height
  $$('img[src$="app-store-fr.svg"]').forEach(i => { i.src = 'assets/badges/app-store-en.svg'; i.width = 144; });
  $$('img[src$="google-play-fr.png"]').forEach(i => { i.src = 'assets/badges/google-play-en.png'; i.width = 161; });
}
const root = document.documentElement;
root.lang = LANG; root.classList.add('js');   // (v74: the page's language, not always French)
const mqReduce = matchMedia('(prefers-reduced-motion: reduce)');
let REDUCED = mqReduce.matches;
const mqDesk = matchMedia('(min-width: 1024px)');
const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
const G = window.gsap, ST = window.ScrollTrigger;
const HAS_G = !!(G && ST);
if (HAS_G) G.registerPlugin(ST);
document.addEventListener('touchstart', () => {}, { passive: true });
const hdrH = () => $('#hdr').getBoundingClientRect().height;
const clamp01 = v => Math.max(0, Math.min(1, v));
/* the app's own word timings (src/data/storyTimings.fr.json) */

/* ---------------- Input modality: a focus ring only for keyboard visitors ---------------- */
let KBD = false;
const setKbd = v => { if (KBD === v) return; KBD = v; root.toggleAttribute('data-kbd', v); };
addEventListener('keydown', e => { if (e.key === 'Tab' || e.key === 'Enter' || e.key === ' ' || e.key === 'Escape' || e.key.indexOf('Arrow') === 0) setKbd(true); }, true);
addEventListener('pointerdown', () => setKbd(false), true);
function quietFocus(el) {
  if (!el) return;
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
  try { el.focus({ preventScroll: true, focusVisible: KBD }); } catch (e) { el.focus({ preventScroll: true }); }
}

/* ---------------- Toast ---------------- */
let toastT = 0;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600); }

/* ---------------- Audio: tap to play, one at a time, always stoppable ---------------- */
const A = 'assets/audio/';
const DUR = { '001001': 5.13, '001002': 6.28, 'word-1-1-0': .73, 'word-1-1-1': .62, 'word-1-1-2': .70, 'word-1-1-3': .92,
  'word-1-2-0': .85, 'word-1-2-1': 1.04, 'word-1-2-2': .77, 'word-1-2-3': 1.31, 'word-108-1-0': .75,
  'letter-alif-name': 1.0, 'letter-alif-sound': .8,
  // (launch, D3) Bilal's two takes, re-voiced with #291 (21 November): the app's story-bilal-p3-b0 and -b1, measured
  'story-bilal-fr-p3-b0': 6.48, 'story-bilal-fr-p3-b1': 7.76 };
const SOUNDS = {
  alif: { label: tr('alif · le nom, puis le son', 'alif · the name, then the sound'), files: ['letter-alif-name', 'letter-alif-sound'] },
  nun: { label: 'nūn', files: ['letter-nun-name'] },
  inna: { label: tr('alif, puis innā', 'alif, then innā'), files: ['letter-alif-name', 'word-108-1-0'] },
  hamdu: { label: 'al-ḥamdu', files: ['word-1-2-0'] },
  q2: { label: tr('Le qāri', 'The qāri') + ' · al-Fātiḥa 1:2', files: ['001002'] },
  fatiha: { label: tr('Le qāri', 'The qāri') + ' · al-Fātiḥa 1:1–2', files: ['001001', '001002'] },
  'l-ba': { label: 'bā’', files: ['letter-ba-name'] },
  'l-ta': { label: 'tā’', files: ['letter-ta-name'] },
  'l-tha': { label: 'thā’', files: ['letter-tha-name'] },
  's-ba': { label: 'ba', files: ['letter-ba-sound'] },
  's-bi': { label: 'bi', files: ['syllable-ba-kasra'] },
  's-bu': { label: tr('bou', 'bu'), files: ['syllable-ba-damma'] },
};
const Player = (() => {
  const el = new Audio(); el.preload = 'auto';
  let list = [], idx = 0, owner = null, hooks = {}, raf = 0, token = 0;
  const box = $('#player'), label = $('#player-label'), bar = $('#player-bar');
  const mark = (o, on) => { if (o) o.classList.toggle('is-playing', on); };
  const total = () => list.reduce((s, f) => s + (DUR[f] || .8), 0);
  function tick() {
    let p;
    const d = el.duration;
    if (list.length === 1 && d && isFinite(d)) p = (el.currentTime || 0) / d;
    else { let done = 0; for (let i = 0; i < idx; i++) done += DUR[list[i]] || .8; p = (done + (el.currentTime || 0)) / total(); }
    bar.style.transform = `scaleX(${Math.min(1, p)})`;
    if (hooks.onTime) hooks.onTime(el.currentTime * 1000, idx);
    raf = requestAnimationFrame(tick);
  }
  function at(i, t) {
    if (t !== token) return;
    idx = i;
    if (i >= list.length) { finish(true); return; }
    el.src = A + list[i] + '.mp3';
    if (hooks.onItem) hooks.onItem(i);
    const pr = el.play(); if (pr && pr.catch) pr.catch(() => { if (t === token) finish(false); });
  }
  el.addEventListener('ended', () => at(idx + 1, token));
  el.addEventListener('error', () => at(idx + 1, token));
  function play(files, opts = {}) {
    stop();
    token++; list = files; hooks = opts; owner = opts.owner || null; mark(owner, true);
    label.textContent = 'En lecture : ' + (opts.label || '');
    box.hidden = false; document.body.classList.add('playing');
    requestAnimationFrame(() => box.classList.add('on'));
    bar.style.transform = 'scaleX(0)';
    at(0, token);
    cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function finish(natural) {
    cancelAnimationFrame(raf); el.pause();
    mark(owner, false);
    const h = hooks; hooks = {}; owner = null; token++;
    box.classList.remove('on'); document.body.classList.remove('playing');
    setTimeout(() => { if (!box.classList.contains('on')) box.hidden = true; }, 400);
    if (h.onEnd) h.onEnd(natural);
  }
  function stop() { if (owner || !el.paused) finish(false); }
  $('#player-stop').addEventListener('click', stop);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && owner && !menuOpen) stop(); });
  return { play, stop, owns: o => !!owner && owner === o, busy: () => !!owner };
})();
function sound(key, ownerEl) {
  if (Player.owns(ownerEl)) { Player.stop(); return; }
  const s = SOUNDS[key]; if (!s) return;
  Player.play(s.files, { label: s.label, owner: ownerEl });
}
document.addEventListener('click', e => { const b = e.target.closest('[data-sound]'); if (b) sound(b.dataset.sound, b); });

/* ---------------- Router: the emerald circle between places, a page turn into an article ---------------- */
const PAGES = { home: $('[data-page="home"]'), blog: $('[data-page="blog"]'), article: $('[data-page="article"]'), doc: $('[data-page="doc"]') };
const PFX = STATIC ? (EN ? '/en' : '') : (EN ? '#/en' : '#');
const HASH = STATIC ? { home: PFX + '/', blog: PFX + '/blog/', article: PFX + '/blog/' }   // (v75: real paths)
  : { home: PFX + '/', blog: PFX + '/blog', article: PFX + '/blog' };   // (v74: an article's own hash is hashFor)
const TITLES = EN ? { home: 'Read the Quran and Memorise Surahs with Nūr', blog: 'The blog · Nūr', article: 'Where to start · Nūr', doc: 'Nūr' }
  : { home: 'Lire le Coran et mémoriser les sourates avec Nūr', blog: 'Le blog · Nūr', article: 'Par où commencer · Nūr', doc: 'Nūr' };
const VEIL = EN ? { home: 'Nūr', blog: 'The blog', article: 'Where to start' } : { home: 'Nūr', blog: 'Le blog', article: 'Par où commencer' };
const H1 = { home: '#h-home', blog: '#h-blog', article: '#h-article', doc: '#h-doc' };
// (v80) the site's own pages (DOCS, by docs_build.py): by id, by slug in this language, and the address of one in either
const escH = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const docById = id => DOCS.find(d => d.id === id), docBySlug = sl => DOCS.find(d => d[LANG].slug === sl);
function docHref(id, lang = LANG) { const d = docById(id); if (!d) return '#'; return (STATIC ? (lang === 'en' ? '/en' : '') : (lang === 'en' ? '#/en' : '#')) + '/' + d[lang].slug + (STATIC ? '/' : ''); }
let curDoc = null;
let route = null, busy = false, ignoreHash = false, menuOpen = false;
const enter = {};
function parse(h) {
  if (STATIC) {   // (v75) a real path: /blog/, /blog/<slug>/, the same under /en; anything else is home
    const q = (h || '/').replace(/^\/en(?=\/|$)/, '') || '/', sm = /^\/blog\/([^/?#]+)\/?$/.exec(q);
    if (sm) return { r: 'article', slug: decodeURIComponent(sm[1]) };
    if (/^\/blog\/?$/.test(q)) return { r: 'blog' };
    const dm = /^\/([a-z-]+)\/?$/.exec(q); if (dm && docBySlug(dm[1])) return { r: 'doc', slug: dm[1] };   // (v80)
    const gm = /^#([a-z][a-z0-9-]*)$/.exec(location.hash);
    return gm && document.getElementById(gm[1]) ? { r: 'home', go: gm[1] } : { r: 'home' };
  }
  h = (h || '').replace(/^#\/en(?=\/|$)/, '#'); if (h === '#') h = '#/';   // (v73: the same pages under #/en)
  const am = /^#\/blog\/([^/?#]+)/.exec(h);   // (v74) an article, by its slug
  if (am) return { r: 'article', slug: decodeURIComponent(am[1]) };
  if (h.indexOf('#/blog') === 0 || h === '#blog') return { r: 'blog' };
  const dh = /^#\/([a-z-]+)$/.exec(h); if (dh && docBySlug(dh[1])) return { r: 'doc', slug: dh[1] };   // (v80) the site's own pages
  const m = /^#([a-z][a-z0-9-]*)$/.exec(h);
  if (m && document.getElementById(m[1]) && PAGES.home.contains(document.getElementById(m[1]))) return { r: 'home', go: m[1] };
  return { r: 'home' };
}
const hashFor = (r, slug) => (r === 'article' && slug ? PFX + '/blog/' + slug + (STATIC ? '/' : '') : r === 'doc' && slug ? PFX + '/' + slug + (STATIC ? '/' : '') : HASH[r]);
function setHash(r, slug) {
  const h = hashFor(r, slug);
  if (STATIC) { if (location.pathname !== h) history.pushState({ r, slug }, '', h); return; }   // (v75)
  try { if (location.hash !== h) { ignoreHash = true; location.hash = h; } } catch (e) { ignoreHash = false; }
}
function swap(r, opts) {
  Object.keys(PAGES).forEach(k => { PAGES[k].hidden = k !== r; });
  route = r; document.body.dataset.route = r; document.title = TITLES[r];
  if (enter[r]) enter[r](opts || {});   // (v74: before the title, which an article sets for itself)
  setMeta(r);
  const nb = $('#nav-blog'); if (r === 'blog' || r === 'article') nb.setAttribute('aria-current', 'page'); else nb.removeAttribute('aria-current');
  Player.stop();
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true }); else window.scrollTo(0, 0);
  if (HAS_G) ST.refresh();
}
function riseIn(r) {
  if (REDUCED) return;
  $$('[data-rise]', PAGES[r]).forEach((el, i) => el.animate([{ transform: 'translateY(64px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 820, delay: 60 + i * 70, easing: 'cubic-bezier(.2,0,0,1)', fill: 'backwards' }));
}
async function navigate(r, opts = {}) {
  if (busy) return;
  if (!opts.force && !otherPage({ r, slug: opts.slug || (r === 'article' ? curSlug : r === 'doc' ? curDoc : undefined) })) { if (opts.go) goTo(opts.go); return; }
  busy = true; closeMenu(false);
  if (!opts.fromHash) setHash(r, opts.slug);
  const from = route, M = $('#main');
  const finishNav = () => { busy = false; if (opts.go) goTo(opts.go, true); else quietFocus($(H1[r])); };
  if (!from || REDUCED || !M.animate) {
    if (from && M.animate) await M.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, fill: 'forwards' }).finished.catch(() => {});
    swap(r, opts);
    if (from && M.animate) { M.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160 }); M.getAnimations().forEach(a => { if (a.playState === 'finished') a.cancel(); }); }
    finishNav(); return;
  }
  const turn = from === 'blog' && r === 'article' ? 'fwd' : from === 'article' && r === 'blog' ? 'back' : '';
  if (turn) {
    if (document.startViewTransition) {
      root.dataset.turn = turn;
      try { const vt = document.startViewTransition(() => swap(r, opts)); await vt.finished; } catch (e) { if (route !== r) swap(r, opts); }
      delete root.dataset.turn;
    } else {
      M.style.transformOrigin = '0 50%';
      await M.animate([{ transform: 'none', opacity: 1 }, { transform: `perspective(2400px) rotateY(${turn === 'fwd' ? -70 : 70}deg)`, opacity: 0 }], { duration: 420, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' }).finished.catch(() => {});
      swap(r, opts);
      const a = M.animate([{ transform: 'translateY(24px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 460, easing: 'cubic-bezier(.2,0,0,1)' });
      M.getAnimations().forEach(x => { if (x !== a) x.cancel(); });
      a.finished.then(() => { M.style.transformOrigin = ''; }, () => {});
    }
    finishNav(); return;
  }
  const v = $('#veil'), lab = $('#veil-label');
  const x = opts.x != null ? opts.x : innerWidth / 2, y = opts.y != null ? opts.y : innerHeight / 2;
  lab.innerHTML = r === 'home' ? '<img class="logo-icon" src="assets/nur-icon.webp" width="56" height="56" alt="">Nūr' : r === 'article' ? veilFor(opts.slug) : r === 'doc' ? (docBySlug(opts.slug) ? escH(docBySlug(opts.slug)[LANG].title) : '') : VEIL[r];
  v.hidden = false;
  const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 8;
  const a1 = v.animate([{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${R}px at ${x}px ${y}px)` }], { duration: 640, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' });
  lab.animate([{ transform: 'translateY(28px) scale(.96)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 520, delay: 260, easing: 'cubic-bezier(.2,0,0,1)', fill: 'both' });
  await a1.finished.catch(() => {});
  swap(r, opts);
  await new Promise(res => setTimeout(res, 140));
  const a2 = v.animate([{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 100% 0)' }], { duration: 620, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' });
  a1.cancel();
  riseIn(r);
  await a2.finished.catch(() => {});
  v.hidden = true; a2.cancel(); lab.getAnimations().forEach(a => a.cancel());
  finishNav();
}
// (v82) whether a parsed address is another page than the one shown
const otherPage = p => p.r !== route || (p.r === 'article' && p.slug !== curSlug) || (p.r === 'doc' && p.slug !== curDoc);
// (v75) a built page: the back and forward buttons walk the real paths
window.addEventListener('popstate', () => {
  if (!STATIC) return;
  const p = parse(location.pathname);
  if (otherPage(p)) navigate(p.r, { fromHash: true, slug: p.slug });
});
window.addEventListener('hashchange', () => {
  if (STATIC) return;
  if (ignoreHash) { ignoreHash = false; return; }
  const p = parse(location.hash);
  if (otherPage(p)) navigate(p.r, { fromHash: true, go: p.go, slug: p.slug });
  else if (p.go) goTo(p.go);
});
document.addEventListener('click', e => {
  // (v74) a link inside an article to another one, written by id
  const ia = e.target.closest('[data-art]');
  if (ia) { e.preventDefault(); const A = artById(ia.dataset.art); if (A) navigate('article', { slug: A[LANG].slug }); return; }
  // (v80) a link to one of the site's own pages; in the other language it is that language's own address
  const dl = e.target.closest('[data-doc]');
  if (dl) {
    const D = docById(dl.dataset.doc), lg = dl.dataset.docLang || LANG; if (!D) return;
    e.preventDefault();
    if (lg !== LANG) { if (STATIC) location.href = docHref(D.id, lg); else { location.hash = docHref(D.id, lg); location.reload(); } return; }
    const rect = dl.getBoundingClientRect();
    navigate('doc', { x: e.clientX || rect.left + rect.width / 2, y: e.clientY || rect.top + rect.height / 2, slug: D[LANG].slug });
    return;
  }
  const cs = e.target.closest('[data-consent]');
  if (cs) { e.preventDefault(); const inMenu = !!cs.closest('#menu'); closeMenu(false); if (inMenu) menuBtn.focus(); Consent.open(true); return; }   // (v82) from the menu, the focus comes back to its button
  const a = e.target.closest('[data-link]');
  if (a) {
    e.preventDefault();
    const r = a.dataset.link;
    if (a.classList.contains('card')) { a.classList.add('pressed'); setTimeout(() => a.classList.remove('pressed'), 160); }
    const rect = a.getBoundingClientRect();
    const x = e.clientX || rect.left + rect.width / 2, y = e.clientY || rect.top + rect.height / 2;
    navigate(r, { x, y, cat: a.dataset.cat, slug: a.dataset.slug });
    return;
  }
  const g = e.target.closest('[data-go]');
  if (g) {
    e.preventDefault();
    const id = g.dataset.go;
    if (route !== 'home') { const rect = g.getBoundingClientRect(); navigate('home', { x: e.clientX || rect.left + rect.width / 2, y: e.clientY || rect.top + rect.height / 2, go: id }); }
    else { closeMenu(false); goTo(id); }
    return;
  }
});
function goTo(id, instant) {
  const el = document.getElementById(id); if (!el) return;
  /* (v68) the header's « Télécharger »: in the run, the loop's light lands on the hero (toFinal); on the page, the page
     glides back to its top, where the hero's badges are the download */
  if (id === 'telecharger') {
    if (Press.toFinal()) return;
    if (lenis && !instant) lenis.scrollTo(0, { duration: 1.4, easing: t => 1 - Math.pow(1 - t, 4) });
    else window.scrollTo({ top: 0, behavior: (REDUCED || instant) ? 'auto' : 'smooth' });
    return;
  }
  if (Press.active()) Press.reset();   // a link while the emerald scene is up closes it first (v33)
  const glide = () => {
    const y = el.getBoundingClientRect().top + scrollY - hdrH() - 16;
    if (lenis && !instant) lenis.scrollTo(y, { duration: 1.4, easing: t => 1 - Math.pow(1 - t, 4) });
    else window.scrollTo({ top: y, behavior: (REDUCED || instant) ? 'auto' : 'smooth' });
  };
  glide();
  // right after the gate opens the page is still settling, and a late ScrollTrigger refresh puts the scroll back
  // where it was, stopping a smooth scroll midway (seen on phones from the page's end, v33): if one lands, go again
  // (a frame later: ScrollTrigger restores the scroll once more right after its refresh event)
  if (HAS_G) { const again = () => { ST.removeEventListener('refresh', again); requestAnimationFrame(() => requestAnimationFrame(glide)); }; ST.addEventListener('refresh', again); setTimeout(() => ST.removeEventListener('refresh', again), 1500); }
  const h = el.matches('h1, h2, h3') ? el : el.querySelector('h2, h3');
  if (h) setTimeout(() => quietFocus(h), instant ? 0 : 900);
}
$('#skip').addEventListener('click', e => { e.preventDefault(); const h = $(H1[route]); if (h) { quietFocus(h); h.scrollIntoView({ block: 'center' }); } });

/* ---------------- Header, language, menu, demo tag ---------------- */
const hdr = $('#hdr');
let lastY = 0;
window.addEventListener('scroll', () => { const y = scrollY; if ((y > 8) !== (lastY > 8)) hdr.classList.toggle('scrolled', y > 8); lastY = y; }, { passive: true });
// (v73) the other language: the same page under the other prefix, then a reload (v82: one function, for the header's and
// the footer's FR | EN and the menu's row)
function switchLang(lang) {
    if (lang === LANG) return;
    const b = { dataset: { lang } };
    const A = route === 'article' && curSlug ? artBySlug(curSlug) : null, D = route === 'doc' && curDoc ? docBySlug(curDoc) : null;
    if (STATIC) {   // (v75) the other language's own address
      const to = (b.dataset.lang === 'en' ? '/en' : '') + (A ? '/blog/' + A[b.dataset.lang].slug + '/' : D ? '/' + D[b.dataset.lang].slug + '/' : route === 'blog' ? '/blog/' : '/');
      location.href = to; return;
    }
    const rest = (A ? '/blog/' + A[b.dataset.lang].slug : D ? '/' + D[b.dataset.lang].slug : (HASH[route || 'home'] || '#/').replace(/^#(\/en)?/, ''));
    location.hash = (b.dataset.lang === 'en' ? '#/en' : '#') + (rest || '/'); location.reload();
}
$$('[data-lang]').forEach(b => { b.setAttribute('aria-pressed', String(b.dataset.lang === LANG)); b.addEventListener('click', () => switchLang(b.dataset.lang)); });
const menu = $('#menu'), menuBtn = $('#menu-btn');
function openMenu() {
  menuOpen = true; menu.hidden = false; menuBtn.setAttribute('aria-expanded', 'true'); menuBtn.setAttribute('aria-label', tr('Fermer le menu', 'Close the menu'));
  $('#main').inert = true; $('.foot').inert = true;
  root.style.overflow = 'hidden'; if (lenis) lenis.stop();
  if (!REDUCED) {
    menu.animate([{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 420, easing: 'cubic-bezier(.2,0,0,1)' });
    $$('li, .menu-legal', menu).forEach((el, i) => el.animate([{ transform: 'translateY(-16px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 380, delay: 60 + i * 45, easing: 'cubic-bezier(.2,0,0,1)', fill: 'backwards' }));
  }
  setTimeout(() => { const f = $('a, button', menu); if (f) f.focus({ preventScroll: true }); }, 30);
}
function closeMenu(focusBack = true) {
  if (!menuOpen) return;
  menuOpen = false; menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.setAttribute('aria-label', tr('Ouvrir le menu', 'Open the menu'));
  $('#main').inert = false; $('.foot').inert = false;
  root.style.overflow = ''; if (lenis) lenis.start();
  const done = () => { menu.hidden = true; };
  if (REDUCED) done(); else menu.animate([{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 100% 0)' }], { duration: 260, easing: 'cubic-bezier(.3,0,1,1)' }).finished.then(done, done);
  if (focusBack) menuBtn.focus();
}
menuBtn.addEventListener('click', () => menuOpen ? closeMenu() : openMenu());
// (v81) the menu's language row: the other language, named in itself; it switches as the footer's FR | EN does
{ const ml = $('#menu-lang'), other = EN ? 'fr' : 'en';
  if (ml) { const t = ml.querySelector('span'); t.textContent = EN ? 'Français' : 'English'; t.lang = other;
    ml.addEventListener('click', () => switchLang(other)); } }
document.addEventListener('keydown', e => {
  if (!menuOpen) return;
  if (e.key === 'Escape') { e.preventDefault(); closeMenu(); return; }
  if (e.key === 'Tab') {
    const f = [menuBtn].concat($$('a, button', menu));
    const i = f.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
  }
});
mqDesk.addEventListener('change', e => { if (e.matches) closeMenu(false); });


/* ---------------- Smooth scroll (desktop, fine pointer only) ---------------- */
let lenis = null;
if (!REDUCED && window.Lenis && FINE) {
  try {
    lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1, smoothWheel: true });
    if (HAS_G) { lenis.on('scroll', ST.update); G.ticker.add(t => lenis.raf(t * 1000)); G.ticker.lagSmoothing(0); }
    else { const r = t => { lenis.raf(t); requestAnimationFrame(r); }; requestAnimationFrame(r); }
  } catch (e) { lenis = null; }
}

/* (v69) the old page below the gate is gone, and the path that ran through it. A resize, the fonts or the load still
   re-measure the scroll's triggers; the node still pops when it lands */
const land = $('#land');
const NS = 'http://www.w3.org/2000/svg';
function popNode(el) { el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
$$('.node').forEach(n => n.addEventListener('animationend', e => { if (e.animationName === 'nodePop') n.classList.remove('pop'); }));
let rebuildT = 0;
const rebuild = () => { clearTimeout(rebuildT); rebuildT = setTimeout(() => { if (HAS_G) ST.refresh(); }, 120); };
new ResizeObserver(rebuild).observe(land);
window.addEventListener('resize', rebuild);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(rebuild);
window.addEventListener('load', rebuild);
mqReduce.addEventListener('change', e => { REDUCED = e.matches; });

/* =================================================================
   THE PHONE: real captures, pushed like the app's own navigation
   ================================================================= */
/* the hero phone's two screens: the path, and nūn's card when its node is tapped */
const HOT = {
  'path-0': [{ x: 34, y: 54, w: 24, h: 13, sound: 'nun', label: tr('Écouter nūn et ouvrir sa carte', 'Hear nūn and open its card'), main: true, round: true, go: 'path-card' }],
  'path-card': [{ x: 34, y: 56, w: 24, h: 13, sound: 'nun', label: tr('Écouter nūn', 'Hear nūn'), main: true, round: true }, { x: 78, y: 72, w: 18, h: 9, sound: 'nun', label: tr('Écouter nūn', 'Hear nūn') }],
};
class Phone {
  constructor(scr, keys) {
    this.scr = scr; this.imgs = {}; this.cur = null; this.timers = [];
    keys.forEach((k, i) => {
      const img = new Image(); img.src = `assets/img/scr-${k}.webp`; img.alt = ''; img.width = 600; img.height = 1300; img.decoding = 'async';
      if (i > 0) img.loading = 'lazy';
      img.className = 'scr'; img.dataset.k = k; this.scr.insertBefore(img, this.scr.firstChild); this.imgs[k] = img;
    });
    this.hots = document.createElement('div'); this.hots.className = 'hots'; this.scr.appendChild(this.hots);
  }
  clear() { this.timers.forEach(clearTimeout); this.timers = []; }
  later(ms, fn) { this.timers.push(setTimeout(fn, ms)); }
  show(k, dir = 1, mode) {
    if (k === this.cur || !this.imgs[k]) return;
    const inc = this.imgs[k], out = this.cur && this.imgs[this.cur];
    this.cur = k; this.renderHots(k);
    inc.loading = 'eager';
    inc.classList.add('on'); inc.style.zIndex = 2; if (out) out.style.zIndex = 1;
    if (!out || !inc.animate) { if (out) out.classList.remove('on'); return; }
    out.getAnimations().forEach(a => a.cancel()); inc.getAnimations().forEach(a => a.cancel());
    if (REDUCED) { out.classList.remove('on'); return; }
    const drop = () => { if (this.cur !== out.dataset.k) out.classList.remove('on'); };
    if (mode === 'fade') { inc.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' }).finished.then(drop, () => {}); return; }
    const e = 'cubic-bezier(.2,0,0,1)';
    inc.animate([{ transform: `translateX(${dir * 100}%)` }, { transform: 'translateX(0)' }], { duration: 560, easing: e });
    out.animate([{ transform: 'translateX(0)', filter: 'brightness(1)' }, { transform: `translateX(${dir * -30}%)`, filter: 'brightness(.82)' }], { duration: 560, easing: e }).finished.then(drop, () => {});
  }
  renderHots(k) {
    this.hots.textContent = '';
    (HOT[k] || []).forEach(h => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'hot';
      b.style.cssText = `left:${h.x}%;top:${h.y}%;width:${h.w}%;height:${h.h}%;${h.round ? 'border-radius:50%;' : ''}`;
      b.setAttribute('aria-label', h.label);
      if (h.sound) b.dataset.sound = h.sound;
      if (h.pick) b.addEventListener('click', () => { this.tap(h); this.show('q-find-ok', 0, 'fade'); });
      if (h.go) b.addEventListener('click', () => { this.tap(h); setTimeout(() => this.show(h.go, 0, 'fade'), 160); });
      if (h.main) b.dataset.main = '1';
      this.hots.appendChild(b);
    });
  }
  tap(h) {
    if (REDUCED) return;
    const t = document.createElement('span'); t.className = 'tapfx';
    t.style.left = (h.x + h.w / 2) + '%'; t.style.top = (h.y + h.h / 2) + '%';
    this.scr.appendChild(t); setTimeout(() => t.remove(), 800);
  }
}
const stagePhone = new Phone($('#stage-screen'), Object.keys(HOT));
stagePhone.show('path-0', 1);
const dock = $('#phone-dock');

/* ---------------- Verses: the qāri's timings light each word in gold (the article's verse) ---------------- */
let vTok = 0;
function bindVerse(o) {
  const W = o.verses.map(v => $$('.w', v));
  const flat = [].concat(...W);
  const means = o.meanings || [];
  const clear = () => { flat.forEach(w => w.classList.remove('on', 'read')); means.forEach(m => m.classList.remove('on')); };
  const later = t => setTimeout(() => { if (t === vTok) clear(); }, 600);
  if (o.qari) o.qari.addEventListener('click', () => {
    if (Player.owns(o.qari)) { Player.stop(); return; }
    clear(); const t = ++vTok;
    Player.play(['001001', '001002'].slice(0, W.length), { owner: o.qari, label: `${tr('Le qāri', 'The qāri')} · al-Fātiḥa 1:1${W.length > 1 ? '–2' : ''}`,
      onTime: (ms, i) => {
        means.forEach((m, k) => m.classList.toggle('on', k === i));
        (W[i] || []).forEach(w => { const [a, b] = w.dataset.t.split(',').map(Number); w.classList.toggle('on', ms >= a && ms <= b + 60); w.classList.toggle('read', ms > b + 60); });
        for (let k = 0; k < i; k++) W[k].forEach(w => { w.classList.remove('on'); w.classList.add('read'); });
      },
      onEnd: () => later(t) });
  });
  if (o.words) o.words.addEventListener('click', () => {
    if (Player.owns(o.words)) { Player.stop(); return; }
    clear(); const t = ++vTok;
    Player.play(flat.map(w => w.dataset.src), { owner: o.words, label: tr('Mot par mot · al-Fātiḥa', 'Word by word · al-Fātiḥa'),
      onItem: i => { flat.forEach((w, k) => { w.classList.toggle('on', k === i); w.classList.toggle('read', k < i); }); const vi = i < W[0].length ? 0 : 1; means.forEach((m, k) => m.classList.toggle('on', k === vi)); },
      onEnd: () => later(t) });
  });
  flat.forEach(w => w.addEventListener('click', () => {
    if (Player.owns(w)) { Player.stop(); return; }
    clear(); ++vTok;
    Player.play([w.dataset.src], { owner: w, label: tr('Un mot · al-Fātiḥa', 'One word · al-Fātiḥa'), onItem: () => w.classList.add('on'), onEnd: () => w.classList.remove('on') });
  }));
}

/* ---------------- Motion: the opening, the phone ---------------- */
function intro() {
  if (REDUCED || !HAS_G) return;
  const words = $$('.hero-title .w');
  const tl = G.timeline({ defaults: { ease: 'expo.out' } });
  tl.from(words, { yPercent: 70, opacity: 0, duration: 1, stagger: .028 }, .05)
    .fromTo('.hero-title .swash', { '--sw': '100%' }, { '--sw': '0%', duration: .7, ease: 'power2.inOut' }, .85)
    .from(['.hero-copy .lead', '.hero-copy .stores'], { y: 22, opacity: 0, duration: .8, stagger: .08 }, .45)
    .from(['.hero-foot', '.scroll-hint'], { opacity: 0, duration: .8, clearProps: 'opacity' }, 1.1)
    .from('#phone-body', { y: 90, rotationX: 38, opacity: 0, duration: 1.15 }, .3)
    .from('.orb-i', { scale: .35, y: 40, opacity: 0, duration: 1.1, stagger: .09, ease: 'back.out(1.5)' }, .6);
}
/* « Départ » lives under the fold now: the alif drops onto the path when it scrolls into view */
let arrived = false;
function startArrival() {
  if (arrived) return;
  if (REDUCED || !HAS_G) { arrived = true; showStartBadge(true); return; }
  if ($('#journey').classList.contains('zooms')) { arrived = true; return; }   // the push into the phone hands the node over (handoff; every size since v79)
}

/* ---------------- The orbit: six small cards circle the phone ----------------
   One ring, seen from slightly above: the back of it rides high, so a card passing behind the
   phone still shows its top; the front passes low, over the phone's lower third. Depth is perspective
   (translateZ) plus two layers, one under the phone and one over it; a card never cuts through the phone. It turns once in 42 s, the page's scroll nudges it,
   and a pointer over it holds it still. Reduced motion: still. No pause button (Ahmed, 2026-11-04:
   « remove the pause button for the floating cards »; WCAG 2.2.2 recorded as a finding). */
const Orbit = (() => {
  const anchor = $('#orbit-anchor'), ring = $('#orbit'), ringFront = $('#orbit-front');
  if (!anchor || !ring || !ringFront) return { start() {}, setFade() {}, layout() {} };
  // each card keeps its place on the ring however often it changes layer
  $$('.orb', ring).forEach((c, k) => { c.dataset.k = k; });
  let cards = [], R = { x: 200, z: 160, yb: 260, yf: 170 }, theta = -Math.PI / 2 + Math.PI / 6, fade = 1, spread = 0;
  let hover = false, inView = true, raf = 0, last = 0, lastScroll = scrollY;
  function layout() {
    cards = $$('.orb', anchor).filter(c => getComputedStyle(c).display !== 'none').sort((a, b) => a.dataset.k - b.dataset.k);
    const body = $('#phone-body'), stage = $('#stage');
    const pw = body.offsetWidth || 220, H = body.offsetHeight || pw * 2.09;
    // v50, Ahmed: « When I scroll back to the beginning the cards floating around the phone are now orbiting too close
    // to the phone ». The phone is measured where it sits in its column, without the push into it: a re-measure
    // while the phone was zoomed in (a resize at the node: the window, a side panel) read the zoomed phone, and the
    // orbit was drawn in to its tightest (208 px out from the phone's middle became 170)
    const t0 = anchor.style.transform; anchor.style.transform = 'none';
    const sr = stage.getBoundingClientRect(), ar = anchor.getBoundingClientRect();
    anchor.style.transform = t0;
    const cx = ar.left + ar.width / 2, desk = mqDesk.matches;
    const cardW = Math.max(0, ...cards.map(c => c.offsetWidth));
    const room = Math.min(cx - sr.left, sr.right - cx) + (desk ? 32 : 0) - cardW / 2 - 6;
    R.x = Math.max(pw * .6, Math.min(pw * .98, room));
    R.z = R.x * .8; R.yb = H * .52; R.yf = H * .38;
    render(performance.now());
  }
  function render(now) {
    const N = cards.length; if (!N) return;
    const rx = R.x * (1 + spread * .7), f2 = fade * fade;
    cards.forEach((c, i) => {
      // still (reduced motion): spread over the sides and the front only, so no card waits behind the phone
      const a = REDUCED ? (-20 + i * 220 / Math.max(1, N - 1)) * Math.PI / 180 : theta + i * Math.PI * 2 / N;
      const s = Math.sin(a), co = Math.cos(a);
      const bob = REDUCED ? 0 : Math.sin(now * .0011 + i * 1.7) * 5;
      const x = rx * co, z = R.z * s, y = (s > 0 ? R.yf : R.yb) * s + bob - spread * 140;
      const back = (1 - s) / 2;
      c.style.transform = `translate(-50%,-50%) translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${z.toFixed(1)}px) rotateY(${(-co * 14).toFixed(2)}deg) rotateZ(var(--rz,0deg))`;
      c.style.opacity = (f2 * (1 - back * .1)).toFixed(3);
      c.style.filter = back > .55 ? `brightness(${(1 - (back - .55) * .22).toFixed(3)})` : '';
      // the near half of the ring is drawn over the phone, the far half under it
      const layer = s >= 0 ? ringFront : ring;
      if (c.parentNode !== layer) layer.appendChild(c);
    });
    ring.style.visibility = ringFront.style.visibility = f2 <= .02 ? 'hidden' : '';
  }
  function tick(now) {
    raf = 0;
    const dt = Math.min(64, now - (last || now)); last = now;
    if (!hover) theta += dt * (Math.PI * 2 / 42000);
    render(now); loop();
  }
  function loop() { if (!raf && !REDUCED && inView && fade * fade > .02 && route === 'home') raf = requestAnimationFrame(tick); }
  function stop() { if (raf) cancelAnimationFrame(raf); raf = 0; last = 0; }
  addEventListener('scroll', () => {
    const d = scrollY - lastScroll; lastScroll = scrollY;
    if (!REDUCED && route === 'home') { theta +=Math.max(-.08, Math.min(.08, d * .0016)); if (!raf) render(performance.now()); }
  }, { passive: true });
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { inView = es[0].isIntersecting; inView ? loop() : stop(); }).observe(anchor);
  if (FINE) { anchor.addEventListener('pointerenter', () => { hover = true; }); anchor.addEventListener('pointerleave', () => { hover = false; }); }
  let rt = 0; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(layout, 120); });
  return { layout, start() { layout(); loop(); }, setFade(f, s) { fade = f; spread = s; render(performance.now()); loop(); } };
})();
/* ---------------- Entering the phone (desktop) ----------------
   An Apple-ad push. As the page scrolls, the phone glides to the middle of the screen while it turns a full 360; while
   its back faces us, its screen swaps the app capture for the page itself (the canvas and the path's first node). As it
   turns back, the camera pushes into the screen, about that node, until the screen covers the whole viewport: we are
   inside the phone, and the inside is the page. The node is drawn at 1/S of its page size where the page's node will
   be, so at the landing the page simply takes over; nothing fades, nothing jumps.
   Geometry (cached per ScrollTrigger refresh): S makes the screen 8 % wider than the viewport; the replica's centre
   inside the anchor's own box is summed from layout offsets (transforms don't count); the anchor scales about that
   point and travels by (tx, ty) to put it on the page's node. The push runs from s0 (the hero's words have left the
   phone's band) to s1 (the first node at 45 % of the viewport), which is LAND of the timeline. */
const zoomNode = $('#zoom-node'), anchorEl = $('#orbit-anchor'), stageScreen = $('#stage-screen');
const LAND = .94;
// the middle of what is visible: between the bottom of the header and the bottom of the screen
const midScreen = () => { const h = $('#hdr').offsetHeight || 64; return h + (innerHeight - h) / 2; };
// the node inside the phone: shown at the app's own size for the current node (86 dp across on the app's 402-dp
// screen; v31), it grows with the push until it is page-sized, then holds while the phone keeps zooming (its own
// scale = min(its in-screen share of the page size, 1 / the phone's scale)). It sits where the app puts nūn: 3rd row
// of its unit, 34 dp right of centre, 392 dp down (CSS)
const NODE_DP = 86;
function syncZoomNode() {
  if (!HAS_G) return;
  const ps = Number(G.getProperty(anchorEl, 'scale')) || 1;
  G.set(zoomNode, { scale: Math.min(zoomGeo().nodeIn, 1 / ps) });
  // once the push is under way the phone faces us: its body slices, keys and camera sit behind the screen, so they are
  // dropped (huge 3D layers would otherwise have to be painted at up to 8x and can flash dark)
  $('#phone-body').classList.toggle('flat', ps > 1.4);
}
let GEO = null, handed = false, zoomP = 0;
/* v50: the first node where it sits in the page. During the run the camera carries the node's row (#start) with it;
   a resize then (the window, a side panel) re-measured the push and the gate from the moved node: back at the top of
   the page the phone stayed zoomed in 8 ×, hidden, until a reload. Its row's transform is switched off for the
   measurement */
function heroNodeRect() {
  const st = $('#start'), tf = st.style.transform; st.style.transform = 'none';
  const r = $('#hero-node').getBoundingClientRect(); st.style.transform = tf; return r;
}
function zoomGeo() {
  if (GEO) return GEO;
  const hn = $('#hero-node');
  // well past full cover: the screen covers the viewport by ~83 % of the push, so the phone's black edges are gone long
  // before the hand-over, and the last stretch happens inside, on the page's canvas only
  const S = 1.6 * innerWidth / stageScreen.offsetWidth;
  stageScreen.style.setProperty('--zn', hn.offsetWidth + 'px');
  // the replica's centre in the anchor's own box, to the sub-pixel: transforms are switched off for one measurement
  // (whole-pixel layout offsets drifted up to 6 px once multiplied by the zoom)
  const flat = [anchorEl, $('#phone-tilt'), $('#phone-hover'), $('#phone-body'), zoomNode].map(e => [e, e.style.transform]);
  flat.forEach(([e]) => { e.style.transform = 'none'; });
  const zr = zoomNode.getBoundingClientRect(), ar = anchorEl.getBoundingClientRect(), dr = dock.getBoundingClientRect();
  flat.forEach(([e, tf]) => { e.style.transform = tf; });
  const x = zr.left + zr.width / 2 - ar.left, y = zr.top + zr.height / 2 - ar.top;
  const dockTop = parseFloat(getComputedStyle(dock).top) || 0;
  const nx = ar.left + x, ny = dockTop + (ar.top - dr.top) + y;   // the replica's centre on screen, phone stuck, no transform
  const t = heroNodeRect();
  const tY = t.top + scrollY + t.height / 2, tX = t.left + t.width / 2;
  const B = $('.hero-copy .stores').getBoundingClientRect().bottom + scrollY;
  // the push ends (sEnd) with the node in the middle of the screen below the header — which is also as far as the
  // page scrolls while the gate is shut; it lands (s1) just before, and rides the scroll 1:1 to the end
  const sEnd = Math.round(tY - midScreen());
  const s0 = Math.min(Math.round(B - dockTop + 24), sEnd - 640);
  const s1 = Math.round(s0 + LAND * (sEnd - s0));
  const nodeIn = NODE_DP / 402 * stageScreen.offsetWidth / hn.offsetWidth;
  GEO = { ox: x, oy: y, s0, s1, sEnd, S, nodeIn, tx: tX - nx, ty: (tY - s1) - ny };
  return GEO;
}
if (HAS_G) ST.addEventListener('refreshInit', () => { GEO = null; });
/* the hand-over: the screen has become the page, so the page's own node takes its place */
function handoff(on) {
  if (on === handed) return; handed = on;
  $('#journey').classList.toggle('landed', on);
  document.body.classList.toggle('zoom-pending', !on);
  $('#hero-node').style.opacity = on ? '' : '0';
  anchorEl.style.visibility = on ? 'hidden' : '';
  if (!on) document.dispatchEvent(new Event('nur:unland'));
  showStartBadge(on && gated, 380);
}
/* The gate: the node waits in the middle with its badge, and the page ends there; pressing it starts the run (v69: there
   is nothing below to open any more) */
let gated = false;
function closeGate() { gated = true; document.body.classList.add('gated'); fitGate(); }
/* while shut, the page ends just so: at the furthest scroll the node sits in the middle of the visible screen, which
   is exactly where the push into the phone ends */
function fitGate() {
  if (!gated) return;
  // measured with the pad in place (taken off by sum, not by zeroing it): zeroing it shortened the page for a moment,
  // which clamped the scroll, which resized the page, which refreshed again, a loop seen with motion off (v27)
  const st = $('#start'), pad = parseFloat(getComputedStyle(st).paddingBottom) || 0;   // the gate's pad, while shut
  const n = heroNodeRect(), nodeC = n.top + scrollY + n.height / 2;
  const want = nodeC - midScreen() + innerHeight;   // at the furthest scroll the node is centred
  const next = Math.max(0, Math.round(want - (document.documentElement.scrollHeight - pad))) + 'px';
  if (st.style.getPropertyValue('--gate-pad') !== next) st.style.setProperty('--gate-pad', next);
}
if (HAS_G) ST.addEventListener('refreshInit', fitGate); else addEventListener('resize', fitGate);
/* While the gate is shut the page (and so the phone's column) ends just below the node, so the pinned phone would
   reach the end of its column and start scrolling up before the push lands. Hold it: push it back down by exactly
   what the column's end takes away (a translate, which the pinning ignores). */
const stageEl = $('#stage');
function holdDock() {
  if (!gated || !$('#journey').classList.contains('zooms')) { if (dock.style.translate) dock.style.translate = ''; return; }
  const top = parseFloat(getComputedStyle(dock).top) || 0;
  const drift = Math.max(0, top + dock.offsetHeight - stageEl.getBoundingClientRect().bottom);
  dock.style.translate = drift ? `0 ${drift.toFixed(1)}px` : '';
}
addEventListener('scroll', holdDock, { passive: true });
addEventListener('resize', holdDock);
/* The first node is a mechanical button (Ahmed, 2026-11-04: « on the click the first thing is the animated button, I
   want it to not play the sound but to spring back with bounce … Nothing happens yet »). It sinks while held and
   springs back with a bounce on release; a quick tap still goes all the way down first. What the press then
   triggers is the next decision: for now it opens nothing (the menu's links still open the gate). */
(() => {
  const n = $('#hero-node');
  const cur = () => parseFloat(getComputedStyle(n).getPropertyValue('--press')) || 0;
  let tw = null, held = false;
  const down = () => {
    held = true; if (tw) tw.kill();
    if (HAS_G && !REDUCED) tw = G.to(n, { '--press': 1, duration: .08, ease: 'power2.in' }); else n.style.setProperty('--press', 1);
  };
  const up = () => {
    if (!held) return; held = false; if (tw) tw.kill();
    if (!(HAS_G && !REDUCED)) { n.style.setProperty('--press', 0); return; }
    tw = G.timeline()
      .to(n, { '--press': 1, duration: Math.max(0, 1 - cur()) * .07, ease: 'power2.in' })      // reach the bottom first
      .to(n, { '--press': 0, duration: 1.15, ease: 'elastic.out(1.35, 0.3)' });                // spring back past rest, settle
  };
  n.addEventListener('pointerdown', e => { if (e.button === 0) down(); });
  n.addEventListener('pointerup', e => { const was = held; up(); if (was) Press.go(); });
  n.addEventListener('pointercancel', up);
  n.addEventListener('pointerleave', up);
  n.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); down(); } });
  n.addEventListener('keyup', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); const was = held; up(); if (was) Press.go(); } });
})();

/* ---------------- What the press sets off (Ahmed, 2026-11-04) ----------------
   « The click triggers two things: a color change spreading from the top, make it look like it is organic bubbly, not
   just a slab of color coming from the top. Choose emerald, the button stays yellow, background changes. Next, after
   the background changes color, make 3D floating story, lesson, etc. cards with different depths, positions and
   different angles drop from the top and pass the button. »
   1 · The flood: an SVG under a « goo » filter (blur, then a hard alpha threshold) holds a rising body of emerald and
       ~20 blobs riding its edge at their own lag and wobble, plus drops that run ahead and merge back: a liquid,
       bubbly front, not a slab. When it has covered the screen, a plain emerald layer replaces it.
   2 · The rain: copies of the orbit's cards fall through two 3D layers, one under the node and one over it, each at its
       own depth (size), x, tilt, spin and speed; some pass right by the node.
   Scrolling back above the landing undoes it all. Reduced motion: the emerald just fades in; no rain. */
const Press = (() => {
  const flood = document.createElement('div'); flood.className = 'flood'; flood.setAttribute('aria-hidden', 'true');
  flood.innerHTML = '<div class="flood-solid"></div>';
  const back = document.createElement('div'); back.className = 'rain rain--back'; back.setAttribute('aria-hidden', 'true');
  const front = document.createElement('div'); front.className = 'rain rain--front'; front.setAttribute('aria-hidden', 'true');
  // each layer moves its cards through an inner wrapper, so that during the descent the camera can carry them too
  back.innerHTML = front.innerHTML = '<div class="rain-w"></div>';
  const backW = back.firstChild, frontW = front.firstChild;
  document.body.append(flood, back, front);
  const NS = 'http://www.w3.org/2000/svg', EM = '#17A673', PERSP = 1200;
  let tweens = [];
  const rnd = (a, b) => a + Math.random() * (b - a);

  /* v40, Ahmed: « the scroll backward should play the animation backward, not reset ». The flood is now drawn from one
     number, p (0 → 1), so the scroll can run it either way: forward the emerald pours down, backward it draws back up.
     Its blobs keep their wobble whatever p is. */
  let fl = null;
  function floodBuild() {
    if (fl) return;
    document.body.classList.add('flooding');
    if (REDUCED || !HAS_G) { fl = { p: 0, soft: true }; flood.classList.add('soft'); return; }
    const W = innerWidth, H = innerHeight;
    const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('preserveAspectRatio', 'none');
    svg.innerHTML = `<defs><filter id="goo" x="-5%" y="-20%" width="110%" height="150%" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceGraphic" stdDeviation="${Math.round(Math.min(W, H) / 48)}"/>
      <feColorMatrix mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 48 -20"/></filter></defs>`;
    const g = document.createElementNS(NS, 'g'); g.setAttribute('filter', 'url(#goo)'); g.setAttribute('fill', EM);
    const body = document.createElementNS(NS, 'rect'); body.setAttribute('x', -80); body.setAttribute('width', W + 160); g.appendChild(body);
    const N = Math.max(9, Math.round(W / 68)), blobs = [];
    for (let i = 0; i < N; i++) blobs.push({ x: (i + rnd(.15, .85)) * W / N, r: rnd(.045, .1) * Math.max(W, 700), lag: rnd(-.12, .1) * H, ph: rnd(0, 6.3), sp: rnd(1.6, 3.2), drop: false });
    for (let i = 0; i < Math.round(N / 3); i++) blobs.push({ x: rnd(.04, .96) * W, r: rnd(.022, .036) * Math.max(W, 700), lag: rnd(.06, .2) * H, ph: rnd(0, 6.3), sp: rnd(2, 4), drop: true });
    blobs.forEach(b => { b.el = document.createElementNS(NS, 'circle'); b.el.setAttribute('r', b.r.toFixed(1)); g.appendChild(b.el); });
    svg.appendChild(g); svg.style.display = 'none'; flood.appendChild(svg);
    const f = fl = { p: 0, svg };
    f.draw = () => {
      if (f.p <= 0 || f.p >= 1) return;
      const t = performance.now() / 1000, level = -.25 * H + f.p * 1.55 * H;
      body.setAttribute('y', -100); body.setAttribute('height', Math.max(0, level + 100 - .04 * H));
      blobs.forEach(b => {
        // drops run ahead of the front, then fall back into it as it catches up
        const lead = b.drop ? b.lag * (1 - f.p) * 1.6 : b.lag;
        const cy = level + lead + Math.sin(t * b.sp + b.ph) * .018 * H, cx = b.x + Math.sin(t * b.sp * .6 + b.ph) * 8;
        b.el.setAttribute('cx', cx.toFixed(1)); b.el.setAttribute('cy', cy.toFixed(1));
      });
    };
    G.ticker.add(f.draw);
  }
  function floodSet(p) {
    if (!fl || fl.p === p) return;
    fl.p = p; flood.classList.toggle('done', p >= 1);
    if (fl.svg) { fl.svg.style.display = p > 0 && p < 1 ? '' : 'none'; fl.draw(); }
  }

  /* Ahmed (v28): « no repeat for cards + they need to be more diversified in size and rotation and fall speed + make
     them drop faster, like they follow the new background short after it settles ». Every card falls once: the
     orbit's six, plus seven made from what the page already shows (its stories, the deck's verse and drill, the
     path's first unit). Arabic is copied from the page's own strings. */
  const EXTRA = `
    <div class="orb orb--isle" style="--cw:.62"><div class="orb-i"><span class="orb-pic"><img src="assets/img/isle-nuh.webp" alt=""></span><span class="orb-lbl"><small>Histoire</small>Nūḥ</span></div></div>
    <div class="orb orb--isle" style="--cw:.56"><div class="orb-i"><span class="orb-pic"><img src="assets/img/isle-yusuf.webp" alt=""></span><span class="orb-lbl"><small>Histoire</small>Yūsuf</span></div></div>
    <div class="orb orb--isle" style="--cw:.6"><div class="orb-i"><span class="orb-pic"><img src="assets/img/isle-musa.webp" alt=""></span><span class="orb-lbl"><small>Histoire</small>Mūsā</span></div></div>
    <div class="orb orb--verse" style="--cw:.74"><div class="orb-i"><p class="ar" lang="ar">ٱلۡحَمۡدُ لِلَّهِ رَبِّ ٱلۡعَٰلَمِينَ</p><span class="orb-lbl">Al-Fātiḥa · 2</span></div></div>
    <div class="orb orb--letter" style="--cw:.38"><div class="orb-i"><span class="g" lang="ar">ا</span><span class="n">alif</span></div></div>
    <div class="orb orb--lesson orb--find" style="--cw:.62"><div class="orb-i"><span class="k">Al-Fātiḥa · 2</span><span class="t">Trouve le mot entendu</span><span class="tiles" lang="ar"><span class="tile on">ٱلۡحَمۡدُ</span><span class="tile">ٱلۡعَٰلَمِينَ</span></span></div></div>
    <div class="orb orb--path" style="--cw:.58"><div class="orb-i"><span class="bn"><small>Unité 1</small><b>Les lettres</b></span><span class="row" lang="ar"><span class="d">ا</span><span class="c">ن</span><span class="l">ب</span></span></div></div>`;
  const tpl = document.createElement('div'); tpl.innerHTML = EXTRA;
  const extras = $$('.orb', tpl);
  /* v40: each card's fall is now a function of the run's clock, so the scroll can play it backward too. A card sets
     off at its own moment and falls at its own pace (the graceful ones evenly, the quick ones gathering speed). Once
     the line sets off, it keeps falling at the pace it had reached. It is gone for good once it has left the screen,
     and it fades once the line has plugged in. The cards, sizes, angles and timings are v28–v29's. */
  let rainCards = [];
  const T_RAIN = 1.7 * (1 - Math.sqrt(2 * (1 - (.84 + .25) / 1.55)) / 2);   // the emerald has covered all but the last fifth
  function rainBuild() {
    if (REDUCED || !HAS_G || rainCards.length) return;
    const W = innerWidth, H = innerHeight;
    const pool = [...$$('#orbit .orb, #orbit-front .orb').sort((a, b) => a.dataset.k - b.dataset.k), ...extras]
      .map(o => { const c = o.cloneNode(true), cw = o.style.getPropertyValue('--cw') || '.5';
        c.removeAttribute('style'); c.removeAttribute('data-k'); c.classList.remove('behind'); c.style.setProperty('--cw', cw); return c; })
      .sort(() => Math.random() - .5);
    const cards = pool.slice(0, W < 600 ? 8 : pool.length);
    const COUNT = cards.length;
    const nodeR = $('#hero-node').getBoundingClientRect(), nx = nodeR.left + nodeR.width / 2;
    // lanes about a card wide across the screen (13 at 1440, 3 on a phone), taken in a shuffled turn so that
    // cards falling one after another never share one; the lanes nearest the node send cards in front of it and behind
    const L = Math.max(3, Math.min(COUNT, Math.floor(W / 110))), lw = W / L;
    const turn = () => Array.from({ length: L }, (_, i) => i).sort(() => Math.random() - .5);
    const order = []; while (order.length < COUNT) order.push(...turn());
    const sgn = () => (Math.random() < .5 ? -1 : 1);
    cards.forEach((c, k) => {
      const x = (order[k] + rnd(.25, .75)) * lw, byNode = Math.abs(x - nx) < lw;
      const z = byNode ? (k % 2 ? rnd(120, 260) : rnd(-300, -120)) : rnd(-380, 260), layer = z > 40 ? frontW : backW;
      c.style.visibility = 'hidden'; layer.appendChild(c);
      // size: its own width, its depth, and a scale of its own from small to large; never so small it can't be read
      const w = c.offsetWidth, h = c.offsetHeight, depth = PERSP / (PERSP - z);
      const sc = Math.max(rnd(.55, W < 600 ? 1.2 : 1.5), (W < 600 ? 84 : 104) / (w * depth));
      // start and end wholly off screen as the eye sees them: a far card projects toward the vanishing point
      // (45% down), so it needs more room above and below than a near one; size and tilt add a margin
      const s = depth, oy = .45 * H, pad = Math.max(w, h) * sc * .75;
      const y0 = oy * (1 - 1 / s) - h - pad, y1 = oy + (H - oy) / s + pad;
      /* Ahmed (v29): « They fall too fast, they need to follow shortly after the emerald background settles but some
         need to fall gracefully and some a little quicker ». Two kinds: most drift down at an even pace with a
         gentle sideways sway and a slow turn (about 3 s on screen); about a third drop a little quicker, gathering
         speed (about 1.5 s). The first two to fall are quick ones, so the shower is on screen right after the emerald. */
      const quick = k < 2 || Math.random() < .3;
      const speed = quick ? rnd(.6, .85) : rnd(.3, .42);   // screen-heights a second
      const dur = (y1 - y0) / (H * speed) * (z > 0 ? .9 : 1.1);   // near cards a touch quicker, as they would be
      // angles: wide; quick ones may spin, graceful ones turn slowly; never far enough round to show a card's back
      // a card far to one side is already seen at an angle (up to ~30° at a wide screen's edge), so its own turn
      // in depth is held within what is left of 62°: no card ever shows as a sliver, edge-on
      const lim = 62 - Math.atan(Math.abs(x - W / 2) / PERSP) * 180 / Math.PI;
      // graceful cards stay near upright (never upside down while you read them) and turn gently in depth; quick
      // ones tip further, and some spin right round on the way through
      const ax = quick ? 42 : 30, ay = (quick ? .8 : .6) * lim, rx = rnd(-ax, ax) * .75, ry = rnd(-ay, ay), rz = quick ? rnd(-60, 60) : rnd(-38, 38);
      const turnZ = quick ? sgn() * (Math.random() < .4 ? rnd(140, 240) : rnd(40, 100)) : sgn() * rnd(12, 40);
      // on a phone the cards fall further apart, so some are still falling when the line sets off after them (v32)
      const t0 = T_RAIN + k * (W < 600 ? .3 : .14) + rnd(0, .15);
      rainCards.push({ el: c, t0, dur, quick, w, h, sc, z, s, y0, y1, x0: x - w / 2, x1: x - w / 2 + (quick ? 0 : sgn() * rnd(40, 110)),
        rx0: rx, rx1: Math.max(-ax, Math.min(ax, rx + rnd(-25, 25))), ry0: ry, ry1: Math.max(-ay, Math.min(ay, ry + rnd(-30, 30))), rz0: rz, rz1: rz + turnZ,
        exitT: t0 + dur, shown: false, o: 1 });
    });
  }
  // how far down a card is, tau seconds after it set off: along its fall, then on at the pace it had reached
  function rainY(r, tau) {
    if (tau <= r.dur) { const p = tau / r.dur; return r.y0 + (r.y1 - r.y0) * (r.quick ? p * p : p); }
    return r.y1 + (r.y1 - r.y0) / r.dur * (r.quick ? 2 : 1) * (tau - r.dur);
  }
  function rainAt(t) {
    const fade = t > J.tPlug ? Math.max(0, 1 - (t - J.tPlug) * .8) : 1;
    for (const r of rainCards) {
      // a card not yet falling when the line sets off never shows (as before)
      const tau = t - r.t0, on = r.t0 < T_DESC && tau >= 0 && t < r.exitT && fade > 0;
      if (on !== r.shown) { r.shown = on; r.el.style.visibility = on ? '' : 'hidden'; }
      if (!on) continue;
      const p = Math.min(1, tau / r.dur), e = r.quick ? p * p : p;
      G.set(r.el, { x: r.x0 + (r.x1 - r.x0) * e, y: rainY(r, tau), z: r.z, scale: r.sc,
        rotationX: r.rx0 + (r.rx1 - r.rx0) * e, rotationY: r.ry0 + (r.ry1 - r.ry0) * e, rotationZ: r.rz0 + (r.rz1 - r.rz0) * e, force3D: true });
      if (fade !== r.o) { r.o = fade; r.el.style.opacity = fade < 1 ? fade.toFixed(3) : ''; }
    }
  }
  // once the first leg is laid out: when each card leaves the screen for good, the camera's way down included
  function rainExits() {
    const H = innerHeight, oy = .45 * H, top = hdrH();
    for (const r of rainCards) {
      let seen = false; r.exitT = Infinity;
      for (let t = r.t0; t < J.tPlug + 2; t += .03) {
        const c = camAt(t), cy = oy + (rainY(r, t - r.t0) + r.h / 2 - c - oy) * r.s, half = (r.h * .5 + Math.max(r.w, r.h) * .25) * r.sc * r.s;
        if (cy + half > top && cy - half < H) seen = true; else if (seen) { r.exitT = t; break; }
      }
    }
  }

  /* ---------------- v32: the badge speaks, hits the node, and a gold line leads the way down ----------------
     Ahmed (2026-11-04): « while the cards are going down I want the badge text to change to "Super !", then
     "Allons-y". When the badge says allons-y I want it to hit the node from above, on hit I want a slight glow to
     activate the node + a halo like ripple + from the node I want a yellow path line to come from the node, then the
     path line needs to go down and catch up with the falling cards, do not make it straight, make it squiggly. During
     the descent I want a lot of cards with different depth. The line then needs to connect to a floating card. »
     · The badge changes word with a flip (its pill resizes to the word), then rises a touch and drops onto the node.
     · On the hit the node takes the press (the same spring), a soft gold glow lights it, three of the app's ripple
       rings (#F5B027, 3 px) spread from it.
     · The line: gold with its hard edge (#C98D0C, 4 px lower), round ends, a smooth squiggle (Catmull–Rom through
       points that swing side to side) from the node down to a card three screens below. It grows from behind the
       node; the camera follows its tip (a soft follow, the tip held at 62 % of the screen), so the page descends.
     · The descent: a 3D field of the app's own story scenes (15 on desktop, 9 on phones, never one already falling),
       each at its own depth, each floating; near ones keep clear of the line, far ones pass behind it. The cards
       still falling keep falling in the same space, so the line catches them up and passes them.
     · It plugs into a floating card (the lesson's first step, « Écoute · alif »): a socket pops, a ring spreads,
       the card dips and springs back, then floats. The camera settles with the card in the middle of the screen.
     · While this plays the page doesn't scroll; afterwards, scrolling back up undoes it all. Reduced motion: the words
       change in place and the end scene appears without travel. */
  const SCENES = [['fatihah', 'Sept versets et un scorpion'], ['ikhlas', 'Quatre versets sur l’Unique'], ['khadijah', 'La première à croire'],
    ['aisha', 'L’enseignante de Médine'], ['umar', 'Il n’a pas passé son chemin'], ['ibrahim', 'Bâtir la Maison'], ['salam', 'Le tout premier salām'],
    ['dog-well', 'La botte pleine d’eau'], ['sulayman', 'Attention à la fourmi'], ['guest-lamp', 'Un dîner dans le noir'], ['falaq', 'Des versets sans pareils'],
    ['cave', 'Trois hommes et un rocher'], ['isa', 'Sous le palmier'], ['nas', 'Trois sourates au coucher'], ['kawthar', 'Le fleuve qui l’a fait sourire']];
  if (EN) { const T = {"fatihah": "Seven verses and a scorpion", "ikhlas": "Four verses about One", "khadijah": "The first to believe", "aisha": "The teacher of Madinah", "umar": "He did not walk on", "ibrahim": "Building the House", "salam": "The very first salām", "dog-well": "The boot full of water", "sulayman": "Mind the ant", "guest-lamp": "Dinner in the dark", "falaq": "Verses like no other", "cave": "Three men and a rock", "isa": "Under the palm tree", "nas": "Three surahs at bedtime", "kawthar": "The river he smiled about"}; SCENES.forEach(sc => { if (T[sc[0]]) sc[1] = T[sc[0]]; }); }   // (v73: the app's English titles)
  /* v34, Ahmed: « because the first feature we showcase is arabic learning, a majority of letter + arabic themed cards ».
     The descent's field is now mostly Arabic: letter cards (glyph, French name, its three short vowels), « Quelle
     forme va ici ? » drills, verses and a « Trouve le mot entendu »; a few stories. Every Arabic string below is
     written into this file by a script (scratchpad fieldgen.py) from the app's own data: glyphs and French names
     from src/data/letters.ts, verses from src/data/quran-text.json; vowels and shapes composed the way the app does
     it (the glyph plus the mark, the glyph plus a tatweel). None is typed by hand. */
  const FIELD = /*FIELD*/{"letters": [{"g": "ت", "n": "Tā", "v": ["تَ", "تِ", "تُ"]}, {"g": "ج", "n": "Djīm", "v": ["جَ", "جِ", "جُ"]}, {"g": "ح", "n": "Ḥā", "v": ["حَ", "حِ", "حُ"]}, {"g": "د", "n": "Dāl", "v": ["دَ", "دِ", "دُ"]}, {"g": "ر", "n": "Rā", "v": ["رَ", "رِ", "رُ"]}, {"g": "س", "n": "Sīn", "v": ["سَ", "سِ", "سُ"]}, {"g": "ش", "n": "Chīn", "v": ["شَ", "شِ", "شُ"]}, {"g": "ع", "n": "ʿAyn", "v": ["عَ", "عِ", "عُ"]}, {"g": "م", "n": "Mīm", "v": ["مَ", "مِ", "مُ"]}, {"g": "ه", "n": "Hā", "v": ["هَ", "هِ", "هُ"]}, {"g": "ك", "n": "Kāf", "v": ["كَ", "كِ", "كُ"]}, {"g": "ق", "n": "Qāf", "v": ["قَ", "قِ", "قُ"]}], "forms": [{"n": "ʿAyn", "iso": "ع", "med": "ـعـ", "ini": "عـ"}, {"n": "Hā", "iso": "ه", "med": "ـهـ", "ini": "هـ"}, {"n": "Kāf", "iso": "ك", "med": "ـكـ", "ini": "كـ"}], "verses": [{"ar": "ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ", "lbl": "Al-Fātiḥa · 3"}, {"ar": "مَٰلِكِ يَوۡمِ ٱلدِّينِ", "lbl": "Al-Fātiḥa · 4"}, {"ar": "إِيَّاكَ نَعۡبُدُ وَإِيَّاكَ نَسۡتَعِينُ", "lbl": "Al-Fātiḥa · 5"}, {"ar": "ٱهۡدِنَا ٱلصِّرَٰطَ ٱلۡمُسۡتَقِيمَ", "lbl": "Al-Fātiḥa · 6"}, {"ar": "قُلۡ هُوَ ٱللَّهُ أَحَدٌ", "lbl": "Al-Ikhlāṣ · 1"}, {"ar": "ٱللَّهُ ٱلصَّمَدُ", "lbl": "Al-Ikhlāṣ · 2"}, {"ar": "لَمۡ يَلِدۡ وَلَمۡ يُولَدۡ", "lbl": "Al-Ikhlāṣ · 3"}, {"ar": "وَلَمۡ يَكُن لَّهُۥ كُفُوًا أَحَدُۢ", "lbl": "Al-Ikhlāṣ · 4"}, {"ar": "إِنَّآ أَعۡطَيۡنَٰكَ ٱلۡكَوۡثَرَ", "lbl": "Al-Kawthar · 1"}, {"ar": "إِنَّ شَانِئَكَ هُوَ ٱلۡأَبۡتَرُ", "lbl": "Al-Kawthar · 3"}, {"ar": "قُلۡ أَعُوذُ بِرَبِّ ٱلۡفَلَقِ", "lbl": "Al-Falaq · 1"}, {"ar": "قُلۡ أَعُوذُ بِرَبِّ ٱلنَّاسِ", "lbl": "An-Nās · 1"}, {"ar": "مَلِكِ ٱلنَّاسِ", "lbl": "An-Nās · 2"}], "finds": [{"lbl": "Al-Fātiḥa · 4", "a": "مَٰلِكِ", "b": "يَوۡمِ"}, {"lbl": "Al-Fātiḥa · 6", "a": "ٱهۡدِنَا", "b": "ٱلصِّرَٰطَ"}, {"lbl": "Al-Ikhlāṣ · 1", "a": "قُلۡ", "b": "هُوَ"}], "lesson": {"g": "ب", "n": "Bā", "tip": "comme le b de bateau", "fat": "بَ", "tiles": [["ba", "بَ"], ["ta", "تَ"], ["tha", "ثَ"], ["nun", "نَ"]]}, "verse": {"kicker": "Sourate 1 · Verset 2", "name": "al-Fātiḥa", "n": 2, "ar": "ٱلۡحَمۡدُ لِلَّهِ رَبِّ ٱلۡعَٰلَمِينَ", "words": ["ٱلۡحَمۡدُ", "لِلَّهِ", "رَبِّ", "ٱلۡعَٰلَمِينَ"], "full": "001002", "keys": ["word-1-2-0", "word-1-2-1", "word-1-2-2", "word-1-2-3"]}, "bilal": {"title": "La voix sur la Kaaba", "beats": ["Des années après, à La Mecque, Bilal a appelé à la prière du haut de la Kaaba, maison d’Allah.", "Bilal est resté fidèle à Allah malgré la souffrance ; Allah l’a honoré : toute La Mecque a entendu sa voix."]}}/*/FIELD*/;
  if (EN) {   // (v73) the app's English: letter names (letters.ts), Bilal's title (stories.json)
    FIELD.letters.forEach(l => { l.n = { 'Djīm': 'Jīm', 'Chīn': 'Shīn' }[l.n] || l.n; });
    FIELD.bilal.title = 'The voice on the Kaaba';
    // (launch, D3) the app's English pages 7 and 8 of « bilal » (stories.json, #291); the English scene plays no take
    FIELD.bilal.beats = ['Years later, the believers came home. Bilāl climbed the Kaaba, the house built for Allah, to call to prayer.', 'Bilāl stayed true to Allah when his owner hurt him, and Allah honoured him: all Makkah heard his voice.'];
    FIELD.verse.kicker = FIELD.verse.kicker.replace('Sourate', 'Surah').replace('Verset', 'Verse');
  }
  const badge = $('#start-badge'), startEl = $('#start'), startNode = $('#start .start-node');
  badge.innerHTML = '<span class="sb-t">' + badge.textContent + '</span>';
  const glow = document.createElement('i'); glow.className = 'nglow'; glow.setAttribute('aria-hidden', 'true');
  const rings = [0, 1, 2].map(() => { const r = document.createElement('i'); r.className = 'nripple'; r.setAttribute('aria-hidden', 'true'); return r; });
  startNode.prepend(glow, ...rings);
  let descent = null, cam = 0, locked = false, pressScroll = 0;

  // while it plays, the page holds still (no wheel, touch or key scrolling; Lenis paused)
  const block = e => { if (locked) e.preventDefault(); };
  addEventListener('wheel', block, { passive: false });
  addEventListener('touchmove', block, { passive: false });
  // is the event on the lesson card or its words (whose own keys and touches are theirs)?
  const onLesson = e => !!(e.target && e.target.closest && e.target.closest('.target, .feat'));
  addEventListener('keydown', e => { if (locked && !onLesson(e) && [' ', 'PageDown', 'PageUp', 'ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) e.preventDefault(); });
  function lock(on) { locked = on; if (lenis) { if (on) lenis.stop(); else lenis.start(); } }

  let sayTl = null;
  function say(word) {
    const t = badge.firstChild;
    if (REDUCED || !HAS_G) { t.textContent = word; return; }
    // a word that changes again mid-flip (the scroll can go back and forth) starts from where the last flip is
    if (sayTl) sayTl.kill();
    const w0 = badge.offsetWidth;
    sayTl = G.timeline()
      .to(t, { yPercent: -70, opacity: 0, duration: .16, ease: 'power2.in' })
      .add(() => {
        G.killTweensOf(badge, 'width'); badge.style.width = '';
        t.textContent = word; const w1 = badge.offsetWidth;
        G.fromTo(badge, { width: w0 }, { width: w1, duration: .32, ease: 'back.out(2)', clearProps: 'width' });
      })
      .fromTo(t, { yPercent: 70, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .32, ease: 'back.out(2.4)' });
  }

  // the hit itself: the node takes the press and three of the app's rings spread (forward only; the glow is drawn
  // from the clock, glowAt, so it goes out again when the scroll plays the hit backward)
  function impact() {
    const n = $('#hero-node');
    G.timeline().to(n, { '--press': 1, duration: .06, ease: 'power2.in' }).to(n, { '--press': 0, duration: 1.15, ease: 'elastic.out(1.35, 0.3)' });
    rings.forEach((r, i) => G.fromTo(r, { scale: 1, opacity: .75 }, { scale: 2.7, opacity: 0, duration: 1.3, delay: i * .2, ease: 'power2.out' }));
  }

  // the badge's drop onto the node, at a moment of the clock: it rises a touch (0.2 s), drops (0.22 s), squashes and
  // goes (0.12 s). v49, Ahmed: « Sometimes Commencer badge or node when I scroll back and come back can go out of
  // position, they are not aligned ». The badge floats and centres itself with the CSS `translate` and `scale`
  // properties; the drop was a GSAP transform on top, and GSAP, clearing it, folded the CSS translate into a
  // transform of its own: the badge sat half its width (63 px) off the node until the page was reloaded, and swung
  // 53 px as its centring came back. The drop is now drawn with those same two properties, so the centring (-50 %)
  // never changes hands
  function badgeAt(t) {
    const tau = t - T_HIT;
    if (tau < 0) { if (J.hit) { J.hit = false; badge.style.translate = badge.style.scale = badge.style.opacity = ''; badge.classList.remove('hit'); } return; }
    if (!J.hit) { J.hit = true; badge.classList.add('hit'); J.bh = badge.offsetHeight; }
    const drop = 18 + J.bh * .7;
    const y = tau < .2 ? -12 * (1 - (1 - tau / .2) ** 2) : tau < .42 ? -12 + (drop + 12) * ((tau - .2) / .22) ** 3 : drop;
    const e = tau < .42 ? 0 : 1 - (1 - Math.min(1, (tau - .42) / .12)) ** 2;
    badge.style.translate = `-50% ${y.toFixed(2)}px`; badge.style.scale = `${(1 + .3 * e).toFixed(3)} ${(1 - .65 * e).toFixed(3)}`; badge.style.opacity = (1 - e).toFixed(3);
  }
  // the node's soft gold glow: it flares at the hit, then settles at .55
  function glowAt(t) {
    const tau = t - T_IMPACT; let o, s;
    if (tau < 0) { o = 0; s = .7; }
    else if (tau < .16) { const e = 1 - (1 - tau / .16) ** 2; o = e; s = .7 + .35 * e; }
    else if (tau < 1.26) { const e = Math.sin((tau - .16) / 1.1 * Math.PI / 2); o = 1 - .45 * e; s = 1.05 - .05 * e; }
    else { o = .55; s = 1; }
    if (o !== J.glowO) { J.glowO = o; G.set(glow, { opacity: o, scale: s }); }
  }

  // a smooth line through points (Catmull–Rom, as cubic Béziers)
  function smooth(p) {
    let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
      d += ` C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`;
    }
    return d;
  }

  /* ---------------- v35: the lesson in the connected card, and the words beside it ----------------
     Ahmed (2026-11-05): « make the floating connected card position a little to the left so we can have a text in the
     right explaining the learning arabic features. Research too on how to do it properly + the card needs to hold
     three proper but simple exercise like a lesson. » Research: nur-257/RESEARCH-257-feature-reading.md.
     The card runs a letter the way the app does (the app's lessons.ts: teach, sound, trace):
     · teach: the chip « ✦ NOUVELLE LETTRE », the letter, its name and its sound tip; « ÉCOUTER » plays its name;
       « C'EST NOTÉ » goes on.
     · sound: « Quelle lettre fait ce son ? »; the sound plays on arrival; four tiles, each carrying a fatḥa, the wrong
       ones its dot siblings and nūn. A right pick turns its tile right with a chime and no words; a wrong one turns
       coral and shakes while the right tile shows; « CONTINUER » lights either way (the app moves on).
     · trace: « Trace-la avec ton doigt » over the letter's dotted guide; once the stroke covers enough of the letter,
       it fills in and says « Tu as écrit ta première lettre du Coran. »
     · the close: « Bā est à toi », the letter with its fatḥa, « Tracées, dites et retrouvées ».
     Every French string on the card is the app's own (fr.json lines in the research file), save « Effacer » and
     « Refaire la leçon », which are the demo's. The Arabic comes from the app's data through fieldgen.py
     (FIELD.lesson); the sounds are the app's recordings.
     · The words: kicker, headline, two sentences and one detail line, the field's median anatomy (no bullets, no
       button). Option A of the research: it describes the method the card beside it begins. */
  const STR = {
    aria: 'Une leçon de Nūr : la lettre Bā',
    chip: '✦ Nouvelle lettre', listen: 'Écouter', listenLbl: 'Écouter la lettre', noted: 'C’est noté',
    soundT: 'Quelle lettre fait ce son ?', relisten: 'Réécouter le son', cont: 'Continuer',
    traceT: 'Trace-la avec ton doigt', traced: 'Tu as écrit ta première lettre du Coran.', erase: 'Effacer',
    close: 'Bā est à toi', closeL: 'Tracées, dites et retrouvées', again: 'Refaire la leçon',
    featK: '1 · Lire', featH: 'Lis le Coran toi-même.',
    featP: 'Même si tu n’as jamais lu une lettre d’arabe. Tu avances lettre par lettre, jusqu’à lire sans phonétique.',
    featD: ''   // (v70, #266 §6.2: the small line is removed)
  };
  if (EN) Object.assign(STR, { aria: 'A Nūr lesson: the letter Bā', chip: '✦ New letter', listen: 'Listen', listenLbl: 'Listen to the letter', noted: 'Got it',
    soundT: 'Which letter makes this sound?', relisten: 'Play the sound again', cont: 'Continue', traceT: 'Trace it with your finger',
    traced: 'You’ve just written your first letter of the Quran.', erase: 'Erase', close: 'You’ve got Bā', closeL: 'Traced, said and found', again: 'Start the lesson again',
    featK: '1 · Read', featH: 'Read the Quran yourself.', featP: 'Even if you’ve never read a letter of Arabic. You go letter by letter, until you can read without transliteration.' });
  // the app's own answer sounds (assets/audio/sfx-correct, -wrong, -pick, copied from the app, v37)
  const SFX = {};
  function sfx(kind) {
    try { const a = SFX[kind] || (SFX[kind] = new Audio(`${A}sfx-${kind}.wav`)); a.currentTime = 0; const p = a.play(); if (p && p.catch) p.catch(() => {}); } catch (e) { /* no audio: the tile's colour says it */ }
  }
  const chime = () => sfx('correct');
  // v37, Ahmed: « when i check and it is correct the lesson should auto continue ». A right answer shows its right
  // state, its sound plays, and the lesson moves on by itself after a beat (CONTINUER still works if tapped first)
  const AUTO = 950;

  function lessonCard(onDone) {
    const L = FIELD.lesson;
    const sec = document.createElement('section'); sec.className = 'lsn'; sec.setAttribute('aria-label', STR.aria); sec.dataset.g = L.g;
    sec.innerHTML = `<div class="lsn-top"><span class="lsn-bar" aria-hidden="true"><i></i><i></i><i></i></span><span class="lsn-count">1/3</span></div><div class="lsn-stage"></div>`;
    const stage = sec.querySelector('.lsn-stage'), bars = sec.querySelectorAll('.lsn-bar i'), count = sec.querySelector('.lsn-count');
    const PLAY = `<svg class="ic" aria-hidden="true"><use href="#i-play"/></svg>`, SPK = `<svg class="ic" aria-hidden="true"><use href="#i-speaker"/></svg>`;
    const shuffle = a => [...a].sort(() => Math.random() - .5);
    let step = 0;
    const progress = () => { bars.forEach((b, i) => b.style.setProperty('--f', i < step ? 1 : 0)); count.textContent = `${Math.min(step + 1, 3)}/3`; };
    function show(html, wire) {
      const ex = document.createElement('div'); ex.className = 'lsn-ex'; ex.innerHTML = html;
      const old = stage.firstChild; stage.appendChild(ex); wire(ex); progress();
      if (old) { if (HAS_G && !REDUCED) { G.to(old, { xPercent: -30, opacity: 0, duration: .28, ease: 'power2.in', onComplete: () => old.remove() }); G.from(ex, { xPercent: 30, opacity: 0, duration: .34, ease: 'power2.out', delay: .12 }); } else old.remove(); }
    }
    const next = () => { step++; [teach, hear, trace, close][Math.min(step, 3)](); };

    // v49, Ahmed: « For ba remove the nouvelle lettre badge, remove comme b de bateau and I need a better button
    // placement »: the letter and its name alone; the sound beside the main button, along the bottom
    function teach() {
      show(`<div class="lsn-body"><span class="lsn-big" lang="ar">${L.g}</span><span class="lsn-name">${L.n}</span></div>
        <div class="lsn-act"><button class="lsn-sound" type="button" aria-label="${STR.listenLbl}">${SPK}</button><button class="lsn-go" type="button">${STR.noted}</button></div>`,
        ex => { const b = ex.querySelector('.lsn-sound'); b.addEventListener('click', () => sound('l-ba', b)); ex.querySelector('.lsn-go').addEventListener('click', next); });
    }

    function hear() {
      show(`<div class="lsn-body"><p class="lsn-t">${STR.soundT}</p>
        <div class="lsn-tiles lsn-tiles--4">${shuffle(L.tiles).map(([k, g]) => `<button class="lsn-tile" type="button" lang="ar" data-k="${k}">${g}</button>`).join('')}</div></div>
        <div class="lsn-act"><button class="lsn-sound" type="button" aria-label="${STR.relisten}">${SPK}</button><button class="lsn-go" type="button" disabled>${STR.cont}</button></div>`,
        ex => {
          const go = ex.querySelector('.lsn-go'), play = ex.querySelector('.lsn-sound'), tiles = [...ex.querySelectorAll('.lsn-tile')];
          play.addEventListener('click', () => sound('s-ba', play));
          tiles.forEach(t => t.addEventListener('click', () => {
            if (!go.disabled) return;
            const right = tiles.find(o => o.dataset.k === 'ba');
            right.classList.add('ok');
            tiles.forEach(o => o.setAttribute('aria-disabled', 'true'));
            go.disabled = false;
            if (t === right) { chime(); setTimeout(once, AUTO); }   // right: on by itself
            else { sfx('wrong'); t.classList.add('no'); if (HAS_G && !REDUCED) G.fromTo(t, { x: 0 }, { duration: .4, ease: 'none', keyframes: { x: [0, -7, 7, -5, 5, 0] } }); go.focus({ preventScroll: true }); }
          }));
          let gone = false; const once = () => { if (gone || !stage.contains(ex)) return; gone = true; next(); };
          go.addEventListener('click', once);
          setTimeout(() => { if (stage.contains(ex)) sound('s-ba', play); }, 520);   // the sound plays on arrival
        });
    }

    function trace() {
      show(`<div class="lsn-body"><p class="lsn-t">${STR.traceT}</p><div class="lsn-trace"><canvas class="lsn-guide" aria-hidden="true"></canvas><canvas class="lsn-ink" role="img" aria-label="${STR.traceT}"></canvas>
        <button class="lsn-erase" type="button" aria-label="${STR.erase}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.3-5.6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M4 4v4.5h4.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>
        <p class="lsn-say" aria-live="polite"></p></div><div class="lsn-act"><button class="lsn-go" type="button" disabled>${STR.cont}</button></div>`,
        ex => {
          const box = ex.querySelector('.lsn-trace'), guide = ex.querySelector('.lsn-guide'), ink = ex.querySelector('.lsn-ink');
          const say = ex.querySelector('.lsn-say'), go = ex.querySelector('.lsn-go'), dpr = Math.min(2, devicePixelRatio || 1);
          const fam = getComputedStyle(document.documentElement).getPropertyValue('--f-ar').trim() || 'serif';
          let W2 = 0, H2 = 0, size = 0, mask = null, count = 0, drawing = false, last = null, ok = false;
          const glyph = (ctx, how) => { ctx.font = `700 ${size}px ${fam}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; how(ctx, W2 / 2, H2 * .44); };
          function setup() {
            W2 = Math.round(box.clientWidth * dpr); H2 = Math.round(box.clientHeight * dpr); size = Math.round(H2 * .62);
            [guide, ink].forEach(c => { c.width = W2; c.height = H2; });
            const g = guide.getContext('2d'); g.clearRect(0, 0, W2, H2);
            glyph(g, (c, x, y) => { c.fillStyle = '#F1EBDD'; c.fillText(L.g, x, y); c.setLineDash([4 * dpr, 5 * dpr]); c.lineWidth = 2 * dpr; c.strokeStyle = '#C9BFA8'; c.strokeText(L.g, x, y); });
            const m = document.createElement('canvas'); m.width = W2; m.height = H2; const mc = m.getContext('2d');
            glyph(mc, (c, x, y) => { c.fillStyle = '#000'; c.fillText(L.g, x, y); });
            mask = mc.getImageData(0, 0, W2, H2).data; count = 0;
            for (let i = 3; i < mask.length; i += 16) if (mask[i] > 100) count++;
          }
          const ctx = ink.getContext('2d');
          const at = e => { const r = ink.getBoundingClientRect(); return [(e.clientX - r.left) * dpr * (W2 / (r.width * dpr)), (e.clientY - r.top) * dpr * (H2 / (r.height * dpr))]; };
          function stroke(p) { ctx.lineCap = ctx.lineJoin = 'round'; ctx.strokeStyle = '#F5B027'; ctx.lineWidth = size * .16; ctx.beginPath(); ctx.moveTo(...(last || p)); ctx.lineTo(...p); ctx.stroke(); last = p; }
          function check() {
            if (ok || !count) return;
            const d = ctx.getImageData(0, 0, W2, H2).data; let cov = 0, out = 0;
            for (let i = 3; i < d.length; i += 16) { const inMask = mask[i] > 100; if (d[i] > 0) { if (inMask) cov++; else out++; } }
            if (cov / count >= .5 && out <= count * 2.5) {
              ok = true; ctx.clearRect(0, 0, W2, H2);
              glyph(ctx, (c, x, y) => { c.fillStyle = '#17A673'; c.fillText(L.g, x, y); });
              if (HAS_G && !REDUCED) G.fromTo(ink, { scale: .92 }, { scale: 1, duration: .6, ease: 'elastic.out(1.2, .4)' });
              chime(); say.className = 'lsn-say ok'; say.textContent = STR.traced; go.disabled = false;
              setTimeout(once, AUTO + 500);   // right: on by itself, after the line has been read
            }
          }
          let gone = false; const once = () => { if (gone || !stage.contains(ex)) return; gone = true; next(); };
          ink.addEventListener('pointerdown', e => { if (ok) return; drawing = true; last = null; ink.setPointerCapture(e.pointerId); stroke(at(e)); e.preventDefault(); });
          ink.addEventListener('pointermove', e => { if (drawing) stroke(at(e)); });
          const end = () => { if (!drawing) return; drawing = false; last = null; check(); };
          ink.addEventListener('pointerup', end); ink.addEventListener('pointercancel', end);
          ex.querySelector('.lsn-erase').addEventListener('click', () => { if (ok) return; ctx.clearRect(0, 0, W2, H2); say.textContent = ''; go.disabled = true; });
          go.addEventListener('click', once);
          (document.fonts && document.fonts.load ? document.fonts.load(`700 40px ${fam}`) : Promise.resolve()).then(() => requestAnimationFrame(setup), () => requestAnimationFrame(setup));
        });
    }

    function close() {
      show(`<div class="lsn-body"><span class="lsn-big lsn-big--done" lang="ar">${L.fat}</span><p class="lsn-t">${STR.close}</p><p class="lsn-say ok">${STR.closeL}</p></div>
        <div class="lsn-act"><button class="lsn-again" type="button">${STR.again}</button></div>`,
        ex => { ex.classList.add('lsn-done'); ex.querySelector('.lsn-again').addEventListener('click', () => { step = 0; teach(); }); });
      if (onDone) onDone();
    }
    teach();
    return sec;
  }

  function featText() {
    const f = document.createElement('section'); f.className = 'feat'; f.setAttribute('aria-labelledby', 'feat-h');
    f.innerHTML = `<span class="feat-k">${STR.featK}</span><h2 id="feat-h">${STR.featH}</h2><p>${STR.featP}</p>`
      + (STR.featD ? `<p class="feat-d"><b aria-hidden="true"><svg class="ic"><use href="#i-check"/></svg></b><span>${STR.featD}</span></p>` : '');
    return f;
  }

  const shuffle = a => [...a].sort(() => Math.random() - .5);
  // a card's two connection points: where its line plugs in (top) and where the next one leaves (bottom, v36)
  const SOCKETS = '<i class="sring" aria-hidden="true"></i><i class="socket" aria-hidden="true"></i><i class="sring b" aria-hidden="true"></i><i class="socket b" aria-hidden="true"></i>';
  // takes n of each kind off the front of the pool (which keeps the rest) and makes the field's cards, kinds mixed
  function fieldCards(pool, n) {
    const take = (k, m) => pool[k].splice(0, m);
    return [
      ...take('letters', n.letters || 0).map(l => ['orb--letter', .46, `<span class="g" lang="ar">${l.g}</span><span class="n">${l.n}</span><span class="v" lang="ar">${l.v.map(s => `<span>${s}</span>`).join('')}</span>`]),
      ...take('forms', n.forms || 0).map(f => ['orb--lesson', .6, `<span class="k">${f.n}</span><span class="t">Quelle forme va ici&nbsp;?</span><span class="tiles" lang="ar"><span class="tile">${f.iso}</span><span class="tile on">${f.med}</span><span class="tile">${f.ini}</span></span><span class="play"><svg class="ic"><use href="#i-play"/></svg></span>`]),
      ...take('verses', n.verses || 0).map(v => ['orb--verse', .7, `<p class="ar" lang="ar">${v.ar}</p><span class="orb-lbl">${v.lbl}</span>`]),
      ...take('finds', n.finds || 0).map(f => ['orb--lesson orb--find', .62, `<span class="k">${f.lbl}</span><span class="t">${tr('Trouve le mot entendu', 'Find the word you heard')}</span><span class="tiles" lang="ar"><span class="tile on">${f.a}</span><span class="tile">${f.b}</span></span>`]),
      ...take('scenes', n.scenes || 0).map(([id, title]) => ['orb--isle orb--scene', .6, `<span class="orb-pic"><img src="assets/app/sc-${id}.webp" alt=""></span><span class="orb-lbl"><small>${tr('Histoire', 'Story')}</small>${title}</span>`])
    ].sort(() => Math.random() - .5);
  }
  // a lesson card changes height from one step to the next: its words follow it (below it on narrow screens, centred
  // beside it on wide ones), and on narrow screens how far the reader can steer down follows too (v36)
  function keepWords(tg, ft, side, ty, setMax) {
    let first = true;
    const fit = () => {
      const th = tg.offsetHeight, fh = ft.offsetHeight, fy = side ? ty + (th - fh) / 2 : ty + th + 40;
      ft.dataset.fy = fy;   // where they are going (read by the next leg's line)
      if (first || REDUCED) G.set(ft, { y: fy }); else G.to(ft, { y: fy, duration: .4, ease: 'power2.out', overwrite: 'auto' });
      first = false;
      if (!side) setMax(fy + fh - innerHeight + 32);
    };
    if (window.ResizeObserver) new ResizeObserver(fit).observe(tg);
  }
  /* v39, Ahmed: « there is a lag when the yellow node get hit and glows ». Measured: a 640–690 ms task right after
     the hit, the whole descent built in one go. The build is cheaper now (the line is sampled once into a table,
     not 80 times per card per try; the field's cards are put in the page together and measured in one pass, not
     one layout each), and it is done earlier, hidden, while the cards are still falling. */
  // a leg's line, sampled once: its x at a height (so the field keeps clear of it) and, v40, how much of it is drawn
  // when its tip is at a height (so the scroll can draw it down and back up)
  function table(path, L, x0) {
    const n = 160, ys = new Float32Array(n + 1), xs = new Float32Array(n + 1);
    for (let s = 0; s <= n; s++) { const q = path.getPointAtLength(L * s / n); ys[s] = q.y; xs[s] = q.x; }
    return {
      xAt: y => { let best = x0, bd = 1e9; for (let i = 0; i <= n; i++) { const dd = Math.abs(ys[i] - y); if (dd < bd) { bd = dd; best = xs[i]; } } return best; },
      lenAt: y => {
        if (y <= ys[0]) return 0;
        for (let i = 1; i <= n; i++) if (ys[i] >= y) return L * (i - 1 + (y - ys[i - 1]) / Math.max(1e-3, ys[i] - ys[i - 1])) / n;
        return L;
      }
    };
  }
  /* v51, Ahmed: « Because letters are randomly placed, sometimes we do not have a good placement at all, I think we
     need to have them better placed so it stays random but balanced ». Each card takes the best of a few random
     places that keep the field's own rules: clear of the lessons and their words as the eye sees them at the stops,
     and near cards clear of the line. "Best" means farthest from the cards already placed, as the eye sees them as
     they pass, their sizes and depths counted. It stays random, but spread evenly: no clumps, no empty stretches.
     Depths are dealt out too, one band each, the bands shuffled */
  function bestOf(n, gen, placed) {
    const W = innerWidth;
    let best = null, bs = -Infinity;
    for (let i = 0; i < n; i++) {
      const c = gen(); if (!c) continue;
      let m = placed.length ? Infinity : Math.random();
      // (a candidate may bring its place on the screen, X Y, and size there, pw ph; else they are worked out)
      const X = q => q.X ?? (W / 2 + (q.x - W / 2) * q.s), PW = q => q.pw ?? q.w * q.sc * q.s, PH = q => q.ph ?? q.h * q.sc * q.s;
      for (const p of placed) {
        const dx = Math.abs(X(c) - X(p)) / ((PW(c) + PW(p)) / 2);
        const dy = (c.Y !== undefined ? Math.abs(c.Y - p.Y) : Math.abs(c.y - p.y) * (c.s + p.s) / 2) / ((PH(c) + PH(p)) / 2);
        m = Math.min(m, Math.max(dx, dy));
      }
      if (m > bs) { bs = m; best = c; }
    }
    return best;
  }
  function mountCards(world, before, cards) {
    const frag = document.createDocumentFragment();
    const els = cards.map(([kind, cw, inner]) => {
      const c = document.createElement('div'); c.className = 'orb ' + kind; c.style.setProperty('--cw', (cw * rnd(.92, 1.1)).toFixed(2));
      c.setAttribute('aria-hidden', 'true'); c.innerHTML = `<div class="orb-i">${inner}</div>`; frag.appendChild(c); return c;
    });
    if (before) world.insertBefore(frag, before); else world.appendChild(frag);
    return els.map(c => ({ c, w: c.offsetWidth, h: c.offsetHeight }));   // one layout for them all
  }
  // a leg of the gold line: its hard edge, its face, and a soft glow under both that lights when its lesson is done
  function lineSvg(d, W, height, LW) {
    const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'line'); svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('width', W); svg.setAttribute('height', height); svg.setAttribute('viewBox', `0 0 ${W} ${height}`);
    const fid = 'lg' + Math.random().toString(36).slice(2, 7);
    svg.innerHTML = `<defs><filter id="${fid}" x="-20%" y="-5%" width="140%" height="110%"><feGaussianBlur stdDeviation="${LW * .9}"/></filter></defs>`
      + `<path class="glow" d="${d}" fill="none" stroke="#FFD27A" stroke-width="${LW * 2.6}" stroke-linecap="round" stroke-linejoin="round" filter="url(#${fid})" opacity="0"/>`
      + `<path d="${d}" fill="none" stroke="#C98D0C" stroke-width="${LW}" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 4)"/>`
      + `<path d="${d}" fill="none" stroke="#F5B027" stroke-width="${LW}" stroke-linecap="round" stroke-linejoin="round"/>`;
    const glow = svg.querySelector('.glow'), paths = [...svg.querySelectorAll('path:not(.glow)')], L = paths[1].getTotalLength();
    // (v40: the glow is drawn with the line, so when the scroll draws the line back up, its glow goes with it)
    [glow, ...paths].forEach(p => { p.style.strokeDasharray = `${L} ${L}`; p.style.strokeDashoffset = L; });
    return { svg, glow, paths, L };
  }

  function buildDescent() {
    const W = innerWidth, H = innerHeight, phone = W < 600, mid = midScreen();
    const nr = $('#hero-node').getBoundingClientRect(), nx = nr.left + nr.width / 2, ny = nr.top + nr.height / 2;
    const D = H * (phone ? 2.6 : 3), ty = ny + D;
    // where the card and its words go: side by side when there is room (the card left of centre), else stacked
    const CW = Math.min(360, W - 40), FW = Math.min(440, W - 40), side = W >= 900, GAP = W >= 1200 ? 72 : 48;
    const cardLeft = side ? (W - (CW + GAP + FW)) / 2 : (W - CW) / 2, tx = cardLeft + CW / 2, TW = CW;
    const el = document.createElement('div'); el.className = 'descent';
    const world = document.createElement('div'); world.className = 'world'; el.appendChild(world);
    front.after(el);
    // the squiggle: from the node, down, swinging side to side, to the card's top
    const N = Math.max(5, Math.round(D / (H * .3))), amp = Math.min(W * .2, phone ? 90 : 230);
    const pts = [[nx, ny], [nx, ny + H * .12]];
    for (let i = 1; i < N; i++) {
      const f = i / N, cx = nx + (tx - nx) * f;
      pts.push([Math.max(W * .1, Math.min(W * .9, cx + (i % 2 ? 1 : -1) * amp * rnd(.7, 1.05))), ny + H * .12 + (D - H * .12) * f]);
    }
    pts.push([tx, ty - H * .14], [tx, ty]);
    const d = smooth(pts), LW = phone ? 10 : 14;
    const { svg, glow, paths, L } = lineSvg(d, W, ty + H, LW);
    world.appendChild(svg);
    const tb = table(paths[1], L, pts[0][0]), lineX = tb.xAt;
    // the field (v34): mostly Arabic — letters, shapes, verses, a word to find — and a few stories, at many depths,
    // floating; near ones keep clear of the line. Desktop 18 (8 letters, 2 shapes, 4 verses, 1 word, 3 stories),
    // phones 10 (5, 1, 2, 1, 1); the order is shuffled so the kinds mix down the whole descent
    // every pool shuffled once for the whole descent: this field takes from the front, the next leg's from what is
    // left (v36), so no card shows twice
    const pool = { letters: shuffle(FIELD.letters), forms: shuffle(FIELD.forms), verses: shuffle(FIELD.verses), finds: shuffle(FIELD.finds), scenes: shuffle(SCENES) };
    const cards = fieldCards(pool, phone ? { letters: 5, forms: 1, verses: 2, finds: 1, scenes: 1 } : { letters: 8, forms: 2, verses: 4, finds: 1, scenes: 3 });
    // the card the line plugs into, and its words: placed first, so the field can keep clear of them
    const tg = document.createElement('div'); tg.className = 'target';
    tg.appendChild(lessonCard(() => lessonDone(1)));
    tg.insertAdjacentHTML('beforeend', SOCKETS);
    const ft = featText();
    if (!side) { tg.classList.add('stack'); ft.classList.add('stack'); }
    world.append(tg, ft);
    const tw = tg.offsetWidth, th = tg.offsetHeight, fh = ft.offsetHeight;
    G.set(tg, { x: tx - tw / 2, y: ty, z: 2, force3D: true });
    const fy = side ? ty + (th - fh) / 2 : ty + th + 40, fx = side ? cardLeft + CW + GAP : 60;
    G.set(ft, { x: fx, y: fy, z: 2, force3D: true });
    G.set(tg.querySelectorAll('.socket'), { scale: 0 });
    keepWords(tg, ft, side, ty, m => grow(descent, m));
    // the zone the field keeps clear of, around the card and its words
    const zL = Math.min(cardLeft, fx) - 30, zR = Math.max(cardLeft + CW, fx + ft.offsetWidth) + 30, zT = ty - H * .15, zB = Math.max(ty + th, fy + fh) + H * .15;
    const zT0 = ty - 40, zB0 = Math.max(ty + th, fy + fh) + 30;   // the lesson and its words themselves
    // where the camera rests: side by side, the card in the middle of the screen; stacked, the card's top just under
    // the header with a little of the line showing, and the reader can steer down to the words (camMax)
    const camEnd = side ? ty + th / 2 - mid : ty - hdrH() - (innerHeight < 820 ? 28 : 56);   // (v78: 28 on a short phone)
    const camMax = side ? camEnd : Math.max(camEnd, fy + fh - H + 32);
    const bobs = [], placed = [], bands = shuffle(cards.map((_, k) => k));
    mountCards(world, tg, cards).forEach(({ c, w, h }, k) => {
      const z = -650 + 910 * (bands[k] + rnd(.15, .85)) / cards.length, near = z > -200, half = w * .5 * (PERSP / (PERSP - z));
      // spread down the whole descent; beside the card and its words only where there is room to keep clear of
      // them (wide screens), otherwise the field ends above them
      const roomL = zL - W * .02 > half * 2, roomR = W * .98 - zR > half * 2, besideOk = roomL || roomR;
      const yEnd = besideOk ? zB : zT - H * .05;
      let y = ny + H * .45 + (yEnd - ny - H * .45) * (k + rnd(.1, .9)) / cards.length;
      const sc = rnd(.85, 1.2), s = PERSP / (PERSP - z);
      // (v62) the highest a card may sit: its top below the screen's bottom when the descent first shows (camera at 0)
      const yMin = Math.max(ny + H * .45, H / 2 + (H / 2 + 40 + h * s * sc * .7) / s);
      y = Math.max(y, yMin);
      const place = () => {
        const lx = lineX(y);
        if (y > zT) return (roomL && (!roomR || Math.random() < .5)) ? rnd(W * .02 + half, zL - half) : rnd(zR + half, W * .98 - half);
        if (near) { // the side of the line with more room, far enough not to cross it
          const left = lx > W / 2, gap = half + LW + 40;
          return left ? rnd(Math.min(W * .05 + w / 2, lx - gap), lx - gap) : rnd(lx + gap, Math.max(W * .95 - w / 2, lx + gap));
        }
        return rnd(W * .02, W * .98);
      };
      let x = place();
      // as the eye sees it at the camera's rest (depth pulls far cards toward the middle of the screen): a card that
      // would land on the lesson or its words goes higher up the descent instead, out of that last view
      const hits = () => {
        const px = W / 2 + (x - W / 2) * s, py = H / 2 + (y - camEnd - H / 2) * s, hw = w * s * sc * .62, hh = h * s * sc * .62;
        return px + hw > zL && px - hw < zR && py + hh > zT0 - camEnd && py - hh < zB0 - camEnd;
      };
      // (v51) the best of 16 places that keep the rules, the old way only if none does
      const p = bestOf(16, () => { y = rnd(yMin, Math.max(yMin + 1, yEnd)); x = place(); return hits() ? null : { x, y, z, s, w, h, sc }; }, placed);
      if (p) { x = p.x; y = p.y; } else for (let tries = 0; tries < 6 && hits(); tries++) { y = rnd(yMin, Math.max(yMin + 1, zT - H * .9)); x = place(); }
      placed.push({ x, y, z, s, w, h, sc });
      G.set(c, { x: x - w / 2, y: y - h / 2, z, scale: sc, rotationX: rnd(-10, 10), rotationY: rnd(-16, 16), rotationZ: rnd(-12, 12), force3D: true });
      bobs.push(G.to(c, { y: `+=${rnd(10, 18)}`, rotationZ: `+=${rnd(-4, 4)}`, duration: rnd(2.4, 3.8), ease: 'sine.inOut', yoyo: true, repeat: -1, delay: rnd(0, 1) }));
    });
    // v40: the leg as the way knows it: from the node (y0) down to the card (tipLen), then the camera settles (S)
    return { el, world, paths, L, glow, tg, ft, th, tx, ty, side, cardLeft, camEnd, camMax, bobs, pool, LW, zone: [zL, zR, zT0, zB0],
      id: 'leg1', lenAt: tb.lenAt, y0: ny, H, ts: .62 * H, tipLen: ty - ny, S: Math.max(0, camEnd - (ty - .62 * H)), dur: phone ? 4 : 4.6, low: () => 0 };
  }

  // built ahead, hidden, while the cards fall (v39): the hit and the glow then run on a free main thread. v40: the
  // first leg joins the way here, and the falling cards learn when the camera's way down takes them off the screen
  function prebuild() {
    if (descent) return;
    descent = buildDescent(); descent.el.style.visibility = 'hidden';
    J.segs.push(legSeg(descent)); J.tPlug = T_DESC + descent.dur; rainExits();
  }
  // a lesson card's height changes from step to step: how far down its stop reaches follows it, and if the reader is
  // already further on, the way after it moves with it
  // v43: the change glides (0.4 s, with the words), so a reader down at the words is carried with them, never jumped
  // (it leapt 33 px on a phone when the lesson's closing step came in shorter than the steps before it)
  function grow(g, m) {
    if (!g) return;
    const to = Math.max(g.camEnd, m);
    const step = v => {
      const was = g.camMax; g.camMax = v;
      const d = v - was; if (!d || !J.on) return;
      const end = segOff(g.id) + legLen(g), oldEnd = end - d;
      if (J.v >= oldEnd - .5) { J.v += d; J.want += d; }          // at its end, or further on: carried along
      else if (J.v > end) { J.v = end; J.want = Math.min(J.want, end); }
    };
    if (!J.on || REDUCED || !HAS_G || Math.abs(to - g.camMax) < .5) { step(to); return; }
    const st = { v: g.camMax };
    if (g.growTw) g.growTw.kill();
    g.growTw = G.to(st, { v: to, duration: .4, ease: 'power2.out', onUpdate: () => step(st.v) });
  }

  /* ---------------- v36: a finished lesson lights up, and the line goes on to the verse ----------------
     Ahmed (2026-11-05): « when the lesson finishes -> A new connection point is unlocked in the bottom of the card and
     the scroll continue with the yellow line continuing to the next card, sitting to the right with text on the left »
     then « when the lesson finishes make the lesson card and previous yellow line glow a little like the node. When
     the yellow line goes down again amongst floating cards. Go ». The second stop is the verse (his pick).
     · Done: the card lights (a soft gold glow behind it) and its line glows; 0.9 s later the bottom connection point
       pops with a ring; 1.6 s later the line sets off from it.
     · The second leg: the same gold squiggle, down about two and a half screens through a new field (no card already
       shown in the first), to the verse lesson on the right, its words on the left; the camera follows the tip and
       rests with the card in the middle. Then the reader steers again, over the whole way. */
  let camZ = 0, camX = 0;   // the camera's way forward (v39) and its glide onto the flight's axis (v41)
  function lessonDone(k) {
    if (!descent) return;
    const g = k === 1 ? descent : descent.leg2;
    if (!g || g.lit) return; g.lit = true;
    g.tg.classList.add('lit');
    if (REDUCED) g.glow.style.opacity = .6; else G.fromTo(g.glow, { opacity: 0 }, { opacity: .6, duration: 1, delay: .2, ease: 'sine.out' });
    G.delayedCall(REDUCED ? 0 : .9, () => setBottom(g, true));
    // what comes next is there already (laid out when the line plugged in, v49); the run goes on by itself only if
    // the reader is still at this card and hasn't scrolled on themselves
    const next = ensureNext(k);
    if (!next) return;
    J.pending = G.delayedCall(REDUCED ? .1 : 1.2, () => {
      J.pending = null;
      if (!J.on || !J.segs.includes(next) || J.want < segOff(g.id) + g.tipLen + g.S - 120) return;
      const o = segOff(next.id);
      if (REDUCED) { J.v = J.want = k === 1 ? o + next.g.tipLen + next.g.S : o + next.len(); return; }
      autoplay(k === 1 ? legSteps(next.g) : voySteps(next.V));
    });
  }

  /* v49, Ahmed: « I want to make lessons optional, allow scroll to continue ». A lesson no longer ends the way: the
     scroll goes on past a card whether or not its lesson is done. So what comes after a card is laid out as soon as
     the line plugs into it (the cards keep one height now, so they can be measured at any time), and at once if the
     reader scrolls on before then. A card's bottom point opens when its lesson is done, or as soon as the next line
     sets off from it. Doing the lesson still lights the card and its line, and still plays the way on by itself.
     (v43's wait for the card to settle on its closing step, and its pinned point, are no longer needed.) */
  function ensureNext(k) {
    if (!J.on || !descent) return null;
    if (k === 1) {
      if (!descent.leg2) { descent.leg2 = buildLeg2(); J.segs.push(legSeg(descent.leg2)); }
      if (!voyage) voyage = buildVoyage();   // v44: the flight's cards are there from now on, deep in the background
      return J.segs.find(x => x.id === 'leg2');
    }
    if (!descent.leg2) ensureNext(1);
    let seg = J.segs.find(x => x.id === 'voy');
    if (!seg) { seg = voySeg(readyVoyage(voyage || (voyage = buildVoyage()))); J.segs.push(seg); }
    if (!J.segs.some(x => x.id === 'sky')) J.segs.push(skySeg(voyage));   // (v56)
    return seg;
  }
  // a card's bottom point: open when its lesson is done, or while the next line leaves from it
  function setBottom(g, on) {
    if (!g) return;
    on = on || !!g.lit;
    if (on === !!g.bOn) return; g.bOn = on;
    const sb = g.tg.querySelector('.socket.b'), rb = g.tg.querySelector('.sring.b');
    if (REDUCED || !HAS_G) { if (HAS_G) G.set(sb, { scale: on ? 1 : 0 }); return; }
    G.to(sb, { scale: on ? 1 : 0, duration: on ? .38 : .22, ease: on ? 'back.out(3)' : 'power2.in', overwrite: true });
    if (on) G.fromTo(rb, { scale: 1, opacity: .8 }, { scale: 4, opacity: 0, duration: 1.1, ease: 'power2.out' });
  }

  /* ---------------- v38: forward, across a field of cards, into Bilal's story ----------------
     Ahmed (2026-11-05): « same start as the other one but this time we do not go down but we go forward across a
     field of cards passing them toward a story card, the bilal story card. The story card should be a window into
     the full bleed scene of bilal story, we zoom into that window into a full scenery with him on the right on the
     kaaba facing a big crowd and doing adan. Hero text for this scene should be about the story feature. Go »
     · Same start: the verse card lights, its bottom point opens; a short stretch of line runs down to the bottom of
       the screen, where it becomes a road laid on a floor that runs forward into the distance.
     · The flight: the camera moves along z (5.4 s), through a field of cards on every side (mostly stories this
       time, what the two fields left), each turned a little toward the way; a card is let go before it reaches the
       camera.
     · The window: Bilal's story card is a frame whose window has the screen's own shape; the scene is a plane 600
       units behind it, 1.6 × the screen, so it shifts with depth through the window as the camera comes. The camera
       passes the frame and stops where the scene fills the screen; a flat full-bleed copy takes over, settles from
       1.185 × to 1 ×, and the words come in.
     · The scene: wide screens get a wide drawing made for this (GPT Image 2 from the app's own page as reference:
       nur-257/art/bilal-wide), Bilal on the Kaaba at the right, facing the crowd; tall screens get the app's page
       itself (story-bilal-p7), Bilal at the top, the sand below for the words.
     · The words (the story feature, the hero recipe: headline 5–8 words, a longer sub): « 3 · HISTOIRES », « Leurs
       histoires, comme si tu y étais. », and « Écouter ce passage »: Andre reads this page in French, the app's
       own take, its words shown as he reads. */
  // (launch, W1) featP's last sentence: the Sunnah lessons, not the Situations (hidden for launch, #280)
  const STR3 = {
    featK: '3 · Histoires', featH: 'Les histoires derrière les versets.',
    featP: 'Prophètes et compagnons, racontés à voix haute en grandes pages illustrées, d’après le Coran et les récits authentiques. Ici, Bilal, debout sur la Kaaba. Tu apprends aussi les paroles de la sunna, pour pratiquer les bonnes manières au quotidien.',
    listen: 'Écouter ce passage'
  };
  // (v73) English: the scene's text; no « listen » (the demo has Bilal's Kaaba page narrated in French only)
  if (EN) Object.assign(STR3, { featK: '3 · Stories', featH: 'The stories behind the verses.',
    featP: 'The prophets and companions, told aloud on large illustrated pages, from the Quran and authentic reports. Here, Bilal stands on the Kaaba. You also learn the words of the sunnah, to put good manners into practice every day.', listen: '' });
  SOUNDS['bilal-kaaba'] = { label: `Bilal · ${FIELD.bilal.title}`, files: ['story-bilal-fr-p3-b0', 'story-bilal-fr-p3-b1'] };
  let voyage = null;
  // v54: the scene redrawn to the board Ahmed validated (nur-257/art/bilal-epic): the Kaaba as it stood in 630, true scale,
  // the valley, a low camera in the crowd. Bilal's head sits at 29 % of the wide picture, clear of the header even on 21:9
  const sceneImg = () => (innerWidth / innerHeight >= 1 ? 'assets/app/bilal-epic-wide-2.webp' : 'assets/app/bilal-epic-tall-2.webp');

  /* v39, Ahmed: « the transition between going down and forward should be seamless, not like today a fade
     transition ». One space now: the forward journey is built inside the descent's own world, and the camera simply
     moves on along z. The line runs down from the verse card and out under the bottom of the screen, where the
     ground is; there it carries on as a road laid on that ground, running away toward Bilal's story card. As the
     camera goes forward, everything on the page (the cards, the lessons, the lines) passes it and is let go just
     before it would reach the lens; nothing fades out of a separate layer. The road is laid in short pieces so each
     can be let go as the camera passes over it. */
  function bezier(p0, p1, p2, p3, t) { const u = 1 - t; return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3; }

  /* v41, Ahmed: « the verse card and text still fade away, they shouldn't, we should pass between them + the story card
     is too big, it should be a normal sized card that we enter ».
     · The flight's axis is the gap between the verse card and its words. It is the gap between them on wide screens,
       and the gap under the card on narrow ones. While the line goes down to the ground, the camera glides onto that
       axis, then flies straight through. Card and words grow and slide off past the edges of the screen; neither fades.
     · Bilal's card is a story card like the others in the field, a little larger, waiting at the end of the road. Its
       picture is a window onto the scene, as if 600 units behind the card. The camera stops when the window covers the
       screen; the scene then settles from 1.2 × to 1 ×.
     v44, Ahmed: « the yellow line is segmented and not smooth and the cards we are going towards are fading in, I don't
     want that, the cards should present in background from the start ».
     · The flight's cards and Bilal's card are laid out as soon as the second leg is, deep in the background: they
       rise into view as the camera comes down to the verse, and nothing fades in. In the picture, the scene is drawn
       inside the card itself (with the depth worked out each frame); once the window is large, the flat full-bleed
       copy, clipped to it, takes over, drawing the same thing sharp however close the camera comes.
     · The road is one smooth ribbon: 90 short flat pieces with round ends, overlapping, a gold face over a darker rim,
       no outline of their own (46 outlined pieces showed every joint). */
  function buildVoyage() {
    const L2 = descent.leg2, W = innerWidth, H = innerHeight, phone = W < 600, P = PERSP, world = descent.world;
    const cam0 = L2.camMax;                                    // the camera's height at the verse's stop
    const wx = Number(G.getProperty(L2.ft, 'x')), wy = Number(L2.ft.dataset.fy || G.getProperty(L2.ft, 'y'));
    const cx = L2.side ? (wx + L2.ft.offsetWidth + L2.cardLeft) / 2 : W / 2;        // the axis: through the gap
    const cy = L2.side ? cam0 + H / 2 : (L2.ty + L2.tg.offsetHeight + wy) / 2;
    const DIST = phone ? 4200 : 6000, zW = -DIST, Dz = 600, zS = zW - Dz;
    const floorY = cy + H / 2 + 140;                           // the ground: just under the bottom of the screen
    const sW0 = P / (P - zW);
    // everything of the flight's own sits in one group, so that on narrow screens, where the axis is only known once
    // the verse's closing step is in, it can all be moved onto it
    const group = document.createElement('div'); group.className = 'vgroup'; group.setAttribute('aria-hidden', 'true');
    world.appendChild(group);
    // Bilal's story card, its picture's middle on the axis
    const bc = document.createElement('div'); bc.className = 'orb orb--isle orb--scene orb--bilal';
    bc.style.setProperty('--cw', '.6'); if (H > W) bc.classList.add('tall');
    bc.innerHTML = `<div class="orb-i"><span class="orb-pic"><i class="bwin"><i class="bvista" style="background-image:url(${sceneImg()})"></i></i></span><span class="orb-lbl"><small>${tr('Histoire', 'Story')}</small>${FIELD.bilal.title}</span></div><i class="bring"></i><i class="bsock"></i>`;
    group.appendChild(bc);
    // v48, Ahmed: « Ratio between line and dot is not respected for story card ». A lesson card's dot is 26 px on a
    // 14 px line (10 on phones), with a 4 px cream ring and a 4 px hard edge; the road is LWr wide, so Bilal's dot, ring
    // and edge are the same multiples of it (in the card's own units, the card being scaled by bsc). The title gets
    // room at the bottom for the half of the dot that sits on the card (set before the card is measured)
    const LWr = phone ? 18 : 26, bsc = phone ? 1.9 : 2.2;
    { const k = LWr / descent.LW, d = 26 * k / bsc, e = 4 * k / bsc, rb = 3 * k / bsc;
      Object.assign(bc.querySelector('.bsock').style, { width: d + 'px', height: d + 'px', margin: `${-d / 2}px 0 0 ${-d / 2}px`, boxShadow: `0 ${e}px 0 #C98D0C, 0 0 0 ${e}px #FFF6E2` });
      Object.assign(bc.querySelector('.bring').style, { width: d + 'px', height: d + 'px', margin: `${-d / 2}px 0 0 ${-d / 2}px`, borderWidth: rb + 'px' });
      bc.querySelector('.orb-lbl').style.paddingBottom = (d / 2 + e + 4).toFixed(1) + 'px';
      G.set(bc.querySelector('.bsock'), { scale: 0 }); }
    const bw = bc.offsetWidth, bh = bc.offsetHeight, br = bc.getBoundingClientRect(), wr = bc.querySelector('.bwin').getBoundingClientRect();
    const pcx = wr.left - br.left + wr.width / 2, pcy = wr.top - br.top + wr.height / 2;
    G.set(bc, { x: cx - bw / 2 - (pcx - bw / 2) * bsc, y: cy - bh / 2 - (pcy - bh / 2) * bsc, z: zW, scale: bsc, force3D: true });
    if (phone) bc.style.visibility = 'hidden';   // (v78) on a phone it stood, far and small, over stop 2's words: it waits (voyAt)
    const winW = wr.width * bsc, winH = wr.height * bsc, R = 10 * bsc;
    // the camera stops where the window covers the screen; the scene behind it then shows at 1.2 × the screen
    const k = 1.04 * Math.max(W / winW, H / winH), zpEnd = P * (1 - 1 / k), camF = zpEnd - zW;
    const s0 = 1.2, SW = s0 * W / (P / (P - (zpEnd - Dz)));
    // the scene inside the picture: the scene's own box (the screen's shape, SW wide in the world), in the card's units
    const vista = bc.querySelector('.bvista'), vw = SW / bsc, vh = SW * H / W / bsc;
    Object.assign(vista.style, { width: vw + 'px', height: vh + 'px', marginLeft: -vw / 2 + 'px', marginTop: -vh / 2 + 'px' });
    // the road on the ground: a gentle S from under the screen to the card's foot, a gold face over a darker rim.
    // v45, Ahmed: « the yellow line stops too short before the story card, it should connect like for other cards ».
    // At the card's foot it curves up off the ground (a quarter circle) and rises, just behind the card, into a point
    // on the card's bottom edge: the card's own dot, like the lesson cards' (the card, in front, covers the line's end)
    const n = 90, Rb = 140, zR = zW - 4, ySock = cy + (bh - pcy) * bsc, pts = [];
    // (the S swings out and comes back already lined up with the card, then runs straight on, so the road meets the
    // curve up head on, with no corner)
    const zS0 = zR + Rb + 900;
    for (let i = 0; i <= n; i++) { const t = i / n; pts.push([bezier(cx, cx + 320, cx, cx, t), floorY, bezier(0, -DIST * .28, -DIST * .55, zS0, t)]); }
    for (let j = 1; j <= 6; j++) pts.push([cx, floorY, zS0 - 900 * j / 6]);
    for (let j = 1; j <= 8; j++) { const ph = j / 8 * Math.PI / 2; pts.push([cx, floorY - Rb + Rb * Math.cos(ph), zR + Rb - Rb * Math.sin(ph)]); }
    for (let j = 1; j <= 5; j++) pts.push([cx, floorY - Rb + (ySock - (floorY - Rb)) * j / 5, zR]);
    const frag = document.createDocumentFragment(), bars = [];
    // a piece between two points: laid flat along the ground, tilted through the curve, upright on the rise; its rim
    // sits a little behind its face (under it on the ground, behind it on the rise)
    const piece = (cls, wd, [x0, y0, z0], [x1, y1, z1], off) => {
      const len = Math.hypot(x1 - x0, y1 - y0, z1 - z0) + wd;
      const a = Math.atan2(x1 - x0, -(z1 - z0)) * 180 / Math.PI, th = Math.atan2(Math.hypot(x1 - x0, z1 - z0), -(y1 - y0)), thd = th * 180 / Math.PI;
      const mx = (x0 + x1) / 2, my = (y0 + y1) / 2 + Math.sin(th) * off, mz = (z0 + z1) / 2 - Math.cos(th) * off;
      const b = document.createElement('i'); b.className = cls;
      Object.assign(b.style, { width: wd + 'px', height: len.toFixed(1) + 'px', visibility: 'hidden', transform: `translate3d(${(mx - wd / 2).toFixed(1)}px, ${(my - len / 2).toFixed(1)}px, ${mz.toFixed(1)}px) rotateY(${(-a).toFixed(2)}deg) rotateX(${thd.toFixed(2)}deg)` });
      frag.appendChild(b); return { el: b, z: mz };
    };
    for (let i = 0; i < pts.length - 1; i++) {
      const end = pts[i][2] < zR + Rb + 200;   // the end by the card: the camera never reaches it, so it stays to the last
      bars.push({ ...piece('rd rd--rim', LWr + 8, pts[i], pts[i + 1], 3), bar: i, end }, { ...piece('rd', LWr, pts[i], pts[i + 1], 0), bar: i, end });
    }
    group.appendChild(frag);
    /* v58, Ahmed: « for the second empty space I want words to appear along the path in the left and right, you can
       choose the words, I'll challenge them later ». Eight words stand at eye level beside the road, left and right in
       turn, turned a little toward it, each written letter by letter as the line's tip reaches it (wordsAt); the road
       index each stands by is kept, and its place along the road measured with the road's (readyVoyage) */
    /* v59, Ahmed: « words between verse card and bilal card needs to sell the outcome ». What the reader comes away
       with, in order, from the first letter to reading: short phrases, two lines each ('|' breaks them) */
    // (v70: #266 §6.2, Ahmed's eight, in his order)
    const WORDS = ['Apprends à lire|le Coran.', 'Une méthode simple,|pas à pas.', 'Des leçons courtes|et ludiques.', 'Révise et retiens|tes sourates.', 'Récite,|Nūr t’écoute.', 'Écoute les histoires|des prophètes.', 'Progresse|chaque jour.', 'Fais du Coran|une habitude.'];
    if (EN) WORDS.splice(0, WORDS.length, 'Learn to read|the Quran.', 'A simple method,|step by step.', 'Short, playful|lessons.', 'Review your surahs|and keep them fresh.', 'You recite.|Nūr listens.', 'Listen to the stories|of the prophets.', 'Make progress|every day.', 'Make the Quran|a habit.');
    const words = WORDS.map((t, k) => {
      const i = Math.round(phone ? 34 + k * 6.23 : 30 + k * 6.8), z = pts[i][2], side = k % 2 ? 1 : -1;   // (from once the verse card and its words are behind; v78: on a phone, once they are gone)
      const el = document.createElement('div'); el.className = 'vword'; el.setAttribute('aria-hidden', 'true');
      // (one line on wide screens, where two-line blocks stacked into each other in depth; two on phones. v70: #266's
      // phrases run to 35 characters, and on one line the long ones were drawn up to 40 % smaller than the short (scale
      // 0.63 against 1.09 at 1440), so a side phrase past 25 characters breaks at its '|' on wide screens too (0.90–1.31);
      // the big last one stays on one line)
      const two = phone || (t.length > 26 && k < WORDS.length - 1);
      el.innerHTML = (two ? t : t.replace('|', ' ')).split('|').map(line => [...line].map(c => `<span>${c === ' ' ? '&nbsp;' : c}</span>`).join('')).join('<br>');
      group.appendChild(el);
      // (v62) the last phrase is the big one: the whole promise, larger, centred above the way, just before the story
      const last = k === WORDS.length - 1;
      if (last) el.classList.add('vword--big');
      const ww = el.offsetWidth, wh = el.offsetHeight, sc = last ? Math.min(phone ? .95 : 2.4, (phone ? 300 : 980) / ww) : Math.min(phone ? .6 : 1.5, (phone ? 190 : 640) / ww);   // (no wider than 640 units, 190 on phones)
      // (beside the camera's axis, which the road swings across: its near edge clear of the middle, however long the
      // phrase, so none ever stands over Bilal's card)
      // (the four on each side at four heights: the one passing and the one being written never share a row)
      const lv = ((k >> 1) + (k & 1)) & 3, dy = (phone ? [-300, -40, -170, 90] : [-220, 80, -70, 190])[lv];
      if (last) { G.set(el, { x: cx - ww / 2, y: cy - wh / 2 + (phone ? -330 : -250), z, scale: sc, force3D: true }); return { el, i, s: 0, p: -1, letters: [...el.querySelectorAll('span')] }; }
      G.set(el, { x: cx + side * ((phone ? 120 : 300) + ww * sc / 2) - ww / 2, y: cy - wh / 2 + dy + rnd(-15, 15), z, scale: sc, rotationY: -side * 16, force3D: true });
      return { el, i, s: 0, p: -1, letters: [...el.querySelectorAll('span')] };
    });
    // the field: what the two descents left, mostly stories, on every side of the way, turned a little toward it;
    // every card stands clear of the way ahead, so none ever crosses Bilal's card
    // ... and, seen from the verse's stop, none sits behind the verse card or its words (white words over a cream card
    // can't be read): such a card goes further out to the side until it is clear (v44)
    const cards = fieldCards(descent.pool, phone ? { scenes: 6, verses: 2, finds: 1 } : { scenes: 10, verses: 3, finds: 1 });
    const th2 = Math.max(L2.tg.offsetHeight, 420), fw2 = L2.ft.offsetWidth, fh2 = L2.ft.offsetHeight;
    const zones = [[L2.cardLeft - 24, L2.ty - cam0 - 30, L2.cardLeft + L2.tg.offsetWidth + 24, L2.ty + th2 - cam0 + 40], [wx - 24, wy - cam0 - 24, wx + fw2 + 24, wy + fh2 - cam0 + 24]];
    const clear = (x, y, w, h, sc, s) => {
      const X = W / 2 + (x - W / 2) * s, Y = H / 2 + (y - cam0 - H / 2) * s, hw = w * sc * s * .58, hh = h * sc * s * .58;
      return !zones.some(([l, t, r, b]) => X + hw > l && X - hw < r && Y + hh > t && Y - hh < b);
    };
    const vplaced = [];
    mountCards(group, null, cards).forEach(({ c, w, h }, k) => {
      const side = k % 2 ? 1 : -1, sc = phone ? rnd(1.3, 1.7) : rnd(1.5, 2.1);
      const z = -900 - (DIST - 1600) * (k + rnd(.15, .85)) / cards.length, s = P / (P - z);
      const xMin = Math.max(W * .24, (bw * bsc / 2 * sW0 + 24) / s) + w * sc / 2;
      // (a far card barely moves on the screen however far out it goes, so it may go higher or lower too; one that
      // finds no clear place is left out: on a small screen the field is smaller)
      // (v51) of 30 tries, the clear one most spread from the others as the eye sees them from the verse's stop
      let tries = 0;
      const p = bestOf(30, () => {
        const t = tries++, x = cx + side * rnd(xMin, xMin + W * (.5 + t * .12)), y = cy + rnd(-H * (.55 + t * .12), H * (.2 + t * .06));
        return clear(x, y, w, h, sc, s) ? { x, y, X: W / 2 + (x - W / 2) * s, Y: H / 2 + (y - cam0 - H / 2) * s, pw: w * sc * s, ph: h * sc * s } : null;
      }, vplaced);
      if (!p) { c.remove(); return; }
      vplaced.push(p); const { x, y } = p;
      G.set(c, { x: x - w / 2, y: y - h / 2, z, scale: sc, rotationY: -side * rnd(14, 34), rotationX: rnd(-8, 8), rotationZ: rnd(-10, 10), force3D: true });
    });
    // the scene, the words, the caption: ready and hidden
    const full = document.createElement('div'); full.className = 'scene-full'; full.style.backgroundImage = `url(${sceneImg()})`; full.style.visibility = 'hidden';
    descent.el.after(full);
    const hero = document.createElement('section'); hero.className = 'story-hero'; hero.setAttribute('aria-labelledby', 'story-h'); hero.style.visibility = 'hidden';
    hero.innerHTML = `<div class="sh-top"><span class="feat-k">${STR3.featK}</span><h2 id="story-h">${STR3.featH}</h2></div><div class="sh-bot"><p>${STR3.featP}</p>`
      + (STR3.listen ? `<button class="lsn-listen" type="button" aria-label="${STR3.listen}"><svg class="ic" aria-hidden="true"><use href="#i-play"/></svg><span>${STR3.listen}</span></button>` : '') + '</div>';
    const cap = document.createElement('p'); cap.className = 'story-cap'; cap.setAttribute('aria-live', 'polite');
    full.after(hero, cap);
    // v56: the sky above the scene and its stars (see skySeg), laid out now with the rest, hidden, and the words split
    // into letters so they can come apart. (v55's plain page past the scene, the proofs and the closing call, waits for
    // the stars to lead somewhere: afterSeg is kept for it.)
    const sky = buildSky(full);
    const letters = splitLetters(hero);
    const fitCap = () => cap.style.setProperty('--hero-h', hero.querySelector('.sh-bot').offsetHeight + 'px'); fitCap(); addEventListener('resize', fitCap);
    const btn = hero.querySelector('.lsn-listen');
    if (btn) btn.addEventListener('click', () => {
      if (Player.owns(btn)) { Player.stop(); return; }
      Player.play(SOUNDS['bilal-kaaba'].files, { label: SOUNDS['bilal-kaaba'].label, owner: btn,
        onItem: i => { cap.textContent = FIELD.bilal.beats[i] || ''; cap.classList.add('on'); }, onEnd: () => cap.classList.remove('on') });
    });
    const V = { group, card: bc, vista, bars, roadPts: pts, words, full, hero, cap, btn, sky, letters, hdrH: $('.hdr').offsetHeight, cx, cy, cy0: cy, zW, zS, camF, winW, winH, R, SW, s0, bsc, P, W, H, LW: descent.LW,
      Vs: 200, Vr: 400, Vt: 400, VA: 600, Dh: phone ? 900 : 1200, Wd: 500, vw: phone ? 1200 : 1500, near: P * .62, soft: P * .26 };
    winAt(V);
    return V;
  }

  // the verse lesson done (its card settled on its closing step): the line on from its bottom point, the axis made
  // exact (narrow screens: the gap under the card, now that its height is final), and the list of all the camera passes
  function readyVoyage(V) {
    const L2 = descent.leg2, W = V.W, H = V.H, world = descent.world;
    if (!L2.side) {
      const wy = Number(L2.ft.dataset.fy || G.getProperty(L2.ft, 'y')), cy = (L2.ty + L2.tg.offsetHeight + wy) / 2, d = cy - V.cy0;
      if (Math.abs(d) > .5) {
        const st = { d: V.cy - V.cy0 }, set = () => { V.cy = V.cy0 + st.d; G.set(V.group, { y: st.d }); winAt(V); };
        if (REDUCED || !HAS_G) { st.d = d; set(); } else G.to(st, { d, duration: .5, ease: 'power2.inOut', onUpdate: set });
      }
      V.cyEnd = cy;
    } else V.cyEnd = V.cy;
    const cx = V.cx, floorY = V.cyEnd + H / 2 + 140;
    // the line goes on from the verse card's bottom point, down past the bottom of the screen, onto the ground. On
    // narrow screens that point is the bottom-left corner, and the line first runs down the margin past the words
    const sx = L2.side ? L2.tx : L2.cardLeft + 28, sy = L2.ty + L2.tg.offsetHeight;
    const wb = Number(L2.ft.dataset.fy || G.getProperty(L2.ft, 'y')) + L2.ft.offsetHeight;
    const sp = L2.side ? [[sx, sy], [sx, sy + 60], [cx, floorY - 170], [cx, floorY]] : [[sx, sy], [sx, wb + 24], [(sx + cx) / 2, floorY - 40], [cx, floorY]];
    V.stretch = lineSvg(smooth(sp), W, floorY + 60, V.LW);
    /* v46, Ahmed: « Yellow line should keep same pace and not go faster before the story card ». The road used to be laid
       with the camera's flight, which gathers speed, and its last pieces were longer: it sped up toward the card.
       v47, Ahmed: « Camera isn't following anymore? » (v46 drew the whole road first, the camera waiting). Now:
       · the line goes down from the verse card at PACE px a second on the screen (what lies under the screen's bottom
         is drawn at once, unseen);
       · then its tip runs along the road at one speed (vw units a second), up into Bilal's dot, and the camera follows
         it, Dh behind, easing in as the tip draws away: the tip keeps its place ahead and the road comes on steadily;
       · once the line is plugged in, the camera goes on into the picture, slowing to a stop (power1.out, starting at
         the very speed it followed at).
       In scroll, 3.5 units of road a px, and one px of line a px on the way down. */
    const cam0 = L2.camMax, sPath = V.stretch.paths[1];
    V.Lvis = V.stretch.L;
    for (let l = 0; l <= V.stretch.L; l += 4) if (sPath.getPointAtLength(l).y - cam0 > H + 10) { V.Lvis = l; break; }
    V.cumW = [0];
    for (let i = 0; i < V.roadPts.length - 1; i++) { const [x0, y0, z0] = V.roadPts[i], [x1, y1, z1] = V.roadPts[i + 1]; V.cumW.push(V.cumW[i] + Math.hypot(x1 - x0, y1 - y0, z1 - z0)); }
    V.Lw = V.cumW[V.cumW.length - 1]; V.camA = follow(V, V.Lw);
    V.words.forEach(w => { w.s = V.cumW[w.i]; });   // (v58) where each word stands along the road
    if (W < 600) placePhoneWords(V);
    V.Vs = Math.max(120, V.Lvis); V.Vr = V.Lw / (W < 600 ? 1.2 : 3.5);   /* (v78) a phone: more scroll along the road, so each phrase can be read (one at a time there) */ V.Vt = Math.max(150, (V.camF - V.camA) / 3.5);
    world.prepend(V.stretch.svg);
    // everything the camera will pass or reach: the page's own cards, lessons and lines, the field, the road
    const zOf = e => Number(G.getProperty(e, 'z')) || 0;
    const items = [...world.children].filter(e => e !== V.group).concat([...V.group.children].filter(e => !e.classList.contains('rd')));
    V.pass = items.map(e => ({ el: e, z: zOf(e), o: -1, flat: !e.classList.contains('orb'), word: e.classList.contains('vword'), dest: e === V.card }));
    V.bars.forEach(b => V.pass.push({ el: b.el, z: b.z, o: -1, bar: b.bar, dest: b.end }));
    return V;
  }

  // the scene inside Bilal's picture, as the eye sees it from where the camera is: 600 units behind the card, so it
  // shows larger and shifts against the window as the camera comes (the same as the flat copy draws, once it takes over)
  function winAt(V) {
    const P = V.P, sw = P / (P - (V.zW + camZ)), ss = P / (P - (V.zS + camZ)), r = ss / sw;
    const ox = (V.cx - camX - V.W / 2) * (r - 1) / V.bsc, oy = (V.cy - cam - V.H / 2) * (r - 1) / V.bsc;
    V.vista.style.transform = `translate(${ox.toFixed(2)}px, ${oy.toFixed(2)}px) scale(${r.toFixed(5)})`;
  }

  // where the camera is when the line's tip is s along the road: Dh behind it, easing in (smoothly, over 2 Wd) as the
  // tip first draws away from where the camera waits
  function follow(V, s) { const d = s - V.Dh; return d <= -V.Wd ? 0 : d >= V.Wd ? d : (d + V.Wd) ** 2 / (4 * V.Wd); }
  // the flight, from one number u along it (pixels of scroll): the line down to the ground (Vs), its tip along the
  // road into Bilal's dot with the camera following (Vr), the camera on into the picture (Vt), the scene settling
  // with its words (VA). Played backward it all comes back
  // (v58) each word written as the tip comes level with it and goes on: its letters one after another, each rising a
  // little into place (played back, they go)
  function wordsAt(V, tip) {
    // (v78) on a phone a phrase is written within the gap to the next one, then fades as the next is written, so one
    // phrase is on the screen at a time (placePhoneWords puts them where they can be read whole)
    const g = V.wordGap, win = g ? g * .3 : 420, lead = g ? g * .05 : 120;   // (phones: written quickly, then held until the next begins)
    V.words.forEach((w, idx) => {
      const p = Math.max(0, Math.min(1, (tip - w.s + lead) / win));
      const nx = g ? V.words[idx + 1] : null, f = !g ? 1 : nx ? Math.max(0, Math.min(1, 1 - (tip - nx.s + lead) / (g * .3)))
        : Math.max(0, Math.min(1, 1 - (tip - w.s - g * 1.1) / (g * .5)));   // (the last: held a while, then it goes before it grows across the screen)
      if (p === w.p && f === w.f) return; w.p = p; w.f = f;
      const n = w.letters.length;
      w.letters.forEach((l, j) => {
        const k0 = Math.max(0, Math.min(1, p * (n + 2) - j)), k = k0 * f;
        l.style.opacity = k ? k.toFixed(3) : '';
        l.style.transform = k0 > 0 && k0 < 1 && !REDUCED ? `translateY(${((1 - k0) * .35).toFixed(3)}em)` : '';
      });
    });
  }
  // (v78, Ahmed's phone audit: « fix them now, worst first ») on a phone the phrases stood beside the road as on a wide
  // screen and ran off both edges while being written, three or four on the screen at once. Each is now placed for the
  // moment it is finished: on the axis, as wide as the screen allows (type no larger than 38 px, the last 46), in the
  // screen's upper part, on two rows in turn (the one fading and the one being written never share a row), turned a
  // little to its side
  function placePhoneWords(V) {
    const P = V.P, W = V.W, H = V.H, n = V.words.length;
    V.wordGap = Math.min(...V.words.slice(1).map((w, k) => w.s - V.words[k].s));
    V.words.forEach((w, k) => {
      const last = k === n - 1, ww = w.el.offsetWidth, wh = w.el.offsetHeight;
      const z = Number(G.getProperty(w.el, 'z')) || 0, s = P / (P - (z + follow(V, w.s + V.wordGap * (last ? 1.1 : .95))));   // (its size at the end of its hold, the largest it is read at)
      const sc = Math.min((W - 56) / (ww * s), (last ? 46 : 38) / (64 * s));
      const bh = wh * sc * s, yT = Math.max(V.hdrH + 24 + bh / 2, H * (last ? .22 : (n - 1 - k) % 2 ? .37 : .25));   // (the last, larger, on its own row above the one the phrase before it fades on, clear of Bilal's card)
      G.set(w.el, { x: V.cx - ww / 2, y: V.cy0 + (yT - H / 2) / s - wh / 2, scale: sc, rotationY: last ? 0 : (k % 2 ? -8 : 8), force3D: true });
    });
  }
  function voyAt(V, u, cur) {
    const P = V.P, W = V.W, H = V.H, len = V.Vs + V.Vr + V.Vt + V.VA, k01 = x => Math.max(0, Math.min(1, x));
    let qs = k01(u / V.Vs), rq = k01((u - V.Vs) / V.Vr), tq = k01((u - V.Vs - V.Vr) / V.Vt), a = k01((u - V.Vs - V.Vr - V.Vt) / V.VA);
    if (REDUCED) qs = rq = tq = a = u >= len / 2 ? 1 : 0;   // reduced motion: the verse's stop or the scene, no flight
    const tip = rq * V.Lw, f = tq;   // (f: the camera is at its stop once the last part is done)
    wordsAt(V, tip);
    const off = (qs >= 1 ? 0 : V.stretch.L - qs * V.Lvis).toFixed(1);   // (the part under the screen's bottom at once)
    setBottom(descent.leg2, qs > 0);
    [V.stretch.glow, ...V.stretch.paths].forEach(p => { p.style.strokeDashoffset = off; });
    // the camera glides onto the axis as the line reaches the ground, then flies along it
    const cam0 = descent.leg2.camMax, ga = REDUCED ? qs : k01((u - V.Vs * .3) / (V.Vs * .7)), ge = .5 - Math.cos(Math.PI * ga) / 2;
    camX = (V.cx - W / 2) * ge; if (cur) cam = cam0 + (V.cy - H / 2 - cam0) * ge;
    camZ = tq > 0 ? V.camA + (V.camF - V.camA) * tq : follow(V, tip);
    for (const it of V.pass) {
      const zp = it.z + camZ;
      let o;
      // the page's own pieces (the lessons, their words, the lines) are passed beside, never through: they grow and
      // slide off the screen, and only once they are off it (or as good as) are they let go
      if (it.flat && W < 600 && !it.word) o = zp > P * .24 ? 0 : zp > P * .08 ? (P * .24 - zp) / (P * .16) : 1;   // (v78) a phone: the stop's card stands on the axis; it goes as the camera sets off, before it can fill the screen
      else if (it.flat) o = zp > P * .965 ? 0 : zp > P * .9 ? (P * .965 - zp) / (P * .065) : 1;
      else if (it.dest) o = W < 600 ? Math.max(0, Math.min(1, (camZ - P * .08) / (P * .16))) : 1;   // Bilal's card, and the road's end by it: what we reach stays (v78: on a phone, once the stop's card has gone)
      else o = zp > V.near ? 0 : zp > V.near - V.soft ? (V.near - zp) / V.soft : 1;
      if (it.bar !== undefined && !(V.cumW[it.bar] < tip)) o = 0;
      if (o === it.o || (Math.abs(o - it.o) < .01 && o > 0 && o < 1)) continue;
      it.o = o; it.el.style.opacity = o >= 1 ? '' : o.toFixed(3); it.el.style.visibility = o > 0 ? '' : 'hidden';
    }
    // once the window is large, the flat copy draws the scene in it: at the scene's own depth, clipped to the window
    // as the eye sees it, sharp however close the camera comes
    const sw = P / (P - (V.zW + camZ)), ss = P / (P - (V.zS + camZ));
    const px = W / 2 + (V.cx - camX - W / 2) * sw, py = H / 2 + (V.cy - cam - H / 2) * sw, hw = V.winW / 2 * sw, hh = V.winH / 2 * sw;
    const cover = f >= 1 || (px - hw <= 0 && px + hw >= W && py - hh <= 0 && py + hh >= H);
    // v48, Ahmed: « we don't have the same connect animation »: the line reaching Bilal's dot plugs in as it does on
    // the lesson cards (the dot pops, a ring spreads, the card dips and springs back); played back, it unplugs
    const plugged = tip >= V.Lw - 1;
    if (plugged !== !!V.plugged) { V.plugged = plugged; if (plugged) plugBilal(V); else unplug({ tg: V.card, sock: V.card.querySelector('.bsock') }); }
    const big = cover || hw * 2 > W * .2;
    const sco = a > 0 ? V.s0 + (1 - V.s0) * a : V.SW / W * ss;
    const tx = cover ? 0 : (V.cx - camX - W / 2) * ss, ty = cover ? 0 : (V.cy - cam - H / 2) * ss;
    V.full.style.opacity = big ? 1 : 0; V.full.style.visibility = big ? '' : 'hidden'; V.full.classList.toggle('on', cover);
    V.full.style.transform = `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${sco.toFixed(5)})`;
    if (cover) V.full.style.clipPath = '';
    else {
      const lx = X => W / 2 + (X - W / 2 - tx) / sco, ly = Y => H / 2 + (Y - H / 2 - ty) / sco;
      V.full.style.clipPath = `inset(${ly(py - hh).toFixed(1)}px ${(W - lx(px + hw)).toFixed(1)}px ${(H - ly(py + hh)).toFixed(1)}px ${lx(px - hw).toFixed(1)}px round ${(V.R * sw / sco).toFixed(1)}px)`;
    }
    // once the window covers the screen, the scene is all there is to see
    descent.el.style.visibility = back.style.visibility = front.style.visibility = cover ? 'hidden' : '';
    document.body.classList.toggle('scene-on', cover);
    const ho = Math.max(0, Math.min(1, (a - .1) / .11));
    V.hero.style.opacity = ho; V.hero.style.visibility = ho > 0 ? '' : 'hidden'; V.hero.style.pointerEvents = ho > .5 ? '' : 'none';
    if (ho === 0) { if (HAS_G && V.btn && Player.owns(V.btn)) Player.stop(); V.cap.classList.remove('on'); }
  }

  function voySteps(V) {
    // the line down at one pace; its tip along the road at one speed, the camera following; the camera on into the
    // picture, slowing from that same speed; the scene settling
    const o = segOff('voy'), PACE = 350, r = o + V.Vs + V.Vr, t = r + V.Vt;
    return onward([[o, Math.min(1.2, Math.max(.4, (o - J.v) / 600)), 'power1.inOut', J.v], [o + V.Vs, V.Vs / PACE, 'none', o], [r, V.Lw / V.vw, 'none', o + V.Vs],
      [t, 2 * (V.camF - V.camA) / V.vw, 'power1.out', r], [t + V.VA, 7, 'sine.out', t]]);   // (power1 is GSAP's square: it sets off at 2 Δ / T, the follow speed)
  }

  function buildLeg2() {
    const W = innerWidth, H = innerHeight, phone = W < 600, mid = midScreen(), d1 = descent, world = d1.world, LW = d1.LW;
    // v44: on wide screens the gap between the words and the card sits in the middle of the screen, a little wider
    // (96 at 1200 and up): the flight goes through it, and Bilal's card, far off on that axis, shows in it from the start
    const side = W >= 900, GAP = side ? (W >= 1200 ? 96 : 72) : 48;
    const CW = side ? Math.min(360, W / 2 - GAP / 2 - 40) : Math.min(360, W - 40), FW = side ? Math.min(440, W / 2 - GAP / 2 - 40) : Math.min(440, W - 40);
    // mirrored: the words on the left, the card on the right (stacked on narrow screens, the words below)
    const textLeft = side ? W / 2 - GAP / 2 - FW : (W - FW) / 2;
    const cardLeft = side ? W / 2 + GAP / 2 : (W - CW) / 2, tx = cardLeft + CW / 2;
    // it leaves from the first card's bottom point: the middle when the words sit beside it, the bottom-left corner
    // when they sit below, where it first runs down the left margin past them
    const d1Bottom = d1.ty + d1.tg.offsetHeight, wordsBottom = Number(d1.ft.dataset.fy || G.getProperty(d1.ft, 'y')) + d1.ft.offsetHeight;
    const sx = d1.side ? d1.tx : d1.cardLeft + 28, sy = d1Bottom, lead = d1.side ? sy + H * .1 : wordsBottom + 24;
    const D = (lead - sy) + H * (phone ? 2 : 2.5), ty = sy + D;
    const N = Math.max(4, Math.round((ty - lead) / (H * .3))), amp = Math.min(W * .2, phone ? 90 : 230);
    const pts = [[sx, sy], [sx, lead]];
    for (let i = 1; i < N; i++) {
      const f = i / N, cx = sx + (tx - sx) * f;
      pts.push([Math.max(W * .1, Math.min(W * .9, cx + (i % 2 ? -1 : 1) * amp * rnd(.7, 1.05))), lead + (ty - lead) * f]);
    }
    pts.push([tx, ty - H * .14], [tx, ty]);
    const line = lineSvg(smooth(pts), W, ty + H, LW);
    world.prepend(line.svg);
    // v43, Ahmed: « when trying to continue scroll after the end of the lesson it jumps ». The camera follows the tip
    // held at 62 % of the screen; on wide screens the card's bottom, where this leg leaves, already sits lower (74 %
    // at 1440 × 900), so the camera leapt 108 px the moment the line set off. The tip is held where it starts instead
    const ts = Math.max(.62 * H, sy - d1.camMax);
    const tb = table(line.paths[1], line.L, sx), lineX = tb.xAt;
    const tg = document.createElement('div'); tg.className = 'target';
    tg.appendChild(verseCard(() => lessonDone(2)));
    tg.insertAdjacentHTML('beforeend', SOCKETS);
    const ft = featText2();
    if (!side) { tg.classList.add('stack'); ft.classList.add('stack'); } else ft.style.width = FW + 'px';
    world.append(tg, ft);
    const tw = tg.offsetWidth, th = tg.offsetHeight, fh = ft.offsetHeight;
    G.set(tg, { x: tx - tw / 2, y: ty, z: 2, force3D: true });
    const fy = side ? ty + (th - fh) / 2 : ty + th + 40, fx = side ? textLeft : 60;
    G.set(ft, { x: fx, y: fy, z: 2, force3D: true });
    G.set(tg.querySelectorAll('.socket'), { scale: 0 });
    keepWords(tg, ft, side, ty, m => grow(descent && descent.leg2, m));
    const zL = Math.min(cardLeft, fx) - 30, zR = Math.max(cardLeft + CW, fx + ft.offsetWidth) + 30, zT = ty - H * .15, zT0 = ty - 40, zB0 = Math.max(ty + th, fy + fh) + 30, zB = zB0 + H * .1;
    const camEnd = side ? ty + th / 2 - mid : ty - hdrH() - (innerHeight < 820 ? 28 : 56);   // (v78: 28 on a short phone)
    const camMax = side ? camEnd : Math.max(camEnd, fy + fh - H + 32);
    // the field: what the first leg left, mostly verses this time, then letters, a shape, a word to find, two stories
    const cards = fieldCards(d1.pool, phone ? { verses: 3, letters: 2, finds: 1, scenes: 2 } : { verses: 6, letters: 4, forms: 1, finds: 1, scenes: 2 });
    const [aL, aR, aT, aB] = d1.zone, placed = [], bands = shuffle(cards.map((_, k) => k));
    mountCards(world, tg, cards).forEach(({ c, w, h }, k) => {
      const z = -650 + 910 * (bands[k] + rnd(.15, .85)) / cards.length, near = z > -200, s = PERSP / (PERSP - z), half = w * .5 * s, sc = rnd(.85, 1.2);
      const roomL = zL - W * .02 > half * 2, roomR = W * .98 - zR > half * 2, besideOk = roomL || roomR;
      const y0 = sy + H * .4, yEnd = besideOk ? zB : zT - H * .05;
      let y = y0 + (yEnd - y0) * (k + rnd(.1, .9)) / cards.length;
      const place = () => {
        const lx = lineX(y);
        if (y > zT) return (roomL && (!roomR || Math.random() < .5)) ? rnd(W * .02 + half, zL - half) : rnd(zR + half, W * .98 - half);
        if (near) { const left = lx > W / 2, gap = half + LW + 40; return left ? rnd(Math.min(W * .05 + w / 2, lx - gap), lx - gap) : rnd(lx + gap, Math.max(W * .95 - w / 2, lx + gap)); }
        return rnd(W * .02, W * .98);
      };
      let x = place();
      // as the eye sees it at both rests: clear of the first lesson and its words, and of the verse and its words
      const over = (rest, l, r, t, b) => { const px = W / 2 + (x - W / 2) * s, py = H / 2 + (y - rest - H / 2) * s, hw = w * s * sc * .62, hh = h * s * sc * .62; return px + hw > l && px - hw < r && py + hh > t - rest && py - hh < b - rest; };
      const hits = () => over(d1.camEnd, aL, aR, aT, aB) || over(camEnd, zL, zR, zT0, zB0);
      const p = bestOf(16, () => { y = rnd(y0, yEnd); x = place(); return hits() ? null : { x, y, z, s, w, h, sc }; }, placed);
      if (p) { x = p.x; y = p.y; } else for (let tries = 0; tries < 8 && hits(); tries++) { y = rnd(y0, zT - H * .9); x = place(); }
      placed.push({ x, y, z, s, w, h, sc });
      G.set(c, { x: x - w / 2, y: y - h / 2, z, scale: sc, rotationX: rnd(-10, 10), rotationY: rnd(-16, 16), rotationZ: rnd(-12, 12), force3D: true });
      d1.bobs.push(G.to(c, { y: `+=${rnd(10, 18)}`, rotationZ: `+=${rnd(-4, 4)}`, duration: rnd(2.4, 3.8), ease: 'sine.inOut', yoyo: true, repeat: -1, delay: rnd(0, 1) }));
    });
    return { id: 'leg2', tg, ft, th, tx, ty, side, cardLeft, paths: line.paths, L: line.L, glow: line.glow, camEnd, camMax,
      lenAt: tb.lenAt, y0: sy, H, ts, tipLen: ty - sy, S: Math.max(0, camEnd - (ty - ts)), dur: phone ? 3.6 : 4.2, low: () => descent.camMax };
  }

  /* The verse lesson, as the app runs a Unit's verse (lessons.ts; fr.json « verse », « findWord », « listen »):
     hear it (the qāri in full, then word by word, each word lighting), find the word you heard among two (« VÉRIFIER »,
     then right, or « Ce n’est pas celui-là » and « RÉESSAYER »), put its words back in order (« LES MOTS »,
     « VÉRIFIER », « C’est bien le verset ! » or « Pas tout à fait dans cet ordre »); the close: « Sourate al-Fātiḥa,
     verset 2 », « Les mots, dans l’ordre ». Al-Fātiḥa 2, R1-U2's own verse, from the app's quran-text.json through
     fieldgen.py; the qāri's recordings are the page's own. The app's « redis-le » step needs a microphone, which a
     page can't have, so it is left out (Ahmed: « Yes good catch, no microphone »). */
  const STR2 = {
    aria: 'Une leçon de Nūr : un verset', hear: 'Écoute le verset', listen: 'Écouter', find: 'Trouve le mot entendu',   // (launch, W10) the app's title since QF20, as on the falling card
    replay: 'Réécouter le mot', check: 'Vérifier', cont: 'Continuer', wrongT: 'Ce n’est pas celui-là', wrongM: 'Écoute encore, puis touche le mot que tu as entendu.',
    retry: 'Réessayer', order: 'Remets le verset dans l’ordre', bank: 'Les mots', okT: 'C’est bien le verset !', oWrongT: 'Pas tout à fait dans cet ordre',
    oWrongM: 'Écoute comment le verset s’enchaîne, puis réessaie.', closeL: 'Les mots, dans l’ordre', again: 'Refaire la leçon',
    featK: '2 · Mémoriser', featH: 'Récite de mémoire. Nūr écoute chaque mot.',
    featP: 'Chaque passage, tu l’écoutes récité par al‑Ḥuṣarī, en entier puis mot par mot. Puis tu le récites de mémoire, sourate après sourate. Ce que tu sais revient le jour venu, pour que tu le gardes.',
    featD: 'Ta voix reste sur ton téléphone.'
  };
  if (EN) Object.assign(STR2, { aria: 'A Nūr lesson: a verse', hear: 'Listen to the verse', listen: 'Listen', find: 'Find the word you heard', replay: 'Play the word again',
    check: 'Check', cont: 'Continue', wrongT: 'Not that one', wrongM: 'Listen again, then tap the word you heard.', retry: 'Try again', order: 'Build the verse in order',
    bank: 'The words', okT: 'That’s the verse!', oWrongT: 'Not quite the right order', oWrongM: 'Listen to how the verse flows, then try again.', closeL: 'The words, in order',
    again: 'Start the lesson again', featK: '2 · Memorise', featH: 'Recite from memory. Nūr listens to every word.',
    featP: 'You hear each passage recited by al‑Ḥuṣarī, first in full, then word by word. Then you recite it from memory, one surah after another. Nūr brings back what you’ve learned at the right time, so it stays with you.',
    featD: 'Your voice stays on your phone.' });
  function verseCard(onDone) {
    const V = FIELD.verse, closeT = tr(`Sourate ${V.name}, verset ${V.n}`, `Surah ${V.name}, verse ${V.n}`), qari = `${tr('Le qāri', 'The qāri')} · al-Fātiḥa 1:${V.n}`;
    const sec = document.createElement('section'); sec.className = 'lsn'; sec.setAttribute('aria-label', STR2.aria);
    sec.innerHTML = `<div class="lsn-top"><span class="lsn-bar" aria-hidden="true"><i></i><i></i><i></i></span><span class="lsn-count">1/3</span></div><div class="lsn-stage"></div>`;
    const stage = sec.querySelector('.lsn-stage'), bars = sec.querySelectorAll('.lsn-bar i'), count = sec.querySelector('.lsn-count');
    const PLAY = `<svg class="ic" aria-hidden="true"><use href="#i-play"/></svg>`, SPK = `<svg class="ic" aria-hidden="true"><use href="#i-speaker"/></svg>`, wordsHtml = cls => V.words.map((w, i) => `<span data-i="${i}"${cls ? ` class="${cls}"` : ''}>${w}</span>`).join(' ');
    let step = 0;
    const progress = () => { bars.forEach((b, i) => b.style.setProperty('--f', i < step ? 1 : 0)); count.textContent = `${Math.min(step + 1, 3)}/3`; };
    function show(html, wire) {
      const ex = document.createElement('div'); ex.className = 'lsn-ex'; ex.innerHTML = html;
      const old = stage.firstChild; stage.appendChild(ex); wire(ex); progress();
      if (old) { if (HAS_G && !REDUCED) { G.to(old, { xPercent: -30, opacity: 0, duration: .28, ease: 'power2.in', onComplete: () => old.remove() }); G.from(ex, { xPercent: 30, opacity: 0, duration: .34, ease: 'power2.out', delay: .12 }); } else old.remove(); }
    }
    const next = () => { step++; [hear, find, order, close][Math.min(step, 3)](); };
    const shake = el => { if (HAS_G && !REDUCED) G.fromTo(el, { x: 0 }, { duration: .4, ease: 'none', keyframes: { x: [0, -7, 7, -5, 5, 0] } }); };
    const playWords = (owner, onItem, onEnd) => Player.play([V.full, ...V.keys], { label: qari, owner, onItem, onEnd });

    function hear() {
      show(`<div class="lsn-body"><span class="lsn-k">${V.kicker}</span><p class="lsn-t">${STR2.hear}</p><p class="lsn-verse" lang="ar">${wordsHtml('')}</p></div>
        <div class="lsn-act"><button class="lsn-sound" type="button" aria-label="${STR2.hear}">${SPK}</button><button class="lsn-go" type="button">${STR2.cont}</button></div>`,
        ex => {
          const b = ex.querySelector('.lsn-sound'), spans = [...ex.querySelectorAll('.lsn-verse span')];
          const mark = i => spans.forEach((s, k) => s.classList.toggle('on', i === -2 || k === i));
          b.addEventListener('click', () => { if (Player.owns(b)) { Player.stop(); return; } playWords(b, i => mark(i === 0 ? -2 : i - 1), () => mark(-1)); });
          ex.querySelector('.lsn-go').addEventListener('click', () => { if (Player.owns(b)) Player.stop(); next(); });
        });
    }

    function find() {
      const t = Math.floor(Math.random() * V.words.length); let o = Math.floor(Math.random() * (V.words.length - 1)); if (o >= t) o++;
      const pair = shuffle([t, o]);
      show(`<div class="lsn-body"><p class="lsn-t">${STR2.find}</p>
        <div class="lsn-words">${pair.map(i => `<button class="lsn-word" type="button" lang="ar" data-i="${i}">${V.words[i]}</button>`).join('')}</div>
        <p class="lsn-msg" aria-live="polite"></p></div>
        <div class="lsn-act"><button class="lsn-sound" type="button" aria-label="${STR2.replay}">${SPK}</button><button class="lsn-go" type="button" disabled>${STR2.check}</button></div>`,
        ex => {
          const play = ex.querySelector('.lsn-sound'), go = ex.querySelector('.lsn-go'), msg = ex.querySelector('.lsn-msg'), tiles = [...ex.querySelectorAll('.lsn-word')];
          let picked = null, state = 'pick', gone = false;
          const once = () => { if (gone || !stage.contains(ex)) return; gone = true; next(); };
          const say = () => Player.play([V.keys[t]], { label: qari + tr(', un mot', ', one word'), owner: play });
          play.addEventListener('click', say);
          tiles.forEach(b => b.addEventListener('click', () => {
            if (state !== 'pick') return;
            sfx('pick'); tiles.forEach(x => x.classList.toggle('pick', x === b)); picked = b; go.disabled = false;
          }));
          go.addEventListener('click', () => {
            if (state === 'right') { once(); return; }
            if (state === 'wrong') { state = 'pick'; picked.classList.remove('no'); picked = null; msg.className = 'lsn-msg'; msg.innerHTML = ''; go.textContent = STR2.check; go.disabled = true; say(); return; }
            if (+picked.dataset.i === t) {   // right: on by itself (v37)
              state = 'right'; picked.classList.remove('pick'); picked.classList.add('ok'); chime(); go.textContent = STR2.cont; setTimeout(once, AUTO);
            } else {
              state = 'wrong'; sfx('wrong'); picked.classList.remove('pick'); picked.classList.add('no'); shake(picked);
              msg.className = 'lsn-msg no'; msg.innerHTML = `<b>${STR2.wrongT}</b><span>${STR2.wrongM}</span>`; go.textContent = STR2.retry;
            }
          });
          setTimeout(() => { if (stage.contains(ex)) say(); }, 520);   // the word plays as the exercise opens
        });
    }

    /* v37, Ahmed: « the build the verse is not sized good enough -> I don't want to have the word building lane on two
       lines ». The verse builds on one line: the words placed so far run right to left along a single lane, and
       the words left to place wait below; a placed word taps back to the bank. If a long verse ever overflows the
       lane, its words step down a size rather than wrap. */
    function order() {
      const n = V.words.length, bank = shuffle(V.words.map((w, i) => i));
      show(`<div class="lsn-body"><p class="lsn-t">${STR2.order}</p>
        <div class="lsn-lane" role="group" aria-label="${STR2.order}"></div>
        <span class="lsn-bank-k">${STR2.bank}</span>
        <div class="lsn-bank">${bank.map(i => `<button class="lsn-word lsn-word--sm" type="button" lang="ar" data-i="${i}">${V.words[i]}</button>`).join('')}</div>
        <p class="lsn-msg" aria-live="polite"></p></div>
        <div class="lsn-act"><button class="lsn-go" type="button" disabled>${STR2.check}</button></div>`,
        ex => {
          const lane = ex.querySelector('.lsn-lane'), go = ex.querySelector('.lsn-go'), msg = ex.querySelector('.lsn-msg'), bankTiles = [...ex.querySelectorAll('.lsn-bank .lsn-word')];
          const placed = []; let state = 'build', gone = false;   // placed: [word index, lane tile, bank tile]
          const once = () => { if (gone || !stage.contains(ex)) return; gone = true; next(); };
          const fit = () => { lane.classList.remove('tight'); if (lane.scrollWidth > lane.clientWidth + 1) lane.classList.add('tight'); };
          const refresh = () => { go.disabled = state === 'build' && placed.length < n; fit(); };
          bankTiles.forEach(b => b.addEventListener('click', () => {
            if (state !== 'build' || b.classList.contains('gone')) return;
            sfx('pick'); b.classList.add('gone');
            const w = document.createElement('button'); w.className = 'lsn-word lsn-word--sm'; w.type = 'button'; w.lang = 'ar'; w.textContent = V.words[+b.dataset.i];
            const entry = [+b.dataset.i, w, b]; placed.push(entry);
            w.addEventListener('click', () => { if (state !== 'build') return; placed.splice(placed.indexOf(entry), 1); w.remove(); b.classList.remove('gone'); refresh(); });
            lane.appendChild(w); refresh();
          }));
          go.addEventListener('click', () => {
            if (state === 'right') { once(); return; }
            if (state === 'wrong') {
              state = 'build'; placed.splice(0).forEach(([, w, b]) => { w.remove(); b.classList.remove('gone'); });
              msg.className = 'lsn-msg'; msg.innerHTML = ''; go.textContent = STR2.check; refresh(); return;
            }
            const right = placed.every(([i], k) => i === k);
            placed.forEach(([, w]) => w.classList.add(right ? 'ok' : 'no'));
            if (right) { state = 'right'; chime(); msg.className = 'lsn-msg ok'; msg.innerHTML = `<b>${STR2.okT}</b>`; go.textContent = STR2.cont; setTimeout(once, AUTO + 300); }
            else {
              state = 'wrong'; sfx('wrong'); placed.forEach(([, w]) => shake(w));
              msg.className = 'lsn-msg no'; msg.innerHTML = `<b>${STR2.oWrongT}</b><span>${STR2.oWrongM}</span>`; go.textContent = STR2.retry;
              setTimeout(() => { if (state === 'wrong') Player.play([V.full], { label: qari, owner: go }); }, 500);   // hear how it runs on
            }
          });
        });
    }

    function close() {
      show(`<div class="lsn-body"><p class="lsn-verse lsn-verse--done" lang="ar">${V.ar}</p><p class="lsn-t">${closeT}</p><p class="lsn-say ok">${STR2.closeL}</p></div>
        <div class="lsn-act"><button class="lsn-again" type="button">${STR2.again}</button></div>`,
        ex => { ex.classList.add('lsn-done'); ex.querySelector('.lsn-again').addEventListener('click', () => { step = 0; hear(); }); });
      if (onDone) onDone();
    }
    hear();
    return sec;
  }

  function featText2() {
    const f = document.createElement('section'); f.className = 'feat'; f.setAttribute('aria-labelledby', 'feat-h2');
    f.innerHTML = `<span class="feat-k">${STR2.featK}</span><h2 id="feat-h2">${STR2.featH}</h2><p>${STR2.featP}</p>`
      + `<p class="feat-d"><b aria-hidden="true"><svg class="ic"><use href="#i-mic"/></svg></b><span>${STR2.featD}</span></p>`;
    return f;
  }

  // the line reaches a card: its point pops, a ring spreads, the card dips and springs back. v42, Ahmed: « the yellow
  // line isn't connected to the card correctly » and « scroll make the screen jump »: a connected card used to float
  // (10 px up and down) and hold still under the pointer, so the line's end came off its point by up to 9 px, and a
  // scroll that moved the card under the pointer made it hop. A connected card now holds still: the line holds it
  function plugIn(g) {
    const tg = g.tg, sock = tg.querySelector('.socket'), ring = tg.querySelector('.sring'), card = tg.querySelector('.lsn');
    if (REDUCED) { G.set(sock, { scale: 1 }); return; }
    G.to(sock, { scale: 1, duration: .38, ease: 'back.out(3)', overwrite: true });
    G.fromTo(ring, { scale: 1, opacity: .8 }, { scale: 4, opacity: 0, duration: 1.1, ease: 'power2.out' });
    G.timeline().to(card, { y: 10, duration: .1, ease: 'power2.in' }).to(card, { y: 0, duration: 1, ease: 'elastic.out(1.2, 0.35)' });
  }
  // Bilal's card (v48): the same, its dot, ring and dip at its own scale (a dip of the same share of its height)
  function plugBilal(V) {
    const sock = V.card.querySelector('.bsock'), ring = V.card.querySelector('.bring'), body = V.card.querySelector('.orb-i');
    if (REDUCED) { G.set(sock, { scale: 1 }); return; }
    G.to(sock, { scale: 1, duration: .38, ease: 'back.out(3)', overwrite: true });
    G.fromTo(ring, { scale: 1, opacity: .8 }, { scale: 4, opacity: 0, duration: 1.1, ease: 'power2.out' });
    const dip = 10 * body.offsetHeight / 365;
    G.timeline().to(body, { y: dip, duration: .1, ease: 'power2.in' }).to(body, { y: 0, duration: 1, ease: 'elastic.out(1.2, 0.35)' });
  }
  // v40: and when the scroll plays it backward, the line leaves the card and its point closes
  function unplug(g) {
    const sock = g.sock || g.tg.querySelector('.socket');
    if (REDUCED) G.set(sock, { scale: 0 }); else G.to(sock, { scale: 0, duration: .22, ease: 'power2.in', overwrite: true });
  }


  function applyCam() {
    if (!descent) return;
    descent.world.style.transform = `translate3d(${(-camX).toFixed(2)}px, ${(-cam).toFixed(2)}px, ${camZ.toFixed(1)}px)`;   // camZ: the forward journey (v39)
    backW.style.transform = frontW.style.transform = descent.world.style.transform;
    G.set(startEl, { y: -cam });
    if (voyage) winAt(voyage);   // the scene in Bilal's picture, from where the camera now is (v44)
  }

  /* ---------------- v40: one way, played by the scroll in either direction ----------------
     Ahmed (2026-11-05): « You didn't understand, the scroll backward should play the animation backward not reset ».
     The whole run is now one position along one way, v, in pixels of scroll: the emerald, the falling cards, the
     badge's words and its hit, both legs of the line, the flight to Bilal and the arrival.
     · It still plays forward by itself, as before: on the press, and when a lesson is done.
     · The scroll moves it either way. Up plays it backward: the line draws back up into the node as the camera
       climbs, the badge rises off the node, the cards rise, the emerald draws back up. At the very start the page is
       the page again, and the scroll carries on up it (on wide screens, back out of the phone).
     · Down plays it forward again, as far as the lessons done allow. A lesson not yet done is the end of the way.
     · While a part plays by itself, a scroll down waits for it and a scroll up takes over.
     The way's parts:
     · intro, 700 px: the press to the line setting off (4.62 s of its clock);
     · leg1, leg2: the line's tip moves with the scroll and the camera follows it, as it did, then settles on the
       card; past that the reader can still go on down to the card's words (narrow screens);
     · voy: the line on to the ground (200 px), the flight (1,800; 1,300 on phones), the arrival (600). */
  const VI = 700, SETTLE = 1.4, T_DESC = 4.62, T_HIT = 4.0, T_IMPACT = 4.42, T_PRE = 2.55, T_W1 = 2.0, T_W2 = 3.15;
  const W_START = tr('Commencer', 'Start'), W_1 = 'Bismillah', W_2 = tr('Première leçon', 'First lesson');
  const J = { on: false, v: 0, want: 0, segs: [], last: new Map(), auto: null, rts: null, lt: 0, t: 0, tPlug: Infinity, word: W_START, hit: false, glowO: -1, bh: 0 };
  const legLen = g => g.camMax + g.ts - g.y0;
  const legCam = (g, u) => Math.min(g.camMax, Math.max(g.low(), g.y0 + u - g.ts));
  // a leg at its own pace, when it plays by itself (the tip eases in and out, then the camera settles), and back
  function legU(g, tau) {
    if (tau <= 0) return 0;
    if (tau <= g.dur) return g.tipLen * (.5 - Math.cos(Math.PI * tau / g.dur) / 2);
    const x = Math.min(1, (tau - g.dur) / SETTLE); return g.tipLen + g.S * (1 - (1 - x) * (1 - x));
  }
  function legTau(g, u) {
    if (u < g.tipLen) return g.dur * Math.acos(1 - 2 * Math.max(0, u / g.tipLen)) / Math.PI;
    const y = Math.min(1, (u - g.tipLen) / Math.max(1, g.S)); return g.dur + SETTLE * (1 - Math.sqrt(1 - y));
  }
  // where the camera is at a moment of the clock, on the way down to the first card (for the falling cards)
  function camAt(t) { return descent && t > T_DESC ? legCam(descent, legU(descent, t - T_DESC)) : 0; }

  // the clock's own things: the emerald, the falling cards, the badge's words and hit, the node's glow
  function clock(t) {
    const was = J.t; J.t = t;
    if (t >= T_PRE) prebuild();
    /* v51, Ahmed: « cards can appear out of nowhere when we scroll, this shouldn't happen, it happens when we scroll
       down and when some new sections appear ». The second leg and the flight were laid out as the line reached a
       card, and their cards popped up in view. They are now laid out during the opening too, hidden with the rest,
       half a second apart (each is a short task), before anything of the descent shows */
    if (descent && t >= T_PRE + .25 && !descent.leg2) { descent.leg2 = buildLeg2(); J.segs.push(legSeg(descent.leg2)); }
    if (descent && descent.leg2 && t >= T_PRE + .95 && !voyage) voyage = buildVoyage();
    if (REDUCED || !HAS_G) floodSet(1);
    else {
      const x = Math.min(1, t / 1.7); floodSet(x < .5 ? 2 * x * x : 1 - (2 - 2 * x) ** 2 / 2);
      rainAt(t); badgeAt(t); glowAt(t);
      if (was < T_IMPACT && t >= T_IMPACT && t - was < .4) impact();
    }
    const word = t < T_W1 ? W_START : t < T_W2 ? W_1 : W_2;
    if (word !== J.word) { J.word = word; say(word); }
    if (descent) descent.el.style.visibility = t >= T_DESC - 1e-3 ? '' : 'hidden';
  }

  const introSeg = { id: 'intro', len: () => VI, render(u, cur) { if (cur && !REDUCED) { cam = 0; clock(u / VI * T_DESC); } } };
  function legSeg(g) {
    const seg = { id: g.id, g, len: () => legLen(g), render(u, cur) {
      // the line is drawn down to its tip; the tip stops at the card's top point
      const tip = Math.min(g.ty, g.y0 + u), off = (g.L - g.lenAt(tip)).toFixed(1);
      if (off !== g.off) { g.off = off; [g.glow, ...g.paths].forEach(p => { p.style.strokeDashoffset = off; }); }
      const plugged = g.y0 + u >= g.ty - .5;
      if (plugged !== !!g.plugged) {
        g.plugged = plugged; if (plugged) plugIn(g); else unplug(g);
        if (plugged) G.delayedCall(REDUCED ? 0 : 1.1, () => ensureNext(g.id === 'leg1' ? 1 : 2));
      }
      // the line on to the next card leaves from this leg's previous card's bottom point (v49)
      if (g.id === 'leg2') setBottom(descent, u > .5);
      if (cur) cam = legCam(g, u);
      if (g.id === 'leg1' && (cur || u >= seg.len() - .5)) clock(T_DESC + legTau(g, u));
    } };
    return seg;
  }
  function voySeg(V) { return { id: 'voy', V, len: () => V.Vs + V.Vr + V.Vt + V.VA, render(u, cur) { voyAt(V, u, cur); } }; }
  /* v55, Ahmed: « the scroll act as a normal scroll where the image fades in the bottom and melts with the original
     cream background, no need for the yellow line for now, we arrive then at a proof section ». Past the scene the way
     is a plain scroll, one px a px: the scene, its words and the page below go up together. As they go, the scene's
     bottom dissolves into the page's cream (the fade grows with the scroll, so at rest the scene is still full bleed),
     and the proofs rise out of the cream, then the closing call and the footer. Played back, it all comes back */
  /* v56, Ahmed (after fiabamia.com): « when we scroll from bilal scene I want the camera to go towards the sky, we need to
     transition from scene sky to night sky with stars, stars will be like fiabamia stars dots. When the camera lifts off
     towards the sky I want the letters from title hero to disapear and disolve like fiabamia does where letters goes off
     in different direction. Next step is the night sky with stars, but we need to fly in the swarm of star dots like
     fiabamia ... letters needs to stay in place while they disolve ».
     · The lift (SKY.lift screens): the camera tilts up. The painting goes down and out of the screen, its top melting
       into a sky that carries on from the painting's own blue and darkens into the night; the stars come out as it does.
     · The words stay where they are and come apart there: each letter sets off at its own moment, in its own direction,
       turning, growing or shrinking as if toward or away from the eye, blurring and fading.
     · A pause on the night (SKY.hold), then the flight (SKY.fly): the camera goes forward into the swarm, star dots of
       cream, gold and a little lilac drawn with three.js, the nearest passing by; at speed they draw out into streaks.
     All of it follows the scroll and plays back. */
  /* v57, Ahmed: « On scroll into the stars make the stars in background rearrange into a Quran book. When the camera is
     fully transitioned fully into the night sky stars bring back yellow line that we follow from behind. Destination of
     the yellow path is the Quran like fiabamia does with it's book ».
     · As the camera lifts, stars far ahead stream along curves into a muṣḥaf drawn in dots, open, tilted back as if on
       its stand: two pages, each in a gold double frame with a band between, a sura cartouche at the top, thirteen lines
       of script (words of dots, the points above and below them, a few āyah markers), the stack of pages at the edges.
     · Once the night is all there is, a cluster of gold stars gathers below the middle into the line's pen; the line
       sets off from it through the swarm, the gold of the way with its darker edge, and the camera follows it from
       behind, a little above.
     · Near the book the camera comes round in front of it; the line rises into a point on the book's lower edge and
       plugs in, as on the cards: the point pops, a ring spreads, and a wave of light runs through the pages.
     All of it follows the scroll and plays back. (Screens of scroll from the scene; the parts overlap.) */
  /* v64, Ahmed: « when we arrive at Quran book, stars form the words -> Lançez-vous dans l'apprentissage de l'Islam avec
     Nur. Then Like Fiabamia we pass the last text and jump into the book, no tunnel but a flash of light and we arrive at
     the bottom of the website with last UI elements dropping from the sky like the cards and taking place at the end of
     the scroll -> Last elements will be elements for final CTA screen, no big button with alif, classic download the app
     and a the a mock phone with the app ». words: the stars write the line in front of the book; spread: its letters fly
     apart as the camera goes through; dive: the camera into the book; flash: the light rises, the last screen takes the
     sky's place under it, the light falls; drop: the screen's pieces fall into place, one after another */
  const SKY = { lift: 1.3, ext: 1.25, morph: [.6, 2.4], birth: [1.55, 2.1], draw: [2.1, 7.6], plug: [7.6, 7.9], settle: [7.9, 8.4],
    words: [8.2, 9.0], solid: [8.85, 9.15], dive: [9.15, 10.1], spread: [9.2, 9.75], flash: [9.75, 10.1], end: 10.1 };
  /* v65, Ahmed: « The letter needs to turn into real letters, not just stay with stars + I have to scroll too much for
     the jump into the book, I scroll but nothing happens before going through the letters and the jump ». solid: the
     written stars become the line itself, real letters, as they settle; the dive now starts as they do, moving from the
     first pixel (no hold), and the letters break back into stars as the camera goes through */   // (v58: the way 0.8 longer, for the cards)
  const THREE_URL = 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';
  let threeP = null;
  const loadThree = () => threeP || (threeP = import(THREE_URL));
  function skySeg(V) { return { id: 'sky', V, len: () => innerHeight * SKY.end, render(u) { skyAt(V, u); } }; }

  // (v64) the flash into the book (v66: the last screen is gone; the run ends in this light, and loopHome lands on the hero)
  function buildFin(before) {
    const flash = document.createElement('div'); flash.className = 'sky-flash'; flash.setAttribute('aria-hidden', 'true');
    before.before(flash);
    return { flash };
  }
  // the night above the painting: a gradient from the painting's own sky (sampled from its top) up into the night
  function buildSky(full) {
    const el = document.createElement('div'); el.className = 'sky-night'; el.setAttribute('aria-hidden', 'true');
    const canvas = document.createElement('canvas'); canvas.className = 'sky-stars'; canvas.setAttribute('aria-hidden', 'true');
    full.before(el, canvas);
    const S = { el, canvas, sky0: [61, 109, 182], want: { pitch: -.9, alpha: 0, morph: 0, birth: 0, f: 0, plug: 0, settle: 0, words: 0, spread: 0, dive: 0, hide: false }, vel: 0, active: false, raf: 0, gl: null, ...buildFin(el) };
    const paint = () => {
      const H = innerHeight, [r, g, b] = S.sky0, c0 = `rgb(${r}, ${g}, ${b})`;
      el.style.height = (H * (1 + SKY.ext)).toFixed(0) + 'px';
      const f = 1 / (1 + SKY.ext), top = (1 - f) * 100;   // (% of the element where the painting's top sits)
      el.style.background = `linear-gradient(to bottom, #06071a 0%, #0a0d27 ${(top * .3).toFixed(1)}%, #111a43 ${(top * .62).toFixed(1)}%, #1d2d63 ${(top * .84).toFixed(1)}%, ${c0} ${top.toFixed(1)}%, ${c0} 100%)`;
      S.ext = H * SKY.ext;
    };
    S.paint = paint; paint();
    // the painting's sky colour: the average of its top rows
    const img = new Image();
    img.onload = () => {
      try {
        const c = document.createElement('canvas'), w = 64, h = 6; c.width = w; c.height = h;
        const x = c.getContext('2d'); x.drawImage(img, 0, 0, img.naturalWidth, img.naturalHeight * .05, 0, 0, w, h);
        const d = x.getImageData(0, 0, w, h).data; let r = 0, g = 0, b = 0;
        for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; }
        const n = d.length / 4; S.sky0 = [r / n, g / n, b / n].map(Math.round); paint();
      } catch (e) { /* the default blue stays */ }
    };
    img.src = sceneImg();
    addEventListener('resize', paint);
    // three.js loads now, while the reader is still on the way, and the stars are made ready (shaders compiled)
    Promise.all([loadThree(), document.fonts.load('800 140px "Baloo 2 Nur"').catch(() => null)]).then(([T]) => { S.gl = makeStars(T, canvas); }).catch(e => console.warn('[sky] three.js did not load', e));
    return S;
  }

  /* v58, Ahmed: « During the fly into the book there is a lot of empty space ... I want stars to form proofs cards like
     the book then transform into a true proof card when camera is in a good position to read their text, make them
     horizontally angled ». (v59: testimonials only.) Seven proofs stand beside the way, left and right in turn, at the camera's height, turned
     toward it. Stars gather into each one's outline as it comes into view (as the book's do); when the camera is at
     reading distance the outline becomes the card itself, drawn in the site's own card (cream, the hard lower edge,
     the kicker, the display face). The notes and voices are placeholders, tagged « Exemple » on the card; the facts are
     v55's, from the claim ledger. */
  const plain = t => t.replace(/<[^>]+>/g, '');
  /* v59, Ahmed: « The proof cards needs to be only testimonials, no other card, only user commentaries ».
     v60, Ahmed: « how a testimonial is written without sounding like it was written by AI ». Store cards (stars, a title,
     a pseudonym, the text as typed), written on real reviews' skeletons (research/TESTIMONIALS.md §6). Placeholders for
     the private demo only, each tagged « Exemple »: French law bans invented reviews on the live site (L121-4, 28°) */
  const TESTIMONIALS = [
    [5, 'Merci', 'oum.samira', 'J’ai appris les lettres avec cette appli, à 52 ans. Je lis la Fatiha toute seule, encore lentement. Merci pour le travail'],
    [5, 'Top', 'Karim B.', "10 min le matin dans le métro, pas tous les jours j'avoue. Ça fait 3 semaines et je reconnais déjà pas mal de lettres. Je recommande"],
    [4, 'Ça revient', 'youss_93', "Salam, j'avais fait l'arabe à la mosquée quand j'étais petit et j'avais presque tout oublié. Ça revient plus vite que je pensais franchement. Par contre faut que je m'y tienne, j'ai sauté 4 jours la semaine dernière"],
    [5, 'Très bonne application', 'Claire D.', 'Très bonne application. En tant que convertie j’avais personne pour m’apprendre à lire, là je suis à la lettre 12 et je me sens pas bête quand je me trompe.'],
    [5, 'Super', 'Ibrahima S.', "Très bien expliqué même pour un débutant comme moi. Qu'Allah vous récompense"],
    [5, 'Le micro', 'mehdi.r', "Le fait qu'elle m'écoute c'est ce qui m'a convaincu, avant je me filmais pour me réécouter. Bon des fois je dois redire le même mot 3-4 fois avant qu'il passe mais c'est souvent moi qui mâche les mots 😅"],
    [5, 'Enfin en français', 'Nadia K.', 'Je cherchais depuis longtemps une appli en français pour apprendre à lire le coran, la plupart sont en anglais et je comprends pas grand chose. Ici tout est expliqué simplement, les lettres une par une puis les mots. J’aime beaucoup les histoires aussi, celle de Yunus je l’ai écoutée deux fois. Je fais ma leçon le soir au lieu de traîner sur mon téléphone, j’en suis à la sourate Al-Ikhlas que j’arrive à lire presque seule'],
  ];
  if (EN) TESTIMONIALS.splice(0, TESTIMONIALS.length,
    [5, 'Thank you', 'oum.samira', 'Learned the letters with this app at 52. I can read al-Fatiha on my own now, slowly but I get there. Thank you for all your work'],
    [5, 'Great', 'Karim B.', '10 mins on the train in the morning, not every day I’ll admit. Three weeks in and I already recognise quite a few letters. Would recommend'],
    [4, 'It’s coming back', 'youss_93', 'Salam, I did Arabic at the mosque as a kid and forgot nearly all of it. Honestly it’s coming back faster than I thought. Need to stick with it though, I skipped 4 days last week'],
    [5, 'Really good app', 'Claire D.', 'Really good app. As a convert I had no one to teach me to read. I’m on letter 12 now and I don’t feel stupid when I get it wrong.'],
    [5, 'Brilliant', 'Ibrahima S.', 'Really well explained, even for a complete beginner like me. May Allah reward you'],
    [5, 'The mic', 'mehdi.r', 'What sold me is that it listens. I used to record myself to play it back. Sometimes I say the same word 3 or 4 times before it accepts it, but usually that’s me mumbling 😅'],
    [5, 'Clear and calm', 'Nadia K.', 'Everything is explained simply, the letters one by one, then the words. Love the stories too, I’ve listened to Yunus twice. I do my lesson in the evening instead of scrolling on my phone.']);
  /* v61, Ahmed: « the review placeholder stays and we change them little by little when they got in ». A real review is
     the same entry with two more fields, where it was published and when ([stars, title, who, body, 'App Store',
     'mars 2027']), copied word for word; its card then names them where a placeholder says « Exemple » */
  const PROOFS = TESTIMONIALS.map(q => ({ kind: 'review', ex: !q[4], q }));
  function drawProof(x, p) {
    const W = 1024, H = 640, F = '"Baloo 2 Nur", "Baloo 2", Nunito, sans-serif', B = 'Nunito, "Segoe UI", sans-serif';
    x.clearRect(0, 0, W, H); x.textAlign = 'left'; x.textBaseline = 'alphabetic';
    const rr = (y0, fill) => { x.beginPath(); x.roundRect(8, y0, W - 16, H - 34, 60); x.fillStyle = fill; x.fill(); };
    rr(26, '#E7DFCD'); rr(8, '#FFFDF7');
    x.lineWidth = 6; x.strokeStyle = '#EFE7D6'; x.beginPath(); x.roundRect(11, 11, W - 22, H - 40, 57); x.stroke();
    const wrap = (t, font, maxW) => { x.font = font; const out = []; let line = '';
      for (const w of t.split(' ')) { const tt = line ? line + ' ' + w : w; if (x.measureText(tt).width > maxW && line) { out.push(line); line = w; } else line = tt; }
      if (line) out.push(line); return out; };
    const kicker = (t, y) => { x.font = `800 30px ${B}`; x.letterSpacing = '4px'; x.fillStyle = '#0E7D55'; x.fillText(t.toUpperCase(), 72, y); x.letterSpacing = '0px'; };
    if (p.ex) {   // the placeholder's tag, as on v55's section
      x.font = `800 24px ${B}`; x.letterSpacing = '3px'; const t = tr('EXEMPLE', 'EXAMPLE'), tw = x.measureText(t).width;
      x.setLineDash([10, 8]); x.lineWidth = 3; x.strokeStyle = '#E2C77E'; x.beginPath(); x.roundRect(W - 72 - tw - 36, 50, tw + 36, 46, 23); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#8A6508'; x.fillText(t, W - 72 - tw - 18, 82); x.letterSpacing = '0px';
    }
    if (p.kind === 'rate') {
      kicker(tr('Sur les stores', 'On the stores'), 82);
      [['4,9', 'App Store', 72], ['4,8', 'Google Play', 540]].forEach(([n, st, x0]) => {
        x.font = `800 160px ${F}`; x.fillStyle = '#22322C'; x.fillText(n, x0, 340);
        x.font = `700 48px ${B}`; x.fillStyle = '#F5B027'; x.fillText('★★★★★', x0 + 4, 420);
        x.font = `800 38px ${B}`; x.fillStyle = 'rgba(34,50,44,.72)'; x.fillText(st, x0 + 4, 482);
      });
    } else if (p.kind === 'review') {
      // a store card: stars, the title, the text as typed (the largest size from 40 px that fits), the pseudonym
      const [st, title, who, body, src, when] = p.q;
      if (src) {   // a real review: where and when it was published, top right
        x.font = `800 26px ${B}`; x.fillStyle = 'rgba(34,50,44,.55)'; x.textAlign = 'right';
        x.fillText([src, when].filter(Boolean).join(' · '), W - 72, 84); x.textAlign = 'left';
      }
      x.font = `700 46px ${B}`; const full = '★'.repeat(st);
      x.fillStyle = '#F5B027'; x.fillText(full, 70, 112);
      x.fillStyle = '#E4DCC9'; x.fillText('★'.repeat(5 - st), 70 + x.measureText(full).width, 112);
      x.font = `800 48px ${F}`; x.fillStyle = '#22322C'; x.fillText(title, 72, 184);
      let fs = 40, lines = [];
      for (; fs >= 24; fs -= 2) { lines = wrap(body, `600 ${fs}px ${B}`, W - 144); if (lines.length * fs * 1.38 <= 310) break; }
      x.fillStyle = 'rgba(34,50,44,.84)'; lines.forEach((l, k) => x.fillText(l, 72, 228 + fs + k * fs * 1.38));
      x.font = `800 32px ${B}`; x.fillStyle = 'rgba(34,50,44,.6)'; x.fillText(who, 72, 566);
    } else if (p.kind === 'quote') {
      const [i, n, a, q] = p.q;
      x.font = `800 150px ${F}`; x.fillStyle = '#F5B027'; x.fillText('“', 60, 176);
      x.fillStyle = '#22322C'; wrap(plain(q), `700 44px ${B}`, W - 144).slice(0, 4).forEach((l, k) => x.fillText(l, 72, 214 + k * 60));
      x.fillStyle = '#EAF7F0'; x.beginPath(); x.arc(110, 522, 38, 0, 7); x.fill(); x.lineWidth = 4; x.strokeStyle = '#C9E9DA'; x.stroke();
      x.font = `800 40px ${F}`; x.fillStyle = '#0E7D55'; x.textAlign = 'center'; x.fillText(i, 110, 536); x.textAlign = 'left';
      x.font = `800 38px ${B}`; x.fillStyle = '#22322C'; x.fillText(n, 168, 535); const nw = x.measureText(n).width;
      x.font = `700 38px ${B}`; x.fillStyle = 'rgba(34,50,44,.62)'; x.fillText(', ' + a, 168 + nw, 535);
    } else {
      const [b, t] = p.f;
      kicker('Ce sur quoi tu peux compter', 98);
      x.font = `800 96px ${F}`; x.fillStyle = '#0E7D55'; x.fillText(b, 68, 222);
      x.fillStyle = 'rgba(34,50,44,.72)'; wrap(plain(t), `700 42px ${B}`, W - 144).slice(0, 4).forEach((l, k) => x.fillText(l, 72, 302 + k * 58));
    }
  }
  // a card in dots, in its own units (centred, w × h): its outline, its hard lower edge, the rows where its words sit
  function cardShape(w, h, n) {
    const out = [], R = w * .07, CREAM = [1, .97, .9], EDGE = [.92, .86, .72], EM = [.36, .86, .6], DIM = [.82, .8, .88];
    const per = 2 * (w + h - 4 * R) + 2 * Math.PI * R, nO = Math.round(n * .45);
    for (let i = 0; i < nO; i++) {   // the rounded outline, evenly
      let d = i / nO * per; const x0 = -w / 2 + R, x1 = w / 2 - R, y0 = -h / 2 + R, y1 = h / 2 - R, q = Math.PI * R / 2;
      const seg = [[x1 - x0, t => [x0 + t, h / 2]], [q, t => [x1 + Math.sin(t / R) * R, y1 + Math.cos(t / R) * R]], [y1 - y0, t => [w / 2, y1 - t]], [q, t => [x1 + Math.cos(t / R) * R, y0 - Math.sin(t / R) * R]],
        [x1 - x0, t => [x1 - t, -h / 2]], [q, t => [x0 - Math.sin(t / R) * R, y0 - Math.cos(t / R) * R]], [y1 - y0, t => [-w / 2, y0 + t]], [q, t => [x0 - Math.cos(t / R) * R, y1 + Math.sin(t / R) * R]]];
      for (const [L, f] of seg) { if (d <= L) { out.push([...f(d), CREAM, 3]); break; } d -= L; }
    }
    const nE = Math.round(n * .1);
    for (let i = 0; i < nE; i++) out.push([-w / 2 + R + (w - 2 * R) * i / nE, -h / 2 - h * .035, EDGE, 2.4]);
    const rows = [[h * .3, .36, EM], [h * .1, .72, CREAM], [h * .06, .7, CREAM], [-h * .14, .82, DIM], [-h * .26, .64, DIM]];
    const nR = n - out.length;
    for (let i = 0; i < nR; i++) { const [y, len, c] = rows[i % rows.length]; out.push([-w / 2 + w * .1 + Math.random() * w * len, y + (Math.random() - .5) * 2.4, c, 2.6]); }
    return out;
  }
  const sstep = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const backOut = x => x <= 0 ? 0 : 1 + 2.70158 * (x - 1) ** 3 + 1.70158 * (x - 1) ** 2;

  // the muṣḥaf in dots, in its own units (the spine at x 0, the pages PW wide and PH tall, facing +z): [x, y, z, colour, size]
  function mushafShape(PW, PH) {
    const out = [], R = (a, b) => a + Math.random() * (b - a);
    const GOLD = [.98, .78, .4], CREAM = [1, .95, .86], PAPER = [.5, .48, .58], EDGE = [.92, .86, .72];
    // the page's curve: up from the spine, highest across the middle of the page
    const zc = t => 22 * Math.sin(Math.PI * Math.min(1, t / PW)) ** .8 - 12 * Math.exp(-t / 26);
    for (const side of [-1, 1]) {
      const add = (t, y, c, sz, dz = 0) => out.push([side * t, y, zc(Math.min(t, PW)) + dz, c, sz]);
      // the page's edges, and the stack of pages beneath its outer and lower edges
      for (let y = -PH / 2; y <= PH / 2; y += 3) add(PW, y, EDGE, 2.8);
      for (let t = 0; t <= PW; t += 3) { add(t, PH / 2, EDGE, 2.8); add(t, -PH / 2, EDGE, 2.8); }
      for (let k = 1; k <= 5; k++) {
        for (let y = -PH / 2 + k * 2; y <= PH / 2 - k * 2; y += 5) add(PW + k * 2.6, y, EDGE, 2, -k * 3);
        for (let t = 0; t <= PW; t += 6) add(t + k * 1.3, -PH / 2 - k * 2.6, EDGE, 2, -k * 3);
      }
      // the frame: two gold rules, and a band of small lozenges between them
      for (const ins of [24, 36]) {
        for (let t = ins; t <= PW - ins; t += 2.6) { add(t, PH / 2 - ins, GOLD, 3.6); add(t, -PH / 2 + ins, GOLD, 3.6); }
        for (let y = -PH / 2 + ins; y <= PH / 2 - ins; y += 2.6) { add(ins, y, GOLD, 3.6); add(PW - ins, y, GOLD, 3.6); }
      }
      const band = (t0, y0, t1, y1) => { const L = Math.hypot(t1 - t0, y1 - y0), n = Math.floor(L / 9), nx = -(y1 - y0) / L, ny = (t1 - t0) / L;
        for (let i = 0; i <= n; i++) { const t = t0 + (t1 - t0) * i / n, y = y0 + (y1 - y0) * i / n; add(t, y, GOLD, 3); if (i % 2) { add(t + nx * 3, y + ny * 3, GOLD, 2.4); add(t - nx * 3, y - ny * 3, GOLD, 2.4); } } };
      band(30, PH / 2 - 30, PW - 30, PH / 2 - 30); band(30, -PH / 2 + 30, PW - 30, -PH / 2 + 30); band(30, -PH / 2 + 30, 30, PH / 2 - 30); band(PW - 30, -PH / 2 + 30, PW - 30, PH / 2 - 30);
      // the sura's cartouche: a long frame with rounded ends, its inside lace, a medallion at each end
      const cy = PH / 2 - 66, ch = 15, c0 = 72, c1 = PW - 72;
      for (let t = c0; t <= c1; t += 2.6) { add(t, cy + ch, GOLD, 3.2); add(t, cy - ch, GOLD, 3.2); }
      for (let a = 0; a <= Math.PI; a += .12) { add(c0 - Math.sin(a) * ch, cy + Math.cos(a) * ch, GOLD, 3.2); add(c1 + Math.sin(a) * ch, cy + Math.cos(a) * ch, GOLD, 3.2); }
      for (let i = 0; i < 170; i++) add(R(c0, c1), cy + R(-ch + 4, ch - 4), GOLD, 2.2);
      for (const mt of [52, PW - 52]) { for (let a = 0; a < Math.PI * 2; a += .4) add(mt + Math.cos(a) * 9, cy + Math.sin(a) * 9, GOLD, 3); add(mt, cy, GOLD, 3.6); }
      // the text: thirteen lines of script, words of dots with the points above and below, a few āyah markers
      const top = PH / 2 - 108, bot = -PH / 2 + 56;
      for (let l = 0; l < 13; l++) {
        const y = top - (top - bot) * l / 12;
        let t = 50;
        while (t < PW - 50) {
          const wl = R(16, 62);
          for (let q = 0; q < wl && t + q < PW - 50; q += 2.4) {
            add(t + q, y + Math.sin((t + q) * .7) * 1.6 + R(-1, 1), CREAM, 2.8);
            if (Math.random() < .07) add(t + q, y + (Math.random() < .5 ? 7 : -7), CREAM, 2.4);
          }
          t += wl + R(7, 13);
          if (Math.random() < .045 && t < PW - 66) { for (let a = 0; a < Math.PI * 2; a += .63) add(t + 5 + Math.cos(a) * 5, y + Math.sin(a) * 5, GOLD, 2.6); add(t + 5, y, GOLD, 2.6); t += 18; }
        }
      }
      // the paper: a faint fill (topped up to the budget by the caller)
      out.paper = out.paper || [];
      out.paper.push(() => [side * R(0, PW), R(-PH / 2, PH / 2)]);
    }
    for (let y = -PH / 2; y <= PH / 2; y += 2) out.push([0, y, -14, [.92, .86, .72], 2.6]);   // the spine
    out.zc = zc; out.PAPER = PAPER;
    return out;
  }

  // the swarm: near stars all along the way and a far shell that only turns; the stars that become the muṣḥaf; the gold
  // stars that gather into the line's pen; the line, its pen, and the point on the book it plugs into
  function makeStars(T, canvas) {
    const W = innerWidth, H = innerHeight, phone = W < 600, pix = Math.min(2, devicePixelRatio || 1), A = W / H;
    const r = new T.WebGLRenderer({ canvas, alpha: true, antialias: !phone, powerPreference: 'high-performance' });
    r.setPixelRatio(pix); r.setSize(W, H, false); r.setClearColor(0x000000, 0);
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(60, A, 1, 12000);
    const PAL = [[[1, .97, .9], .55], [[.98, .8, .45], .26], [[.82, .76, 1], .11], [[.76, .86, 1], .08]];
    const pick = () => { let x = Math.random(); for (const [c, p] of PAL) { if ((x -= p) <= 0) return c; } return PAL[0][0]; };
    const Rn = (a, b) => a + Math.random() * (b - a), R0 = Math.max(W, H) * .45;
    // the muṣḥaf: far ahead on the way, tilted back as if on its stand
    const Zb = 4200, PW = 420, PH = 600, BC = new T.Vector3(0, 20, -Zb);
    const bookMx = new T.Matrix4().makeTranslation(BC.x, BC.y, BC.z).multiply(new T.Matrix4().makeRotationX(-.32));
    const cloud = (n, at, size) => {
      const pos = new Float32Array(n * 3), col = new Float32Array(n * 3), sz = new Float32Array(n), sd = new Float32Array(n);
      for (let i = 0; i < n; i++) { const p = at(i); pos.set(p, i * 3); col.set(pick(), i * 3); sz[i] = size(); sd[i] = Math.random(); }
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('aColor', new T.BufferAttribute(col, 3));
      g.setAttribute('aSize', new T.BufferAttribute(sz, 1)); g.setAttribute('aSeed', new T.BufferAttribute(sd, 1));
      return g;
    };
    // (each sprite is 4 × its dot: the dot in the middle quarter, a glow around it)
    const VS = `uniform float uTime, uPix, uAlpha, uTw, uNear, uK;
      attribute vec3 aColor; attribute float aSize, aSeed; varying vec3 vC; varying float vA, vPx;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0); float d = max(1.0, -mv.z);
        float tw = 1.0 - uTw * (0.5 + 0.5 * sin(uTime * (0.7 + aSeed * 2.2) + aSeed * 50.0)) * 0.45;
        vA = uAlpha * tw * (uNear > 0.5 ? smoothstep(2.0, 40.0, d) * (1.0 - smoothstep(6000.0, 9000.0, d)) * mix(1.0, 0.6, smoothstep(700.0, 5000.0, d)) : 0.8);
        vPx = clamp(uNear > 0.5 ? aSize * uK / d : aSize, 1.3, 64.0);
        gl_PointSize = vPx * uPix * 4.0;
        vC = aColor; gl_Position = projectionMatrix * mv;
      }`;
    const FS = `varying vec3 vC; varying float vA, vPx;
      void main() {
        float r = length(gl_PointCoord - 0.5) * 2.0, soft = clamp(vPx / 48.0, 0.04, 0.22);
        float core = 1.0 - smoothstep(0.25 - soft, 0.28 + soft * 0.3, r);
        float halo = exp(-r * r * 9.0) * 0.3 * clamp(vPx / 5.0, 0.25, 1.0);
        float a = (core + halo) * vA; if (a < 0.004) discard;
        gl_FragColor = vec4(vC * (0.7 + core * 0.5), a);
      }`;
    // the stars that move: from where they shine, along a curve, to their place (in the book, or in the pen)
    const MVS = `uniform float uTime, uPix, uAlpha, uTw, uK, uMorph, uWave, uGlow; uniform vec3 uPlug;
      attribute vec3 aColor, aColT, aMid, aTarget; attribute float aSize, aSeed, aDelay; varying vec3 vC; varying float vA, vPx;
      void main() {
        float t = clamp((uMorph - aDelay) / 0.55, 0.0, 1.0); t = t * t * (3.0 - 2.0 * t);
        vec3 p = mix(mix(position, aMid, t), mix(aMid, aTarget, t), t);
        vec4 mv = modelViewMatrix * vec4(p, 1.0); float d = max(1.0, -mv.z);
        float tw = 1.0 - uTw * (0.5 + 0.5 * sin(uTime * (0.7 + aSeed * 2.2) + aSeed * 50.0)) * 0.45 * (1.0 - 0.7 * t);
        float wv = uWave > 1.0 ? exp(-pow((distance(aTarget, uPlug) - uWave) / 80.0, 2.0)) : 0.0;
        vA = uAlpha * tw * smoothstep(2.0, 40.0, d) * (1.0 - smoothstep(8000.0, 11000.0, d)) * mix(1.0, 0.7, smoothstep(900.0, 5000.0, d)) * (1.0 + uGlow + wv * 1.6);
        vPx = clamp(mix(1.8, aSize, t) * uK / d, 1.3, 40.0);
        vC = mix(mix(aColor, aColT, t), vec3(1.0, 0.86, 0.5), wv * 0.7);
        gl_PointSize = vPx * uPix * 4.0; gl_Position = projectionMatrix * mv;
      }`;
    const CVS = MVS.replace('uniform float uTime, uPix, uAlpha, uTw, uK, uMorph, uWave, uGlow; uniform vec3 uPlug;', 'uniform float uTime, uPix, uAlpha, uTw, uK, uG[8], uC[8];')
      .replace('attribute float aSize, aSeed, aDelay;', 'attribute float aSize, aSeed, aDelay, aCard; float uMorph, uWave, uGlow; vec3 uPlug;')
      .replace('void main() {', 'void main() { int kc = int(aCard + 0.5); uMorph = uG[kc]; uWave = 0.0; uGlow = -uC[kc]; uPlug = vec3(0.0);');
    const uni = (o = {}) => ({ uTime: { value: 0 }, uPix: { value: pix }, uAlpha: { value: 0 }, uTw: { value: REDUCED ? 0 : 1 }, uK: { value: H * .55 }, ...o });
    const mat = near => new T.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: uni({ uNear: { value: near ? 1 : 0 } }) });
    const mmat = () => new T.ShaderMaterial({ vertexShader: MVS, fragmentShader: FS, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
      uniforms: uni({ uMorph: { value: 0 }, uWave: { value: 0 }, uGlow: { value: 0 }, uPlug: { value: new T.Vector3() } }) });
    // far: a shell of fine dust at no distance (it keeps the camera's place), nearly half of it in a milky way
    const nF = phone ? 2600 : 5600, BN = new T.Vector3(.35, .55, .76).normalize(), B1 = new T.Vector3(1, 0, -.46).normalize(), B2 = BN.clone().cross(B1);
    const farG = cloud(nF, i => {
      if (i % 9 < 4) {
        const a = Math.random() * Math.PI * 2, o = (Math.random() + Math.random() + Math.random() - 1.5) * .16;
        const v = B1.clone().multiplyScalar(Math.cos(a)).add(B2.clone().multiplyScalar(Math.sin(a))).add(BN.clone().multiplyScalar(o)).normalize();
        return [v.x * 4000, v.y * 4000, v.z * 4000];
      }
      const u = Math.random() * 2 - 1, a = Math.random() * Math.PI * 2, k = Math.sqrt(1 - u * u); return [Math.cos(a) * k * 4000, u * 4000, Math.sin(a) * k * 4000];
    }, () => Math.random() < .04 ? 2.4 + Math.random() * 1.4 : 1 + Math.random() * .8);
    const farM = mat(false), far = new T.Points(farG, farM); far.frustumCulled = false; scene.add(far);
    // the stars that become the muṣḥaf: each starts as a star in the far field ahead, and has its place in the book
    const shape = mushafShape(PW, PH), budget = phone ? 9000 : 16000;
    let pts = shape.slice();
    if (pts.length > budget * .85) { for (let i = pts.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [pts[i], pts[j]] = [pts[j], pts[i]]; } pts = pts.slice(0, Math.round(budget * .85)); }
    while (pts.length < budget) { const [x, y] = shape.paper[pts.length % 2](); pts.push([x, y, shape.zc(Math.abs(x)) - 1, shape.PAPER, 2]); }
    const nB = pts.length, bS = new Float32Array(nB * 3), bT = new Float32Array(nB * 3), bM = new Float32Array(nB * 3), bC = new Float32Array(nB * 3), bCT = new Float32Array(nB * 3), bZ = new Float32Array(nB), bSd = new Float32Array(nB), bD = new Float32Array(nB);
    const v = new T.Vector3();
    pts.forEach(([x, y, z, c, sz], i) => {
      v.set(x, y, z).applyMatrix4(bookMx); bT.set([v.x, v.y, v.z], i * 3);
      const zs = -1500 - Math.random() * 5500, a = Math.random() * Math.PI * 2, rr = (R0 - zs * .95) * Math.sqrt(Math.random());
      const sx = Math.cos(a) * rr, sy = Math.sin(a) * rr;
      bS.set([sx, sy, zs], i * 3);
      bM.set([(sx + v.x) / 2 + Rn(-700, 700), (sy + v.y) / 2 + Rn(-500, 500), (zs + v.z) / 2 + Rn(-600, 600)], i * 3);
      bC.set(pick(), i * 3); bCT.set(c, i * 3); bZ[i] = sz; bSd[i] = Math.random(); bD[i] = Math.random() * .25 + .2 * Math.min(1, Math.abs(x) / PW);
    });
    const morphG = (S, Tg, M, C, CT, Z, Sd, D) => { const g = new T.BufferGeometry();
      [['position', S, 3], ['aTarget', Tg, 3], ['aMid', M, 3], ['aColor', C, 3], ['aColT', CT, 3], ['aSize', Z, 1], ['aSeed', Sd, 1], ['aDelay', D, 1]].forEach(([k, arr, n]) => g.setAttribute(k, new T.BufferAttribute(arr, n)));
      return g; };
    const bookM = mmat(), book = new T.Points(morphG(bS, bT, bM, bC, bCT, bZ, bSd, bD), bookM); book.frustumCulled = false; scene.add(book);
    // the gold line, through the swarm to a point on the book's lower edge, rising into it from in front
    const S0 = new T.Vector3(0, -70, -300), plugAt = new T.Vector3(0, -PH / 2, -12).applyMatrix4(bookMx);
    const curve = new T.CatmullRomCurve3([S0, new T.Vector3(-170, -50, -1000), new T.Vector3(150, 10, -1800), new T.Vector3(-90, -60, -2600),
      new T.Vector3(30, -190, -Zb + 1250), new T.Vector3(0, plugAt.y - 60, plugAt.z + 380), new T.Vector3(0, plugAt.y - 22, plugAt.z + 90), plugAt], false, 'centripetal');
    const SEG = 900, RAD = 10, LR = 3;
    const face = new T.Mesh(new T.TubeGeometry(curve, SEG, LR, RAD, false), new T.MeshBasicMaterial({ color: 0xF5B027 }));
    const rim = new T.Mesh(new T.TubeGeometry(curve, SEG, LR, RAD, false), new T.MeshBasicMaterial({ color: 0xC98D0C }));
    rim.position.y = -1.8; face.frustumCulled = rim.frustumCulled = false; scene.add(rim, face);
    face.geometry.setDrawRange(0, 0); rim.geometry.setDrawRange(0, 0);
    // v58: the proofs beside the way (see drawProof): where each stands, its outline in stars, and the card itself
    // (v63, Ahmed: « Proof card are following the yellow line, I don't want that ». v62 made them readable by carrying
    // them with the camera; they now stand still in the sky again, and the camera passes them. To stay readable while
    // they stand still, each is placed where the camera will be looking at its reading moment (fr), and is larger and
    // farther: the camera then travels a long way while it is large enough to read and still whole on the screen
    // (between dFar and dNear). Wide screens: left and right in turn. Tall screens: one at a time, above the line)
    const side2 = A >= 1.1, Lc = curve.getLength(), tanV = Math.tan(Math.PI / 6), tanH = tanV * A;
    const CW = side2 ? 600 : 210, CH = CW * .625, ANGc = side2 ? .3 : 0, cosA = Math.cos(ANGc);
    const DRc = side2 ? CW * cosA / (2 * tanH * .36) : CW / (2 * tanH * .6);   // (at its reading moment: 36 % of the width, 60 % on tall screens)
    const LATc = side2 ? .32 * tanH * DRc : 0, UPc = side2 ? .06 * tanV * DRc : .3 * tanV * DRc;
    const dFar = side2 ? CW * cosA / (2 * tanH * .32) : CW / (2 * tanH * .42);   // (from here it is large enough to read)
    const dNear = side2 ? (LATc + CW * cosA / 2) / tanH : Math.max((UPc + CH / 2) / tanV, CW / (2 * tanH * .94));   // (and here it starts to leave the screen; v78: on a tall screen, before it grows wider than it)
    const U0 = side2 ? .14 : .13, U1 = side2 ? .70 : .72;   // (the reading moments of the first and the last)
    const camTmp = new T.PerspectiveCamera(60, A, 1, 12000), Yv = new T.Vector3(0, 1, 0);
    // where the camera is, and where it looks, at f (as skyLoop places it once the lift is over and before the turn)
    const camAtF = f => {
      camTmp.position.copy(curve.getPointAt(Math.max(0, f - 460 / Lc))).add(new T.Vector3(0, 150, 0));
      camTmp.lookAt(curve.getPointAt(Math.min(1, f + .02)).lerp(BC, .32)); camTmp.updateMatrixWorld(); return camTmp;
    };
    const cards = PROOFS.map((p, i) => {
      const fr = U0 + (U1 - U0) * i / (PROOFS.length - 1), side = side2 ? (i % 2 ? 1 : -1) : 0, c0 = camAtF(fr);
      const pos = new T.Vector3(side * LATc, UPc, -DRc).applyMatrix4(c0.matrixWorld);
      const q = new T.Quaternion().setFromAxisAngle(Yv, -side * ANGc).premultiply(c0.quaternion);
      return { p, fr, s: fr * Lc - 460 + DRc, side, pos, q, m: new T.Matrix4().compose(pos, q, new T.Vector3(1, 1, 1)) };
    });
    const clearOfCards = (x, y, z) => cards.every(c => (x - c.pos.x) ** 2 + (y - c.pos.y) ** 2 + (z - c.pos.z) ** 2 > (CW * .9) ** 2);
    const perCard = phone ? 380 : 650, nC = perCard * cards.length;
    const cS = new Float32Array(nC * 3), cT = new Float32Array(nC * 3), cMd = new Float32Array(nC * 3), cCol = new Float32Array(nC * 3), cCT = new Float32Array(nC * 3), cZ = new Float32Array(nC), cSd = new Float32Array(nC), cD = new Float32Array(nC), cK = new Float32Array(nC);
    let ci = 0;
    cards.forEach((c, k) => cardShape(CW, CH, perCard).forEach(([x, y, col, sz]) => {
      v.set(x, y, 1).applyMatrix4(c.m); cT.set([v.x, v.y, v.z], ci * 3);
      const a = Math.random() * Math.PI * 2, rr = Rn(500, 1500), sx = c.pos.x + Math.cos(a) * rr, sy = c.pos.y + Math.sin(a) * rr * .6, sz2 = c.pos.z - Rn(200, 1800);
      cS.set([sx, sy, sz2], ci * 3); cMd.set([(sx + v.x) / 2 + Rn(-300, 300), (sy + v.y) / 2 + Rn(-200, 200), (sz2 + v.z) / 2], ci * 3);
      cCol.set(pick(), ci * 3); cCT.set(col, ci * 3); cZ[ci] = sz; cSd[ci] = Math.random(); cD[ci] = Math.random() * .4; cK[ci] = k; ci++;
    }));
    const cardG = morphG(cS, cT, cMd, cCol, cCT, cZ, cSd, cD); cardG.setAttribute('aCard', new T.BufferAttribute(cK, 1));
    const cardM = new T.ShaderMaterial({ vertexShader: CVS, fragmentShader: FS, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
      uniforms: uni({ uG: { value: new Array(8).fill(0) }, uC: { value: new Array(8).fill(0) } }) });
    const cardDots = new T.Points(cardG, cardM); cardDots.frustumCulled = false; scene.add(cardDots);
    const aniso = r.capabilities.getMaxAnisotropy();
    cards.forEach(c => {
      c.canvas = document.createElement('canvas'); c.canvas.width = 1024; c.canvas.height = 640; drawProof(c.canvas.getContext('2d'), c.p);
      c.tex = new T.CanvasTexture(c.canvas); c.tex.colorSpace = T.SRGBColorSpace; c.tex.anisotropy = aniso;
      c.mesh = new T.Mesh(new T.PlaneGeometry(CW, CH), new T.MeshBasicMaterial({ map: c.tex, transparent: true, opacity: 0, depthWrite: false }));
      c.mesh.position.copy(c.pos); c.mesh.quaternion.copy(c.q); c.mesh.renderOrder = 10; c.mesh.visible = false; scene.add(c.mesh);
    });
    // (drawn again once the page's faces are in, so the cards wear them)
    Promise.all(['800 80px "Baloo 2 Nur"', '700 40px Nunito', '800 30px Nunito'].map(f => document.fonts.load(f)))
      .then(() => cards.forEach(c => { drawProof(c.canvas.getContext('2d'), c.p); c.tex.needsUpdate = true; })).catch(() => {});
    // near: stars all along the way, in a cone that widens with the distance as the view does (the screen fills evenly
    // at every depth), and none in the space before the book, which the camera comes to look at, nor around the cards
    const nN = phone ? 17000 : 42000;
    const clearOfBook = (x, y, z) => !(Math.abs(x) < 760 && Math.abs(y - BC.y) < 560 && z < -Zb + 2000 && z > -Zb - 380);
    const nearG = cloud(nN, () => { for (;;) { const z = -60 - Math.random() * (Zb + 3600), a = Math.random() * Math.PI * 2, rr = (R0 - z * 1.05) * Math.sqrt(Math.random()), x = Math.cos(a) * rr, y = Math.sin(a) * rr; if (clearOfBook(x, y, z) && clearOfCards(x, y, z)) return [x, y, z]; } },
      () => Math.random() < .07 ? 3.5 + Math.random() * 3.5 : 1.1 + Math.random() * 1.3);
    const nearM = mat(true), near = new T.Points(nearG, nearM); near.frustumCulled = false; scene.add(near);
    // the gold stars that gather into the pen: scattered ahead and below, then all at the line's start
    const nP = phone ? 160 : 260, pS = new Float32Array(nP * 3), pT = new Float32Array(nP * 3), pM = new Float32Array(nP * 3), pC = new Float32Array(nP * 3), pZ = new Float32Array(nP), pSd = new Float32Array(nP), pD = new Float32Array(nP);
    for (let i = 0; i < nP; i++) {
      const sx = Rn(-900, 900), sy = Rn(-520, 260), sz = Rn(-2400, -800);
      pS.set([sx, sy, sz], i * 3); pT.set([S0.x + Rn(-4, 4), S0.y + Rn(-4, 4), S0.z + Rn(-4, 4)], i * 3);
      pM.set([(sx + S0.x) / 2 + Rn(-300, 300), (sy + S0.y) / 2 + Rn(-200, 200), (sz + S0.z) / 2], i * 3);
      pC.set([.98, .8, .45], i * 3); pZ[i] = Rn(1.6, 2.6); pSd[i] = Math.random(); pD[i] = Math.random() * .4;
    }
    const birthM = mmat(), birth = new T.Points(morphG(pS, pT, pM, pC, pC, pZ, pSd, pD), birthM); birth.frustumCulled = false; scene.add(birth);
    // the pen, the point on the book and its ring: drawn sprites
    const tex = draw => { const c = document.createElement('canvas'); c.width = c.height = 128; draw(c.getContext('2d')); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; };
    const glowT = tex(x => { const gr = x.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,244,214,1)'); gr.addColorStop(.16, 'rgba(255,214,120,.9)'); gr.addColorStop(.45, 'rgba(245,176,39,.25)'); gr.addColorStop(1, 'rgba(245,176,39,0)'); x.fillStyle = gr; x.fillRect(0, 0, 128, 128); });
    const dotT = tex(x => { x.fillStyle = '#FFF6E2'; x.beginPath(); x.arc(64, 64, 60, 0, 7); x.fill(); x.fillStyle = '#C98D0C'; x.beginPath(); x.arc(64, 68, 48, 0, 7); x.fill(); x.fillStyle = '#F5B027'; x.beginPath(); x.arc(64, 60, 48, 0, 7); x.fill(); });
    const ringT = tex(x => { x.strokeStyle = '#F5B027'; x.lineWidth = 7; x.beginPath(); x.arc(64, 64, 56, 0, 7); x.stroke(); });
    const sprite = (map, add) => { const m = new T.SpriteMaterial({ map, transparent: true, depthWrite: false, blending: add ? T.AdditiveBlending : T.NormalBlending }); const sp = new T.Sprite(m); sp.scale.set(0, 0, 1); scene.add(sp); return sp; };
    const penGlow = sprite(glowT, true), pen = sprite(dotT, false), sock = sprite(dotT, false), ring = sprite(ringT, true), sockGlow = sprite(glowT, true);
    const start = sprite(dotT, false);   // (where the pen was born: the line leaves from a point, as from a card's)
    start.position.copy(S0); sock.position.copy(plugAt); ring.position.copy(plugAt); sockGlow.position.copy(plugAt);
    bookM.uniforms.uPlug.value.copy(plugAt);
    // the streaks: the brighter near stars drawn out behind themselves, as long as the camera is fast
    const nS = phone ? 300 : 700, sp = new Float32Array(nS * 6), se = new Float32Array(nS * 2), sc = new Float32Array(nS * 6);
    const np = nearG.attributes.position.array;
    for (let i = 0; i < nS; i++) {
      const j = (Math.random() * nN) | 0, c = pick();
      sp.set([np[j * 3], np[j * 3 + 1], np[j * 3 + 2], np[j * 3], np[j * 3 + 1], np[j * 3 + 2]], i * 6); se.set([0, 1], i * 2); sc.set([...c, ...c], i * 6);
    }
    const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(sp, 3)); sg.setAttribute('aEnd', new T.BufferAttribute(se, 1)); sg.setAttribute('aColor', new T.BufferAttribute(sc, 3));
    const lineM = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { uStretch: { value: 0 }, uAlpha: { value: 0 } },
      vertexShader: `uniform float uStretch, uAlpha; attribute float aEnd; attribute vec3 aColor; varying float vA; varying vec3 vC;
        void main() { vec3 p = position; p.z -= aEnd * uStretch; vec4 mv = modelViewMatrix * vec4(p, 1.0); float d = -mv.z;
          vA = uAlpha * (1.0 - aEnd) * smoothstep(20.0, 260.0, d) * (1.0 - smoothstep(2200.0, 3600.0, d)); vC = aColor; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `varying float vA; varying vec3 vC; void main() { gl_FragColor = vec4(vC, vA * 0.55); }` });
    const lines = new T.LineSegments(sg, lineM); lines.frustumCulled = false; scene.add(lines);
    // where the camera ends: in front of the book, far enough back for it to fit the screen's width
    // (the book's width with its stack of pages and some margin; on a tall screen the last step in is a small one)
    const dist = Math.max(1000, (PW + 95) / (Math.tan(Math.PI / 6) * Math.min(A, 1.6)));
    const V1 = BC.clone().add(new T.Vector3(0, 70, dist)), V2 = BC.clone().add(new T.Vector3(0, 40, dist * (A < 1 ? .96 : .82)));
    // (the camera starts coming round to the front where the line passes the spot it will look from)
    let fb0 = .8; for (let i = 0; i <= 200; i++) { if (curve.getPointAt(i / 200).z < V1.z + 250) { fb0 = Math.min(.9, i / 200); break; } }
    // (v62) and not before the last card has had its moment and drifted away
    fb0 = Math.min(.9, Math.max(fb0, (cards[cards.length - 1].s - dNear * .4 + 460) / Lc + .02));   // (v63: once the last is passed)
    // (v64) the words the stars write in front of the book, read from the camera's last place (V2): drawn in the page's
    // display face on a canvas, its lit pixels become the stars' places, on a plane facing the camera, 45 % of the way to
    // the book, as wide as fits. The stars come from far behind, letter by letter from the left; going through, they fly
    // apart (uSpread, from the plane's middle)
    const LINES = EN ? (A >= 1.1 ? ['Start learning Islam', 'with Nūr.'] : ['Start learning', 'Islam', 'with Nūr.'])
      : A >= 1.1 ? ['Lance-toi dans l’apprentissage', 'de l’islam avec Nūr.'] : ['Lance-toi dans', 'l’apprentissage', 'de l’islam', 'avec Nūr.'];   // (v70: #266 §6.2; v73: English)
    const wc = document.createElement('canvas'), wx = wc.getContext('2d'), FSZ = 140, FONT = `800 ${FSZ}px "Baloo 2 Nur", "Baloo 2", Nunito, sans-serif`;
    wx.font = FONT; const lw = Math.max(...LINES.map(l => wx.measureText(l).width)), lh = FSZ * 1.08;
    wc.width = Math.ceil(lw + 40); wc.height = Math.ceil(lh * LINES.length + 40);
    wx.font = FONT; wx.fillStyle = '#fff'; wx.textAlign = 'center'; wx.textBaseline = 'middle';
    LINES.forEach((l, i) => wx.fillText(l, wc.width / 2, 20 + lh * (i + .5)));
    const px = wx.getImageData(0, 0, wc.width, wc.height).data, STEP = 4;
    let wp = [];
    for (let y = 0; y < wc.height; y += STEP) for (let x = 0; x < wc.width; x += STEP) if (px[(y * wc.width + x) * 4 + 3] > 140) wp.push([x + Rn(-.7, .7), y + Rn(-.7, .7)]);
    const wBudget = phone ? 7000 : 12000;
    if (wp.length > wBudget) { for (let i = wp.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [wp[i], wp[j]] = [wp[j], wp[i]]; } wp = wp.slice(0, wBudget); }
    const TC = V2.clone().lerp(BC, .45), Dt = V2.distanceTo(TC), tanV2 = Math.tan(Math.PI / 6);
    const kW = Math.min((A >= 1.1 ? .78 : .88) * 2 * tanV2 * A * Dt / wc.width, .5 * 2 * tanV2 * Dt / wc.height);
    const tObj = new T.Object3D(); tObj.position.copy(TC); tObj.lookAt(V2); tObj.updateMatrix();
    const nW = wp.length, wS = new Float32Array(nW * 3), wT = new Float32Array(nW * 3), wM = new Float32Array(nW * 3), wC = new Float32Array(nW * 3), wCT = new Float32Array(nW * 3), wZ = new Float32Array(nW), wSd = new Float32Array(nW), wD = new Float32Array(nW);
    const CREAM2 = [1, .95, .84], GOLD2 = [.98, .8, .45], dotW = STEP * kW * 1.7;
    wp.forEach(([x, y], i) => {
      v.set((x - wc.width / 2) * kW, -(y - wc.height / 2) * kW, 0).applyMatrix4(tObj.matrix); wT.set([v.x, v.y, v.z], i * 3);
      const sx = TC.x + Rn(-1, 1) * 1800, sy = TC.y + Rn(-1, 1) * 1100, sz = TC.z - Rn(300, 3000);
      wS.set([sx, sy, sz], i * 3); wM.set([(sx + v.x) / 2 + Rn(-500, 500), (sy + v.y) / 2 + Rn(-300, 300), (sz + v.z) / 2 + Rn(-300, 300)], i * 3);
      wC.set(pick(), i * 3); wCT.set(Math.random() < .3 ? GOLD2 : CREAM2, i * 3); wZ[i] = dotW * Rn(.85, 1.15); wSd[i] = Math.random(); wD[i] = .38 * x / wc.width + Rn(0, .1);
    });
    const WVS = MVS.replace('uniform vec3 uPlug;', 'uniform vec3 uPlug; uniform float uSpread; uniform vec3 uCtr;')
      .replace('vec4 mv = modelViewMatrix * vec4(p, 1.0);', 'p += (p - uCtr) * uSpread * (0.4 + aSeed); vec4 mv = modelViewMatrix * vec4(p, 1.0);');
    const wordsM = new T.ShaderMaterial({ vertexShader: WVS, fragmentShader: FS, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
      uniforms: uni({ uMorph: { value: 0 }, uWave: { value: 0 }, uGlow: { value: 0 }, uPlug: { value: new T.Vector3() }, uSpread: { value: 0 }, uCtr: { value: TC.clone() } }) });
    const words = new T.Points(morphG(wS, wT, wM, wC, wCT, wZ, wSd, wD), wordsM); words.frustumCulled = false; scene.add(words);
    // (v65) the real letters: the same lines, twice the size, cream with a gold glow, on a plane exactly over the stars
    const lc = document.createElement('canvas'), lx = lc.getContext('2d'), Q = 2;
    lc.width = wc.width * Q; lc.height = wc.height * Q;
    lx.font = `800 ${FSZ * Q}px "Baloo 2 Nur", "Baloo 2", Nunito, sans-serif`; lx.textAlign = 'center'; lx.textBaseline = 'middle';
    lx.shadowColor = 'rgba(245,176,39,.75)'; lx.shadowBlur = 28 * Q; lx.fillStyle = '#FFF6E2';
    LINES.forEach((l, i) => lx.fillText(l, lc.width / 2, (20 + lh * (i + .5)) * Q));
    lx.shadowBlur = 0; LINES.forEach((l, i) => lx.fillText(l, lc.width / 2, (20 + lh * (i + .5)) * Q));
    const ltex = new T.CanvasTexture(lc); ltex.colorSpace = T.SRGBColorSpace; ltex.anisotropy = r.capabilities.getMaxAnisotropy();
    const letters = new T.Mesh(new T.PlaneGeometry(wc.width * kW, wc.height * kW), new T.MeshBasicMaterial({ map: ltex, transparent: true, opacity: 0, depthWrite: false }));
    letters.position.copy(TC); letters.quaternion.copy(tObj.quaternion); letters.renderOrder = 11; letters.visible = false; scene.add(letters);
    const DV = BC.clone().add(new T.Vector3(0, 0, 60));   // (where the dive ends: right at the page)
    const onResize = () => { const w = innerWidth, h = innerHeight; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); [nearM, bookM, birthM, cardM, wordsM].forEach(m => { m.uniforms.uK.value = h * .55; }); };
    addEventListener('resize', onResize);
    const g = { T, r, scene, cam, near, far, lines, nearM, farM, lineM, bookM, birthM, cardM, cards, wordsM, letters, DV, DIN: dFar + 60, DOUT: dNear, cw: CW, ch: CH, tall: !side2, v3: new T.Vector3(), face, rim, pen, penGlow, start, sock, sockGlow, ring, curve, Lc, SEG, RAD,
      BC, V1, V2, fb0, D: 460, UP: new T.Vector3(0, 150, 0), tA: new T.Vector3(), tB: new T.Vector3(), tP: new T.Vector3(), tL: new T.Vector3(), tPrev: new T.Vector3(), onResize };
    r.compile(scene, cam);
    return g;
  }

  // one frame of the sky, while it shows: the camera where the scroll puts it (tilting up, then behind the line's tip,
  // then in front of the book), the stars twinkling and moving to their places, the line drawn to its tip
  function skyLoop(now) {
    const S = voyage && voyage.sky;
    if (!S || !S.active) { if (S) S.raf = 0; return; }
    S.raf = requestAnimationFrame(skyLoop);
    const g = S.gl; if (!g) return;
    const w = S.want, dt = Math.min(.05, Math.max(.001, (now - (S.lt || now)) / 1000)); S.lt = now;
    const pos = g.tP.set(0, 0, 0), look = g.tL.set(0, Math.sin(w.pitch) * 1000, -Math.cos(w.pitch) * 1000);
    if (w.f > 0) {
      const f = w.f, a = sstep(.02, .14, f), fb = Math.max(0, f - g.D / g.Lc);
      // (high enough above the line that its nearest stretch keeps about the gold line's width on the screen, and looking
      // between the tip and the book, so the way and where it goes are both in view)
      g.curve.getPointAt(fb, g.tA).add(g.UP); g.curve.getPointAt(Math.min(1, f + .02), g.tB).lerp(g.BC, .32);
      pos.lerp(g.tA, a); look.lerp(g.tB, a);
      const b = sstep(g.fb0, 1, f); pos.lerp(g.V1, b); look.lerp(g.BC, b);
    }
    if (w.settle > 0) pos.lerp(g.V2, w.settle);
    if (w.dive > 0) pos.lerp(g.DV, w.dive * (.3 + .7 * w.dive));   // (v64: into the book, gathering speed; v65: moving from the start)
    g.tPrev.copy(g.cam.position); g.cam.position.copy(pos); g.cam.lookAt(look);
    const v = g.tPrev.distanceTo(pos) / dt; S.vel += (v - S.vel) * Math.min(1, dt * 7);
    g.far.position.copy(g.cam.position);
    const t = now / 1000;
    [g.nearM, g.farM, g.bookM, g.birthM, g.cardM, g.wordsM].forEach(m => { m.uniforms.uTime.value = t; });
    // (v64) the words: written, then flown apart; the book dims behind them while they are read
    g.wordsM.uniforms.uMorph.value = w.words * 1.05; g.wordsM.uniforms.uSpread.value = w.spread * w.spread * 3;
    // (v65) as they settle the stars give way to the real letters; going through, the letters break back into stars,
    // and those fly apart
    const back = sstep(0, .25, w.spread), lo = w.solid * (1 - back);
    g.wordsM.uniforms.uAlpha.value = w.alpha * (w.words > 0 ? 1 : 0) * (1 - .85 * lo) * (1 - sstep(.55, 1, w.spread));
    g.letters.material.opacity = lo; g.letters.visible = lo > .002;
    const sc = w.f * g.Lc - g.D;   // (where the camera is along the way)
    const gone = 1 - sstep(g.fb0 + .03, g.fb0 + .12, w.f);   // (and any still in view fade once the camera has turned to the book)
    g.cards.forEach((c, k) => {
      // (v63) ahead: about how far in front of the camera the card stands. Its stars gather from far off, the card takes
      // their place just before it is large enough to read, and once the camera is about to pass it, it fades
      const ahead = c.s - sc, cf = sstep(g.DIN + 200, g.DIN, ahead), out = sstep(g.DOUT * .8, g.DOUT, ahead);
      g.cardM.uniforms.uG.value[k] = sstep(g.DIN + 1300, g.DIN + 400, ahead) * w.morph; g.cardM.uniforms.uC.value[k] = cf;
      // (v78, phone audit) on a tall screen the way curves and a card drifts sideways as the camera passes: it goes as
      // soon as an edge of it reaches the screen's side, never cut while it can be read
      let ex = 1;
      if (g.tall && cf * gone * out > .002) {
        let mx = 0;
        for (const [x, y] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { g.v3.set(x * g.cw / 2, y * g.ch / 2, 0).applyMatrix4(c.mesh.matrixWorld).project(g.cam); mx = Math.max(mx, Math.abs(g.v3.x)); }
        ex = 1 - sstep(.95, 1.01, mx);
      }
      const o = cf * gone * out * ex; c.mesh.material.opacity = o; c.mesh.visible = o > .002;
    });
    g.cardM.uniforms.uAlpha.value = w.alpha;
    g.nearM.uniforms.uAlpha.value = w.alpha; g.farM.uniforms.uAlpha.value = w.alpha * .9;
    g.bookM.uniforms.uAlpha.value = w.alpha * (1 - .55 * sstep(0, 1, w.words) * (1 - w.spread)); g.bookM.uniforms.uMorph.value = w.morph;
    g.bookM.uniforms.uWave.value = w.plug > 0 ? w.plug * 1150 : 0; g.bookM.uniforms.uGlow.value = sstep(0, .5, w.plug) * .3 + w.settle * .1;
    g.birthM.uniforms.uMorph.value = w.birth; g.birthM.uniforms.uAlpha.value = w.alpha * (1 - sstep(.88, 1, w.birth));
    const n = Math.floor(w.f * g.SEG) * g.RAD * 6; g.face.geometry.setDrawRange(0, n); g.rim.geometry.setDrawRange(0, n);
    // the pen: it pops as the gold stars arrive, rides the tip, and goes into the book's point as it plugs in
    const pk = sstep(.88, 1, w.birth) * (1 - sstep(0, .35, w.plug));
    g.curve.getPointAt(w.f, g.pen.position); g.penGlow.position.copy(g.pen.position);
    const ps = 9 * backOut(sstep(.88, 1, w.birth)) * (1 - sstep(0, .35, w.plug)); g.pen.scale.set(ps, ps, 1);
    g.penGlow.scale.set(60 * pk, 60 * pk, 1);
    const ss = w.f > 0 ? 9 : 0; g.start.scale.set(ss, ss, 1);
    const ks = 16 * backOut(sstep(0, .45, w.plug)); g.sock.scale.set(ks, ks, 1);
    const gs = 70 * sstep(0, .3, w.plug) * (1 - .5 * sstep(.4, 1, w.plug)); g.sockGlow.scale.set(gs, gs, 1);
    const rs = 16 + 80 * sstep(0, 1, w.plug); g.ring.scale.set(rs, rs, 1); g.ring.material.opacity = w.plug > 0 ? 1 - sstep(.15, 1, w.plug) : 0;
    const st = REDUCED ? 0 : Math.min(420, Math.abs(S.vel) * .16);
    g.lineM.uniforms.uStretch.value = st; g.lineM.uniforms.uAlpha.value = w.alpha * Math.min(1, st / 60);
    if (w.hide) return;   // (v64: under the last screen, nothing to draw)
    g.r.render(g.scene, g.cam);
  }

  // the hero's words as letters: each word kept whole (so the lines break as before), each letter its own box; what a
  // screen reader hears is the words, once
  function splitLetters(root) {
    const out = [];
    const split = el => {
      const sr = document.createElement('span'); sr.className = 'sr'; sr.textContent = el.textContent;
      const vis = document.createElement('span'); vis.setAttribute('aria-hidden', 'true');
      while (el.firstChild) vis.appendChild(el.firstChild);
      if (!el.matches('button, button *')) el.append(sr);
      el.append(vis);
      const walk = node => [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          if (!n.textContent.trim()) return;
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(w => {
            if (!w) return;
            if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
            const ws = document.createElement('span'); ws.className = 'lw';
            for (const ch of w) { const c = document.createElement('span'); c.className = 'lc'; c.textContent = ch; ws.appendChild(c); out.push(c); }
            frag.appendChild(ws);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && !n.matches('svg')) walk(n);
      });
      walk(vis);
    };
    root.querySelectorAll('.feat-k, h2, p, .lsn-listen span').forEach(split);
    // each letter: its own direction, distance (in its own font sizes), turn, depth and moment
    return out.map(el => {
      const fs = parseFloat(getComputedStyle(el).fontSize) || 18, a = Math.random() * Math.PI * 2, d = fs * (2.2 + Math.random() * 3.4);
      return { el, dx: Math.cos(a) * d, dy: Math.sin(a) * d * .8 - fs * .6, rot: (Math.random() - .5) * 80, sc: .5 + Math.random() * 1.3, at: Math.random() * .42, last: -1 };
    });
  }
  // q: 0 (the words whole) to 1 (all gone); each letter comes apart over 0.58 of it, from its own moment, speeding off
  function lettersAt(V, q) {
    const blur = !REDUCED && matchMedia('(hover: hover) and (pointer: fine)').matches;
    for (const l of V.letters) {
      const k = Math.max(0, Math.min(1, (q - l.at) / .58)), e = REDUCED ? 0 : k * k;
      if (k === l.last || (Math.abs(k - l.last) < .002 && k > 0 && k < 1)) continue; l.last = k;   // (whole and gone are always reached)
      const st = l.el.style;
      if (k <= 0) { st.transform = st.opacity = st.filter = ''; continue; }
      st.transform = `translate(${(l.dx * e).toFixed(1)}px, ${(l.dy * e).toFixed(1)}px) rotate(${(l.rot * e).toFixed(1)}deg) scale(${(1 + (l.sc - 1) * e).toFixed(3)})`;
      st.opacity = (1 - k) ** 1.4;
      if (blur) st.filter = `blur(${(e * 9).toFixed(1)}px)`;
    }
  }

  function skyAt(V, u) {
    const H = innerHeight, k01 = x => Math.max(0, Math.min(1, x)), on = u > .5, S = V.sky;
    S.el.style.visibility = S.canvas.style.visibility = on ? 'visible' : 'hidden';
    if (on && !S.active) { S.active = true; S.lt = 0; if (!S.raf) S.raf = requestAnimationFrame(skyLoop); }
    if (!on) S.active = false;
    // the lift: the painting (and the sky above it) go down as the camera tilts up
    const pl = k01(u / (H * SKY.lift)), el = pl < .5 ? 2 * pl * pl : 1 - (2 - 2 * pl) ** 2 / 2, shift = el * H * SKY.ext;
    V.full.style.translate = on ? `0 ${shift.toFixed(1)}px` : '';
    const m = (k01(u / (H * .25)) * H * .3).toFixed(1);
    V.full.style.webkitMaskImage = V.full.style.maskImage = on ? `linear-gradient(to bottom, transparent 0, #000 ${m}px)` : '';
    S.el.style.transform = `translate3d(0, ${(shift - S.ext).toFixed(1)}px, 0)`;
    // the words come apart where they stand
    const q = k01(u / (H * .8)), hs = 1 - k01(q / .7);
    lettersAt(V, on ? q : 0);
    V.hero.style.setProperty('--hs', on ? hs.toFixed(3) : 1);
    if (V.btn) V.btn.style.opacity = on ? Math.sqrt(hs).toFixed(3) : '';   // (v74: no button in English)
    if (on) { V.hero.style.visibility = q >= 1 ? 'hidden' : ''; V.hero.style.pointerEvents = q > .3 ? 'none' : ''; }
    V.cap.style.opacity = on && V.cap.classList.contains('on') ? hs.toFixed(3) : '';
    // the stars: out as the sky darkens; the camera's tilt with the lift; the book gathering; the pen; the line at one
    // pace (its share of the scroll is straight, not eased); the plug-in; the camera settling before the book
    const tilt = Math.atan(H * SKY.ext / (H / 2 / Math.tan(Math.PI / 6)));   // the angle the painting's shift amounts to
    const part = ([a, b]) => k01((u / H - a) / (b - a));
    S.want = { pitch: -(1 - el) * tilt, alpha: k01((el - .18) / .55), morph: part(SKY.morph), birth: part(SKY.birth), f: part(SKY.draw), plug: part(SKY.plug), settle: sstep(0, 1, part(SKY.settle)),
      words: part(SKY.words), solid: sstep(0, 1, part(SKY.solid)), spread: part(SKY.spread), dive: part(SKY.dive), hide: false };
    // (v64) the flash: up as the camera reaches the book. (v66) It ends the run at its height: loopHome takes over there
    const qs = u / H, [f0, f1] = SKY.flash;
    const flo = on ? sstep(f0, f1, qs) : 0;
    S.want.hide = on && qs >= f1;
    S.flash.style.visibility = flo > 0 ? 'visible' : 'hidden'; S.flash.style.opacity = flo.toFixed(3);
    if (on) document.body.classList.add('scene-on');
  }

  function segOff(id) { let o = 0; for (const s of J.segs) { if (s.id === id) return o; o += s.len(); } return o; }
  // how far down the reader may go: to the end of the first stop whose lesson isn't done yet
  function vMax() { let o = 0; for (const s of J.segs) { o += s.len(); if (s.gate && !s.gate()) break; } return o; }

  // draw the way at v: the parts before it as finished, the parts after it as not begun (each only when it changed),
  // then the part v is in, which also places the camera
  function render() {
    const plan = []; let o = 0;
    for (const s of J.segs) { const len = s.len(); plan.push({ s, o, len }); o += len; }
    J.v = Math.min(J.v, o); J.want = Math.min(J.want, o);
    let cur = plan[plan.length - 1];
    for (const p of plan) if (J.v < p.o + p.len) { cur = p; break; }
    let moved = false;
    for (const p of plan) {
      const u = Math.max(0, Math.min(p.len, J.v - p.o)), key = (p === cur ? 'c' : 'n') + u.toFixed(2);
      if (J.last.get(p.s) === key) continue;
      if (p === cur) { p.u = u; p.key = key; continue; }
      J.last.set(p.s, key); p.s.render(u, false); moved = true;
    }
    if (cur.key) { J.last.set(cur.s, cur.key); cur.s.render(cur.u, true); moved = true; }
    if (moved) applyCam();
  }

  function tick() {
    if (!J.on) return;
    const now = performance.now(), dt = Math.min(.05, (now - J.lt) / 1000); J.lt = now;
    if (J.auto) J.want = J.v;
    else { const d = J.want - J.v; J.v = Math.abs(d) < .05 ? J.want : J.v + d * (1 - Math.exp(-dt * 9)); }
    render();
    // back at the very start: the page is the page again (reduced motion: as soon as the scroll goes back past the stop).
    // Only once the run has got going: GSAP runs a new tick at once when its clock was asleep
    if (J.v > 1) J.armed = true;
    if (J.armed && !J.auto && !J.rts && (REDUCED ? J.want < VI : J.v === 0 && J.want === 0)) reset();
    // (v66) at the end of the way, the light is at its height: the run hands over to the page's top
    else if (J.segs.some(s => s.id === 'sky') && J.v >= segOff('sky') + innerHeight * SKY.end - 1) loopHome();
  }

  // a part playing by itself: v moves through these stops ([to, seconds, ease]), then `then`
  function autoplay(steps, delay = 0, then) {
    if (J.auto) J.auto.kill();
    if (!steps.length) { J.auto = null; return; }
    const tl = G.timeline({ delay, onComplete: () => { if (J.auto === tl) { J.auto = null; if (then) then(); } } });
    steps.forEach(([to, d, ease]) => tl.to(J, { v: to, duration: d, ease }));
    J.auto = tl;
  }
  // a leg by itself: on through the rest of the stop above (the words below a card, on narrow screens), down the
  // line at its own pace (4.6 s for the first, 4.2 for the second; 4 and 3.6 on phones), then the camera settles
  function legSteps(g) {
    const o = segOff(g.id);
    return onward([[o, Math.min(1.2, Math.max(.4, (o - J.v) / 600)), 'power1.inOut', J.v], [o + g.tipLen, g.dur, 'sine.inOut', o], [o + g.tipLen + g.S, SETTLE, 'power2.out', o + g.tipLen]]);
  }
  // (v43) only the stops still ahead of the reader; one already begun takes its share of its time
  function onward(all) {
    return all.filter(([to]) => to > J.v + 1).map(([to, d, e, from], i) => [to, i ? d : d * Math.max(.35, Math.min(1, (to - J.v) / Math.max(1, to - from))), e]);
  }

  // (v55) the camera has stopped in the scene and only the scene is settling: scrolling on goes on into the page below
  function settling() { return !!voyage && J.segs.some(s => s.id === 'sky') && J.v >= segOff('voy') + voyage.Vs + voyage.Vr + voyage.Vt - 1; }
  function nudge(dy) {
    if (!J.on || !dy) return;
    if (J.pending) { J.pending.kill(); J.pending = null; }   // the reader drives from here (v43)
    if (J.auto) { if (dy > 0 && !settling()) return; J.auto.kill(); J.auto = null; J.want = J.v; }
    // going on past the last part laid out (a lesson not done, and its plug-in only just played): lay out the next now
    if (dy > 0 && descent && J.want + dy > vMax() - 1) {
      if (descent.plugged && !descent.leg2) ensureNext(1);
      else if (descent.leg2 && descent.leg2.plugged && !J.segs.some(x => x.id === 'voy')) ensureNext(2);
    }
    J.want = Math.max(0, Math.min(vMax(), J.want + dy));
    if (REDUCED || !HAS_G) J.v = J.want;
  }
  let touchY = null;
  addEventListener('wheel', e => nudge(e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? innerHeight : 1)), { passive: true });
  addEventListener('touchstart', e => { touchY = e.touches[0].clientY; }, { passive: true });
  addEventListener('touchmove', e => {
    // (only the trace keeps its own touches: a swipe on the words, or across a card, moves along the way, v42)
    if (touchY === null || (e.target && e.target.closest && e.target.closest('.lsn-trace'))) return;
    const y = e.touches[0].clientY, dy = touchY - y; touchY = y; nudge(dy);
  }, { passive: true });
  addEventListener('keydown', e => {
    if (!J.on || onLesson(e)) return;   // keys on the lesson's buttons are the lesson's
    const H = innerHeight, k = e.key;
    // Home plays it all back to the start (quickly); End plays it on as far as it goes
    if (k === 'Home' || k === 'End') { if (J.auto) { J.auto.kill(); J.auto = null; } J.want = k === 'Home' ? 0 : vMax(); if (REDUCED) J.v = J.want; return; }
    nudge(k === 'ArrowDown' ? 80 : k === 'ArrowUp' ? -80 : k === 'PageDown' || (k === ' ' && !e.shiftKey) ? H * .8 : k === 'PageUp' || (k === ' ' && e.shiftKey) ? -H * .8 : 0);
  });
  addEventListener('hashchange', () => { if (J.on) reset(); });

  let preloaded = false;
  function play() {
    if (J.on) return;
    pressScroll = scrollY; lock(true);
    // the field's pictures load now, while the emerald and the cards play, so none shows up empty
    if (!preloaded) { preloaded = true; SCENES.forEach(([id]) => { const i = new Image(); i.src = `assets/app/sc-${id}.webp`; }); }
    Object.assign(J, { on: true, armed: false, v: 0, want: 0, segs: [introSeg], last: new Map(), auto: null, rts: null, t: 0, tPlug: Infinity, word: W_START, hit: false, glowO: -1 });
    floodBuild();
    if (!HAS_G) { floodSet(1); return; }
    J.lt = performance.now();
    if (REDUCED) {   // the words change in place; the first card's stop appears without travel
      floodSet(1);
      J.rts = [setTimeout(() => { J.word = W_1; say(W_1); }, 900), setTimeout(() => { J.word = W_2; say(W_2); }, 1900),
        setTimeout(() => { prebuild(); ensureNext(1); descent.bobs.forEach(t => t.kill()); J.v = J.want = VI + descent.tipLen + descent.S; J.rts = null; }, 2900)];
      G.ticker.add(tick);
      return;
    }
    rainBuild();
    autoplay([[VI, T_DESC, 'none']], .12, () => { if (descent) autoplay(legSteps(descent)); });
    G.ticker.add(tick);
  }

  // the spring reads first, then the run starts (its clock begins 0.12 s after the press)
  let pressY = 0;
  const nodeY = () => { const r = $('#hero-node').getBoundingClientRect(); return r.top + r.height / 2; };
  function go() { if (J.on) return; pressY = nodeY(); play(); }
  function reset() {
    tweens.forEach(t => t.kill()); tweens = [];
    if (J.auto) J.auto.kill(); if (J.pending) J.pending.kill(); J.pending = null; (J.rts || []).forEach(clearTimeout);
    if (HAS_G) G.ticker.remove(tick);
    Object.assign(J, { on: false, armed: false, v: 0, want: 0, segs: [], last: new Map(), auto: null, rts: null, t: 0, tPlug: Infinity, word: W_START, hit: false, glowO: -1 });
    if (fl && fl.draw && HAS_G) G.ticker.remove(fl.draw); fl = null;
    flood.querySelectorAll('svg').forEach(s => s.remove());
    flood.classList.remove('done', 'soft', 'ebb'); backW.textContent = ''; frontW.textContent = ''; rainCards = [];
    document.body.classList.remove('flooding', 'scene-on');
    cam = 0; camZ = 0; camX = 0;
    if (descent) { descent.bobs.forEach(t => t.kill()); descent.el.remove(); } descent = null;
    if (voyage && voyage.sky) { const S = voyage.sky; S.active = false; if (S.raf) cancelAnimationFrame(S.raf); if (S.gl) { removeEventListener('resize', S.gl.onResize); S.gl.r.dispose(); S.gl.r.forceContextLoss(); } removeEventListener('resize', S.paint); }
    if (voyage) [voyage.full, voyage.hero, voyage.cap, voyage.sky && voyage.sky.el, voyage.sky && voyage.sky.canvas, voyage.sky && voyage.sky.flash].forEach(e => e && e.remove()); voyage = null;
    if (HAS_G) Player.stop();
    backW.style.transform = frontW.style.transform = ''; back.style.visibility = front.style.visibility = '';
    if (HAS_G) {
      if (sayTl) sayTl.kill(); sayTl = null;
      G.killTweensOf([badge, badge.firstChild, glow, ...rings, $('#hero-node')]);
      G.set(startEl, { clearProps: 'transform' }); G.set(badge.firstChild, { clearProps: 'transform,opacity' });
      badge.style.translate = badge.style.scale = badge.style.opacity = badge.style.width = '';
      G.set([glow, ...rings], { clearProps: 'opacity,transform' }); $('#hero-node').style.setProperty('--press', 0);
    }
    startEl.style.transform = '';
    badge.classList.remove('hit'); badge.firstChild.textContent = W_START;
    lock(false);
  }
  /* v66, Ahmed: « Make the scroll loop the website, it needs to be seemless, at the end we go back to the begining ».
     The last screen is gone. The run ends where the flash is at its height and covers everything. Under that light the
     run is put away and the page goes back to its top; the light then falls on the hero as at the first visit, its
     words rising again. The page holds still while the light falls, and until the hand has stopped scrolling (a
     trackpad's glide would otherwise carry the reader straight past the hero), then the scroll is the page's again.
     quick (the header's « Télécharger » during the run): the light rises first, in 0.35 s */
  const loopFlash = document.createElement('div'); loopFlash.className = 'sky-flash'; loopFlash.setAttribute('aria-hidden', 'true');
  document.body.append(loopFlash);
  let looping = false, lastHand = 0;
  const hand = () => { lastHand = performance.now(); };
  addEventListener('wheel', hand, { passive: true }); addEventListener('touchmove', hand, { passive: true });
  function loopHome(quick) {
    if (looping) return; looping = true;
    const st = loopFlash.style;
    st.visibility = 'visible';
    if (quick && HAS_G && !REDUCED) { st.opacity = 0; G.to(loopFlash, { opacity: 1, duration: .35, ease: 'power2.in', onComplete: land }); }
    else { st.opacity = 1; land(); }
  }
  function land() {
    reset();      // the run put away (it frees the page) …
    lock(true);   // … held again while the light falls
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true }); else window.scrollTo(0, 0);
    if (HAS_G) ST.update();
    // the light starts to fall two frames on, once the frame that put the run away is drawn (a long one: GSAP's clock
    // runs without lag smoothing beside Lenis, so a fall begun in it was over in that one frame)
    requestAnimationFrame(() => requestAnimationFrame(fallNow));
  }
  function fallNow() {
    const t0 = performance.now(), fall = REDUCED || !HAS_G ? 400 : 1200;
    if (HAS_G && !REDUCED) intro();   // the hero builds itself again as the light clears
    const a = loopFlash.animate([{ opacity: 1 }, { opacity: 0 }], { duration: fall - 100, delay: REDUCED ? 0 : 100, easing: 'cubic-bezier(.45,0,.55,1)', fill: 'forwards' });
    const free = () => {
      const now = performance.now();
      if (now - t0 < fall || (now - lastHand < 260 && now - t0 < 2600)) { setTimeout(free, 80); return; }
      a.cancel(); loopFlash.style.visibility = 'hidden'; loopFlash.style.opacity = 0;
      lock(false); looping = false;
    };
    setTimeout(free, fall);
  }
  // the page scrolled away from the node some other way (a link, the landing undone): the emerald ebbs away at once
  let ebbing = false;
  function ebb() {
    if (ebbing || !J.on) return;
    ebbing = true; flood.classList.add('ebb'); back.style.opacity = front.style.opacity = '0';
    if (descent) descent.el.style.opacity = '0';
    if (voyage) [voyage.full, voyage.hero, voyage.cap, voyage.sky && voyage.sky.el, voyage.sky && voyage.sky.canvas, voyage.sky && voyage.sky.flash].forEach(e => { if (e) { e.style.transition = 'opacity .45s'; e.style.opacity = '0'; } });
    setTimeout(() => { reset(); back.style.opacity = front.style.opacity = ''; ebbing = false; }, 460);
  }
  document.addEventListener('nur:unland', ebb);
  addEventListener('scroll', () => {
    if (!J.on) return;
    // before the descent only: the node moved down the screen (once the line is out, the page holds still)
    if (!descent && nodeY() > pressY + 140) ebb();
  }, { passive: true });
  // the header's « Télécharger » during the run (v55: down to its closing call; v66: back to the hero, see loopHome)
  function toFinal() {
    // (v66) during the run: the light rises and lands on the hero, whose badges are the download (the last screen is gone)
    if (!J.on) return false;
    if (J.auto) { J.auto.kill(); J.auto = null; } if (J.pending) { J.pending.kill(); J.pending = null; }
    loopHome(true);
    return true;
  }
  // (state: for the demo's own checks)
  return { go, reset, toFinal, active: () => J.on, skyRaw: () => voyage && voyage.sky, sky: () => (voyage && voyage.sky ? { gl: !!voyage.sky.gl, active: voyage.sky.active, want: voyage.sky.want, vel: Math.round(voyage.sky.vel) } : null), state: () => ({ v: J.v, want: J.want, max: vMax(), auto: !!J.auto, segs: J.segs.map(s => [s.id, Math.round(s.len())]), cam, camZ, t: J.t, word: J.word, vy: voyage ? [voyage.Vs, voyage.Vr, voyage.Vt, voyage.VA] : null }) };
})();
window.__press = Press;   // (the demo's own checks read its state)
/* the floating « Commencer » badge over the first node: in once the node is in place, out if the page scrolls back */
let badgeT = 0;
function showStartBadge(on, delay = 0) {
  const b = $('#start-badge'); clearTimeout(badgeT);
  if (!on) { b.classList.remove('on'); return; }
  badgeT = setTimeout(() => b.classList.add('on'), delay);
}
function motion() {
  if (REDUCED || !HAS_G) return;
  $$('[data-reveal]').forEach(el => {
    if (el.getBoundingClientRect().top < innerHeight) return;
    G.fromTo(el, { y: 36 }, { y: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
  });
  const mm = G.matchMedia();
  mm.add({ desk: '(min-width: 1024px)', mob: '(max-width: 1023.98px)' }, c => {
    const { desk } = c.conditions;
    {   // (v79) every size: entering the phone (see « Entering the phone » above). Scrolling back plays it in reverse.
      G.set('#hero-node', { opacity: 0 });
      $('#journey').classList.add('zooms'); document.body.classList.add('zoom-pending');
      const setOrigin = () => { const g = zoomGeo(); G.set(anchorEl, { transformOrigin: `${g.ox}px ${g.oy}px` }); };
      setOrigin();
      // scrub: true (no lag): the timeline follows the scroll exactly, so at the landing the page's node is precisely
      // under the replica; the scroll itself is smoothed by Lenis on desktop
      const tl = G.timeline({ scrollTrigger: { trigger: '#journey', start: () => zoomGeo().s0, end: () => zoomGeo().sEnd, scrub: true, invalidateOnRefresh: true,
        onRefresh: s => { setOrigin(); handoff(s.progress >= LAND + .004); },
        onUpdate: s => { zoomP = s.progress; handoff(s.progress >= LAND + .004); } } });
      const SWAP = .3;   // the phone's back faces us: the screen's content changes, unseen
      // 1 · the phone glides to the middle and turns away …
      tl.fromTo(anchorEl, { x: 0, y: 0, scale: 1 }, { x: () => zoomGeo().tx, ease: 'power2.inOut', duration: .42, force3D: false }, 0)
        .fromTo('#phone-tilt', { rotationY: -20, rotationX: 10, rotationZ: -4 }, { rotationY: 180, rotationX: 0, rotationZ: 0, ease: 'power1.in', duration: SWAP }, 0)
        .fromTo('#glare', { '--gx': '-18%' }, { '--gx': '34%', ease: 'none', duration: SWAP }, 0)
        // 2 · … its screen now shows the page's first node …
        .fromTo('#stage-screen', { '--shot': 1 }, { '--shot': 0, ease: 'none', duration: .001 }, SWAP)
        .fromTo(zoomNode, { opacity: 0 }, { opacity: 1, ease: 'none', duration: .001 }, SWAP)
        // … inside the app's Path: its banner, the letter done, the steps locked. The dive pushes them out past the
        // edges (out of view by .9 at 1440, 1280 and 1024 wide); only on a tall screen (a portrait tablet) could a step
        // still show at the landing, so they fade in the last stretch, where on most screens nothing is left to see
        .fromTo('#zoom-path', { opacity: 0 }, { opacity: 1, ease: 'none', duration: .001 }, SWAP)
        .to('#zoom-path', { opacity: 0, ease: 'none', duration: LAND - .9 }, .9)
        // two parts sit too close to the node for the dive to carry them out: « Commencer » just above it (the page's
        // own badge takes over after the landing) and Nūr beside it. They bow out early, while still small
        .fromTo('#zp-bubble', { opacity: 1 }, { opacity: 0, ease: 'none', duration: .14 }, .5)
        .fromTo('#zp-nur', { opacity: 1 }, { opacity: 0, ease: 'none', duration: .18 }, .64)
        // 3 · … it turns back to face us, and the camera pushes into the screen, about that node, until the screen is
        // the whole viewport (power3.in: the push accelerates, like going through); the node grows with it only until
        // it is page-sized (syncZoomNode), then holds while the phone keeps zooming
        .to('#phone-tilt', { rotationY: 360, ease: 'power2.out', duration: .3 }, SWAP)
        .to(anchorEl, { y: () => zoomGeo().ty, scale: () => zoomGeo().S, ease: 'power3.in', duration: LAND - .42, force3D: false }, .42)
        // after the landing the replica rides the scroll 1:1, so wherever the hand-over falls, it sits on the page's node
        .to(anchorEl, { y: () => zoomGeo().ty - (zoomGeo().sEnd - zoomGeo().s1), ease: 'none', duration: 1 - LAND, force3D: false }, LAND);
      tl.eventCallback('onUpdate', syncZoomNode); syncZoomNode();
      handoff(tl.scrollTrigger.progress >= LAND + .004);
    }
    // desktop: the orbit opens out and fades as the lesson takes the phone (the phone itself stays, pinned)
    if (desk) ST.create({ trigger: '#journey', start: 'top top', end: () => '+=' + Math.round(innerHeight * .5),
      onUpdate: s => Orbit.setFade(1 - s.progress, s.progress), onLeaveBack: () => Orbit.setFade(1, 0) });
    else ST.create({ trigger: '#journey', start: () => Math.max(0, zoomGeo().s0 - 80), end: () => zoomGeo().s0 + 220,   // (v79) a phone: as the push sets off
      onUpdate: s => Orbit.setFade(1 - s.progress, s.progress), onLeaveBack: () => Orbit.setFade(1, 0) });
    if (desk) {
      if (FINE) {
        const pages = $$('.orbit'), hov = $('#phone-hover');
        const qx = G.quickTo(pages, 'rotationY', { duration: .9, ease: 'power3' }), qy = G.quickTo(pages, 'rotationX', { duration: .9, ease: 'power3' });
        const px = G.quickTo(hov, 'rotationY', { duration: .9, ease: 'power3' }), py = G.quickTo(hov, 'rotationX', { duration: .9, ease: 'power3' });
        // the pointer leans the hero phone; once the push into the phone starts, it lets go (the node must land true)
        const onMove = e => { if (route !== 'home') return; if (zoomP > 0) { px(0); py(0); return; } const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5; qx(nx * 10); qy(-ny * 7); px(nx * 6); py(-ny * 4); };
        ST.create({ trigger: '#journey', start: () => zoomGeo().s0, end: () => zoomGeo().s1, onEnter: () => { px(0); py(0); } });
        window.addEventListener('pointermove', onMove, { passive: true });
        return () => window.removeEventListener('pointermove', onMove);
      }
    }
  });
}

/* =================================================================
   BLOG
   ================================================================= */
// (v74) the four doors of WHAT-NUR-IS, plus « Tout »
const CATS = [
  { k: 'tout', label: tr('Tout', 'All') },
  { k: 'lire', label: tr('Lire', 'Read') },
  { k: 'memoriser', label: tr('Mémoriser', 'Memorise') },
  { k: 'histoires', label: tr('Histoires', 'Stories') },
  { k: 'manieres', label: tr('Bonnes manières', 'Good manners') },
];
const ar = s => `<bdi lang="ar" style="font-family:var(--f-ar);font-size:1.12em;line-height:1">${s}</bdi>`;
/* (v74) the articles, newest first, written into this file by blog_build.py from nur-257/blog/*.json (each: id, cat,
   min, a picture or letters, and per language its slug, title, page title, description, card excerpt and body) */
const ARTICLES = /*ARTICLES*/[{"id": "apprendre-sourate", "cat": "memoriser", "min": 4, "fr": {"slug": "comment-apprendre-une-sourate-rapidement", "title": "Comment apprendre une sourate rapidement et la garder", "metaTitle": "Comment apprendre une sourate rapidement et la garder", "metaDesc": "Écoute la sourate, lis-la, récite-la de mémoire, puis fais-la revenir les jours suivants. La méthode pas à pas, et combien de temps compter.", "ex": "Écoute, lis, récite de mémoire, puis fais revenir la sourate le lendemain. La méthode, passage par passage.", "body": "<p class=\"art-lead\">Pour apprendre une sourate vite, découpe-la en passages courts. Écoute chaque passage récité, lis-le, puis récite-le de mémoire. Le temps gagné se joue surtout les jours suivants : une sourate qui revient le lendemain n’est plus à réapprendre.<\/p><h2>Faut-il écouter la sourate avant de l’apprendre ?<\/h2><p>Oui, et plusieurs fois. Écoute-la d’abord en entier, le texte sous les yeux. Ton oreille prend le rythme, les arrêts et le son de chaque mot avant que ta bouche ne les dise.<\/p><p>Choisis un récitateur et garde-le. Tu retrouves la même mélodie à chaque écoute, et cette mélodie t’aide à retenir l’ordre des mots. Prends une récitation lente, où chaque son s’entend bien, comme celle de cheikh Maḥmūd Khalīl al-Ḥuṣarī.<\/p><p>Tu ne lis pas encore l’arabe ? Une sourate courte s’apprend aussi à l’oreille, en écoutant et en répétant. Apprendre à lire t’aidera ensuite pour les sourates longues.<\/p><h2>Combien de versets apprendre par séance ?<\/h2><p>Commence par trois versets environ, autour de cinquante mots. C’est la taille que Nūr donne le plus souvent aux 1 710 passages qui découpent le Coran entier.<\/p><p>Compte aussi les mots, car les versets n’ont pas tous la même longueur. Les trois versets d’al-Kawthar font dix mots en tout. Le verset 282 de la sourate al-Baqara en compte 128 à lui seul.<\/p><p>Pour chaque passage, suis ces quatre étapes :<\/p><ol><li><strong>Écoute-le<\/strong> deux ou trois fois, en suivant le texte.<\/li><li><strong>Lis-le avec le récitateur<\/strong>, mot par mot.<\/li><li><strong>Lis-le seul<\/strong>, à voix haute, sans l’audio.<\/li><li><strong>Récite-le de mémoire<\/strong>, puis vérifie sur le texte.<\/li><\/ol><p>Si le passage tient bien, ajoute le suivant. S’il résiste, coupe-le en deux. La bonne taille est celle que tu sais réciter de mémoire à la fin de la séance.<\/p><h2>Peux-tu apprendre une sourate en un jour ?<\/h2><p>Pour une sourate courte, oui, c’est possible. Al-Ikhlāṣ compte quatre versets et quinze mots : une séance ou deux peuvent suffire. Pour une sourate longue, non. Al-Kahf compte 110 versets et demande plusieurs semaines.<\/p><p>Le vrai test arrive le lendemain. Une sourate apprise en une heure, puis laissée de côté, s’efface vite. Redite le lendemain, puis la semaine suivante, elle reste.<\/p><p>Le Coran lui-même parle de cette facilité. Dans la sourate al-Qamar, Allah dit : <bdi lang=\"ar\">وَلَقَدۡ يَسَّرۡنَا ٱلۡقُرۡءَانَ لِلذِّكۡرِ فَهَلۡ مِن مُّدَّكِرࣲ‏<\/bdi> (54:17). Le sens : « <span class=\"sens\" data-ref=\"54:17\">Nous avons rendu le Coran facile pour qu’on s’en souvienne. Y a-t-il quelqu’un pour s’en souvenir ?<\/span> » La même phrase revient quatre fois dans cette sourate.<\/p><blockquote class=\"pull\"><p>Le vrai test arrive le lendemain.<\/p><\/blockquote><h2>Une sourate longue comme al-Kahf ou Yā-Sīn<\/h2><p>Une sourate longue s’apprend comme une suite de sourates courtes. Découpe-la en passages qui suivent le sens, par exemple là où une histoire commence. Al-Kahf compte 110 versets : en passages de trois ou quatre versets, cela fait une trentaine de séances. Yā-Sīn (Yassine) compte 83 versets plus courts : en passages de cinq ou six versets, une quinzaine.<\/p><p>Chaque jour, récite d’abord les passages des jours précédents, puis ajoute celui du jour. Relie toujours le nouveau passage au précédent : récite la fin de l’un et le début de l’autre d’une seule traite. C’est souvent à la jointure entre deux passages que la mémoire bloque.<\/p><p>Une sourate longue demande de l’effort, et cet effort compte. Le Prophète ﷺ a dit que celui qui récite le Coran avec aisance est avec les anges nobles et bons. Et celui qui le récite avec peine, en butant sur les mots, reçoit deux récompenses (rapporté par al-Boukhari, n° 4937, et Mouslim, n° 798).<\/p><h2>Comment ne pas oublier une sourate apprise vite ?<\/h2><p>Fais-la revenir, à intervalles de plus en plus longs : le lendemain, trois jours après, une semaine après, puis un mois après. À chaque retour, récite-la de mémoire avant de regarder le texte. C’est cet effort de rappel qui la fixe. Si un passage a glissé, fais-le revenir plus tôt la fois suivante.<\/p><p>Le Prophète ﷺ a dit de revenir sans cesse au Coran, car il s’échappe plus vite que des chameaux de leurs entraves. Cette parole est rapportée par al-Boukhari, n° 5033, et par Mouslim, n° 791. L’image est concrète : un chameau qu’on surveille reste là.<\/p><p>La méthode complète, avec le temps à compter pour le Coran entier, est dans <a href=\"#/blog/memoriser-sans-oublier\" data-art=\"memoriser-sans-oublier\">Comment mémoriser le Coran sans l’oublier<\/a>.<\/p><h2>Faut-il comprendre le sens des versets ?<\/h2><p>Pour commencer, non. Pour retenir, le sens aide beaucoup. Quand tu sais ce que dit un passage, tu sais ce qui vient après, et la suite te revient plus facilement.<\/p><p>Avant d’apprendre un passage, lis son sens dans ta langue. Une ou deux phrases suffisent. Tu n’as pas besoin de parler arabe pour cela.<\/p><p>Les histoires aident aussi. Al-Kahf raconte des jeunes gens réfugiés dans une grotte, qu’Allah fait dormir pendant des années. Al-Fīl parle d’une armée venue avec un éléphant, qu’Allah a arrêtée. Quand tu connais l’histoire, tu suis la sourate comme un récit.<\/p><p>Dans Nūr, la partie Mémoriser suit ces quatre étapes avec la récitation d’al-Ḥuṣarī, et Nūr écoute chaque mot quand tu récites de mémoire.<\/p>"}, "en": {"slug": "how-to-memorize-a-surah-fast", "title": "How to Memorise a Surah Fast and Keep It", "metaTitle": "How to Memorize a Surah Fast and Keep It", "metaDesc": "Listen to the surah, read it, recite it from memory, then revise it over the next few days. A step-by-step method, and how long it takes.", "ex": "Listen, read, recite from memory, then revise the surah the next day. The method, one passage at a time.", "body": "<p class=\"art-lead\">To learn a surah quickly, break it into short passages. Listen to each passage being recited, read it yourself, then recite it from memory. Most of the time you save comes later: revise a surah the next day and you won’t have to learn it all over again.<\/p><h2>Should you listen to a surah before you learn it?<\/h2><p>Yes, and more than once. Start by listening to the whole surah with the text in front of you. Your ear picks up the rhythm, the pauses and the sound of each word before you say any of them.<\/p><p>Choose one reciter and stick with him. You’ll hear the same melody every time, and that melody helps you remember the order of the words. Go for a slow recitation where every sound is clear, such as Shaykh Maḥmūd Khalīl al-Ḥuṣarī’s.<\/p><p>Can’t read Arabic yet? You can still learn a short surah by ear, by listening and repeating. Learning to read will help you later with longer surahs.<\/p><h2>How many verses should you learn in one session?<\/h2><p>Start with about three verses, or roughly fifty words. That’s the most common passage size in Nūr, which divides the whole Quran into 1,710 passages.<\/p><p>Count the words too, because verses vary a lot in length. The three verses of al-Kawthar come to ten words in total. Verse 282 of al-Baqarah has 128 words on its own.<\/p><p>Take each passage through these four steps:<\/p><ol><li><strong>Listen to it<\/strong> two or three times, following the text.<\/li><li><strong>Read along with the reciter<\/strong>, word by word.<\/li><li><strong>Read it on your own<\/strong>, out loud, without the audio.<\/li><li><strong>Recite it from memory<\/strong>, then check it against the text.<\/li><\/ol><p>Once a passage has stuck, add the next one. If it won’t stick, split it in two. The right size is whatever you can recite from memory by the end of the session.<\/p><h2>Can you learn a surah in one day?<\/h2><p>For a short surah, yes. Al-Ikhlāṣ has four verses and fifteen words, so one or two sessions may be enough. A long surah is another matter. Al-Kahf has 110 verses and takes several weeks.<\/p><p>The real test comes the next day. A surah you learn in an hour and then leave alone soon fades. Recite it again the next day, and again the week after, and it stays with you.<\/p><p>The Quran itself speaks of this ease. In Surah al-Qamar, Allah says: <bdi lang=\"ar\">وَلَقَدۡ يَسَّرۡنَا ٱلۡقُرۡءَانَ لِلذِّكۡرِ فَهَلۡ مِن مُّدَّكِرࣲ‏<\/bdi> (54:17). It means: “<span class=\"sens\" data-ref=\"54:17\">We have made the Quran easy to remember. Is there anyone who will remember?<\/span>” The same sentence appears four times in that surah.<\/p><blockquote class=\"pull\"><p>The real test comes the next day.<\/p><\/blockquote><h2>Learning a long surah like al-Kahf or Yā-Sīn<\/h2><p>Learn a long surah as a series of short ones. Split it into passages that follow the meaning, for example where a story begins. Al-Kahf has 110 verses, so passages of three or four verses come to about thirty sessions. Yā-Sīn (Yaseen) has 83 shorter verses, so passages of five or six come to about fifteen.<\/p><p>Each day, start by reciting the passages from previous days, then add today’s. Always link the new passage to the one before it: recite the end of one and the start of the next without stopping. Memory most often gets stuck where two passages meet.<\/p><p>A long surah takes effort, and that effort counts. The Prophet ﷺ said that someone who recites the Quran with ease is with the noble and righteous angels. And someone who recites it with difficulty, stumbling over the words, gets two rewards (reported by al-Bukhārī, no. 4937, and Muslim, no. 798).<\/p><h2>How to avoid forgetting a surah you learned quickly<\/h2><p>Revise it at longer and longer intervals: the next day, three days later, a week later, then a month later. Each time, recite it from memory before you look at the text. The effort of remembering is what makes it stick. If a passage has slipped, revise it sooner next time.<\/p><p>The Prophet ﷺ told people to keep returning to the Quran, because it slips away faster than camels slip free of their hobbles. Al-Bukhārī (no. 5033) and Muslim (no. 791) both report it. It’s a practical image: a camel you keep an eye on stays put.<\/p><p>For the full method, and how long the whole Quran takes, see <a href=\"#/blog/memoriser-sans-oublier\" data-art=\"memoriser-sans-oublier\">How to Memorise the Quran Without Forgetting It<\/a>.<\/p><h2>Do you need to understand the meaning of the verses?<\/h2><p>Not to start with. But the meaning helps a great deal when it comes to remembering. When you know what a passage says, you know what comes next, so the rest comes back to you more easily.<\/p><p>Before you learn a passage, read what it means in your own language. A sentence or two is enough. You don’t need to speak Arabic for that.<\/p><p>Stories help too. Al-Kahf tells of young men who took refuge in a cave, where Allah made them sleep for years. Al-Fīl tells of an army that came with an elephant, and of how Allah stopped it. Once you know the story, you can follow the surah as it unfolds.<\/p><p>In Nūr, the Memorise section takes you through these four steps with al-Ḥuṣarī’s recitation, and Nūr listens to every word as you recite from memory.<\/p>"}, "img": "kawthar-p2", "pos": "50% 50%", "alt": {"fr": "Des hommes assis ensemble sous un toit de palmes, à l’ombre.", "en": "Men sitting together in the shade of a palm-leaf roof."}}, {"id": "juz-amma", "cat": "memoriser", "min": 5, "fr": {"slug": "juz-amma-liste-des-sourates", "title": "Juz Amma : la liste des 37 sourates, dans l’ordre", "metaTitle": "Juz Amma : la liste des 37 sourates, dans l’ordre", "metaDesc": "Les 37 sourates de Juz Amma, dans l’ordre du Coran, avec le sens de leur nom. Combien de hizb elles font, et par laquelle commencer à mémoriser.", "ex": "Les 37 sourates de Juz Amma avec leur nom arabe, leur sens et leurs versets, puis par laquelle commencer.", "body": "<p class=\"art-lead\">Juz Amma compte 37 sourates : la première est an-Naba, la sourate 78, et la dernière an-Nās, la sourate 114, qui clôt le Coran. Voici la liste complète dans l’ordre, avec le sens de chaque nom, puis par laquelle commencer pour les mémoriser.<\/p><h2>Qu’est-ce que Juz Amma ?<\/h2><p>Le Coran est divisé en 30 parties de longueur à peu près égale. En arabe, une partie se dit juzʾ, qu’on écrit souvent « juz » ou « djouz » en français. Juz Amma est la trentième, la dernière. On l’appelle donc aussi juz 30.<\/p><p>Son nom vient de son premier mot, ʿamma, qui ouvre la sourate an-Naba : <bdi lang=\"ar\">عَمَّ يَتَسَآءَلُونَ<\/bdi>. Le sens : <span class=\"sens\" data-ref=\"78:1\">« De quoi s’interrogent-ils entre eux ? »<\/span><\/p><p>Ses sourates sont pour la plupart courtes. C’est souvent par elles qu’on commence à mémoriser le Coran.<\/p><h2>Combien de sourates compte Juz Amma ?<\/h2><p>Juz Amma compte <strong>37 sourates<\/strong> et 564 versets. Il commence avec la sourate an-Naba entière, donc aucune de ses sourates n’est coupée entre deux parties.<\/p><p>La plus longue est an-Nāziʿāt, avec 46 versets. Les plus courtes n’en ont que trois : al-ʿAṣr, al-Kawthar et an-Naṣr.<\/p><h2>La liste des 37 sourates, dans l’ordre<\/h2><p>Le numéro est la place de la sourate dans le Coran. La colonne « Sens du nom » traduit le nom de la sourate, pas son texte.<\/p><table><thead><tr><th>N°<\/th><th>Nom arabe<\/th><th>Nom<\/th><th>Sens du nom<\/th><th>Versets<\/th><\/tr><\/thead><tbody><tr><td>78<\/td><td><bdi lang=\"ar\">سُوْرَةُ النَّبَاِ<\/bdi><\/td><td>An-Naba<\/td><td>La Nouvelle<\/td><td>40<\/td><\/tr><tr><td>79<\/td><td><bdi lang=\"ar\">سُوْرَةُ النَّازِعَاتِ<\/bdi><\/td><td>An-Nāziʿāt<\/td><td>Ceux qui arrachent<\/td><td>46<\/td><\/tr><tr><td>80<\/td><td><bdi lang=\"ar\">سُوْرَةُ عَبَسَ<\/bdi><\/td><td>ʿAbasa<\/td><td>Il s’est renfrogné<\/td><td>42<\/td><\/tr><tr><td>81<\/td><td><bdi lang=\"ar\">سُوْرَةُ التَّكْوِيْرِ<\/bdi><\/td><td>At-Takwīr<\/td><td>L’Obscurcissement<\/td><td>29<\/td><\/tr><tr><td>82<\/td><td><bdi lang=\"ar\">سُوْرَةُ الْاِنْفِطَارِ<\/bdi><\/td><td>Al-Infiṭār<\/td><td>La Rupture<\/td><td>19<\/td><\/tr><tr><td>83<\/td><td><bdi lang=\"ar\">سُوْرَةُ المُطَفِّفِيْنَ<\/bdi><\/td><td>Al-Muṭaffifīn<\/td><td>Les Fraudeurs<\/td><td>36<\/td><\/tr><tr><td>84<\/td><td><bdi lang=\"ar\">سُوْرَةُ الاِنْشِقَاقِ<\/bdi><\/td><td>Al-Inshiqāq<\/td><td>La Déchirure<\/td><td>25<\/td><\/tr><tr><td>85<\/td><td><bdi lang=\"ar\">سُوْرَةُ الْبُرُوْجِ<\/bdi><\/td><td>Al-Burūj<\/td><td>Les Constellations<\/td><td>22<\/td><\/tr><tr><td>86<\/td><td><bdi lang=\"ar\">سُوْرَةُ الطَّارِقِ<\/bdi><\/td><td>Aṭ-Ṭāriq<\/td><td>L’Astre nocturne<\/td><td>17<\/td><\/tr><tr><td>87<\/td><td><bdi lang=\"ar\">سُوْرَةُ الْاَعْلٰي<\/bdi><\/td><td>Al-Aʿlā<\/td><td>Le Très-Haut<\/td><td>19<\/td><\/tr><tr><td>88<\/td><td><bdi lang=\"ar\">سُوْرَةُ الْغَاشِيَةِ<\/bdi><\/td><td>Al-Ghāshiyah<\/td><td>L’Enveloppante<\/td><td>26<\/td><\/tr><tr><td>89<\/td><td><bdi lang=\"ar\">سُوْرَةُ الْفَجْرِ<\/bdi><\/td><td>Al-Fajr<\/td><td>L’Aube<\/td><td>30<\/td><\/tr><tr><td>90<\/td><td><bdi lang=\"ar\">سُوْرَةُ الْبَلَدِ<\/bdi><\/td><td>Al-Balad<\/td><td>La Cité<\/td><td>20<\/td><\/tr><tr><td>91<\/td><td><bdi lang=\"ar\">سُوْرَةُ الشَّمْسِ<\/bdi><\/td><td>Ash-Shams<\/td><td>Le Soleil<\/td><td>15<\/td><\/tr><tr><td>92<\/td><td><bdi lang=\"ar\">سُوْرَةُ الَّيْلِ<\/bdi><\/td><td>Al-Layl<\/td><td>La Nuit<\/td><td>21<\/td><\/tr><tr><td>93<\/td><td><bdi lang=\"ar\">سُوْرَةُ الضُّحٰي<\/bdi><\/td><td>Aḍ-Ḍuḥā<\/td><td>Le Jour montant<\/td><td>11<\/td><\/tr><tr><td>94<\/td><td><bdi lang=\"ar\">سُوْرَةُ الشَّرْحِ<\/bdi><\/td><td>Ash-Sharḥ<\/td><td>Le Réconfort<\/td><td>8<\/td><\/tr><tr><td>95<\/td><td><bdi lang=\"ar\">سُوْرَةُ التِّيْنِ<\/bdi><\/td><td>At-Tīn<\/td><td>Le Figuier<\/td><td>8<\/td><\/tr><tr><td>96<\/td><td><bdi lang=\"ar\">سُوْرَةُ الْعَلَقِ<\/bdi><\/td><td>Al-ʿAlaq<\/td><td>L’Adhérence<\/td><td>19<\/td><\/tr><tr><td>97<\/td><td><bdi lang=\"ar\">سُوْرَةُ الْقَدْرِ<\/bdi><\/td><td>Al-Qadr<\/td><td>La Destinée<\/td><td>5<\/td><\/tr><tr><td>98<\/td><td><bdi lang=\"ar\">سُوْرَةُ الْبَيِّنَةِ<\/bdi><\/td><td>Al-Bayyinah<\/td><td>La Preuve<\/td><td>8<\/td><\/tr><tr><td>99<\/td><td><bdi lang=\"ar\">سُوْرَةُ الزِّلْزَالِ<\/bdi><\/td><td>Az-Zalzalah<\/td><td>Le Tremblement de terre<\/td><td>8<\/td><\/tr><tr><td>100<\/td><td><bdi lang=\"ar\">سُوْرَةُ العٰدِيٰتِ<\/bdi><\/td><td>Al-ʿĀdiyāt<\/td><td>Les Coursiers<\/td><td>11<\/td><\/tr><tr><td>101<\/td><td><bdi lang=\"ar\">سُوْرَةُ الْقَارِعَةِ<\/bdi><\/td><td>Al-Qāriʿah<\/td><td>Le Fracas<\/td><td>11<\/td><\/tr><tr><td>102<\/td><td><bdi lang=\"ar\">سُوْرَةُ التَّكَاثُرِ<\/bdi><\/td><td>At-Takāthur<\/td><td>La Course aux richesses<\/td><td>8<\/td><\/tr><tr><td>103<\/td><td><bdi lang=\"ar\">سُوْرَةُ الْعَصْرِ<\/bdi><\/td><td>Al-ʿAṣr<\/td><td>Le Temps<\/td><td>3<\/td><\/tr><tr><td>104<\/td><td><bdi lang=\"ar\">سُوْرَةُ الْهُمَزَةِ<\/bdi><\/td><td>Al-Humazah<\/td><td>Le Calomniateur<\/td><td>9<\/td><\/tr><tr><td>105<\/td><td><bdi lang=\"ar\">سُوْرَةُ الْفِيْلِ<\/bdi><\/td><td>Al-Fīl<\/td><td>L’Éléphant<\/td><td>5<\/td><\/tr><tr><td>106<\/td><td><bdi lang=\"ar\">سُوْرَةُ قُرَيْشٍ<\/bdi><\/td><td>Quraysh<\/td><td>Quraych<\/td><td>4<\/td><\/tr><tr><td>107<\/td><td><bdi lang=\"ar\">سُوْرَةُ الْمَاعُوْنِ<\/bdi><\/td><td>Al-Māʿūn<\/td><td>L’Entraide<\/td><td>7<\/td><\/tr><tr><td>108<\/td><td><bdi lang=\"ar\">سُوْرَةُ الْكَوْثَرِ<\/bdi><\/td><td>Al-Kawthar<\/td><td>L’Abondance<\/td><td>3<\/td><\/tr><tr><td>109<\/td><td><bdi lang=\"ar\">سُوْرَةُ الْكَافِرُوْنَ<\/bdi><\/td><td>Al-Kāfirūn<\/td><td>Les Mécréants<\/td><td>6<\/td><\/tr><tr><td>110<\/td><td><bdi lang=\"ar\">سُوْرَةُ النَّصْرِ<\/bdi><\/td><td>An-Naṣr<\/td><td>Le Secours<\/td><td>3<\/td><\/tr><tr><td>111<\/td><td><bdi lang=\"ar\">سُوْرَةُ المَسَدِ<\/bdi><\/td><td>Al-Masad<\/td><td>La Fibre de palmier<\/td><td>5<\/td><\/tr><tr><td>112<\/td><td><bdi lang=\"ar\">سُوْرَةُ الْاِخْلَاصِ<\/bdi><\/td><td>Al-Ikhlāṣ<\/td><td>La Sincérité<\/td><td>4<\/td><\/tr><tr><td>113<\/td><td><bdi lang=\"ar\">سُوْرَةُ الْفَلَقِ<\/bdi><\/td><td>Al-Falaq<\/td><td>L’Aube naissante<\/td><td>5<\/td><\/tr><tr><td>114<\/td><td><bdi lang=\"ar\">سُوْرَةُ النَّاسِ<\/bdi><\/td><td>An-Nās<\/td><td>Les Hommes<\/td><td>6<\/td><\/tr><\/tbody><\/table><p>Les noms suivent l’orthographe de Nūr. Tu les trouveras aussi écrits sans signes, comme An-Nas, Al-Ikhlas ou Ad-Duha.<\/p><h2>Combien de hizb fait Juz Amma ?<\/h2><p>Deux. Un hizb est une moitié de juzʾ, et le Coran en compte 60. Juz Amma porte les deux derniers, le 59e et le 60e.<\/p><ul><li><strong>Le hizb 59<\/strong> commence avec an-Naba (78) et s’arrête après aṭ-Ṭāriq (86). Il compte 276 versets.<\/li><li><strong>Le hizb 60<\/strong> commence avec al-Aʿlā (87) et va jusqu’à an-Nās (114). Il compte 288 versets.<\/li><\/ul><p>Le second hizb réunit plus de sourates, 28 contre 9. Elles sont aussi plus courtes.<\/p><h2>Par quelle sourate commencer ?<\/h2><p>Commence par les plus courtes. Avec trois ou quatre versets, une sourate entière est à ta portée.<\/p><p>C’est l’ordre que suit Nūr. Son parcours de mémorisation s’ouvre sur al-Fātiḥa, la première sourate du Coran, qui ne fait pas partie de Juz Amma. Viennent ensuite :<\/p><ol><li>al-Ikhlāṣ (112), quatre versets. Le Prophète ﷺ a dit qu’elle équivaut au tiers du Coran (rapporté par al-Bukhārī, n° 5013) ;<\/li><li>al-Falaq (113) ;<\/li><li>an-Nās (114) ;<\/li><li>al-Kawthar (108), trois versets ;<\/li><li>al-Fīl (105) ;<\/li><li>al-Masad (111), an-Naṣr (110), al-Kāfirūn (109), al-Māʿūn (107), puis Quraysh (106).<\/li><\/ol><p>Le parcours reprend ensuite à al-Humazah (104) et remonte le Coran, une sourate après l’autre. Il termine Juz Amma sur an-Naba (78), puis continue avec la sourate 77 et la suite du Coran.<\/p><p>Les sourates longues sont coupées en passages de quelques versets. An-Naba, par exemple, se mémorise en sept passages. Chaque passage, tu l’écoutes récité par al-Ḥuṣarī, tu le lis avec lui, puis tu le lis seul. Ensuite tu le récites de mémoire, et Nūr te montre quel mot redire. Une révision fait revenir ce que tu sais, à intervalles de plus en plus longs, pour que tu le gardes.<\/p><p>Si tu apprends encore à lire, tu rencontres déjà ces cinq sourates pendant les leçons de lecture : al-Fātiḥa, al-Ikhlāṣ, al-Falaq, an-Nās et al-Kawthar.<\/p><p>Et si une sourate te résiste, souviens-toi de ce qu’a dit le Prophète ﷺ : celui qui récite le Coran avec peine reçoit une double récompense (rapporté par al-Bukhārī, n° 4937, et Muslim, n° 798).<\/p><h2>Les histoires derrière ses sourates<\/h2><p>Plusieurs sourates de Juz Amma ont une histoire : ce qui s’est passé autour d’elles, ou ce que le Prophète ﷺ et ses compagnons en ont dit. Nūr en raconte une partie, à lire et à écouter, en français et en anglais. En voici quelques-unes.<\/p><ul><li><strong>al-Fīl<\/strong>, « Retenue, comme l’éléphant ». Sur la route de La Mecque, la chamelle du Prophète ﷺ s’agenouille et ne bouge plus. Il dit : « Celui qui a retenu l’éléphant l’a retenue » (rapporté par al-Bukhārī, n° 2731).<\/li><li><strong>al-Masad<\/strong>, « L’appel depuis Safa ». Le Prophète ﷺ monte sur une colline de La Mecque pour avertir les siens.<\/li><li><strong>Quraysh<\/strong>, « L’hiver et l’été ». Les caravanes de la tribu de Quraych, un voyage l’hiver, un autre l’été.<\/li><li><strong>az-Zalzalah<\/strong>, « Le poids d’un atome ». Un verset où chaque acte compte, même le plus léger.<\/li><li><strong>al-Kawthar<\/strong>, « Le fleuve qui l’a fait sourire ». Anas raconte le jour où cette sourate a été révélée.<\/li><li><strong>an-Nās<\/strong>, « Trois sourates au coucher ». Aïcha raconte ce que le Prophète ﷺ récitait avant de dormir.<\/li><\/ul><p>Pour commencer, ouvre la partie Mémoriser de Nūr : al-Fātiḥa d’abord, puis Juz Amma dans cet ordre.<\/p>"}, "en": {"slug": "juz-amma-surah-list", "title": "Juz Amma Surah List in Order, and Where to Start", "metaTitle": "Juz Amma Surah List in Order, and Where to Start", "metaDesc": "The 37 surahs of Juz Amma in the order of the Quran, with the meaning of each name, how many hizb they fill, and which surah to memorise first.", "ex": "The 37 surahs of Juz Amma with their Arabic names, meanings and verse counts, and which one to start with.", "body": "<p class=\"art-lead\">Juz Amma has 37 surahs. It opens with an-Naba, surah 78, and ends with an-Nās, surah 114, the last surah of the Quran. Below you'll find the full list in order, with the meaning of each name, and where to start if you want to memorise them.<\/p><h2>What is Juz Amma?<\/h2><p>The Quran is divided into 30 parts of roughly equal length. In Arabic, each part is called a juzʾ, usually written \"juz\" in English. Juz Amma is the thirtieth and last of them, so it's also known as juz 30.<\/p><p>It's named after its first word, ʿamma, which opens Surah an-Naba: <bdi lang=\"ar\">عَمَّ يَتَسَآءَلُونَ<\/bdi>. It means: <span class=\"sens\" data-ref=\"78:1\">\"What are they asking one another about?\"<\/span><\/p><p>Most of its surahs are short, and they're where many people start memorising the Quran.<\/p><h2>How many surahs are in Juz Amma?<\/h2><p>Juz Amma contains <strong>37 surahs<\/strong> and 564 verses. It starts at the very beginning of an-Naba, so none of its surahs is split between two parts.<\/p><p>The longest is an-Nāziʿāt, with 46 verses. The shortest have just three each: al-ʿAṣr, al-Kawthar and an-Naṣr.<\/p><h2>The 37 surahs of Juz Amma, in order<\/h2><p>The number shows where the surah sits in the Quran. The \"Meaning\" column translates the surah's name, not its text.<\/p><table><thead><tr><th>No.<\/th><th>Arabic<\/th><th>Name<\/th><th>Meaning<\/th><th>Verses<\/th><\/tr><\/thead><tbody><tr><td>78<\/td><td><bdi lang=\"ar\">سُوْرَةُ النَّبَاِ<\/bdi><\/td><td>An-Naba<\/td><td>The News<\/td><td>40<\/td><\/tr><tr><td>79<\/td><td><bdi lang=\"ar\">سُوْرَةُ النَّازِعَاتِ<\/bdi><\/td><td>An-Nāziʿāt<\/td><td>Those Who Tear Out<\/td><td>46<\/td><\/tr><tr><td>80<\/td><td><bdi lang=\"ar\">سُوْرَةُ عَبَسَ<\/bdi><\/td><td>ʿAbasa<\/td><td>He Frowned<\/td><td>42<\/td><\/tr><tr><td>81<\/td><td><bdi lang=\"ar\">سُوْرَةُ التَّكْوِيْرِ<\/bdi><\/td><td>At-Takwīr<\/td><td>The Folding Up<\/td><td>29<\/td><\/tr><tr><td>82<\/td><td><bdi lang=\"ar\">سُوْرَةُ الْاِنْفِطَارِ<\/bdi><\/td><td>Al-Infiṭār<\/td><td>The Splitting Open<\/td><td>19<\/td><\/tr><tr><td>83<\/td><td><bdi lang=\"ar\">سُوْرَةُ المُطَفِّفِيْنَ<\/bdi><\/td><td>Al-Muṭaffifīn<\/td><td>Those Who Cheat<\/td><td>36<\/td><\/tr><tr><td>84<\/td><td><bdi lang=\"ar\">سُوْرَةُ الاِنْشِقَاقِ<\/bdi><\/td><td>Al-Inshiqāq<\/td><td>The Tearing Apart<\/td><td>25<\/td><\/tr><tr><td>85<\/td><td><bdi lang=\"ar\">سُوْرَةُ الْبُرُوْجِ<\/bdi><\/td><td>Al-Burūj<\/td><td>The Constellations<\/td><td>22<\/td><\/tr><tr><td>86<\/td><td><bdi lang=\"ar\">سُوْرَةُ الطَّارِقِ<\/bdi><\/td><td>Aṭ-Ṭāriq<\/td><td>The Night Star<\/td><td>17<\/td><\/tr><tr><td>87<\/td><td><bdi lang=\"ar\">سُوْرَةُ الْاَعْلٰي<\/bdi><\/td><td>Al-Aʿlā<\/td><td>The Most High<\/td><td>19<\/td><\/tr><tr><td>88<\/td><td><bdi lang=\"ar\">سُوْرَةُ الْغَاشِيَةِ<\/bdi><\/td><td>Al-Ghāshiyah<\/td><td>The Overwhelming Event<\/td><td>26<\/td><\/tr><tr><td>89<\/td><td><bdi lang=\"ar\">سُوْرَةُ الْفَجْرِ<\/bdi><\/td><td>Al-Fajr<\/td><td>The Dawn<\/td><td>30<\/td><\/tr><tr><td>90<\/td><td><bdi lang=\"ar\">سُوْرَةُ الْبَلَدِ<\/bdi><\/td><td>Al-Balad<\/td><td>The City<\/td><td>20<\/td><\/tr><tr><td>91<\/td><td><bdi lang=\"ar\">سُوْرَةُ الشَّمْسِ<\/bdi><\/td><td>Ash-Shams<\/td><td>The Sun<\/td><td>15<\/td><\/tr><tr><td>92<\/td><td><bdi lang=\"ar\">سُوْرَةُ الَّيْلِ<\/bdi><\/td><td>Al-Layl<\/td><td>The Night<\/td><td>21<\/td><\/tr><tr><td>93<\/td><td><bdi lang=\"ar\">سُوْرَةُ الضُّحٰي<\/bdi><\/td><td>Aḍ-Ḍuḥā<\/td><td>The Morning Light<\/td><td>11<\/td><\/tr><tr><td>94<\/td><td><bdi lang=\"ar\">سُوْرَةُ الشَّرْحِ<\/bdi><\/td><td>Ash-Sharḥ<\/td><td>The Relief<\/td><td>8<\/td><\/tr><tr><td>95<\/td><td><bdi lang=\"ar\">سُوْرَةُ التِّيْنِ<\/bdi><\/td><td>At-Tīn<\/td><td>The Fig<\/td><td>8<\/td><\/tr><tr><td>96<\/td><td><bdi lang=\"ar\">سُوْرَةُ الْعَلَقِ<\/bdi><\/td><td>Al-ʿAlaq<\/td><td>The Clinging Clot<\/td><td>19<\/td><\/tr><tr><td>97<\/td><td><bdi lang=\"ar\">سُوْرَةُ الْقَدْرِ<\/bdi><\/td><td>Al-Qadr<\/td><td>The Decree<\/td><td>5<\/td><\/tr><tr><td>98<\/td><td><bdi lang=\"ar\">سُوْرَةُ الْبَيِّنَةِ<\/bdi><\/td><td>Al-Bayyinah<\/td><td>The Clear Proof<\/td><td>8<\/td><\/tr><tr><td>99<\/td><td><bdi lang=\"ar\">سُوْرَةُ الزِّلْزَالِ<\/bdi><\/td><td>Az-Zalzalah<\/td><td>The Earthquake<\/td><td>8<\/td><\/tr><tr><td>100<\/td><td><bdi lang=\"ar\">سُوْرَةُ العٰدِيٰتِ<\/bdi><\/td><td>Al-ʿĀdiyāt<\/td><td>The Charging Horses<\/td><td>11<\/td><\/tr><tr><td>101<\/td><td><bdi lang=\"ar\">سُوْرَةُ الْقَارِعَةِ<\/bdi><\/td><td>Al-Qāriʿah<\/td><td>The Striking Calamity<\/td><td>11<\/td><\/tr><tr><td>102<\/td><td><bdi lang=\"ar\">سُوْرَةُ التَّكَاثُرِ<\/bdi><\/td><td>At-Takāthur<\/td><td>Competing for More<\/td><td>8<\/td><\/tr><tr><td>103<\/td><td><bdi lang=\"ar\">سُوْرَةُ الْعَصْرِ<\/bdi><\/td><td>Al-ʿAṣr<\/td><td>Time<\/td><td>3<\/td><\/tr><tr><td>104<\/td><td><bdi lang=\"ar\">سُوْرَةُ الْهُمَزَةِ<\/bdi><\/td><td>Al-Humazah<\/td><td>The Slanderer<\/td><td>9<\/td><\/tr><tr><td>105<\/td><td><bdi lang=\"ar\">سُوْرَةُ الْفِيْلِ<\/bdi><\/td><td>Al-Fīl<\/td><td>The Elephant<\/td><td>5<\/td><\/tr><tr><td>106<\/td><td><bdi lang=\"ar\">سُوْرَةُ قُرَيْشٍ<\/bdi><\/td><td>Quraysh<\/td><td>Quraysh<\/td><td>4<\/td><\/tr><tr><td>107<\/td><td><bdi lang=\"ar\">سُوْرَةُ الْمَاعُوْنِ<\/bdi><\/td><td>Al-Māʿūn<\/td><td>Small Kindnesses<\/td><td>7<\/td><\/tr><tr><td>108<\/td><td><bdi lang=\"ar\">سُوْرَةُ الْكَوْثَرِ<\/bdi><\/td><td>Al-Kawthar<\/td><td>Abundance<\/td><td>3<\/td><\/tr><tr><td>109<\/td><td><bdi lang=\"ar\">سُوْرَةُ الْكَافِرُوْنَ<\/bdi><\/td><td>Al-Kāfirūn<\/td><td>The Disbelievers<\/td><td>6<\/td><\/tr><tr><td>110<\/td><td><bdi lang=\"ar\">سُوْرَةُ النَّصْرِ<\/bdi><\/td><td>An-Naṣr<\/td><td>The Help<\/td><td>3<\/td><\/tr><tr><td>111<\/td><td><bdi lang=\"ar\">سُوْرَةُ المَسَدِ<\/bdi><\/td><td>Al-Masad<\/td><td>The Palm Fibre<\/td><td>5<\/td><\/tr><tr><td>112<\/td><td><bdi lang=\"ar\">سُوْرَةُ الْاِخْلَاصِ<\/bdi><\/td><td>Al-Ikhlāṣ<\/td><td>Sincerity<\/td><td>4<\/td><\/tr><tr><td>113<\/td><td><bdi lang=\"ar\">سُوْرَةُ الْفَلَقِ<\/bdi><\/td><td>Al-Falaq<\/td><td>The Daybreak<\/td><td>5<\/td><\/tr><tr><td>114<\/td><td><bdi lang=\"ar\">سُوْرَةُ النَّاسِ<\/bdi><\/td><td>An-Nās<\/td><td>Mankind<\/td><td>6<\/td><\/tr><\/tbody><\/table><p>The names use Nūr's spelling. You'll also see them written in plain letters, such as An-Nas, Al-Ikhlas or Ad-Duha.<\/p><h2>How many hizb are in Juz Amma?<\/h2><p>Two. A hizb is half a juzʾ, and the Quran has 60 of them. Juz Amma covers the last two: the 59th and the 60th.<\/p><ul><li><strong>Hizb 59<\/strong> begins with an-Naba (78) and ends with aṭ-Ṭāriq (86). It has 276 verses.<\/li><li><strong>Hizb 60<\/strong> begins with al-Aʿlā (87) and ends with an-Nās (114). It has 288 verses.<\/li><\/ul><p>The second hizb has more surahs, 28 compared with 9, and they're shorter.<\/p><h2>Which surah should you start with?<\/h2><p>Start with the shortest ones. At three or four verses, a whole surah is within easy reach.<\/p><p>That's the order Nūr follows. Its memorisation path begins with al-Fātiḥah, the opening surah of the Quran, which isn't part of Juz Amma. After that come:<\/p><ol><li>al-Ikhlāṣ (112), four verses. The Prophet ﷺ said it is equal to a third of the Quran (narrated by al-Bukhārī, no. 5013);<\/li><li>al-Falaq (113);<\/li><li>an-Nās (114);<\/li><li>al-Kawthar (108), three verses;<\/li><li>al-Fīl (105);<\/li><li>al-Masad (111), an-Naṣr (110), al-Kāfirūn (109), al-Māʿūn (107), then Quraysh (106).<\/li><\/ol><p>The path then resumes at al-Humazah (104) and works backwards through the Quran, one surah at a time. It finishes Juz Amma with an-Naba (78), then continues with surah 77 and the rest of the Quran.<\/p><p>Longer surahs are split into passages of a few verses. An-Naba, for example, is memorised in seven passages. You hear each passage recited by al-Ḥuṣarī, read along with him, then read it on your own. Next you recite it from memory, and Nūr shows you which word to repeat. Revision then brings back what you know at longer and longer intervals, so it stays with you.<\/p><p>If you're still learning to read, you'll meet these five surahs early on, in the reading lessons: al-Fātiḥah, al-Ikhlāṣ, al-Falaq, an-Nās and al-Kawthar.<\/p><p>And if a surah is a struggle, remember what the Prophet ﷺ said: whoever recites the Quran with difficulty receives a double reward (narrated by al-Bukhārī, no. 4937, and Muslim, no. 798).<\/p><h2>The stories behind the surahs<\/h2><p>Several surahs in Juz Amma come with a story: the events around them, or what the Prophet ﷺ and his companions said about them. Nūr tells some of these stories, for you to read and listen to, in English and French. Here are a few.<\/p><ul><li><strong>al-Fīl<\/strong>, \"Held back, like the elephant\". On the road to Makkah, the Prophet's ﷺ camel kneels and won't move. He says: \"She was stopped by the One who stopped the elephant\" (narrated by al-Bukhārī, no. 2731).<\/li><li><strong>al-Masad<\/strong>, \"The call from Ṣafā\". The Prophet ﷺ climbs a hill in Makkah to warn his people.<\/li><li><strong>Quraysh<\/strong>, \"Winter and summer\". The caravans of the Quraysh tribe, with one journey in winter and another in summer.<\/li><li><strong>az-Zalzalah<\/strong>, \"An atom's weight\". A verse in which every deed counts, even the smallest.<\/li><li><strong>al-Kawthar<\/strong>, \"The river he smiled about\". Anas describes the day this surah was revealed.<\/li><li><strong>an-Nās<\/strong>, \"Three surahs at bedtime\". ʿĀʾishah describes what the Prophet ﷺ recited before he went to sleep.<\/li><\/ul><p>To get started, open the Memorise section in Nūr: al-Fātiḥah comes first, then Juz Amma in the order above.<\/p>"}, "typo": "عَمَّ يَتَسَآءَلُونَ", "gold": true}, {"id": "alphabet-arabe", "cat": "lire", "min": 6, "fr": {"slug": "alphabet-arabe-28-lettres", "title": "Alphabet arabe : les 28 lettres pour lire le Coran", "metaTitle": "Alphabet arabe : les 28 lettres pour lire le Coran", "metaDesc": "L’alphabet arabe compte 28 lettres. Voici comment elles changent de forme dans le mot, et l’ordre simple pour les apprendre jusqu’à lire le Coran.", "ex": "Les 28 lettres de l’alphabet arabe, leur nom, leurs formes dans le mot, et comment les apprendre pour lire le Coran.", "body": "<p class=\"art-lead\">L’alphabet arabe compte 28 lettres. Il se lit de droite à gauche, et la plupart des lettres se lient à celle qui suit. Voici les 28 avec leur nom, puis ce qu’il faut savoir pour lire ensuite la page du Coran.<\/p><h2>Combien de lettres compte l’alphabet arabe : 28 ou 29 ?<\/h2><p>28. C’est le compte le plus courant, celui de l’alphabet qu’on récite dans l’ordre.<\/p><p>Certaines listes en donnent 29, parce qu’elles ajoutent la hamza (<bdi lang=\"ar\">ء<\/bdi>). La hamza est un arrêt net dans la gorge, comme au milieu de « oh-oh ». Elle s’écrit seule, ou portée par un alif, un wāw ou un yāʾ. Les deux façons de compter décrivent la même écriture.<\/p><p>Voici les 28 lettres dans l’ordre de l’alphabet, avec leur nom tel que Nūr l’écrit.<\/p><table><thead><tr><th>N°<\/th><th>Lettre<\/th><th>Nom<\/th><\/tr><\/thead><tbody><tr><td>1<\/td><td><bdi lang=\"ar\">ا<\/bdi><\/td><td>Alif<\/td><\/tr><tr><td>2<\/td><td><bdi lang=\"ar\">ب<\/bdi><\/td><td>Bā<\/td><\/tr><tr><td>3<\/td><td><bdi lang=\"ar\">ت<\/bdi><\/td><td>Tā<\/td><\/tr><tr><td>4<\/td><td><bdi lang=\"ar\">ث<\/bdi><\/td><td>Thā<\/td><\/tr><tr><td>5<\/td><td><bdi lang=\"ar\">ج<\/bdi><\/td><td>Djīm<\/td><\/tr><tr><td>6<\/td><td><bdi lang=\"ar\">ح<\/bdi><\/td><td>Ḥā<\/td><\/tr><tr><td>7<\/td><td><bdi lang=\"ar\">خ<\/bdi><\/td><td>Khā<\/td><\/tr><tr><td>8<\/td><td><bdi lang=\"ar\">د<\/bdi><\/td><td>Dāl<\/td><\/tr><tr><td>9<\/td><td><bdi lang=\"ar\">ذ<\/bdi><\/td><td>Dhāl<\/td><\/tr><tr><td>10<\/td><td><bdi lang=\"ar\">ر<\/bdi><\/td><td>Rā<\/td><\/tr><tr><td>11<\/td><td><bdi lang=\"ar\">ز<\/bdi><\/td><td>Zāy<\/td><\/tr><tr><td>12<\/td><td><bdi lang=\"ar\">س<\/bdi><\/td><td>Sīn<\/td><\/tr><tr><td>13<\/td><td><bdi lang=\"ar\">ش<\/bdi><\/td><td>Chīn<\/td><\/tr><tr><td>14<\/td><td><bdi lang=\"ar\">ص<\/bdi><\/td><td>Ṣād<\/td><\/tr><tr><td>15<\/td><td><bdi lang=\"ar\">ض<\/bdi><\/td><td>Ḍād<\/td><\/tr><tr><td>16<\/td><td><bdi lang=\"ar\">ط<\/bdi><\/td><td>Ṭā<\/td><\/tr><tr><td>17<\/td><td><bdi lang=\"ar\">ظ<\/bdi><\/td><td>Ẓā<\/td><\/tr><tr><td>18<\/td><td><bdi lang=\"ar\">ع<\/bdi><\/td><td>ʿAyn<\/td><\/tr><tr><td>19<\/td><td><bdi lang=\"ar\">غ<\/bdi><\/td><td>Ghayn<\/td><\/tr><tr><td>20<\/td><td><bdi lang=\"ar\">ف<\/bdi><\/td><td>Fā<\/td><\/tr><tr><td>21<\/td><td><bdi lang=\"ar\">ق<\/bdi><\/td><td>Qāf<\/td><\/tr><tr><td>22<\/td><td><bdi lang=\"ar\">ك<\/bdi><\/td><td>Kāf<\/td><\/tr><tr><td>23<\/td><td><bdi lang=\"ar\">ل<\/bdi><\/td><td>Lām<\/td><\/tr><tr><td>24<\/td><td><bdi lang=\"ar\">م<\/bdi><\/td><td>Mīm<\/td><\/tr><tr><td>25<\/td><td><bdi lang=\"ar\">ن<\/bdi><\/td><td>Noūn<\/td><\/tr><tr><td>26<\/td><td><bdi lang=\"ar\">ه<\/bdi><\/td><td>Hā<\/td><\/tr><tr><td>27<\/td><td><bdi lang=\"ar\">و<\/bdi><\/td><td>Wāw<\/td><\/tr><tr><td>28<\/td><td><bdi lang=\"ar\">ي<\/bdi><\/td><td>Yā<\/td><\/tr><\/tbody><\/table><p>Dans les noms, un point sous une lettre latine, comme dans Ḥā ou Ṣād, marque un son sans équivalent en français. Ḥā est un h soufflé, du fond de la gorge. Ṣād est un s lourd, dit la bouche pleine.<\/p><h2>Pourquoi une lettre change de forme au début, au milieu et à la fin<\/h2><p>En arabe, les lettres d’un mot se lient entre elles. C’est vrai sur chaque page du Coran. Une lettre prend donc jusqu’à quatre formes : seule, au début du mot, au milieu, ou à la fin.<\/p><p>Prends <bdi lang=\"ar\">ب<\/bdi>, Bā :<\/p><ul><li>seule : <bdi lang=\"ar\">ب<\/bdi> ;<\/li><li>au début : <bdi lang=\"ar\">بـ<\/bdi> ;<\/li><li>au milieu : <bdi lang=\"ar\">ـبـ<\/bdi> ;<\/li><li>à la fin : <bdi lang=\"ar\">ـب<\/bdi>.<\/li><\/ul><p>Le trait montre de quel côté elle se lie. Les points, eux, ne bougent pas : même nombre, même place. Au milieu d’un mot, cinq lettres ont même le même corps : <bdi lang=\"ar\">ب ت ث ن ي<\/bdi>. Seuls les points les distinguent. Regarde les points, ils te disent laquelle c’est.<\/p><p>Six lettres ne se lient jamais à la lettre qui suit : <bdi lang=\"ar\">ا د ذ ر ز و<\/bdi>. Après elles, le mot se coupe : la lettre suivante ne s’y attache pas.<\/p><h2>Où sont les voyelles ? Des signes au-dessus et au-dessous des lettres<\/h2><p>Les 28 lettres notent surtout des consonnes. Les voyelles brèves s’écrivent avec des signes posés sur la lettre ou sous elle :<\/p><ul><li>la <strong>fatḥa<\/strong>, un trait au-dessus, se lit a : <bdi lang=\"ar\">بَ<\/bdi>, ba ;<\/li><li>la <strong>kasra<\/strong>, un trait au-dessous, se lit i : <bdi lang=\"ar\">بِ<\/bdi>, bi ;<\/li><li>la <strong>ḍamma<\/strong>, un signe en forme de wāw au-dessus, se lit ou : <bdi lang=\"ar\">بُ<\/bdi>, bou.<\/li><\/ul><p>D’autres signes complètent la lecture. Le <strong>soukoūn<\/strong> dit qu’il n’y a pas de voyelle : la lettre ferme la syllabe. La <strong>chadda<\/strong> double la lettre. Le <strong>tanwīn<\/strong> double la voyelle et ajoute un n.<\/p><p>Le Coran écrit tous ces signes, si bien qu’aucun mot n’est à deviner. Prends son premier mot, <bdi lang=\"ar\">بِسۡمِ<\/bdi> : un b avec une kasra, un s avec un soukoūn, un m avec une kasra. Il se lit « bismi ».<\/p><p>Trois lettres servent aussi de voyelles longues : l’alif pour un a long, le wāw pour un ou long, le yāʾ pour un i long.<\/p><h2>Comment apprendre l’alphabet arabe facilement<\/h2><ol><li><strong>Apprends chaque lettre par son nom et par son son.<\/strong> Le nom de <bdi lang=\"ar\">ب<\/bdi> est Bā. Son son, avec une fatḥa, est ba. Ce sont deux choses différentes, et tu as besoin des deux.<\/li><li><strong>Écoute avant de lire.<\/strong> Certains sons n’existent pas en français. <bdi lang=\"ar\">ح<\/bdi> est un h soufflé, du fond de la gorge. <bdi lang=\"ar\">ق<\/bdi> est un k pris tout au fond de la gorge. <bdi lang=\"ar\">ع<\/bdi> est un son profond, venu du milieu de la gorge. Une comparaison écrite t’en approche, et ton oreille fait le reste.<\/li><li><strong>Commence par les lettres de la Basmala.<\/strong> L’ordre de l’alphabet n’est pas un ordre d’apprentissage. Nūr commence par les dix lettres de la Basmala, la phrase qui ouvre le Coran : <bdi lang=\"ar\">ا ل م ه ب س ن ي ر ح<\/bdi>. Les autres suivent selon leur fréquence dans le Coran, chaque son difficile après son voisin plus facile.<\/li><li><strong>Lis un vrai mot très tôt.<\/strong> Avec l’alif, le lām et le hā, tu peux déjà repérer le mot <bdi lang=\"ar\">ٱللَّهِ<\/bdi>, Allah, dans la Basmala.<\/li><li><strong>Range ensemble les lettres qui se ressemblent.<\/strong> <bdi lang=\"ar\">ج ح خ<\/bdi> ont le même corps, <bdi lang=\"ar\">س ش<\/bdi> aussi. Apprends-les côte à côte, et regarde où sont les points.<\/li><li><strong>Reviens chaque jour, même peu de temps.<\/strong> Revois les lettres déjà apprises, pas seulement les nouvelles.<\/li><\/ol><blockquote class=\"pull\"><p>« Celui qui lit une lettre du Livre d’Allah reçoit une bonne action, et une bonne action en vaut dix. Je ne dis pas que alif lām mīm est une lettre. Alif est une lettre, lām est une lettre, mīm est une lettre. » Le Prophète ﷺ, rapporté par at-Tirmidhī, n° 2910.<\/p><\/blockquote><p>Ces trois lettres ouvrent la sourate al-Baqara : <bdi lang=\"ar\">الٓمٓ<\/bdi>. Chaque lettre que tu lis dans le Coran compte. Et si c’est lent au début, le Prophète ﷺ a dit aussi que celui qui récite le Coran avec peine reçoit une double récompense (rapporté par al-Bukhārī, n° 4937, et Muslim, n° 798).<\/p><h2>Faut-il parler arabe pour lire le Coran ?<\/h2><p>Non. Lire le Coran, c’est reconnaître les lettres et les signes, et dire les sons qu’ils notent. Comprendre la langue arabe est un autre apprentissage. Beaucoup de musulmans lisent le Coran à voix haute sans parler arabe, et en lisent le sens dans une traduction.<\/p><p>Nūr t’apprend à lire le Coran. Il ne t’apprend pas la langue arabe. La partie Lire avance en quatre étapes : les lettres, les lettres liées, les signes, puis la page du Coran. Pendant que tu apprends les lettres, tu entends al-Fātiḥa, un verset à la fois, récité par al-Ḥuṣarī. À la fin, tu lis al-Fātiḥa et al-Ikhlāṣ sur la page même du Mouṣḥaf, le livre du Coran, sans aide.<\/p><p>Pour commencer par la première lettre, ouvre la partie Lire de Nūr.<\/p>"}, "en": {"slug": "arabic-alphabet-28-letters", "title": "Arabic Alphabet: the 28 Letters for Reading the Quran", "metaTitle": "Arabic Alphabet: the 28 Letters for Reading the Quran", "metaDesc": "The Arabic alphabet has 28 letters. Here's how each one changes shape within a word, and a simple order for learning them to read the Quran.", "ex": "All 28 letters of the Arabic alphabet with their names and shapes, and how to learn them so you can read the Quran.", "body": "<p class=\"art-lead\">The Arabic alphabet has 28 letters. It reads from right to left, and most letters join on to the next one. Below are all 28 with their names, followed by what you need to know before you read a page of the Quran.<\/p><h2>How many letters are in the Arabic alphabet: 28 or 29?<\/h2><p>There are 28. That's the usual count, and the one you get when you recite the alphabet in order.<\/p><p>Some lists give 29 because they add the hamzah (<bdi lang=\"ar\">ء<\/bdi>). The hamzah is a catch in the throat, like the break in \"uh-oh\". It's written on its own or sits on an alif, a wāw or a yāʾ. Both counts describe the same script.<\/p><p>Here are the 28 letters in alphabetical order, with their names as Nūr spells them.<\/p><table><thead><tr><th>No.<\/th><th>Letter<\/th><th>Name<\/th><\/tr><\/thead><tbody><tr><td>1<\/td><td><bdi lang=\"ar\">ا<\/bdi><\/td><td>Alif<\/td><\/tr><tr><td>2<\/td><td><bdi lang=\"ar\">ب<\/bdi><\/td><td>Bā<\/td><\/tr><tr><td>3<\/td><td><bdi lang=\"ar\">ت<\/bdi><\/td><td>Tā<\/td><\/tr><tr><td>4<\/td><td><bdi lang=\"ar\">ث<\/bdi><\/td><td>Thā<\/td><\/tr><tr><td>5<\/td><td><bdi lang=\"ar\">ج<\/bdi><\/td><td>Jīm<\/td><\/tr><tr><td>6<\/td><td><bdi lang=\"ar\">ح<\/bdi><\/td><td>Ḥā<\/td><\/tr><tr><td>7<\/td><td><bdi lang=\"ar\">خ<\/bdi><\/td><td>Khā<\/td><\/tr><tr><td>8<\/td><td><bdi lang=\"ar\">د<\/bdi><\/td><td>Dāl<\/td><\/tr><tr><td>9<\/td><td><bdi lang=\"ar\">ذ<\/bdi><\/td><td>Dhāl<\/td><\/tr><tr><td>10<\/td><td><bdi lang=\"ar\">ر<\/bdi><\/td><td>Rā<\/td><\/tr><tr><td>11<\/td><td><bdi lang=\"ar\">ز<\/bdi><\/td><td>Zāy<\/td><\/tr><tr><td>12<\/td><td><bdi lang=\"ar\">س<\/bdi><\/td><td>Sīn<\/td><\/tr><tr><td>13<\/td><td><bdi lang=\"ar\">ش<\/bdi><\/td><td>Shīn<\/td><\/tr><tr><td>14<\/td><td><bdi lang=\"ar\">ص<\/bdi><\/td><td>Ṣād<\/td><\/tr><tr><td>15<\/td><td><bdi lang=\"ar\">ض<\/bdi><\/td><td>Ḍād<\/td><\/tr><tr><td>16<\/td><td><bdi lang=\"ar\">ط<\/bdi><\/td><td>Ṭā<\/td><\/tr><tr><td>17<\/td><td><bdi lang=\"ar\">ظ<\/bdi><\/td><td>Ẓā<\/td><\/tr><tr><td>18<\/td><td><bdi lang=\"ar\">ع<\/bdi><\/td><td>ʿAyn<\/td><\/tr><tr><td>19<\/td><td><bdi lang=\"ar\">غ<\/bdi><\/td><td>Ghayn<\/td><\/tr><tr><td>20<\/td><td><bdi lang=\"ar\">ف<\/bdi><\/td><td>Fā<\/td><\/tr><tr><td>21<\/td><td><bdi lang=\"ar\">ق<\/bdi><\/td><td>Qāf<\/td><\/tr><tr><td>22<\/td><td><bdi lang=\"ar\">ك<\/bdi><\/td><td>Kāf<\/td><\/tr><tr><td>23<\/td><td><bdi lang=\"ar\">ل<\/bdi><\/td><td>Lām<\/td><\/tr><tr><td>24<\/td><td><bdi lang=\"ar\">م<\/bdi><\/td><td>Mīm<\/td><\/tr><tr><td>25<\/td><td><bdi lang=\"ar\">ن<\/bdi><\/td><td>Nūn<\/td><\/tr><tr><td>26<\/td><td><bdi lang=\"ar\">ه<\/bdi><\/td><td>Hā<\/td><\/tr><tr><td>27<\/td><td><bdi lang=\"ar\">و<\/bdi><\/td><td>Wāw<\/td><\/tr><tr><td>28<\/td><td><bdi lang=\"ar\">ي<\/bdi><\/td><td>Yā<\/td><\/tr><\/tbody><\/table><p>In these names, a dot under a letter, as in Ḥā or Ṣād, marks a sound English doesn't have. Ḥā is a breathy h, from deep in the throat. Ṣād is a heavy s, said with a full mouth.<\/p><h2>Why a letter changes shape at the start, middle and end of a word<\/h2><p>In Arabic, the letters of a word are joined together. Every page of the Quran is written like this. So each letter can take up to four shapes: on its own, at the start of a word, in the middle or at the end.<\/p><p>Take <bdi lang=\"ar\">ب<\/bdi>, Bā:<\/p><ul><li>on its own: <bdi lang=\"ar\">ب<\/bdi>;<\/li><li>at the start: <bdi lang=\"ar\">بـ<\/bdi>;<\/li><li>in the middle: <bdi lang=\"ar\">ـبـ<\/bdi>;<\/li><li>at the end: <bdi lang=\"ar\">ـب<\/bdi>.<\/li><\/ul><p>The joining stroke shows which side the letter connects on. The dots never change: same number, same place. In the middle of a word, five letters even share the same body: <bdi lang=\"ar\">ب ت ث ن ي<\/bdi>. Only the dots tell them apart. Check the dots and you'll know which letter it is.<\/p><p>Six letters never join the letter after them: <bdi lang=\"ar\">ا د ذ ر ز و<\/bdi>. After one of these, there's a gap in the word: the next letter isn't joined to it.<\/p><h2>Where are the vowels? Marks above and below the letters<\/h2><p>The 28 letters mostly stand for consonants. Short vowels are written as marks above or below the letter:<\/p><ul><li><strong>fatḥah<\/strong>, a stroke above, is read as a: <bdi lang=\"ar\">بَ<\/bdi>, ba;<\/li><li><strong>kasrah<\/strong>, a stroke below, is read as i: <bdi lang=\"ar\">بِ<\/bdi>, bi;<\/li><li><strong>ḍammah<\/strong>, a wāw-shaped mark above, is read as u: <bdi lang=\"ar\">بُ<\/bdi>, bu.<\/li><\/ul><p>A few other marks complete the picture. <strong>Sukūn<\/strong> means there's no vowel: the letter closes the syllable. <strong>Shaddah<\/strong> doubles the letter. <strong>Tanwīn<\/strong> doubles the vowel and adds an n.<\/p><p>Every one of these marks is written in the Quran, so you never have to guess how a word sounds. Take its first word, <bdi lang=\"ar\">بِسۡمِ<\/bdi>: a b with kasrah, an s with sukūn and an m with kasrah. It's read \"bismi\".<\/p><p>Three letters also act as long vowels: alif for a long a, wāw for a long u and yāʾ for a long i.<\/p><h2>How to learn the Arabic alphabet easily<\/h2><ol><li><strong>Learn each letter's name and its sound.<\/strong> <bdi lang=\"ar\">ب<\/bdi> is called Bā. With a fatḥah, it's pronounced ba. They're two different things, and you need both.<\/li><li><strong>Listen before you read.<\/strong> Some sounds don't exist in English. <bdi lang=\"ar\">ح<\/bdi> is a breathy h, from deep in the throat. <bdi lang=\"ar\">ق<\/bdi> is a k made far back in the throat. <bdi lang=\"ar\">ع<\/bdi> is a deep sound from the middle of the throat. A written description can get you close, and your ear does the rest.<\/li><li><strong>Start with the letters of the Basmalah.<\/strong> The order of the alphabet isn't the order to learn it in. Nūr starts with the ten letters of the Basmalah, the line that opens the Quran: <bdi lang=\"ar\">ا ل م ه ب س ن ي ر ح<\/bdi>. The rest follow according to how often they appear in the Quran, with each hard sound coming after its easier counterpart.<\/li><li><strong>Read a real word early on.<\/strong> Once you know alif, lām and hā, you can already spot the word <bdi lang=\"ar\">ٱللَّهِ<\/bdi>, Allah, in the Basmalah.<\/li><li><strong>Group the letters that look alike.<\/strong> <bdi lang=\"ar\">ج ح خ<\/bdi> share the same body, and so do <bdi lang=\"ar\">س ش<\/bdi>. Learn them side by side, and watch where the dots go.<\/li><li><strong>Come back to it every day, even for a few minutes.<\/strong> Review the letters you already know, not just the new ones.<\/li><\/ol><blockquote class=\"pull\"><p>\"Whoever reads a letter of the Book of Allah receives a good deed, and a good deed is worth ten. I do not say that alif lām mīm is one letter. Alif is a letter, lām is a letter, mīm is a letter.\" The Prophet ﷺ, in a hadith reported by at-Tirmidhī, no. 2910.<\/p><\/blockquote><p>Those three letters open Surah al-Baqarah: <bdi lang=\"ar\">الٓمٓ<\/bdi>. Every letter you read in the Quran counts. And if you're slow at first, the Prophet ﷺ also said that someone who finds reciting the Quran difficult receives a double reward (reported by al-Bukhārī, no. 4937, and Muslim, no. 798).<\/p><h2>Do you need to speak Arabic to read the Quran?<\/h2><p>No. Reading the Quran means recognising the letters and marks and saying the sounds they stand for. Understanding Arabic as a language is a separate skill. Many Muslims read the Quran aloud without speaking Arabic, and turn to a translation for its meaning.<\/p><p>Nūr teaches you to read the Quran. It doesn't teach the Arabic language. The Read section has four stages: the letters, joined letters, the marks, then the page of the Quran. While you learn the letters, you hear al-Fātiḥah recited one verse at a time by al-Ḥuṣarī. By the end, you can read al-Fātiḥah and al-Ikhlāṣ from the page of the muṣḥaf, the written copy of the Quran, without any help.<\/p><p>To begin with the first letter, open the Read section in Nūr.<\/p>"}, "typo": "ا ب ت ث"}, {"id": "lire-le-coran-debutant", "cat": "lire", "min": 6, "fr": {"slug": "lire-le-coran-debutant", "title": "Lire le Coran pour débutant : par où commencer", "metaTitle": "Lire le Coran pour débutant : par où commencer", "metaDesc": "Même si tu n’as jamais lu une lettre d’arabe : les lettres, puis les mots, puis la page du Coran. L’ordre à suivre pour commencer aujourd’hui.", "ex": "Les lettres, les voyelles, les mots, puis un verset sur la page : l’ordre à suivre pour lire le Coran.", "body": "<p class=\"art-lead\">Pour lire le Coran quand tu pars de rien, avance dans cet ordre : les lettres, les voyelles, les mots, puis un verset sur la page. Tu n’as jamais lu une lettre d’arabe ? Tu n’as rien à désapprendre, et chaque étape s’appuie sur la précédente.<\/p>\n<h2>Peux-tu apprendre à lire le Coran seul ?<\/h2>\n<p>Oui. Lire, ici, veut dire reconnaître les lettres arabes et prononcer les mots à voix haute. Tu peux commencer seul, à ton rythme. Il te faut surtout un ordre clair, et une voix qui récite pour que tu entendes chaque son. Comprendre la langue arabe est un autre apprentissage, et tu n’en as pas besoin pour lire.<\/p>\n<p>Un professeur qui t’écoute reste une aide précieuse. C’est souvent avec lui qu’on apprend plus tard le tajwīd, les règles fines de la récitation. Pour les premiers pas, tu n’as pas à l’attendre.<\/p>\n<p>Si tu butes sur chaque mot, ne t’en fais pas. Le Prophète ﷺ a parlé de deux lecteurs. Celui qui lit le Coran avec aisance est avec les anges nobles et vertueux. Et pour l’autre, il a dit :<\/p>\n<blockquote class=\"pull\"><p>« Celui qui lit le Coran en butant, et pour qui c’est difficile, aura deux récompenses. »<\/p><\/blockquote>\n<p>Ce récit est rapporté par Muslim, n° 798, et dans un sens proche par al-Bukhārī, n° 4937. Le premier mot révélé du Coran est d’ailleurs « Lis » (rapporté par al-Bukhārī, n° 3). Le sens du verset : <span class=\"sens\" data-ref=\"96:1\">Lis, au nom de ton Seigneur qui a créé.<\/span><\/p>\n<p>Voici les quatre étapes, dans l’ordre où elles s’enchaînent :<\/p>\n<ol>\n<li><strong>Les lettres<\/strong>, une par une, avec leur son.<\/li>\n<li><strong>Les voyelles<\/strong>, les signes qui font d’une lettre une syllabe.<\/li>\n<li><strong>Les mots<\/strong>, quand les lettres se lient entre elles.<\/li>\n<li><strong>Un verset<\/strong>, lu sur la page du Coran.<\/li>\n<\/ol>\n<h2>Par où commencer : les lettres<\/h2>\n<p>Commence par l’alphabet. Il compte 28 lettres, et <a href=\"#/blog/alphabet-arabe\" data-art=\"alphabet-arabe\">notre article sur l’alphabet arabe<\/a> les présente une par une. L’arabe se lit en partant de la droite.<\/p>\n<p>Chaque lettre a un nom et un son. Le nom de <bdi lang=\"ar\">ب<\/bdi> est bā’, et le son qu’elle fait est b. Pour lire, c’est le son qui compte.<\/p>\n<p>Ne les apprends pas toutes d’un coup. Prends une lettre, écoute le son qu’elle fait, regarde sa forme. Quand tu la reconnais sans hésiter, passe à la suivante. Chaque jour, reviens d’abord sur celles de la veille.<\/p>\n<p>Certaines lettres ne diffèrent que par leurs points. <bdi lang=\"ar\">ب<\/bdi> (bā’) a un point dessous, <bdi lang=\"ar\">ت<\/bdi> (tā’) en a deux dessus, <bdi lang=\"ar\">ث<\/bdi> (thā’) en a trois. Les points te disent laquelle c’est. Les confondre au début est normal.<\/p>\n\u003c!--EX:letters-->\n<p>Quelques sons n’existent pas en français, comme celui de <bdi lang=\"ar\">ع<\/bdi> (ʿayn) ou de <bdi lang=\"ar\">ح<\/bdi> (ḥā’). Écoute-les souvent avant de les dire. Ton oreille les apprend d’abord, et ta voix suit.<\/p>\n<h2>Lire les mots : les lettres liées et les signes des voyelles<\/h2>\n<p>Une lettre seule ne se lit pas encore. Il lui faut une voyelle, un signe posé au-dessus ou au-dessous d’elle. La fatḥa, un trait au-dessus, donne le son a. La kasra, un trait au-dessous, donne i. La ḍamma, une boucle au-dessus, donne ou. Avec ces trois signes, tu lis tes premières syllabes : ba, bi, bou.<\/p>\n\u003c!--EX:vowels-->\n\u003c!--APPCARD-->\n<p>Viennent ensuite les mots. Dans un mot, les lettres se lient entre elles et changent un peu de forme selon leur place : au début, au milieu, à la fin. Six lettres ne se lient jamais à celle qui les suit, comme <bdi lang=\"ar\">ا<\/bdi> (alif) et <bdi lang=\"ar\">د<\/bdi> (dāl). Un mot peut donc avoir des espaces à l’intérieur.<\/p>\n<p>D’autres signes reviennent sans cesse. Le soukoūn, posé au-dessus d’une lettre, dit qu’elle n’a pas de voyelle. La chadda, qui ressemble à un w, dit que la lettre se prononce deux fois. Le tanwīn, une voyelle écrite deux fois à la fin d’un mot, ajoute le son n : ban, bin, boun.<\/p>\n<p>Commence par des mots courts, de deux ou trois lettres. Lis-les lentement, à voix haute, une syllabe après l’autre.<\/p>\n<h2>Lire la page du Coran sans phonétique<\/h2>\n<p>La phonétique, c’est l’arabe écrit en lettres latines, comme « Bismi llāhi ». Elle aide à suivre au début. Mais plusieurs sons arabes n’ont pas de lettre en français, et la phonétique ne fait que les approcher. Ce que tu veux lire, c’est le texte arabe lui-même. Laisse-la donc de côté dès que tu peux.<\/p>\n<p>La page du Coran porte les lettres et les voyelles que tu connais déjà, avec quelques signes en plus, comme celui qui allonge un son. Chaque verset se termine par un rond qui porte son numéro. Choisis un verset que tu as souvent entendu, comme le premier d’al-Fātiḥa, la sourate qui ouvre le Coran. Écoute-le mot par mot, puis lis-le seul.<\/p>\n\u003c!--VERSE-->\n<p>Tu reconnaîtras d’abord des lettres, puis des mots entiers. Le sens de ce verset : <span class=\"sens\" data-ref=\"1:1\">Au nom d’Allah, le Tout Miséricordieux, le Très Miséricordieux.<\/span><\/p>\n<h2>Combien de temps par jour ?<\/h2>\n<p>Quelques minutes chaque jour, à la même heure si tu peux. La régularité compte plus que la durée. Accroche ta séance à un moment qui existe déjà dans ta journée, comme une pause ou un trajet.<\/p>\n<p>Une séance courte peut suivre toujours le même ordre. Relis d’abord ce que tu as appris la veille. Ajoute ensuite une seule chose : une lettre, une voyelle ou un mot. Lis toujours à voix haute, même doucement. Arrête-toi pendant que c’est encore facile, et reprends le lendemain.<\/p>\n<p>Personne ne peut te dire en combien de semaines tu liras la page. Chacun avance à son pas. Le jour où tu ouvres la page et que tu la lis seul, tu sauras pourquoi tu as commencé.<\/p>\n<p>Dans Nūr, la porte Lire te fait avancer lettre par lettre, jusqu’à lire al-Fātiḥa et al-Ikhlāṣ sur la page du Coran, sans aide.<\/p>"}, "en": {"slug": "how-to-read-the-quran-adult-beginner", "title": "How to Read the Quran as an Adult Beginner", "metaTitle": "How to Read the Quran as an Adult Beginner", "metaDesc": "Even if you’ve never read a letter of Arabic, you can learn to read the Quran: letters first, then words, then the page. You can start today.", "ex": "Learn to read the Quran in four steps: the letters, the vowels, the words, then a verse on the page.", "body": "<p class=\"art-lead\">To learn to read the Quran from scratch, take it in this order: the letters, the vowels, the words, then a verse on the page. If you’ve never read a letter of Arabic, you have nothing to unlearn. Each step builds on the one before.<\/p>\n<h2>Can you learn to read the Quran on your own?<\/h2>\n<p>Yes. Here, reading means recognising the Arabic letters and saying the words out loud. You can start on your own and go at your own pace. What you need most is a clear order to follow, and a recitation to listen to so you can hear every sound. Understanding Arabic as a language is a separate skill, and you don’t need it to read.<\/p>\n<p>Having a teacher listen to you read is still a real help. People often learn tajwīd, the finer rules of recitation, later on with a teacher. But you don’t need to wait for one to take your first steps.<\/p>\n<p>If you stumble over every word, don’t worry. The Prophet ﷺ spoke of two kinds of reader. The one who reads the Quran with ease is with the noble and righteous angels. About the other, he said:<\/p>\n<blockquote class=\"pull\"><p>“The one who stumbles as they read the Quran, and finds it hard, will have two rewards.”<\/p><\/blockquote>\n<p>Muslim records this hadith (no. 798), and al-Bukhārī records one with a similar meaning (no. 4937). The very first word of the Quran to be revealed was “Read” (reported by al-Bukhārī, no. 3). The verse means: <span class=\"sens\" data-ref=\"96:1\">Read, in the name of your Lord who created.<\/span><\/p>\n<p>Here are the four steps, in order:<\/p>\n<ol>\n<li><strong>The letters<\/strong>, one at a time, each with its sound.<\/li>\n<li><strong>The vowels<\/strong>, the marks that turn a letter into a syllable.<\/li>\n<li><strong>The words<\/strong>, made of letters joined together.<\/li>\n<li><strong>A verse<\/strong>, read straight from the page of the Quran.<\/li>\n<\/ol>\n<h2>Where to start: the letters<\/h2>\n<p>Start with the alphabet. It has 28 letters, and <a href=\"#/blog/alphabet-arabe\" data-art=\"alphabet-arabe\">our article on the Arabic alphabet<\/a> goes through them one by one. Arabic is read from right to left.<\/p>\n<p>Each letter has a name and a sound. <bdi lang=\"ar\">ب<\/bdi> is called bā’, and it makes a b sound. When you read, it’s the sound that matters.<\/p>\n<p>Don’t try to learn them all at once. Take one letter, listen to its sound and look at its shape. Once you can recognise it without hesitating, move on to the next. Each day, review yesterday’s letters first.<\/p>\n<p>Some letters differ only in their dots. <bdi lang=\"ar\">ب<\/bdi> (bā’) has one dot below, <bdi lang=\"ar\">ت<\/bdi> (tā’) has two above and <bdi lang=\"ar\">ث<\/bdi> (thā’) has three. The dots tell you which letter you’re looking at. It’s normal to mix them up at first.<\/p>\n\u003c!--EX:letters-->\n<p>A few sounds don’t exist in English, such as <bdi lang=\"ar\">ع<\/bdi> (ʿayn) and <bdi lang=\"ar\">ح<\/bdi> (ḥā’). Listen to them often before you try to say them. Your ear learns them first, and your voice follows.<\/p>\n<h2>Reading words: joined letters and vowel marks<\/h2>\n<p>A letter on its own can’t be read yet. It needs a vowel: a mark written above or below it. The fatḥah, a stroke above the letter, gives an a sound. The kasrah, a stroke below, gives i. The ḍammah, a loop above, gives u. With these three marks, you can read your first syllables: ba, bi, bu.<\/p>\n\u003c!--EX:vowels-->\n\u003c!--APPCARD-->\n<p>Next come words. Within a word, the letters join together, and each one changes shape slightly depending on where it sits: at the start, in the middle or at the end. Six letters never join the letter after them, such as <bdi lang=\"ar\">ا<\/bdi> (alif) and <bdi lang=\"ar\">د<\/bdi> (dāl). That’s why a single word can have gaps in it.<\/p>\n<p>You’ll see a few other marks all the time. The sukūn, written above a letter, shows that it has no vowel. The shaddah, which looks like a w, shows that the letter is said twice. The tanwīn, a vowel written twice at the end of a word, adds an n sound: ban, bin, bun.<\/p>\n<p>Start with short words of two or three letters. Read them slowly and out loud, one syllable at a time.<\/p>\n<h2>Reading the page of the Quran without transliteration<\/h2>\n<p>Transliteration is Arabic written in the Latin alphabet, like “Bismi llāhi”. It helps you keep up at the beginning. But several Arabic sounds have no English letter, so transliteration can only get close to them. What you want to read is the Arabic text itself, so put transliteration aside as soon as you can.<\/p>\n<p>A page of the Quran uses the letters and vowels you already know, plus a few extra marks, such as the one that lengthens a sound. Each verse ends with a circle with its number inside. Pick a verse you’ve heard many times, like the first verse of al-Fātiḥah, the surah that opens the Quran. Listen to it word by word, then read it on your own.<\/p>\n\u003c!--VERSE-->\n<p>At first you’ll recognise single letters, then whole words. This verse means: <span class=\"sens\" data-ref=\"1:1\">In the name of Allah, the All-Merciful, the Ever-Merciful.<\/span><\/p>\n<h2>How long should you read each day?<\/h2>\n<p>A few minutes a day, at the same time if you can. Reading every day matters more than reading for a long time. Link your session to a moment that’s already part of your day, such as a break or a bus ride.<\/p>\n<p>A short session can follow the same pattern every time. First, reread what you learned the day before. Then add just one new thing: a letter, a vowel or a word. Always read aloud, even if quietly. Stop while it still feels easy, and pick it up again the next day.<\/p>\n<p>Nobody can tell you how many weeks it will take before you can read the page. Everyone learns at their own pace. The day you open the page and read it by yourself, you’ll know why you started.<\/p>\n<p>In Nūr, the Read door goes letter by letter, until you can read al-Fātiḥah and al-Ikhlāṣ from the page of the Quran, unaided.<\/p>"}, "img": "salam-p7", "pos": "50% 38%", "aliases": ["commencer"], "alt": {"fr": "Un homme, vu de dos sur une colline, regarde des chemins qui serpentent entre des collines vertes.", "en": "A man seen from behind on a hill looks at paths winding between green hills."}}, {"id": "memoriser-sans-oublier", "cat": "memoriser", "min": 4, "fr": {"slug": "comment-memoriser-le-coran-sans-oublier", "title": "Comment mémoriser le Coran sans l’oublier", "metaTitle": "Comment mémoriser le Coran sans l’oublier", "metaDesc": "Ce que tu mémorises s’efface si tu n’y reviens pas. Comment réviser, combien de temps compter pour le Coran entier, et ce qu’en dit le Prophète ﷺ.", "ex": "Comment réviser ce que tu as mémorisé, et combien de temps compter pour apprendre le Coran entier.", "body": "<p class=\"art-lead\">Pour garder ce que tu as mémorisé, fais-le revenir : le lendemain, puis à intervalles de plus en plus longs. Chaque jour, la révision passe avant le nouveau passage. Oublier arrive à tout le monde, et ce qui revient se remet en place.<\/p><h2>Pourquoi on oublie ce qu’on a mémorisé<\/h2><p>La mémoire garde ce qui sert. Un passage récité une fois, puis laissé de côté, s’efface peu à peu. Un passage qui revient souvent finit par tenir seul. Tout le monde passe par là, même après des années de mémorisation.<\/p><p>Le Prophète ﷺ l’a dit avec une image de son temps. Celui qui sait le Coran par cœur ressemble au propriétaire de chameaux attachés : s’il veille sur eux, il les garde, et s’il les lâche, ils s’en vont (rapporté par al-Boukhari, n° 5031, et Mouslim, n° 789). L’image décrit simplement comment ça marche : ce qu’on surveille reste.<\/p><p>Tu as appris des sourates il y a longtemps et il en reste des morceaux ? En général, ce que tu as su une fois se réapprend plus vite que la première fois.<\/p><h2>Revenir à intervalles de plus en plus longs<\/h2><p>L’idée est simple : revenir à un passage avant qu’il ne s’efface, puis attendre un peu plus la fois suivante. Par exemple :<\/p><ol><li>Le jour même, récite-le une dernière fois avant de finir.<\/li><li>Le lendemain.<\/li><li>Trois jours plus tard.<\/li><li>Une semaine plus tard.<\/li><li>Puis deux semaines, puis un mois.<\/li><\/ol><p>À chaque retour, récite de mémoire avant d’ouvrir le texte, puis vérifie. Si tout est là, le prochain retour peut attendre plus longtemps. Si un mot a glissé, reviens plus tôt. Chercher le mot dans ta mémoire, même avec peine, le fixe mieux que le relire.<\/p><p>Méfie-toi d’une impression. Un passage que tu reconnais à l’écoute te semble su. Le test, c’est de le réciter sans rien entendre ni voir.<\/p><h2>Concilier la nouvelle partie et la révision<\/h2><p>Une règle simple : la révision d’abord, le nouveau ensuite. Dans une séance, l’ordre est le suivant :<\/p><ol><li><strong>Révise l’ancien<\/strong> : les passages dont le jour de retour est arrivé.<\/li><li><strong>Récite le passage d’hier<\/strong>, relié à celui d’avant.<\/li><li><strong>Apprends le passage du jour.<\/strong><\/li><\/ol><p>Plus tu sais de sourates, plus la révision prend de place. C’est un bon signe : tu as plus à garder. Si elle devient trop lourde, ralentis le nouveau quelques jours. Garder ce que tu sais compte autant qu’avancer.<\/p><p>Note les passages qui glissent souvent et donne-leur des retours en plus. Ce sont souvent les jointures entre deux passages, et les versets qui se ressemblent d’une sourate à l’autre.<\/p><p>Pour apprendre le passage du jour, la méthode est dans <a href=\"#/blog/apprendre-sourate\" data-art=\"apprendre-sourate\">Comment apprendre une sourate rapidement et la garder<\/a>.<\/p><blockquote class=\"pull\"><p>La révision d’abord, le nouveau ensuite.<\/p><\/blockquote><h2>Combien de temps pour apprendre le Coran par cœur ?<\/h2><p>Cela dépend de ton rythme, et le calcul est simple. Le Mouṣḥaf de Médine, une édition imprimée du Coran, compte 604 pages. Le Coran compte 114 sourates et 6 236 versets.<\/p><ul><li><strong>Une page par jour<\/strong> : 604 jours, environ un an et huit mois.<\/li><li><strong>Une demi-page par jour<\/strong> : environ trois ans et quatre mois.<\/li><li><strong>Un quart de page par jour<\/strong> : environ six ans et sept mois.<\/li><\/ul><p>Ces chiffres comptent seulement les pages nouvelles. Les jours de révision seule, les jours chargés et les pauses s’y ajoutent. Ce sont des calculs. Ton vrai rythme dépend de ta vie, et un rythme lent tenu chaque jour finit par couvrir le Coran entier.<\/p><p>Tu peux aussi viser une partie avant le tout. Djouzʾ ʿAmma (Juz Amma), la dernière des 30 parties du Coran, rassemble 37 sourates, souvent courtes. C’est par elle que Nūr commence, après al-Fātiḥa.<\/p><h2>Mémoriser avec peu de temps chaque jour<\/h2><p>Quelques minutes chaque jour valent mieux qu’une longue séance par semaine. Attache ta séance à un moment fixe : après le café du matin, dans le bus, avant de dormir.<\/p><p>Écoute le passage du jour pendant un trajet. Récite-le dans ta tête en marchant. Les jours chargés, fais seulement la révision : tu gardes ce que tu as, et le nouveau attendra demain.<\/p><p>Un passage court suffit. Trois versets bien gardés comptent plus que dix à moitié sus.<\/p><p>Et le Coran est fait pour être retenu. Dans la sourate al-Qamar, Allah dit : <bdi lang=\"ar\">وَلَقَدۡ يَسَّرۡنَا ٱلۡقُرۡءَانَ لِلذِّكۡرِ فَهَلۡ مِن مُّدَّكِرࣲ‏<\/bdi> (54:17). Le sens : « <span class=\"sens\" data-ref=\"54:17\">Nous avons rendu le Coran facile pour qu’on s’en souvienne. Y a-t-il quelqu’un pour s’en souvenir ?<\/span> »<\/p><h2>Ce que dit le Prophète ﷺ de la révision<\/h2><p>Le Prophète ﷺ a demandé de revenir régulièrement au Coran. Il a juré que le Coran s’échappe de la mémoire plus vite que des chameaux qui se libèrent de leurs entraves. Cette parole est rapportée par al-Boukhari, n° 5033, et par Mouslim, n° 791.<\/p><p>Le mot qu’il emploie, taʿāhadoū, veut dire revenir à quelque chose avec régularité pour en prendre soin. C’est un conseil pratique. Il dit comment le Coran se garde : en y revenant, un peu, souvent.<\/p><p>Dans Nūr, la partie Mémoriser fait revenir ce que tu sais le jour venu, pour que tu le gardes.<\/p>"}, "en": {"slug": "how-to-memorize-the-quran-without-forgetting", "title": "How to Memorise the Quran Without Forgetting It", "metaTitle": "How to Memorize the Quran Without Forgetting It", "metaDesc": "What you memorise fades if you don’t return to it. How to revise, how long the whole Quran takes, and what the Prophet ﷺ said about it.", "ex": "How to revise what you’ve memorised, and how long it takes to learn the whole Quran by heart.", "body": "<p class=\"art-lead\">To hold on to what you’ve memorised, revise it: the next day, then at longer and longer intervals. Each day, revise before you learn anything new. Everyone forgets, and what you revise falls back into place.<\/p><h2>Why we forget what we’ve memorised<\/h2><p>Memory holds on to what gets used. A passage you recite once and then set aside slowly fades. A passage you come back to often eventually stays with you on its own. This happens to everyone, even after years of memorising.<\/p><p>The Prophet ﷺ described this with an image from his own time. Someone who knows the Quran by heart is like the owner of hobbled camels: if he keeps watch over them, he holds on to them, and if he lets them loose, they wander off (reported by al-Bukhārī, no. 5031, and Muslim, no. 789). The image simply shows how it works: what you look after stays with you.<\/p><p>Did you learn some surahs years ago and now only remember parts of them? As a rule, relearning something you once knew is faster than learning it the first time.<\/p><h2>Revise at longer and longer intervals<\/h2><p>The idea is simple: return to a passage before it fades, then leave a slightly longer gap before the next time. For example:<\/p><ol><li>On the day you learn it, recite it one last time before you finish.<\/li><li>The next day.<\/li><li>Three days later.<\/li><li>A week later.<\/li><li>Then after two weeks, then after a month.<\/li><\/ol><p>Each time, recite from memory before you open the text, then check. If it’s all there, you can wait longer before the next round. If a word has slipped, come back sooner. Digging a word out of your memory, even when it’s hard, makes it stick better than rereading it.<\/p><p>One feeling can mislead you. When you recognise a passage as you hear it, it feels as if you know it. The real test is reciting it with no audio and no text.<\/p><h2>Balancing new memorisation and revision<\/h2><p>One simple rule: revision first, new material second. In each session, work in this order:<\/p><ol><li><strong>Revise older passages<\/strong>: the ones due for revision today.<\/li><li><strong>Recite yesterday’s passage<\/strong>, linked to the one before it.<\/li><li><strong>Learn today’s passage.<\/strong><\/li><\/ol><p>The more surahs you know, the more time revision takes. That’s a good sign: you have more to look after. If it gets too much, slow down on new passages for a few days. Holding on to what you know matters as much as learning more.<\/p><p>Make a note of the passages that often slip, and give them extra revision. Often these are the joins between two passages, and verses that look alike across different surahs.<\/p><p>To learn today’s passage, follow the method in <a href=\"#/blog/apprendre-sourate\" data-art=\"apprendre-sourate\">How to Memorise a Surah Fast and Keep It<\/a>.<\/p><blockquote class=\"pull\"><p>Revision first, new material second.<\/p><\/blockquote><h2>How long does it take to memorise the whole Quran?<\/h2><p>It depends on your pace, and the maths is simple. The Medina muṣḥaf, a printed edition of the Quran, has 604 pages. The Quran has 114 surahs and 6,236 verses.<\/p><ul><li><strong>One page a day<\/strong>: 604 days, about a year and eight months.<\/li><li><strong>Half a page a day<\/strong>: about three years and four months.<\/li><li><strong>A quarter of a page a day<\/strong>: about six years and seven months.<\/li><\/ul><p>These figures only count new pages. Revision-only days, busy days and breaks add to the total. They’re just calculations. Your real pace depends on your life, and a slow pace kept up every day eventually covers the whole Quran.<\/p><p>You can also aim to learn one part before the whole. Juzʾ ʿAmma (Juz Amma), the last of the Quran’s 30 parts, contains 37 surahs, many of them short. That’s where Nūr starts, after al-Fātiḥah.<\/p><h2>Memorising with only a little time each day<\/h2><p>A few minutes a day go further than one long session a week. Tie your session to a set time of day: after your morning coffee, on the bus, before you go to sleep.<\/p><p>Listen to today’s passage while you’re travelling. Recite it in your head as you walk. On busy days, just revise: you hold on to what you have, and the new passage can wait until tomorrow.<\/p><p>A short passage is enough. Three verses you know well are worth more than ten you half know.<\/p><p>And the Quran is meant to be remembered. In Surah al-Qamar, Allah says: <bdi lang=\"ar\">وَلَقَدۡ يَسَّرۡنَا ٱلۡقُرۡءَانَ لِلذِّكۡرِ فَهَلۡ مِن مُّدَّكِرࣲ‏<\/bdi> (54:17). It means: “<span class=\"sens\" data-ref=\"54:17\">We have made the Quran easy to remember. Is there anyone who will remember?<\/span>”<\/p><h2>What the Prophet ﷺ said about revision<\/h2><p>The Prophet ﷺ told people to return to the Quran regularly. He swore that it slips from memory faster than camels break free of their hobbles. Al-Bukhārī (no. 5033) and Muslim (no. 791) both report it.<\/p><p>The word he used, taʿāhadū, means coming back to something regularly to look after it. It’s practical advice. It tells you how to hold on to the Quran: come back to it a little, and often.<\/p><p>In Nūr, the Memorise section brings back what you’ve memorised at the right time, so it stays with you.<\/p>"}, "img": "nas-p6", "pos": "50% 46%", "alt": {"fr": "Une femme au foulard jaune, calme, dans une pièce le soir.", "en": "A calm woman in a yellow headscarf, in a room in the evening."}}, {"id": "sourate-al-fil", "cat": "histoires", "min": 6, "fr": {"slug": "histoire-sourate-al-fil", "title": "Histoire de la sourate Al Fil : ce que dit le Coran", "metaTitle": "Histoire de la sourate Al Fil : ce que dit le Coran", "metaDesc": "Une armée marche sur La Mecque avec un éléphant, et Allah la retient. Ce que disent les cinq versets de la sourate Al Fil, et ce qu’ils ne disent pas.", "ex": "Cinq versets, un éléphant retenu loin de La Mecque, et ce que le Prophète ﷺ en a dit à al-Ḥudaybiya.", "body": "<p class=\"art-lead\">La sourate al-Fīl, « l’Éléphant », tient en cinq versets. Elle rappelle comment Allah a retenu des hommes venus contre La Mecque avec un éléphant. Voici ce qu’elle dit, ce que le Prophète Muhammad ﷺ en a dit lui-même, et ce qu’elle ne dit pas.<\/p>\n<h2>Que raconte la sourate Al Fil ?<\/h2>\n<p>Une sourate est un chapitre du Coran. Al-Fīl est la 105e sourate, l’une des plus courtes. Elle fait partie de <a href=\"#/blog/juz-amma\" data-art=\"juz-amma\">Juz Amma<\/a>, la dernière des trente parties du Coran.<\/p>\n<p>Elle parle des « gens de l’éléphant ». Ce sont des hommes venus vers La Mecque, une ville d’Arabie, avec un éléphant. Au centre de la ville se trouve la Kaaba, la Maison d’Allah, un bâtiment de pierre. Le Coran ne dit pas qui étaient ces hommes. Les savants qui ont expliqué le Coran disent qu’ils venaient détruire la Kaaba.<\/p>\n<p>Allah ne les a pas laissés faire. Il a envoyé contre eux des oiseaux, nuée après nuée, qui leur lançaient des pierres. Leur plan n’a abouti à rien. La Kaaba est restée intacte.<\/p>\n<p>Le Prophète Muhammad ﷺ l’a rappelé lui-même, des années plus tard, le jour où il est entré dans La Mecque. Après avoir loué Allah, il a dit devant les gens : « Allah a retenu l’éléphant loin de La Mecque. » Cette parole est rapportée par al-Bukhārī (n° 2434) et par Muslim (n° 1355), deux recueils de hadiths, les paroles et les actes du Prophète ﷺ, que les savants tiennent pour authentiques.<\/p>\n<p>La sourate commence par une question adressée au Prophète ﷺ : n’as-tu pas vu ce que ton Seigneur a fait ? Pour le commentateur as-Saʿdī, cette histoire montre la puissance d’Allah, et Sa miséricorde envers Ses serviteurs.<\/p>\n<h2>Les cinq versets, en français<\/h2>\n<p>Voici chaque verset en arabe, suivi de son sens en mots simples. Ce sens aide à suivre le texte. Il ne remplace pas une traduction complète.<\/p>\n<p class=\"ar-verse\" lang=\"ar\" dir=\"rtl\">أَلَمۡ تَرَ كَيۡفَ فَعَلَ رَبُّكَ بِأَصۡحَٰبِ ٱلۡفِيلِ<\/p>\n<p><strong>1.<\/strong> <span class=\"sens\" data-ref=\"105:1\">N’as-tu pas vu ce que ton Seigneur a fait des gens de l’éléphant ?<\/span><\/p>\n<p class=\"ar-verse\" lang=\"ar\" dir=\"rtl\">أَلَمۡ يَجۡعَلۡ كَيۡدَهُمۡ فِي تَضۡلِيلࣲ‏<\/p>\n<p><strong>2.<\/strong> <span class=\"sens\" data-ref=\"105:2\">N’a-t-Il pas réduit leur ruse à rien ?<\/span><\/p>\n<p class=\"ar-verse\" lang=\"ar\" dir=\"rtl\">وَأَرۡسَلَ عَلَيۡهِمۡ طَيۡرًا أَبَابِيلَ<\/p>\n<p><strong>3.<\/strong> <span class=\"sens\" data-ref=\"105:3\">Et Il a envoyé contre eux des nuées d’oiseaux<\/span><\/p>\n<p class=\"ar-verse\" lang=\"ar\" dir=\"rtl\">تَرۡمِيهِم بِحِجَارَةࣲ مِّن سِجِّيلࣲ‏<\/p>\n<p><strong>4.<\/strong> <span class=\"sens\" data-ref=\"105:4\">Qui leur lançaient des pierres d’argile cuite<\/span><\/p>\n<p class=\"ar-verse\" lang=\"ar\" dir=\"rtl\">فَجَعَلَهُمۡ كَعَصۡفࣲ مَّأۡكُولِۭ<\/p>\n<p><strong>5.<\/strong> <span class=\"sens\" data-ref=\"105:5\">Et Il les a laissés comme de la paille mâchée<\/span><\/p>\n<p>Trois mots méritent une explication. Leur « ruse », c’est le plan des gens de l’éléphant contre la Kaaba. Le mot <bdi lang=\"ar\">أَبَابِيلَ<\/bdi>, abābīl, désigne des groupes d’oiseaux qui arrivent les uns après les autres, selon Ibn ʿAbbās. La « paille mâchée » est une image : de leur force, il ne restait rien.<\/p>\n<p>Ces versets sont courts. Pour les apprendre par cœur, la méthode est détaillée dans <a href=\"#/blog/apprendre-sourate\" data-art=\"apprendre-sourate\">Comment apprendre une sourate rapidement et la garder<\/a>.<\/p>\n<h2>Pourquoi on parle de l’année de l’éléphant<\/h2>\n<p>Cet événement a tant marqué La Mecque que l’année où il a eu lieu est restée connue sous le nom d’« année de l’éléphant ».<\/p>\n<p>C’est aussi l’année de naissance du Prophète Muhammad ﷺ. Ibn ʿAbbās, un compagnon du Prophète ﷺ, c’est-à-dire quelqu’un qui l’a connu et suivi, l’a dit en une phrase : « Le Prophète ﷺ est né l’année de l’éléphant. » Al-Ḥākim rapporte ce récit dans son recueil al-Mustadrak (n° 4225). Les éditeurs de ce livre jugent sa chaîne de transmission « bonne » (ḥasan). Une chaîne de transmission, c’est la suite des personnes qui ont fait passer une parole de l’une à l’autre.<\/p>\n<p>Les textes solides ne disent pas si la naissance a eu lieu avant ou après l’arrivée de l’éléphant. Ils disent seulement que c’était la même année.<\/p>\n<p>Le Prophète ﷺ n’a donc pas vu l’éléphant de ses yeux. Quand la sourate lui demande « n’as-tu pas vu », le commentateur aṭ-Ṭabarī parle d’un regard du cœur. Le sens devient : n’as-tu pas compris ce que ton Seigneur a fait ?<\/p>\n<h2>« Celui qui a retenu l’éléphant » : la sourate dans la vie du Prophète ﷺ<\/h2>\n<p>Le Prophète ﷺ a aussi parlé de l’éléphant dans une autre histoire, que raconte le recueil d’al-Bukhārī (n° 2731 et 4178). Elle se passe quelques années avant son entrée dans La Mecque.<\/p>\n<p>Plus de mille compagnons sont partis avec lui vers La Mecque. Ils voulaient faire la ʿumra, une visite de la Kaaba, en paix. Le Prophète ﷺ l’a dit clairement : ils n’étaient pas venus pour combattre qui que ce soit. Mais les chefs de La Mecque, encore opposés à l’islam, voulaient les en empêcher, quitte à les combattre.<\/p>\n<p>Sur un col de montagne, près de la ville, la chamelle du Prophète ﷺ, al-Qaṣwāʾ, s’est agenouillée. Elle n’a plus voulu se relever. Les gens ont dit : « Elle s’entête ! » Le Prophète ﷺ a répondu : « Elle ne s’entête pas, ce n’est pas dans sa nature. Mais Celui qui a retenu l’éléphant l’a retenue. »<\/p>\n<blockquote class=\"pull\"><p>« Celui qui a retenu l’éléphant l’a retenue. »<\/p><\/blockquote>\n<p>Ibn Ḥajar, un savant qui a commenté le recueil d’al-Bukhārī, l’explique ainsi. Allah retenait les musulmans loin de La Mecque, comme Il avait retenu l’éléphant. S’ils étaient entrés de force, un combat aurait éclaté dans la ville sacrée. Dans les deux histoires, Allah a protégé La Mecque.<\/p>\n<p>Le Prophète ﷺ a alors juré d’accepter toute proposition des chefs de La Mecque qui respecterait les choses sacrées d’Allah. Puis il a encouragé sa chamelle, et elle s’est relevée d’un bond. Les musulmans se sont arrêtés à al-Ḥudaybiya, un lieu proche de La Mecque. Un accord de paix a été écrit avec les chefs de la ville. Il permettait aux musulmans de revenir visiter la Kaaba l’année suivante.<\/p>\n<p>Un autre savant, al-Khaṭṭābī, résume le sens des paroles du Prophète ﷺ. Respecter les choses sacrées d’Allah, ici, c’était renoncer à se battre et choisir la paix. Ibn Ḥajar range d’ailleurs ce hadith sous la sourate al-Fīl.<\/p>\n<p>Le Prophète ﷺ a choisi la paix plutôt que le combat. Et cette paix a ouvert aux musulmans la route de la Kaaba.<\/p>\n<h2>Ce que la sourate ne dit pas<\/h2>\n<p>La sourate ne nomme ni les gens de l’éléphant ni leur chef. Elle ne décrit ni les oiseaux ni les pierres, et elle ne donne aucune date. Beaucoup de pages racontent une version longue, avec le nom d’un roi, ses raisons et le détail de sa marche. Cette version vient surtout d’Ibn Isḥāq, un historien du VIIIe siècle, qui ne dit pas de qui il la tient. Les descriptions des oiseaux viennent d’hommes nés bien après l’événement, qui ne nomment aucun témoin. D’autres récits existent sur l’année de l’éléphant, mais des spécialistes du hadith jugent leur chaîne faible. Cet article les laisse de côté. Il s’en tient aux cinq versets et aux paroles du Prophète ﷺ jugées authentiques.<\/p>\n<p>Dans l’appli Nūr, l’histoire de la chamelle qui rappelle l’éléphant s’écoute dans les Histoires, sous le titre « Retenue, comme l’éléphant ».<\/p>"}, "en": {"slug": "story-of-surah-al-fil", "title": "Story of Surah Al Fil and the Year of the Elephant", "metaTitle": "Story of Surah Al Fil and the Year of the Elephant", "metaDesc": "An army marched on Makkah with an elephant, and Allah held it back. Learn what the five verses of Surah Al Fil say and what they leave out.", "ex": "Five verses about an elephant held back from Makkah, and what the Prophet ﷺ said about it at al-Ḥudaybiyah.", "body": "<p class=\"art-lead\">Surah Al-Fīl, “The Elephant”, is only five verses long. It tells how Allah held back men who moved against Makkah with an elephant. This article covers what the surah says, what the Prophet Muhammad ﷺ himself said about it, and what it leaves out.<\/p>\n<h2>What is Surah Al Fil about?<\/h2>\n<p>A surah is a chapter of the Quran. Al-Fīl is surah 105, one of the shortest. It’s part of <a href=\"#/blog/juz-amma\" data-art=\"juz-amma\">Juz Amma<\/a>, the last of the Quran’s thirty parts.<\/p>\n<p>The surah is about “the people of the elephant”. These were men who headed for Makkah, a city in Arabia, bringing an elephant with them. In the middle of the city stands the Kaʿbah, a stone building known as the House of Allah. The Quran doesn’t say who these men were. Scholars who wrote commentaries on the Quran say they had come to destroy the Kaʿbah.<\/p>\n<p>Allah didn’t let them do it. He sent flock after flock of birds against them, pelting them with stones. Their plan came to nothing, and the Kaʿbah stood unharmed.<\/p>\n<p>Years later, on the day he entered Makkah, the Prophet Muhammad ﷺ spoke of it himself. He praised Allah, then told the people: “Allah held back the elephant from Makkah.” Al-Bukhārī (no. 2434) and Muslim (no. 1355) both record this saying. Each compiled a collection of hadiths, the sayings and acts of the Prophet ﷺ, and scholars hold these collections to be authentic.<\/p>\n<p>The surah opens with a question to the Prophet ﷺ: have you not seen what your Lord did? According to the commentator as-Saʿdī, the story shows Allah’s power and His mercy towards His servants.<\/p>\n<h2>The five verses in English<\/h2>\n<p>Below, each verse is given in Arabic, followed by its meaning in plain English. The meaning helps you follow the text, but it’s no substitute for a full translation.<\/p>\n<p class=\"ar-verse\" lang=\"ar\" dir=\"rtl\">أَلَمۡ تَرَ كَيۡفَ فَعَلَ رَبُّكَ بِأَصۡحَٰبِ ٱلۡفِيلِ<\/p>\n<p><strong>1.<\/strong> <span class=\"sens\" data-ref=\"105:1\">Have you not seen what your Lord did with the people of the elephant?<\/span><\/p>\n<p class=\"ar-verse\" lang=\"ar\" dir=\"rtl\">أَلَمۡ يَجۡعَلۡ كَيۡدَهُمۡ فِي تَضۡلِيلࣲ‏<\/p>\n<p><strong>2.<\/strong> <span class=\"sens\" data-ref=\"105:2\">Did He not turn their scheming into nothing?<\/span><\/p>\n<p class=\"ar-verse\" lang=\"ar\" dir=\"rtl\">وَأَرۡسَلَ عَلَيۡهِمۡ طَيۡرًا أَبَابِيلَ<\/p>\n<p><strong>3.<\/strong> <span class=\"sens\" data-ref=\"105:3\">And He sent flocks of birds against them<\/span><\/p>\n<p class=\"ar-verse\" lang=\"ar\" dir=\"rtl\">تَرۡمِيهِم بِحِجَارَةࣲ مِّن سِجِّيلࣲ‏<\/p>\n<p><strong>4.<\/strong> <span class=\"sens\" data-ref=\"105:4\">Pelting them with stones of baked clay<\/span><\/p>\n<p class=\"ar-verse\" lang=\"ar\" dir=\"rtl\">فَجَعَلَهُمۡ كَعَصۡفࣲ مَّأۡكُولِۭ<\/p>\n<p><strong>5.<\/strong> <span class=\"sens\" data-ref=\"105:5\">And left them like straw that has been chewed up<\/span><\/p>\n<p>Three words are worth explaining. Their “scheming” is the plan the people of the elephant made against the Kaʿbah. The word <bdi lang=\"ar\">أَبَابِيلَ<\/bdi>, abābīl, means groups of birds arriving one after another, as Ibn ʿAbbās explained. The chewed-up straw is an image: nothing was left of their strength.<\/p>\n<p>These verses are short. If you’d like to learn them by heart, you’ll find the method in <a href=\"#/blog/apprendre-sourate\" data-art=\"apprendre-sourate\">How to memorise a surah fast and keep it<\/a>.<\/p>\n<h2>Why it is called the Year of the Elephant<\/h2>\n<p>The event left such a mark on Makkah that the year it happened became known as “the Year of the Elephant”.<\/p>\n<p>It’s also the year the Prophet Muhammad ﷺ was born. Ibn ʿAbbās, a Companion of the Prophet ﷺ, put it in a single sentence: “The Prophet ﷺ was born in the Year of the Elephant.” A Companion is someone who knew him and followed him. Al-Ḥākim records this report in his collection al-Mustadrak (no. 4225), and the book’s editors grade its chain of narration “good” (ḥasan). A chain of narration is the line of people who passed a saying on, one after another.<\/p>\n<p>The reliable reports don’t say whether he was born before or after the elephant came. They only say it was the same year.<\/p>\n<p>This means the Prophet ﷺ didn’t see the elephant with his own eyes. When the surah asks him “have you not seen”, the commentator aṭ-Ṭabarī takes it to mean seeing with the heart. In other words: have you not understood what your Lord did?<\/p>\n<h2>“The One who held back the elephant”: the surah in the life of the Prophet ﷺ<\/h2>\n<p>The Prophet ﷺ mentioned the elephant in another story too, which al-Bukhārī records in his collection (nos. 2731 and 4178). It took place a few years before he entered Makkah.<\/p>\n<p>More than a thousand Companions set out with him for Makkah. They wanted to perform ʿumrah, a visit to the Kaʿbah, and they meant to do it in peace. The Prophet ﷺ made it clear that they hadn’t come to fight anyone. But the leaders of Makkah, who still opposed Islam, meant to stop them, even if it came to a fight.<\/p>\n<p>At a mountain pass near the city, the Prophet’s ﷺ camel, al-Qaṣwāʾ, knelt down and wouldn’t get up again. People said, “She is being stubborn.” The Prophet ﷺ replied: “She is not stubborn, that is not her nature. But the One who held back the elephant has held her back.”<\/p>\n<blockquote class=\"pull\"><p>“The One who held back the elephant has held her back.”<\/p><\/blockquote>\n<p>Ibn Ḥajar, a scholar who wrote a commentary on al-Bukhārī’s collection, explains the link. Allah was holding the Muslims back from Makkah, just as He had held back the elephant. If they had forced their way in, fighting would have broken out in the sacred city. In both stories, Allah protected Makkah.<\/p>\n<p>The Prophet ﷺ then swore that he would accept any proposal from the leaders of Makkah that honoured the sacred things of Allah. He urged his camel on, and she leapt to her feet. The Muslims made camp at al-Ḥudaybiyah, a place near Makkah, and a peace treaty was drawn up with the city’s leaders. Under it, the Muslims could come back and visit the Kaʿbah the following year.<\/p>\n<p>Another scholar, al-Khaṭṭābī, explains what the Prophet ﷺ meant. In this case, honouring the sacred things of Allah meant giving up the fight and choosing peace. Ibn Ḥajar also lists this hadith under Surah Al-Fīl.<\/p>\n<p>The Prophet ﷺ chose peace over a fight. That peace opened the way to the Kaʿbah for the Muslims.<\/p>\n<h2>What the surah does not say<\/h2>\n<p>The surah doesn’t name the people of the elephant or their leader. It doesn’t describe the birds or the stones, and it gives no date. Many retellings give a much longer version, with a king’s name, his reasons and the details of his march. That version comes mostly from Ibn Isḥāq, an eighth-century historian who doesn’t say where he heard it. The descriptions of the birds come from men born long after the event, and they name no witness. There are other reports about the Year of the Elephant, but hadith specialists grade their chains as weak. This article leaves them out. It sticks to the five verses and to the sayings of the Prophet ﷺ that are held to be authentic.<\/p>\n<p>In the Nūr app, you’ll find the story of the kneeling camel in the Stories, under the title “Held back, like the elephant”.<\/p>"}, "typo": "سُوْرَةُ الْفِيْلِ", "gold": true}, {"id": "prophete-youssouf", "cat": "histoires", "min": 6, "fr": {"slug": "histoire-prophete-youssouf", "title": "Histoire du prophète Youssouf, d’après le Coran", "metaTitle": "Histoire du prophète Youssouf, d’après le Coran", "metaDesc": "Le rêve, le puits, la prison, puis l’Égypte : l’histoire du prophète Youssouf telle que le Coran la raconte, dans la sourate qui porte son nom.", "ex": "Le rêve, le puits, la prison, puis le pardon : l’histoire de Youssouf telle que la raconte sa sourate.", "body": "<p class=\"art-lead\">La sourate Youssouf, le douzième chapitre du Coran, raconte une seule histoire en 111 versets. C’est celle du prophète Youssouf, Yūsuf en arabe, que la Bible appelle Joseph. Juste avant de la raconter, le Coran dit au Prophète Muhammad ﷺ : « <span class=\"sens\" data-ref=\"12:3\">Nous te racontons le plus beau des récits.<\/span> »<\/p>\n<h2>Le rêve des onze étoiles<\/h2>\n<p>Youssouf est un jeune garçon. Son père, Yacoub, que la Bible appelle Jacob, est lui aussi un prophète. Youssouf lui raconte un rêve.<\/p>\n<p class=\"ar-verse\" lang=\"ar\" dir=\"rtl\">إِذۡ قَالَ يُوسُفُ لِأَبِيهِ يَٰٓأَبَتِ إِنِّي رَأَيۡتُ أَحَدَ عَشَرَ كَوۡكَبࣰا وَٱلشَّمۡسَ وَٱلۡقَمَرَ رَأَيۡتُهُمۡ لِي سَٰجِدِينَ<\/p>\n<p>« <span class=\"sens\" data-ref=\"12:4\">Père, j’ai vu onze étoiles, le soleil et la lune s’incliner jusqu’au sol devant moi.<\/span> »<\/p>\n<p>Yacoub lui répond : « <span class=\"sens\" data-ref=\"12:5\">Ne raconte pas ton rêve à tes frères, ils pourraient comploter contre toi.<\/span> » Il ajoute qu’Allah va le choisir et lui apprendre à expliquer les rêves (12:6).<\/p>\n<p>Le Prophète Muhammad ﷺ a dit de cette famille : « Le noble, fils du noble, fils du noble, fils du noble : Youssouf, fils de Yacoub, fils d’Ishaq, fils d’Ibrahim » (al-Bukhārī, n° 3390). Ishaq est Isaac, et Ibrahim est Abraham. Le recueil d’al-Bukhārī réunit des hadiths, les paroles du Prophète ﷺ, que les savants tiennent pour authentiques.<\/p>\n<h2>Le puits et la chemise<\/h2>\n<p>Youssouf a d’autres frères, et ils sont jaloux : « <span class=\"sens\" data-ref=\"12:8\">Youssouf et son frère sont plus aimés de notre père que nous.<\/span> » Ce frère est un autre fils de Yacoub, que la sourate ne nomme pas. Certains veulent tuer Youssouf. L’un d’eux propose plutôt un puits, où des voyageurs le trouveront (12:10).<\/p>\n<p>Les frères obtiennent de Yacoub que Youssouf vienne courir et jouer avec eux, malgré sa peur d’un loup (12:11-13). Ils le descendent au fond d’un puits. Là, Allah fait savoir à Youssouf : « <span class=\"sens\" data-ref=\"12:15\">Un jour, tu leur rappelleras ce qu’ils ont fait, et ils ne te reconnaîtront pas.<\/span> »<\/p>\n<p>Le soir, les frères rentrent en pleurant, avec sa chemise tachée d’un faux sang : un loup l’aurait dévoré. Yacoub ne les croit pas : « <span class=\"sens\" data-ref=\"12:18\">Non, vous vous êtes laissé tenter par une mauvaise action. Il me reste une belle patience, et c’est Allah que j’appelle à l’aide.<\/span> » Une belle patience, expliquent les commentateurs, reste calme et ne se plaint pas aux gens.<\/p>\n<p>Des voyageurs passent près du puits. L’un d’eux descend son seau et s’écrie : « <span class=\"sens\" data-ref=\"12:19\">Bonne nouvelle ! Voici un garçon !<\/span> » Ils emmènent Youssouf et le vendent pour quelques pièces (12:20).<\/p>\n<h2>La maison du ʿAzīz, puis la prison<\/h2>\n<p>En Égypte, un haut dignitaire achète Youssouf. La sourate l’appelle le ʿAzīz, « le puissant ». Youssouf grandit dans sa maison, et Allah lui donne sagesse et savoir (12:21-22).<\/p>\n<p>La femme du ʿAzīz veut le séduire. Elle ferme les portes, mais Youssouf refuse : « <span class=\"sens\" data-ref=\"12:23\">Qu’Allah me protège !<\/span> » Il court vers la porte. Elle le retient, et sa chemise se déchire dans le dos. Devant son mari, elle accuse Youssouf. Un homme de sa famille à elle tranche : une chemise déchirée dans le dos prouve que Youssouf dit vrai. Le mari donne raison à Youssouf (12:25-29).<\/p>\n<p>Les femmes de la ville en parlent. La femme du ʿAzīz les invite et fait entrer Youssouf. En le voyant, elles se coupent les mains avec leurs couteaux : « <span class=\"sens\" data-ref=\"12:31\">Ce n’est pas un être humain, c’est un ange noble !<\/span> »<\/p>\n<p>La femme du ʿAzīz le menace de prison. Youssouf dit à Allah : « <span class=\"sens\" data-ref=\"12:33\">Seigneur, la prison m’est plus chère que ce qu’elles me demandent.<\/span> » Il est emprisonné, alors que son innocence est connue (12:32-35).<\/p>\n<p>En prison, deux jeunes hommes lui racontent leurs rêves. Il leur parle d’abord d’Allah, le seul à adorer, puis les explique (12:36-41). Il demande à celui qui va être libéré de parler de lui au roi. Mais le Diable le lui fait oublier, et Youssouf reste en prison plusieurs années (12:42).<\/p>\n<h2>Le rêve du roi et les années de famine<\/h2>\n<p>Le roi d’Égypte rêve de sept vaches grasses mangées par sept vaches maigres, et de sept épis verts près de sept épis secs (12:43). Personne ne sait l’expliquer. L’homme sorti de prison se souvient alors de Youssouf (12:45).<\/p>\n<p>Youssouf l’explique. Sept années de bonnes récoltes vont venir : il faudra garder le grain dans ses épis. Suivront sept années dures, où l’on vivra de ces réserves. Puis une année de pluie apportera le soulagement (12:47-49).<\/p>\n<p>Le roi le fait appeler, mais Youssouf veut d’abord que son innocence soit établie (12:50). Le Prophète ﷺ a salué cette patience : « Si j’étais resté en prison aussi longtemps que Youssouf, j’aurais répondu à celui qui m’appelait » (al-Bukhārī, n° 3372, et Muslim, n° 151).<\/p>\n<p>La femme du ʿAzīz avoue : « <span class=\"sens\" data-ref=\"12:51\">C’est moi qui ai voulu le séduire, et lui dit vrai.<\/span> » Le roi en fait son proche conseiller, puis lui confie, à sa demande, les réserves du pays (12:54-56).<\/p>\n<h2>Ses frères reviennent : « Pas de reproche contre vous aujourd’hui »<\/h2>\n<p>Pendant les années dures, les fils de Yacoub viennent en Égypte acheter du grain. Youssouf les reconnaît, mais eux ne le reconnaissent pas (12:58). Il leur demande de revenir avec leur frère resté chez leur père (12:59).<\/p>\n<p>Yacoub hésite, car il a déjà perdu Youssouf, puis il accepte (12:64-66). En Égypte, Youssouf dit en secret à ce frère : « <span class=\"sens\" data-ref=\"12:69\">Je suis ton frère. Ne sois pas triste.<\/span> » Puis il fait cacher la coupe du roi dans son sac : selon la règle que les frères ont eux-mêmes donnée, celui qui l’a doit rester. Youssouf garde ainsi son frère (12:70-76).<\/p>\n<p>Les autres rentrent sans lui. Yacoub répond encore par une belle patience (12:83), mais sa peine pour Youssouf lui blanchit les yeux (12:84). Il dit : « <span class=\"sens\" data-ref=\"12:86\">Je ne me plains de ma peine qu’à Allah.<\/span> » Puis il renvoie ses fils chercher Youssouf et son frère, sans désespérer de la miséricorde d’Allah (12:87).<\/p>\n<p>De retour en Égypte, les frères entendent Youssouf leur demander ce qu’ils ont fait à Youssouf et à son frère (12:89). Ils comprennent : « <span class=\"sens\" data-ref=\"12:90\">Es-tu Youssouf ?<\/span> » Il répond : « <span class=\"sens\" data-ref=\"12:90\">Je suis Youssouf, et voici mon frère.<\/span> » Ils reconnaissent leur faute (12:91), et Youssouf leur dit :<\/p>\n<p class=\"ar-verse\" lang=\"ar\" dir=\"rtl\">قَالَ لَا تَثۡرِيبَ عَلَيۡكُمُ ٱلۡيَوۡمَۖ يَغۡفِرُ ٱللَّهُ لَكُمۡۖ وَهُوَ أَرۡحَمُ ٱلرَّٰحِمِينَ<\/p>\n<p>« <span class=\"sens\" data-ref=\"12:92\">Pas de reproche contre vous aujourd’hui. Qu’Allah vous pardonne. Il est le plus miséricordieux de ceux qui font miséricorde.<\/span> »<\/p>\n<p>Il leur confie sa chemise. Posée sur le visage de Yacoub, elle lui rend la vue (12:93-96). Ses fils lui demandent d’implorer le pardon d’Allah pour eux, et il le promet (12:97-98).<\/p>\n<p>Toute la famille vient en Égypte. Youssouf installe ses parents sur le trône, et tous s’inclinent devant lui, un salut de respect à l’époque selon les commentateurs. Youssouf dit : « <span class=\"sens\" data-ref=\"12:100\">Père, voici le sens de mon rêve d’autrefois.<\/span> » Les onze étoiles étaient ses frères, le soleil et la lune ses parents.<\/p>\n<p>Dans cette joie, Youssouf parle de la prison, mais pas du puits. Il dit seulement que le Diable avait semé la discorde « <span class=\"sens\" data-ref=\"12:100\">entre moi et mes frères<\/span> ». Le commentateur as-Saʿdī y voit un pardon complet, sans un mot de reproche.<\/p>\n<h2>Ce que la sourate ne dit pas<\/h2>\n<p>La sourate ne nomme ni les frères de Youssouf ni la femme du ʿAzīz. Elle ne dit ni l’âge de Youssouf, ni la couleur de sa chemise, ni combien de temps il est resté dans le puits. Les noms et les détails qu’on lit ailleurs viennent de récits plus tardifs, qui ne remontent à aucun témoin sûr. Cet article s’en tient au Coran et aux hadiths authentiques, comme <a href=\"#/blog/sourate-al-fil\" data-art=\"sourate-al-fil\">l’histoire de la sourate al-Fīl<\/a>.<\/p>\n<p>Dans l’appli Nūr, les Histoires racontent une partie de cette sourate, le rêve, le puits et la chemise, sous le titre « La chemise et le loup ».<\/p>"}, "en": {"slug": "story-of-prophet-yusuf", "title": "Story of Prophet Yusuf, as the Quran Tells It", "metaTitle": "Story of Prophet Yusuf, as the Quran Tells It", "metaDesc": "The dream, the well, the prison, then Egypt: the story of Prophet Yusuf as the Quran tells it, in the surah named after him.", "ex": "The dream, the well, the prison and finally forgiveness: Yūsuf’s story as the surah named after him tells it.", "body": "<p class=\"art-lead\">Surah Yusuf, the twelfth chapter of the Quran, tells a single story across 111 verses: the story of the Prophet Yūsuf, known in the Bible as Joseph. Just before it begins, the Quran says to the Prophet Muhammad ﷺ: “<span class=\"sens\" data-ref=\"12:3\">We tell you the most beautiful of stories.<\/span>”<\/p>\n<h2>The dream of the eleven stars<\/h2>\n<p>Yūsuf was a young boy. His father, Yaʿqūb, known in the Bible as Jacob, was also a prophet. Yūsuf told him about a dream.<\/p>\n<p class=\"ar-verse\" lang=\"ar\" dir=\"rtl\">إِذۡ قَالَ يُوسُفُ لِأَبِيهِ يَٰٓأَبَتِ إِنِّي رَأَيۡتُ أَحَدَ عَشَرَ كَوۡكَبࣰا وَٱلشَّمۡسَ وَٱلۡقَمَرَ رَأَيۡتُهُمۡ لِي سَٰجِدِينَ<\/p>\n<p>“<span class=\"sens\" data-ref=\"12:4\">Father, I saw eleven stars, and the sun and the moon, bow down to the ground before me.<\/span>”<\/p>\n<p>Yaʿqūb replied: “<span class=\"sens\" data-ref=\"12:5\">Do not tell your dream to your brothers, or they may plot against you.<\/span>” He added that Allah would choose him and teach him how to interpret dreams (12:6).<\/p>\n<p>The Prophet Muhammad ﷺ described this family in these words: “The noble, son of the noble, son of the noble, son of the noble: Yūsuf, son of Yaʿqūb, son of Isḥāq, son of Ibrāhīm” (al-Bukhārī, no. 3390). Isḥāq is Isaac, and Ibrāhīm is Abraham. Al-Bukhārī’s book is a collection of hadiths, the sayings of the Prophet ﷺ, which scholars hold to be authentic.<\/p>\n<h2>The well and the shirt<\/h2>\n<p>Yūsuf had other brothers, and they were jealous: “<span class=\"sens\" data-ref=\"12:8\">Yūsuf and his brother are dearer to our father than we are.<\/span>” The brother they mention was another son of Yaʿqūb. The surah doesn’t name him. Some of them wanted to kill Yūsuf. One suggested putting him in a well instead, where travellers would find him (12:10).<\/p>\n<p>The brothers talked Yaʿqūb into letting Yūsuf go out with them to run and play, although he was afraid a wolf might eat the boy (12:11-13). They lowered him to the bottom of a well. There, Allah made this known to him: “<span class=\"sens\" data-ref=\"12:15\">One day you will tell them what they did, and they will not know it is you.<\/span>”<\/p>\n<p>That evening the brothers came home in tears, carrying his shirt stained with false blood. A wolf had eaten him, they said. Yaʿqūb didn’t believe them: “<span class=\"sens\" data-ref=\"12:18\">No, you have talked yourselves into a wrong deed. What is left to me is beautiful patience, and Allah is the One I ask for help.<\/span>” Beautiful patience, the commentators explain, means staying calm and not complaining to people.<\/p>\n<p>Some travellers came by the well. One of them lowered his bucket and called out: “<span class=\"sens\" data-ref=\"12:19\">Good news! Here is a boy!<\/span>” They took Yūsuf and sold him for a few coins (12:20).<\/p>\n<h2>The house of the ʿAzīz, then prison<\/h2>\n<p>In Egypt, a high official bought Yūsuf. The surah calls him the ʿAzīz, “the mighty one”. Yūsuf grew up in his house, and Allah gave him wisdom and knowledge (12:21-22).<\/p>\n<p>The ʿAzīz’s wife tried to seduce him. She shut the doors, but Yūsuf refused: “<span class=\"sens\" data-ref=\"12:23\">I seek refuge in Allah!<\/span>” He ran for the door. She caught hold of him, and his shirt tore at the back. Then, in front of her husband, she accused Yūsuf. A man from her own family settled the matter: the tear at the back showed that Yūsuf was telling the truth. Her husband believed Yūsuf (12:25-29).<\/p>\n<p>The women of the city began to gossip. The ʿAzīz’s wife invited them and called Yūsuf in. When they saw him, they cut their hands with their knives: “<span class=\"sens\" data-ref=\"12:31\">This is no human being. This is a noble angel!<\/span>”<\/p>\n<p>The ʿAzīz’s wife threatened him with prison. Yūsuf said to Allah: “<span class=\"sens\" data-ref=\"12:33\">My Lord, prison is dearer to me than what they ask of me.<\/span>” He was locked up, even though they knew he was innocent (12:32-35).<\/p>\n<p>In prison, two young men told him their dreams. He spoke to them first about Allah, the One who alone deserves worship, and then interpreted their dreams (12:36-41). He asked the one who was about to be freed to mention him to the king. But Satan made the man forget, and Yūsuf stayed in prison for several years (12:42).<\/p>\n<h2>The king’s dream and the years of famine<\/h2>\n<p>The king of Egypt dreamt of seven fat cows being eaten by seven thin ones, and of seven green ears of grain beside seven dry ones (12:43). No one could interpret it. Then the man who had been freed from prison remembered Yūsuf (12:45).<\/p>\n<p>Yūsuf explained what the dream meant. Seven years of good harvests were coming, and the grain should be left in the ear. Seven hard years would follow, when people would live on those stores. Then a year of rain would bring relief (12:47-49).<\/p>\n<p>The king sent for him, but Yūsuf wanted his innocence made clear first (12:50). The Prophet ﷺ praised this patience: “Had I stayed in prison as long as Yūsuf stayed, I would have answered the one who called me” (al-Bukhārī, no. 3372, and Muslim, no. 151).<\/p>\n<p>The ʿAzīz’s wife confessed: “<span class=\"sens\" data-ref=\"12:51\">It was I who tried to seduce him, and he is telling the truth.<\/span>” The king made him his close adviser. Later, at Yūsuf’s own request, he put him in charge of the country’s storehouses (12:54-56).<\/p>\n<h2>His brothers come back: “No blame on you today”<\/h2>\n<p>During the hard years, Yaʿqūb’s sons came to Egypt to buy grain. Yūsuf recognised them, but they didn’t recognise him (12:58). He asked them to come back with the brother who had stayed at home with their father (12:59).<\/p>\n<p>Yaʿqūb hesitated, having already lost Yūsuf, but in the end he agreed (12:64-66). In Egypt, Yūsuf took this brother aside and told him: “<span class=\"sens\" data-ref=\"12:69\">I am your brother. Do not be sad.<\/span>” Then he had the king’s cup hidden in his brother’s bag. By the brothers’ own rule, whoever had the cup had to stay behind. In this way, Yūsuf kept his brother with him (12:70-76).<\/p>\n<p>The others went home without him. Once again Yaʿqūb met the news with beautiful patience (12:83), but his grief for Yūsuf turned his eyes white (12:84). He said: “<span class=\"sens\" data-ref=\"12:86\">I complain of my grief to Allah alone.<\/span>” Then he sent his sons back to look for Yūsuf and his brother, and he never lost hope in Allah’s mercy (12:87).<\/p>\n<p>When the brothers stood before Yūsuf in Egypt once more, he asked them what they had done to Yūsuf and his brother (12:89). The truth dawned on them: “<span class=\"sens\" data-ref=\"12:90\">Are you Yūsuf?<\/span>” He answered: “<span class=\"sens\" data-ref=\"12:90\">I am Yūsuf, and this is my brother.<\/span>” They admitted they had done wrong (12:91), and Yūsuf said to them:<\/p>\n<p class=\"ar-verse\" lang=\"ar\" dir=\"rtl\">قَالَ لَا تَثۡرِيبَ عَلَيۡكُمُ ٱلۡيَوۡمَۖ يَغۡفِرُ ٱللَّهُ لَكُمۡۖ وَهُوَ أَرۡحَمُ ٱلرَّٰحِمِينَ<\/p>\n<p>“<span class=\"sens\" data-ref=\"12:92\">No blame on you today. May Allah forgive you. He is the most merciful of all who show mercy.<\/span>”<\/p>\n<p>He gave them his shirt to take to their father. When it was laid over Yaʿqūb’s face, his sight returned (12:93-96). His sons asked him to seek Allah’s forgiveness for them, and he promised he would (12:97-98).<\/p>\n<p>The whole family came to Egypt. Yūsuf seated his parents on the throne, and they all bowed before him. The commentators say this was a greeting of respect at the time. Yūsuf said: “<span class=\"sens\" data-ref=\"12:100\">Father, this is the meaning of my dream of long ago.<\/span>” The eleven stars were his brothers, and the sun and the moon were his parents.<\/p>\n<p>In that moment of joy, Yūsuf mentioned the prison, but not the well. He said only that Satan had caused a rift “<span class=\"sens\" data-ref=\"12:100\">between me and my brothers<\/span>”. The commentator as-Saʿdī sees this as complete forgiveness, without a single word of reproach.<\/p>\n<h2>What the surah does not say<\/h2>\n<p>The surah doesn’t name Yūsuf’s brothers or the ʿAzīz’s wife. It doesn’t give Yūsuf’s age, the colour of his shirt or how long he spent in the well. The names and details you may read elsewhere come from later accounts that can’t be traced back to any reliable witness. This article keeps to the Quran and to authentic hadiths, and so does our article on <a href=\"#/blog/sourate-al-fil\" data-art=\"sourate-al-fil\">the story of Surah Al-Fīl<\/a>.<\/p>\n<p>In the Nūr app, the Stories tell one part of this surah: the dream, the well and the shirt. You’ll find it under the title “The shirt and the wolf”.<\/p>"}, "img": "yusuf-p2", "pos": "50% 22%", "alt": {"fr": "Un père assis avec ses fils devant des tentes, et un jeune garçon près de lui.", "en": "A father sitting with his sons by the tents, a young boy beside him."}}, {"id": "eternuer-islam", "cat": "manieres", "min": 4, "fr": {"slug": "que-dire-quand-quelqu-un-eternue-islam", "title": "Que dire quand quelqu’un éternue en islam", "metaTitle": "Que dire quand quelqu’un éternue en islam", "metaDesc": "Celui qui éternue dit « al-ḥamdou lillāh », tu réponds « Yarḥamouka-llāh ». Les mots, leur sens, et quoi faire quand quelqu’un éternue plusieurs fois.", "ex": "Les trois phrases de l’échange, leur sens, et ce que disent les récits quand quelqu’un éternue souvent.", "body": "<p class=\"art-lead\">Celui qui éternue dit « al-ḥamdou lillāh » : la louange est à Allah. Tu lui réponds « Yarḥamouka-llāh » : qu’Allah te fasse miséricorde. Il te répond à son tour « Yahdīkoumou-llāh wa youṣliḥou bālakoum » : qu’Allah te guide et qu’Il améliore ta situation.<\/p>\n<h2>Que dit celui qui éternue ?<\/h2>\n<p>Il dit <strong>« al-ḥamdou lillāh »<\/strong>, la louange est à Allah. C’est la première phrase d’un échange en trois temps. Le Prophète ﷺ l’a enseigné, et l’échange est rapporté par al-Bukhārī, n° 6224.<\/p>\n<p>Quand c’est toi qui éternues, c’est donc toi qui le dis. Ces deux mots ouvrent l’échange, et la réponse de l’autre vient ensuite.<\/p>\n<p>Un geste l’accompagne. Quand le Prophète ﷺ éternuait, il mettait sa main ou un vêtement sur sa bouche, et il faisait peu de bruit (rapporté par Abū Dāwūd, n° 5029, jugé ḥasan ṣaḥīḥ par al-Albānī). C’est une attention pour ceux qui sont près de toi.<\/p>\n<h2>Que répondre à quelqu’un qui éternue ?<\/h2>\n<p>Tu réponds <strong>« Yarḥamouka-llāh »<\/strong>, qu’Allah te fasse miséricorde. En arabe, cela s’écrit <bdi lang=\"ar\">يَرْحَمُكَ اللَّهُ<\/bdi>. Ce sont deux mots, dits d’un seul souffle : « yarḥamouka », puis « llāh ». Tu le dis à la personne elle-même, assez fort pour qu’elle t’entende.<\/p>\n<p>Celui qui a éternué te répond alors <strong>« Yahdīkoumou-llāh wa youṣliḥou bālakoum »<\/strong>, qu’Allah te guide et qu’Il améliore ta situation. Voici l’échange entier, dans l’ordre :<\/p>\n<ol>\n<li>Celui qui éternue : « al-ḥamdou lillāh ».<\/li>\n<li>Toi : « Yarḥamouka-llāh ».<\/li>\n<li>Lui, en retour : « Yahdīkoumou-llāh wa youṣliḥou bālakoum ».<\/li>\n<\/ol>\n<p>Trois phrases courtes, et le tout prend quelques secondes. Si tu ne retiens qu’une phrase pour commencer, retiens la tienne : « Yarḥamouka-llāh ».<\/p>\n<h2>Et si celui qui éternue ne dit pas « al-ḥamdou lillāh » ?<\/h2>\n<p>Le Prophète ﷺ a répondu à celui qui avait dit « al-ḥamdou lillāh ». Deux hommes avaient éternué près de lui. Il a dit « Yarḥamouka-llāh » à l’un, et pas à l’autre. Puis il a expliqué la différence : le premier avait loué Allah, le second non (rapporté par al-Bukhārī, n° 6221).<\/p>\n<p>Ce récit montre l’ordre de l’échange : la louange d’abord, ta réponse ensuite. Beaucoup de gens ne connaissent pas encore ces mots. Tu peux les leur dire simplement, avec leur sens, comme on partage une chose utile.<\/p>\n<h2>Que dire quand quelqu’un éternue 3 fois ou plus ?<\/h2>\n<p>Quand les éternuements se suivent, les récits parlent d’un rhume. Le premier récit vient d’un compagnon, Salama ibn al-Akwaʿ. Un homme a éternué près du Prophète ﷺ, qui lui a dit « Yarḥamouka-llāh ». L’homme a éternué une deuxième fois. Le Prophète ﷺ a dit alors : « Il est enrhumé » (rapporté par Muslim, n° 2993).<\/p>\n<p>Un second récit dit : « Réponds trois fois à ton frère quand il éternue. S’il éternue davantage, il est enrhumé » (rapporté par Abū Dāwūd, n° 5034, jugé ḥasan par al-Albānī).<\/p>\n<p>Les deux récits voient donc un rhume quand les éternuements s’enchaînent. Aux premiers éternuements, tu réponds « Yarḥamouka-llāh » comme d’habitude.<\/p>\n<h2>Ce que veulent dire ces mots<\/h2>\n<p><strong>Al-ḥamdou lillāh<\/strong> veut dire « la louange est à Allah ». Beaucoup de musulmans le disent souvent dans la journée. Ces mots ouvrent aussi le deuxième verset d’al-Fātiḥa, la sourate qui ouvre le Coran. Le sens de ce verset : <span class=\"sens\" data-ref=\"1:2\">La louange est à Allah, Seigneur des mondes.<\/span><\/p>\n<p><strong>Yarḥamouka-llāh<\/strong> veut dire « qu’Allah te fasse miséricorde ». Tu souhaites du bien à quelqu’un au moment même où il vient de remercier Allah.<\/p>\n<p><strong>Yahdīkoumou-llāh wa youṣliḥou bālakoum<\/strong> veut dire « qu’Allah te guide et qu’Il améliore ta situation ». Celui qui a reçu un vœu en rend un autre. En arabe, cette phrase est au pluriel, et on la dit pourtant à une seule personne.<\/p>\n<p>Un éternuement dure une seconde. Avec ces trois phrases, il devient un remerciement à Allah, puis deux vœux échangés entre deux personnes. Ces mots font partie de la sunna, l’exemple du Prophète ﷺ dans la vie de tous les jours.<\/p>\n<p>Dans Nūr, tu apprends « Yarḥamouka-llāh » dans la porte Bonnes manières, avec les autres paroles de la sunna.<\/p>"}, "en": {"slug": "what-to-say-when-someone-sneezes-in-islam", "title": "What to Say When Someone Sneezes in Islam", "metaTitle": "What to Say When Someone Sneezes in Islam", "metaDesc": "When someone sneezes, they say al-ḥamdu lillāh and you reply Yarḥamuka-llāh. Here are the words, what they mean, and what to do when someone keeps sneezing.", "ex": "The three lines to say after a sneeze, what they mean, and what the reports say when someone keeps sneezing.", "body": "<p class=\"art-lead\">When someone sneezes, they say “al-ḥamdu lillāh”: praise be to Allah. You reply “Yarḥamuka-llāh”: may Allah have mercy on you. They then reply “Yahdīkumu-llāh wa yuṣliḥu bālakum”: may Allah guide you and set your affairs right.<\/p>\n<h2>What does someone who sneezes say?<\/h2>\n<p>They say <strong>“al-ḥamdu lillāh”<\/strong>, praise be to Allah. It’s the first line of a three-part exchange that the Prophet ﷺ taught, as reported by al-Bukhārī (no. 6224).<\/p>\n<p>So when you sneeze, you’re the one who says it. These two words start the exchange, and the other person replies.<\/p>\n<p>There’s a gesture that goes with it, too. When the Prophet ﷺ sneezed, he covered his mouth with his hand or his garment and kept the noise down (reported by Abū Dāwūd, no. 5029, graded ḥasan ṣaḥīḥ by al-Albānī). It’s a kindness to the people around you.<\/p>\n<h2>What do you say when someone sneezes?<\/h2>\n<p>You reply <strong>“Yarḥamuka-llāh”<\/strong>, may Allah have mercy on you. In Arabic it’s written <bdi lang=\"ar\">يَرْحَمُكَ اللَّهُ<\/bdi>. It’s two words said in one breath: “yarḥamuka”, then “llāh”. Say it to the person directly, loud enough for them to hear you.<\/p>\n<p>The person who sneezed then replies <strong>“Yahdīkumu-llāh wa yuṣliḥu bālakum”<\/strong>, may Allah guide you and set your affairs right. So the full exchange goes like this:<\/p>\n<ol>\n<li>The person who sneezes: “al-ḥamdu lillāh”.<\/li>\n<li>You: “Yarḥamuka-llāh”.<\/li>\n<li>They reply: “Yahdīkumu-llāh wa yuṣliḥu bālakum”.<\/li>\n<\/ol>\n<p>That’s three short lines, and the whole thing takes a few seconds. If you only learn one line for now, learn the one you say: “Yarḥamuka-llāh”.<\/p>\n<h2>What if someone sneezes and doesn’t say “al-ḥamdu lillāh”?<\/h2>\n<p>The Prophet ﷺ replied to the man who had said “al-ḥamdu lillāh”. Once, two men sneezed near him. He said “Yarḥamuka-llāh” to one of them but not to the other, then explained the difference: the first had praised Allah and the second hadn’t (reported by al-Bukhārī, no. 6221).<\/p>\n<p>This report shows the order of the exchange: the praise comes first, then your reply. Plenty of people don’t know these words yet. You can simply tell them the words and what they mean, the same way you’d share any useful tip.<\/p>\n<h2>What to say when someone sneezes 3 times or more<\/h2>\n<p>When someone keeps sneezing, the reports say it’s a cold. The first comes from a companion, Salamah ibn al-Akwaʿ. A man sneezed near the Prophet ﷺ, who said “Yarḥamuka-llāh” to him. When the man sneezed a second time, the Prophet ﷺ said: “He has a cold” (reported by Muslim, no. 2993).<\/p>\n<p>A second report says: “Answer your brother three times when he sneezes. If he sneezes more, he has a cold” (reported by Abū Dāwūd, no. 5034, graded ḥasan by al-Albānī).<\/p>\n<p>So both reports put repeated sneezing down to a cold. For the first few sneezes, you reply “Yarḥamuka-llāh” as usual.<\/p>\n<h2>What these words mean<\/h2>\n<p><strong>Al-ḥamdu lillāh<\/strong> means “praise be to Allah”. Many Muslims say it often throughout the day. The same words begin the second verse of al-Fātiḥah, the opening surah of the Quran. That verse means: <span class=\"sens\" data-ref=\"1:2\">Praise be to Allah, Lord of the worlds.<\/span><\/p>\n<p><strong>Yarḥamuka-llāh<\/strong> means “may Allah have mercy on you”. You’re wishing someone well at the very moment they’ve thanked Allah.<\/p>\n<p><strong>Yahdīkumu-llāh wa yuṣliḥu bālakum<\/strong> means “may Allah guide you and set your affairs right”. The person who received a good wish gives one back. In Arabic the phrase is plural, even though it’s said to one person.<\/p>\n<p>A sneeze lasts a second. These three lines turn it into thanks to Allah, followed by two good wishes between two people. They’re part of the sunnah, the example the Prophet ﷺ set in everyday life.<\/p>\n<p>In Nūr, you learn “Yarḥamuka-llāh” in the Good manners door, along with the other sunnah phrases.<\/p>"}, "img": "sunnah-yarhamuk-allah", "pos": "50% 84%", "alt": {"fr": "Deux coussins sur un tapis, sous un arbre en fleurs, autour d’un plateau en cuivre.", "en": "Two cushions on a rug under a tree in blossom, around a brass tray."}}]/*/ARTICLES*/;
const artById = id => ARTICLES.find(x => x.id === id);
const artBySlug = slug => ARTICLES.find(x => x.fr.slug === slug || x.en.slug === slug || (x.aliases || []).includes(slug));
const POSTS = ARTICLES.map(x => ({ id: x.id, cat: x.cat, min: x.min, img: x.img, pos: x.pos || '50% 40%', typo: x.typo, gold: x.gold,
  alt: x.alt ? x.alt[LANG] : '', slug: x[LANG].slug, title: x[LANG].title, ex: x[LANG].ex }));
const catOf = k => CATS.find(c => c.k === k) || CATS[0];
function cardHTML(p, kind) {   // kind: 'lead' (the newest), 'row' (the two beside it), or none (a grid card)
  const c = catOf(p.cat);
  const thumb = p.img
    ? `<span class="thumb"><img src="assets/img/${p.img}.webp" alt="${p.alt}" width="600" height="1067" loading="lazy" style="object-position:${p.pos}"></span>`
    : `<span class="thumb${p.gold ? ' thumb--gold' : ''}"><span class="typo" lang="ar" dir="rtl" aria-hidden="true">${p.typo}</span></span>`;
  return `<a class="card${kind ? ' card--' + kind : ''}" href="${hashFor('article', p.slug)}" data-link="article" data-slug="${p.slug}">${thumb}<span class="card-b"><span class="kicker">${c.label}</span><h3>${p.title}</h3><span class="card-ex">${p.ex}</span><span class="meta"><span>${p.min} ${tr('min de lecture', 'min read')}</span></span></span></a>`;
}
let blogCat = 'tout', blogBuilt = false;
const NEW_N = 3;
function buildBlog() {
  const [lead, ...side] = POSTS.slice(0, NEW_N);
  $('#new-grid').innerHTML = cardHTML(lead, 'lead') + `<div class="new-side">${side.map(p => cardHTML(p, 'row')).join('')}</div>`;
  // a chip for every category that has an article
  $('#chips').innerHTML = CATS.filter(c => c.k === 'tout' || POSTS.some(p => p.cat === c.k))
    .map(c => `<button class="chip" type="button" data-cat-k="${c.k}" aria-pressed="false">${c.label}</button>`).join('');
  $('#chips').addEventListener('click', e => { const b = e.target.closest('[data-cat-k]'); if (b) setCat(b.dataset.catK); });
}
// « Tout »: the articles after the newest three; a category: all of its articles
function setCat(k) {
  if (k === blogCat && blogBuilt) return;
  blogCat = catOf(k).k;
  $$('#chips .chip').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.catK === blogCat)));
  $('#all-grid').innerHTML = (blogCat === 'tout' ? POSTS.slice(NEW_N) : POSTS.filter(p => p.cat === blogCat)).map(p => cardHTML(p)).join('');
}
enter.blog = opts => {
  if (!blogBuilt) buildBlog();
  blogCat = null; setCat(opts.cat || 'tout'); blogBuilt = true;
};

/* =================================================================
   ARTICLE (v72: one plain column; v74: any article, by its slug)
   ================================================================= */
// the components an article's text may place (the first article's sound tiles, app box and verse card, v72)
const tile = (snd, g, lbl, al) => `<div class="ex-tile"><button class="node" type="button" data-sound="${snd}" aria-label="${al}"><span class="glyph" lang="ar">${g}</span></button><span dir="ltr">${lbl}</span></div>`;
const PARTS = {
  '<!--EX:letters-->': () => `<div class="ex" role="group" aria-label="${tr('Écouter trois lettres', 'Listen to three letters')}"><p class="kicker">${tr('Écoute la différence, de droite à gauche', 'Hear the difference, from right to left')}</p><div class="ex-row" dir="rtl">`
    + tile('l-ba', 'ب', 'bā’', tr('Écouter bā’', 'Listen to bā’')) + tile('l-ta', 'ت', 'tā’', tr('Écouter tā’', 'Listen to tā’')) + tile('l-tha', 'ث', 'thā’', tr('Écouter thā’', 'Listen to thā’')) + '</div></div>',
  '<!--EX:vowels-->': () => `<div class="ex ex--gold" role="group" aria-label="${tr('Écouter trois syllabes', 'Listen to three syllables')}"><p class="kicker">${tr('Ba, bi, bou', 'Ba, bi, bu')}</p><div class="ex-row" dir="rtl">`
    + tile('s-ba', 'بَ', 'ba', tr('Écouter ba', 'Listen to ba')) + tile('s-bi', 'بِ', 'bi', tr('Écouter bi', 'Listen to bi')) + tile('s-bu', 'بُ', tr('bou', 'bu'), tr('Écouter bou', 'Listen to bu')) + '</div></div>',
  '<!--APPCARD-->': () => `<aside class="appcard" aria-label="${tr('L’appli Nūr', 'The Nūr app')}"><div style="display:grid;gap:var(--s3)"><h3>${tr('Nūr t’apprend à lire, une étape après l’autre.', 'Nūr teaches you to read, one step at a time.')}</h3>`
    + `<p>${tr('Les lettres, les lettres liées, les signes, puis la page du Coran elle-même.', 'The letters, joined letters, the vowel marks, then a page of the Quran itself.')}</p>`   // (v74: the course's true order, course.ts; « suit exactement ces étapes » was not true)
    + `<p class="soon">${tr('Sur l’App Store et Google Play', 'On the App Store and Google Play')}</p></div>`
    + `<div class="mini"><div class="screen"><img class="scr" src="assets/img/scr-path-card.webp" alt="${tr('Écran de l’appli : le chemin, avec la carte de la lettre nūn.', 'App screen: the path, with the nūn letter card.')}" width="600" height="1300" loading="lazy"></div></div></aside>`,
  '<!--VERSE-->': () => `<div class="vcard" role="group" aria-label="${tr('Al-Fātiḥa, verset 1', 'Al-Fātiḥa, verse 1')}"><p class="kicker">Al-Fātiḥa · 1:1</p>`
    + `<div class="frame"><p class="verse" lang="ar" dir="rtl" id="art-verse"><button class="w" type="button" data-t="50,510" data-src="word-1-1-0">بِسۡمِ</button> <button class="w" type="button" data-t="520,1180" data-src="word-1-1-1">ٱللَّهِ</button> <button class="w" type="button" data-t="1190,2340" data-src="word-1-1-2">ٱلرَّحۡمَٰنِ</button> <button class="w" type="button" data-t="2350,4480" data-src="word-1-1-3">ٱلرَّحِيمِ</button> <span class="ayah-no" role="img" aria-label="${tr('verset 1', 'verse 1')}">١</span></p></div>`
    + `<p class="translit">Bismi llāhi r-raḥmāni r-raḥīm</p><div class="vctl"><button class="btn btn--ghost btn--sm" type="button" id="art-words"><svg class="ic i-play" aria-hidden="true"><use href="#i-play"/></svg><svg class="ic i-stop" aria-hidden="true"><use href="#i-stop"/></svg>${tr('Mot par mot', 'Word by word')}</button>`
    + `<button class="btn btn--em btn--sm" type="button" id="art-qari"><svg class="ic i-play" aria-hidden="true"><use href="#i-play"/></svg><svg class="ic i-stop" aria-hidden="true"><use href="#i-stop"/></svg>${tr('Le qāri', 'The qāri')}</button></div>`
    + `<p class="credit">${tr('Touche un mot pour l’entendre seul.', 'Tap a word to hear it on its own.')}</p></div>`,
};
let curSlug = null;
const veilFor = slug => { const A = artBySlug(slug) || ARTICLES[0]; return catOf(A.cat).label; };
function setMeta(r) {
  const A = r === 'article' && curSlug ? artBySlug(curSlug) : null, D = r === 'doc' && curDoc ? docBySlug(curDoc) : null;
  if (A) document.title = A[LANG].metaTitle;
  if (D) document.title = D[LANG].metaTitle;
  const d = A ? A[LANG].metaDesc : D ? D[LANG].metaDesc : r === 'blog' ? tr('Des articles pour lire, mémoriser et comprendre le Coran.', 'Articles to help you read, memorise and understand the Quran.')
    : tr('Nūr t’apprend l’islam à partir du Coran : le lire, le mémoriser, écouter ses histoires et pratiquer les bonnes manières au quotidien.', 'Nūr teaches you Islam through the Quran: read it, memorise it, listen to its stories, and put good manners into practice every day.');
  const m = $('meta[name="description"]'); if (m) m.setAttribute('content', d);
}
enter.article = opts => {
  const A = artBySlug(opts.slug) || ARTICLES[0], L = A[LANG], c = catOf(A.cat);
  curSlug = L.slug;
  $('.crumbs ol').innerHTML = `<li><a href="${HASH.blog}" data-link="blog">Blog</a></li><li class="sep" aria-hidden="true">›</li><li><a href="${HASH.blog}" data-link="blog" data-cat="${c.k}">${c.label}</a></li>`;
  $('#h-article').innerHTML = L.title;
  $('#art-meta').innerHTML = `<span>${A.min} ${tr('min de lecture', 'min read')}</span><span>${tr('Par l’équipe Nūr', 'By the Nūr team')}</span>`;
  $('#art-img').innerHTML = A.img ? `<img src="assets/img/${A.img}.webp" alt="${A.alt ? A.alt[LANG] : ''}" width="800" height="1422" style="object-position:${A.pos || '50% 40%'}">`
    : `<span class="thumb${A.gold ? ' thumb--gold' : ''}"><span class="typo" lang="ar" dir="rtl" aria-hidden="true">${A.typo}</span></span>`;
  let body = L.body.replace(/<table/g, '<div class="tbl"><table').replace(/<\/table>/g, '</table></div>');
  Object.entries(PARTS).forEach(([k, f]) => { body = body.split(k).join(f()); });
  $('#prose').innerHTML = body;
  $$('#prose [data-art]').forEach(x => { const B = artById(x.dataset.art); if (B) x.setAttribute('href', hashFor('article', B[LANG].slug)); });
    $$('#prose table').forEach(t => { const hs = $$('th', t).map(h => h.textContent.trim()); $$('tbody tr', t).forEach(r => [...r.children].forEach((c, i) => c.setAttribute('data-label', hs[i] || '')));
      t.setAttribute('role', 'table'); $$('thead, tbody', t).forEach(g => g.setAttribute('role', 'rowgroup')); $$('tr', t).forEach(r => r.setAttribute('role', 'row')); $$('th', t).forEach(h => h.setAttribute('role', 'columnheader')); $$('td', t).forEach(c => c.setAttribute('role', 'cell')); });   // (v82) a grid row keeps its table roles   // (v78) a phone's table blocks name their cells   // (v75: real addresses)
  if ($('#art-verse')) bindVerse({ verses: [$('#art-verse')], qari: $('#art-qari'), words: $('#art-words') });
  // read next: three others, its own door first
  const rest = POSTS.filter(p => p.id !== A.id);
  $('#related').innerHTML = [...rest.filter(p => p.cat === A.cat), ...rest.filter(p => p.cat !== A.cat)].slice(0, 3).map(p => cardHTML(p)).join('');
};

/* ---------------- (v80) The site's own pages: À propos, the legal pages ---------------- */
enter.doc = opts => {
  const D = docBySlug(opts.slug) || DOCS[0], L = D[LANG];
  curDoc = L.slug;
  $('#h-doc').textContent = L.title;
  $('#doc-meta').innerHTML = L.meta ? `<span>${escH(L.meta)}</span>` : '';
  const stores = $('.hero-copy .stores');
  $('#doc-prose').innerHTML = L.body.replace(/<table/g, '<div class="tbl"><table').replace(/<\/table>/g, '</table></div>')
    .split('<!--BADGES-->').join(stores ? `<div class="stores doc-stores">${stores.innerHTML}</div>` : '');
  $$('#doc-prose [data-doc]').forEach(a => a.setAttribute('href', docHref(a.dataset.doc, a.dataset.docLang || LANG)));
};

// (v80) the site's own pages, written here by docs_build.py
const DOCS = /*DOCS*/[{"id": "about", "fr": {"slug": "a-propos", "title": "À propos de Nūr", "metaTitle": "À propos de Nūr : ce que fait l’appli et son prix", "metaDesc": "Ce que Nūr t’apprend, pour qui, combien il coûte, dans quelles langues et quelles données il garde. Les réponses en dix questions.", "body": "<p class=\"art-lead\">Nūr t’apprend l’islam à partir du Coran : le lire, le mémoriser, écouter ses histoires et pratiquer les bonnes manières au quotidien. Voici l’essentiel, en dix questions.<\/p><h2>Qu’est-ce que Nūr ?<\/h2><p>Nūr est une appli pour iPhone et Android. Elle t’apprend à lire le Coran depuis la première lettre, puis à le mémoriser, sourate après sourate. Elle te raconte aussi les histoires des prophètes et des compagnons, et te fait pratiquer les bonnes manières du quotidien.<\/p><h2>Faut-il déjà savoir lire l’arabe ?<\/h2><p>Non. Nūr commence à la première lettre : les lettres, puis les lettres liées, les signes, et enfin la page du Coran. Si tu lis déjà, tu commences directement par la mémorisation.<\/p><h2>Comment Nūr aide-t-il à mémoriser ?<\/h2><p>Tu écoutes chaque passage récité par cheikh Maḥmūd Khalīl al-Ḥuṣarī, tu le lis avec lui, puis seul, et tu le récites de mémoire. Ton téléphone écoute ta récitation et vérifie chaque mot. Chaque jour, une révision fait revenir ce que tu as appris, pour que tu le gardes.<\/p><p>Le parcours va d’al-Fātiḥa à Juzʾ ʿAmma, puis continue jusqu’à couvrir tout le Coran.<\/p><h2>D’où viennent les histoires ?<\/h2><p>Du Coran et de récits authentifiés. Chaque histoire est racontée à voix haute, sur de grandes pages illustrées.<\/p><h2>Pour qui est Nūr ?<\/h2><p>Nūr s’adresse aux adolescents et aux adultes qui veulent apprendre l’islam à partir du Coran : à celui qui ne lit pas encore une lettre, à celui qui lit et veut mémoriser, et à celui qui veut les histoires et les bonnes manières. Plusieurs personnes d’un même foyer peuvent apprendre avec un seul compte.<\/p><h2>Combien coûte Nūr ?<\/h2><p>Nūr fonctionne par abonnement. Tu choisis un abonnement annuel ou mensuel. Ton premier abonnement commence par 7 jours d’essai gratuits. Le prix s’affiche dans l’App Store et sur Google Play, selon ton pays.<\/p><h2>Dans quelles langues ?<\/h2><p>En français et en anglais. Le Coran est en arabe, avec son texte complet.<\/p><h2>Quelles données Nūr garde-t-il ?<\/h2><p>Nūr fonctionne sans compte. Sans compte, nous ne détenons rien sur toi. Les enregistrements de ta voix ne quittent jamais ton téléphone. Il n’y a ni publicité ni identifiant publicitaire, et tu peux tout effacer depuis l’appli. Le détail est dans la <a data-doc=\"privacy\">politique de confidentialité<\/a>.<\/p><h2>Qui fait Nūr ?<\/h2><p>Nūr est créé et édité par Ahmed Agoummadane. Les <a data-doc=\"legal\">mentions légales<\/a> donnent les détails.<\/p><h2>Où télécharger Nūr ?<\/h2><p>Sur l’App Store et Google Play.<\/p>\u003c!--BADGES-->", "meta": ""}, "en": {"slug": "about", "title": "About Nūr", "metaTitle": "About Nūr: What the App Does and What It Costs", "metaDesc": "What Nūr teaches, who it’s for, what it costs, which languages it speaks and what data it keeps. The answers in ten questions.", "body": "<p class=\"art-lead\">Nūr teaches you Islam through the Quran: read it, memorise it, listen to its stories, and put good manners into practice every day. Here’s what you need to know, in ten questions.<\/p><h2>What is Nūr?<\/h2><p>Nūr is an app for iPhone and Android. It teaches you to read the Quran from the very first letter, then to memorise it, one surah at a time. It also tells you the stories of the prophets and companions, and helps you put everyday good manners into practice.<\/p><h2>Do I need to read Arabic already?<\/h2><p>No. Nūr starts at the first letter: the letters, then joined letters, the vowel marks, and finally the page of the Quran. If you can already read, you start straight with memorising.<\/p><h2>How does Nūr help me memorise?<\/h2><p>You hear each passage recited by Shaykh Maḥmūd Khalīl al-Ḥuṣarī, read it along with him, then on your own, and recite it from memory. Your phone listens to your recitation and checks every word. Each day, a revision brings back what you’ve learned, so it stays with you.<\/p><p>The path runs from al-Fātiḥah through Juzʾ ʿAmma, then on until it covers the whole Quran.<\/p><h2>Where do the stories come from?<\/h2><p>From the Quran and from authenticated reports. Each story is told aloud, on large illustrated pages.<\/p><h2>Who is Nūr for?<\/h2><p>Nūr is made for teenagers and adults who want to learn Islam through the Quran: someone who can’t read a letter yet, someone who reads and wants to memorise, and someone who wants the stories and the manners. Several people in one household can learn with a single account.<\/p><h2>How much does Nūr cost?<\/h2><p>Nūr works by subscription. You choose a yearly or a monthly plan. Your first subscription starts with a 7-day free trial. The price is shown on the App Store and Google Play, for your country.<\/p><h2>Which languages does Nūr speak?<\/h2><p>French and English. The Quran is in Arabic, with its complete text.<\/p><h2>What data does Nūr keep?<\/h2><p>Nūr works without an account. Without one, we hold nothing about you. Recordings of your voice never leave your phone. There are no ads and no advertising ID, and you can delete everything from inside the app. The details are in the <a data-doc=\"privacy\">privacy policy<\/a>.<\/p><h2>Who makes Nūr?<\/h2><p>Nūr is created and published by Ahmed Agoummadane. The <a data-doc=\"legal\">legal notice<\/a> has the details.<\/p><h2>Where can I get Nūr?<\/h2><p>On the App Store and Google Play.<\/p>\u003c!--BADGES-->", "meta": ""}}, {"id": "legal", "fr": {"slug": "mentions-legales", "title": "Mentions légales", "metaTitle": "Mentions légales · Nūr", "metaDesc": "Qui édite et qui héberge le site getnurapp.com, ce qui appartient à qui, et comment nous écrire.", "body": "<p class=\"art-lead\">Qui édite et qui héberge ce site, comme le demande la loi pour la confiance dans l’économie numérique (article 6).<\/p><h2>Éditeur<\/h2><p>Le site getnurapp.com est édité par Ahmed Agoummadane, à titre personnel.<br>Adresse : 1 rue du Faraman, 13140 Miramas, France<br>E-mail : <a href=\"mailto:ahmed.agoummadane@gmail.com\">ahmed.agoummadane@gmail.com<\/a><\/p><p>Directeur de la publication : Ahmed Agoummadane.<\/p><h2>Hébergement<\/h2><p>GitHub, Inc. (GitHub Pages)<br>88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis<br><a href=\"https://support.github.com\">support.github.com<\/a><\/p><h2>Propriété intellectuelle<\/h2><p>Les textes, les illustrations et les captures de l’appli publiés sur ce site appartiennent à l’éditeur. Leur reproduction demande son accord écrit.<\/p><p>App Store est une marque d’Apple Inc. Google Play est une marque de Google LLC.<\/p><h2>Avis<\/h2><p>Les avis de la page d’accueil viennent de personnes qui ont testé Nūr avant sa sortie. Ils ont été recueillis en novembre 2026.<\/p><p>Chaque personne a donné ses propres mots et sa propre note sur 5, et a accepté d’être citée par son prénom. Ces personnes n’ont pas été payées. Nūr ne vérifie pas ces avis d’une autre façon.<\/p><h2>Données personnelles et cookies<\/h2><p>La <a data-doc=\"privacy\">politique de confidentialité<\/a> explique quelles données Nūr traite et pourquoi. Ce site mesure ses visites avec Google Analytics seulement si tu l’acceptes. Tu peux changer d’avis à tout moment : <button type=\"button\" class=\"linkbtn\" data-consent>gérer les cookies<\/button>.<\/p><h2>Contact<\/h2><p>Pour toute question, écris à <a href=\"mailto:ahmed.agoummadane@gmail.com\">ahmed.agoummadane@gmail.com<\/a>.<\/p>", "meta": ""}, "en": {"slug": "legal-notice", "title": "Legal notice", "metaTitle": "Legal Notice · Nūr", "metaDesc": "Who publishes and hosts getnurapp.com, who owns what on it, and how to reach us.", "body": "<p class=\"art-lead\">Who publishes and hosts this site, as French law requires (the law for confidence in the digital economy, article 6).<\/p><h2>Publisher<\/h2><p>getnurapp.com is published by Ahmed Agoummadane, as a private individual.<br>Address: 1 rue du Faraman, 13140 Miramas, France<br>Email: <a href=\"mailto:ahmed.agoummadane@gmail.com\">ahmed.agoummadane@gmail.com<\/a><\/p><p>Publication director: Ahmed Agoummadane.<\/p><h2>Hosting<\/h2><p>GitHub, Inc. (GitHub Pages)<br>88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, United States<br><a href=\"https://support.github.com\">support.github.com<\/a><\/p><h2>Intellectual property<\/h2><p>The texts, illustrations and app screenshots on this site belong to the publisher. Reproducing them requires written permission.<\/p><p>App Store is a trademark of Apple Inc. Google Play is a trademark of Google LLC.<\/p><h2>Reviews<\/h2><p>The reviews on the home page come from people who tested Nūr before its launch. They were collected in November 2026.<\/p><p>Each person gave their own words and their own rating out of 5, and agreed to be quoted by first name. They were not paid. Nūr does not check these reviews in any other way.<\/p><h2>Personal data and cookies<\/h2><p>The <a data-doc=\"privacy\">privacy policy<\/a> explains what data Nūr handles and why. This site measures its visits with Google Analytics only if you agree. You can change your mind at any time: <button type=\"button\" class=\"linkbtn\" data-consent>manage cookies<\/button>.<\/p><h2>Contact<\/h2><p>For any question, write to <a href=\"mailto:ahmed.agoummadane@gmail.com\">ahmed.agoummadane@gmail.com<\/a>.<\/p>", "meta": ""}}, {"id": "privacy", "fr": {"slug": "confidentialite", "title": "Politique de confidentialité", "metaTitle": "Politique de confidentialité · Nūr", "metaDesc": "Nūr fonctionne sans compte, tes enregistrements ne quittent pas ton téléphone et tu peux tout effacer. Ce que Nūr traite, en détail, et tes droits.", "meta": "Dernière mise à jour : 25 novembre 2026", "body": "<p>Ce texte français est la version de référence. La <a data-doc=\"privacy\" data-doc-lang=\"en\">version anglaise<\/a> en est une traduction fidèle.<\/p><h2>En bref<\/h2><ul><li><strong>Nūr fonctionne sans compte.<\/strong> Tu peux l’installer, créer ton foyer et apprendre aussi longtemps que tu veux sans rien nous donner.<\/li><li><strong>Les enregistrements ne quittent jamais ton téléphone.<\/strong> Ni vers nous, ni vers personne. Ils restent dans l’espace privé de l’appli sur ton appareil, et ne sont jamais envoyés.<\/li><li><strong>Un enfant n’a jamais de compte.<\/strong> Seul un parent en a un. Tout ce que Nūr sait d’un enfant, c’est son parent qui l’a saisi : un prénom et un âge.<\/li><li><strong>Pas de pub. Pas d’identifiant publicitaire. Aucun pistage du comportement des enfants.<\/strong> Nous n’utilisons aucun outil d’analyse qui établit le profil des gens, et nous ne le ferons jamais pour des enfants.<\/li><li><strong>Tu peux tout effacer depuis l’appli<\/strong>, en deux touches, sans écrire à personne.<\/li><\/ul><p>Le reste de ce document détaille ces cinq phrases.<\/p><h2>1. Qui nous sommes<\/h2><p>Nūr est édité par Ahmed Agoummadane (« nous »). Pour toute question sur cette politique, y compris une demande d’effacement de tes données, écris à <strong><a href=\"mailto:ahmed.agoummadane@gmail.com\">ahmed.agoummadane@gmail.com<\/a><\/strong>.<\/p><p>Sur l’App Store comme sur Google Play, Nūr est publié sous ce nom.<\/p><p>Au sens du Règlement général sur la protection des données (RGPD), dans l’Union européenne comme au Royaume-Uni, nous sommes le responsable du traitement des informations décrites ci-dessous.<\/p><h2>2. Nūr fonctionne sans compte<\/h2><p>Ce point mérite sa propre section. Nūr fonctionne d’abord hors ligne : la progression de ton foyer vit sur ton téléphone, et l’appli est complète sans serveur.<\/p><p>Si tu ne crées jamais de compte :<\/p><ul><li>Nous ne détenons <strong>rien<\/strong> sur toi ni sur personne de ton foyer.<\/li><li>Le plan, la progression, les enregistrements et les réglages de ton foyer restent sur ton appareil.<\/li><li>Perdre ou réinitialiser le téléphone les fait disparaître, car il n’en existe aucune copie ailleurs.<\/li><\/ul><p>Un compte existe pour une seule raison : permettre à un nouveau téléphone de retrouver la progression de ton foyer. En créer un est ton choix ; tu peux le faire quand tu veux, ou jamais.<\/p><h2>3. Ce que nous collectons, et seulement quand<\/h2><h3>3.1 Ton compte — seulement si tu en crées un<\/h3><table><thead><tr><th>Quoi<\/th><th>Pourquoi<\/th><th>Qui le détient<\/th><\/tr><\/thead><tbody><tr><td>Ton adresse e-mail<\/td><td>Identifier ton compte et te permettre de te reconnecter<\/td><td>Supabase<\/td><\/tr><tr><td>Ton mot de passe<\/td><td>Protéger le compte. Nous ne le voyons jamais : notre fournisseur d’authentification le hache avant de le stocker<\/td><td>Supabase<\/td><\/tr><\/tbody><\/table><p>Si tu te connectes plutôt avec Apple ou Google, nous recevons ce que ce fournisseur nous transmet. Apple nous transmet une adresse e-mail et un identifiant de compte. Google nous transmet aussi le nom de ton compte Google et l’adresse de sa photo de profil : Supabase les garde avec ton compte, et Nūr ne s’en sert jamais. Si tu utilises <strong>Masquer mon adresse e-mail<\/strong> d’Apple, nous recevons une adresse relais, jamais ta vraie adresse. Ni l’un ni l’autre ne nous transmet ton mot de passe.<\/p><p>Si tu te connectes avec Apple, nous gardons aussi un jeton qu’Apple nous remet, dans un endroit que l’appli ne peut pas lire. Il ne sert qu’à une chose : quand tu supprimes ton compte, nous le renvoyons à Apple pour que Nūr disparaisse de ta liste « Se connecter avec Apple ». Il est effacé avec ton compte.<\/p><h3>3.2 Le plan de ton foyer — seulement si tu as un compte<\/h3><p>Quand tu as un compte, l’appli enregistre un document dans notre base de données, pour pouvoir le restaurer sur un autre téléphone. Il contient :<\/p><ul><li>le <strong>prénom<\/strong>, l’<strong>âge<\/strong> et la couleur d’avatar choisie de chaque apprenant ;<\/li><li>l’endroit où chaque apprenant est arrivé dans le parcours, et le résultat de son test de placement ;<\/li><li>les étoiles, les séries, les cœurs, les éléments du jardin, la progression dans les histoires et la place dans la ligue ;<\/li><li>les intentions choisies par ton foyer, et l’heure de ton rappel.<\/li><\/ul><p>C’est la liste complète. Elle est stockée comme un seul document qui appartient à ton compte, et des règles de la base de données garantissent qu’aucun autre compte ne peut le lire.<\/p><p><strong>Ce qui est volontairement exclu de ce document :<\/strong><\/p><ul><li><strong>Les enregistrements.<\/strong> Voir ci-dessous : ils ne voyagent jamais.<\/li><li>L’identité de ton compte elle-même, qui est ce <em>sous<\/em> quoi le document est rangé.<\/li><\/ul><h3>3.3 Les enregistrements — ils ne quittent jamais ton appareil<\/h3><p>Quand un apprenant récite, Nūr peut enregistrer sa voix pour qu’un parent puisse la réécouter.<\/p><p><strong>Ces enregistrements ne sont jamais envoyés : ni à nos serveurs, ni à un tiers, nulle part.<\/strong> Ils sont écrits dans l’espace privé de l’appli sur ton téléphone, et ils y restent. Notre base de données n’a aucune table, aucune colonne et aucun espace de stockage qui pourrait en contenir un. C’est voulu, et c’est ainsi qu’elle est construite.<\/p><p>Dans les Réglages, sur la page d’un apprenant, tu peux réécouter ses enregistrements et choisir d’en garder. Ceux que tu ne gardes pas sont effacés au bout de 30 jours. Tous restent sur ce téléphone.<\/p><p>La conséquence est réelle et nous l’assumons : <strong>un téléphone perdu, réinitialisé ou remplacé perd tous ses enregistrements, définitivement.<\/strong> Restaurer ton compte ramène la progression, jamais l’audio.<\/p><h3>3.4 Les rappels<\/h3><p>Le rappel quotidien, et celui qui te prévient 2 jours avant la fin d’un essai gratuit, sont programmés <strong>par ton téléphone, sur ton téléphone<\/strong>. Il n’y a pas de serveur de notifications, aucun identifiant d’appareil ne nous est envoyé, et rien n’indique nulle part si tu les as ouverts. Les activer ne nous apprend rien, puisque rien n’est envoyé.<\/p><h3>3.5 Les rapports de plantage<\/h3><p>Si l’appli plante, nous recevons un rapport technique pour pouvoir corriger le problème. Ces rapports contiennent l’erreur, la ligne de code, la version de l’appli et le modèle de l’appareil.<\/p><p>Ils sont <strong>débarrassés des identifiants de l’utilisateur<\/strong> : pas d’adresse e-mail, pas d’identifiant de compte, pas de prénom d’apprenant, pas d’enregistrement, et rien de ce qu’un apprenant a tapé ou dit. À côté, l’appli tient de simples compteurs sur ton propre appareil ; tu peux les voir dans les Réglages, et ils ne sont pas transmis.<\/p><p>Notre prestataire de rapports de plantage est Sentry.<\/p><h3>3.6 Les abonnements<\/h3><p>Si tu t’abonnes, le paiement est entièrement géré par <strong>l’App Store d’Apple ou Google Play<\/strong>. Nous ne voyons jamais ta carte, ton adresse de facturation ni ton nom complet. Nous recevons la confirmation qu’un abonnement est actif, par RevenueCat, qui gère l’état des abonnements pour nous. Si tu as un compte, RevenueCat range cet abonnement sous l’identifiant de ton compte, pour qu’il te suive sur un autre téléphone.<\/p><p>Rien d’autre n’est jamais vendu dans l’appli.<\/p><h3>3.7 Les mises à jour de l’appli<\/h3><p>À chaque lancement, l’appli demande à Expo s’il existe une mise à jour. La demande contient un identifiant tiré au hasard à l’installation, le système de ton téléphone et la version de l’appli. Si l’appli a planté au démarrage, la demande suivante contient aussi le texte de cette erreur. Elle ne dit rien de toi ni de ton foyer.<\/p><h2>4. Ce que nous ne collectons pas<\/h2><p>Cette liste compte autant que la précédente.<\/p><ul><li><strong>Pas de publicité.<\/strong> Pas de pub, pas de régie publicitaire, pas d’identifiant publicitaire (IDFA, identifiant publicitaire Android), pas de kit de mesure publicitaire.<\/li><li><strong>Aucune analyse du comportement des enfants.<\/strong> Pas de PostHog, pas d’Amplitude, pas de Firebase Analytics, aucun flux d’événements sur ce qu’un enfant a fait. C’est une décision délibérée, et elle est consignée dans nos documents techniques, pour qu’un futur développeur la lise comme une décision et non comme un oubli.<\/li><li><strong>Aucune donnée de localisation.<\/strong> Jamais, sous aucune forme.<\/li><li><strong>Pas de contacts, pas de photothèque, et pas d’accès au micro, sauf pendant l’enregistrement d’une récitation choisie par l’apprenant.<\/strong><\/li><li><strong>Aucune vente ni aucun partage de données personnelles<\/strong>, au sens que ces termes ont dans le California Consumer Privacy Act ou toute loi comparable. Nous ne vendons pas de données, et nous ne les partageons pas pour de la publicité comportementale entre services.<\/li><li><strong>Pas de fonctions sociales, pas de messagerie, pas de recherche d’amis, aucun contenu échangé entre foyers.<\/strong> La ligue affiche des prénoms et rien d’autre : pas de photo, pas de message, et aucun moyen de trouver ou de contacter quelqu’un.<\/li><\/ul><h2>5. La vie privée des enfants<\/h2><p>Nūr est fait pour les familles, et conçu pour qu’un enfant puisse l’utiliser sans qu’aucun service n’apprenne jamais qui il est.<\/p><p><strong>Un enfant n’a jamais de compte.<\/strong> Un apprenant est un profil dans le foyer de son parent, pas un identifiant de connexion. Seul un parent peut créer un compte. Une famille peut verrouiller les réglages, les enregistrements et les commandes du compte par un code PIN, qu’elle active dans les Réglages.<\/p><p><strong>Un parent fournit la seule information sur un enfant, et elle est minimale :<\/strong> un prénom et un âge. Nous demandons l’âge parce que l’appli n’enseigne pas et ne parle pas de la même façon à quelqu’un de quatre ans et à un adulte, et non pour établir le profil de qui que ce soit. Nous ne demandons jamais à un enfant une adresse e-mail, un numéro de téléphone, une photo, un nom de famille, ni rien qui puisse l’identifier en dehors de l’appli.<\/p><p><strong>Les enregistrements de la voix d’un enfant ne quittent jamais l’appareil<\/strong> (section 3.3). C’est l’engagement de confidentialité le plus fort du produit, et celui sur lequel nous te demandons de nous juger.<\/p><p><strong>Nous n’utilisons pas d’identifiants persistants pour établir le profil d’un enfant ni pour lui montrer de la publicité<\/strong>, ce que le Children’s Online Privacy Protection Act (COPPA) et l’article 8 du RGPD existent pour encadrer.<\/p><p>Si tu penses qu’un enfant nous a donné des informations directement, ce que l’appli ne permet pas, écris-nous et nous les effacerons.<\/p><h2>6. Nos bases légales (RGPD, Union européenne et Royaume-Uni)<\/h2><table><thead><tr><th>Quoi<\/th><th>Base légale<\/th><\/tr><\/thead><tbody><tr><td>Garder ton compte pour que tu puisses te reconnecter<\/td><td>L’exécution d’un contrat avec toi<\/td><\/tr><tr><td>Stocker le plan de ton foyer pour pouvoir le restaurer<\/td><td>L’exécution d’un contrat avec toi<\/td><\/tr><tr><td>Les rapports de plantage<\/td><td>Notre intérêt légitime à faire fonctionner l’appli, mis en balance par le retrait de chaque identifiant<\/td><\/tr><tr><td>L’état de l’abonnement<\/td><td>L’exécution d’un contrat avec toi<\/td><\/tr><\/tbody><\/table><p>Quand des informations sur un enfant sont traitées, elles sont fournies par le titulaire de l’autorité parentale, qui est le titulaire de notre compte.<\/p><h2>7. Qui d’autre touche à tes données<\/h2><p>Nous faisons appel à un petit nombre de sous-traitants, chacun pour une seule tâche.<\/p><table><thead><tr><th>Sous-traitant<\/th><th>Ce qu’il fait<\/th><th>Ce qu’il reçoit<\/th><\/tr><\/thead><tbody><tr><td><strong>Supabase<\/strong><\/td><td>L’authentification, et la base de données qui contient le plan de ton foyer<\/td><td>L’adresse e-mail, le mot de passe haché, le document du plan décrit à la section 3.2, et avec la connexion Google le nom et l’adresse de la photo de ton compte Google<\/td><\/tr><tr><td><strong>Sentry<\/strong><\/td><td>Les rapports de plantage<\/td><td>Des données techniques de plantage, débarrassées de tout identifiant<\/td><\/tr><tr><td><strong>RevenueCat<\/strong><\/td><td>L’état de l’abonnement<\/td><td>Un identifiant d’abonné, anonyme ou celui de ton compte si tu en as un, et le reçu d’achat de la boutique<\/td><\/tr><tr><td><strong>Resend<\/strong><\/td><td>L’envoi du code qui te permet de choisir un nouveau mot de passe<\/td><td>Ton adresse e-mail et le code, seulement quand tu en demandes un<\/td><\/tr><tr><td><strong>Expo<\/strong><\/td><td>Les mises à jour de l’appli<\/td><td>Un identifiant d’installation tiré au hasard, le système du téléphone, la version de l’appli et, après un plantage au démarrage, le texte de l’erreur<\/td><\/tr><tr><td><strong>Apple / Google<\/strong><\/td><td>Le paiement, la connexion si tu la choisis, et l’annulation de cette connexion quand tu supprimes ton compte<\/td><td>Ce que leurs propres conditions décrivent ; nous ne voyons jamais les données de paiement<\/td><\/tr><\/tbody><\/table><p>Nous ne donnons tes données à personne d’autre. Nous les communiquerions si une décision de justice valable nous y obligeait, et nous te préviendrions, sauf si cela nous était interdit.<\/p><h2>8. Où elles sont stockées, et combien de temps<\/h2><p>Ton compte et le plan de ton foyer sont stockés sur l’infrastructure de Supabase. Les enregistrements ne sont stockés que sur ton propre appareil.<\/p><p>Nous gardons ton compte et son plan <strong>aussi longtemps que ton compte existe<\/strong>. Quand tu supprimes ton compte, les deux sont effacés (section 9). Deux choses restent, parce qu’aucune ne permet de te retrouver : les rapports de plantage, que Sentry garde pendant une durée limitée puis supprime ; et l’état de ton abonnement chez RevenueCat, sous un identifiant qui ne renvoie plus à aucun compte (écris-nous avec ton reçu d’achat et nous le ferons effacer).<\/p><h2>9. Tes droits, et comment les exercer<\/h2><p><strong>L’effacement, sans rien nous demander.<\/strong> La suppression du compte est intégrée à Nūr. Dans l’onglet Profil, ouvre les Réglages, va dans ton compte, et choisis de le fermer. Cela supprime ton compte et le plan de ton foyer de notre base de données, et efface tout sur l’appareil, enregistrements compris. C’est irréversible. Si ton foyer n’a jamais créé de compte, la même commande efface quand même l’appareil. C’est le chemin principal. Sans l’appli, tu peux aussi demander la suppression par e-mail (plus bas), depuis l’adresse de ton compte.<\/p><p>Deux choses à savoir avant de l’utiliser :<\/p><ul><li><strong>Si ta session est fermée, mais que le plan de ton foyer a déjà été enregistré sur un compte, nous te demanderons d’abord de te connecter.<\/strong> Nous pourrions vider ton téléphone sans cela, mais notre copie existerait encore, et nous t’aurions dit le contraire.<\/li><li><strong>Supprimer ton compte n’annule pas un abonnement.<\/strong> C’est Apple ou Google qui te facture, pas nous. Résilie-le d’abord : sur Android, dans l’app Google Play, Paiements et abonnements, puis Abonnements ; sur iPhone, dans Réglages, ton nom, puis Abonnements. Nous ne pouvons pas le faire à ta place.<\/li><\/ul><p>Tu as aussi le droit d’<strong>accéder<\/strong> aux informations que nous détenons, de les faire <strong>rectifier<\/strong>, de les <strong>exporter<\/strong> dans un format portable, de t’<strong>opposer<\/strong> à un traitement fondé sur l’intérêt légitime, et de <strong>porter réclamation<\/strong> auprès de ton autorité de protection des données : dans l’Union européenne, ton autorité nationale ; au Royaume-Uni, l’Information Commissioner’s Office.<\/p><p>Pour exercer l’un de ces droits, écris à <strong><a href=\"mailto:ahmed.agoummadane@gmail.com\">ahmed.agoummadane@gmail.com<\/a><\/strong>. Nous répondons sous 30 jours.<\/p><h2>10. Sécurité<\/h2><p>Les mots de passe sont hachés par notre fournisseur d’authentification ; nous ne les stockons ni ne les transmettons jamais sous une forme lisible. Chaque requête entre l’appli et notre base de données passe par TLS. L’accès au plan de ton foyer est contrôlé par la base de données elle-même, avec des règles de sécurité au niveau de chaque ligne : un compte ne peut pas lire celui d’un autre, et ce n’est pas laissé au bon fonctionnement de l’appli.<\/p><p>Aucun système n’est parfait, et nous ne prétendrons pas le contraire. Si nous découvrons un jour une faille qui touche tes données, nous te préviendrons, ainsi que l’autorité compétente, dans les délais que la loi exige.<\/p><h2>11. Transferts internationaux<\/h2><p>Nos sous-traitants peuvent stocker ou traiter des données hors de ton pays, notamment aux États-Unis. Quand cela concerne des données personnelles venant du Royaume-Uni ou de l’Union européenne, ces transferts reposent sur les clauses contractuelles types de la Commission européenne ou sur une décision d’adéquation, comme le prévoient les conditions de chaque sous-traitant.<\/p><h2>12. Modifications de cette politique<\/h2><p>Si nous modifions cette politique, nous mettrons à jour la date en haut de la page. Si une modification change de façon importante ce que nous collectons ou qui le reçoit, nous te le dirons dans l’appli avant qu’elle ne s’applique.<\/p><h2>13. Contact<\/h2><p><strong>E-mail :<\/strong> <a href=\"mailto:ahmed.agoummadane@gmail.com\">ahmed.agoummadane@gmail.com<\/a><\/p><h2 id=\"cookies\">14. Ce site, getnurapp.com<\/h2><p>Cette section concerne le site getnurapp.com, pas l’appli.<\/p><p><strong>Mesure d’audience, seulement avec ton accord.<\/strong> À ta première visite, un bandeau te demande si tu acceptes que nous mesurions ta visite avec Google Analytics. Si tu refuses, rien n’est mesuré et aucun cookie de mesure n’est déposé. Si tu acceptes, Google Analytics dépose ses cookies et nous dit, sans te nommer, quelles pages sont lues, d’où viennent les visites (un moteur de recherche, un assistant comme ChatGPT, un lien) et depuis quel type d’appareil. Les fonctions publicitaires de Google Analytics sont désactivées.<\/p><p><strong>Qui reçoit ces données.<\/strong> Google Ireland Limited, avec Google LLC aux États-Unis. Le transfert vers les États-Unis s’appuie sur le cadre de protection des données entre l’Union européenne et les États-Unis (Data Privacy Framework), auquel Google adhère.<\/p><p><strong>Combien de temps.<\/strong> Ton choix est gardé 6 mois, puis le bandeau te le redemande. Les données de mesure sont gardées 14 mois dans Google Analytics.<\/p><p><strong>Changer d’avis.<\/strong> Le lien « Gérer les cookies », en bas de chaque page, rouvre le bandeau. Retirer ton accord est aussi simple que de le donner.<\/p><p><strong>Base légale.<\/strong> Ton consentement (article 6, paragraphe 1, point a, du RGPD, et article 82 de la loi Informatique et Libertés).<\/p><p><strong>Ce que le site garde sur ton appareil.<\/strong> Ton choix sur les cookies, dans le stockage de ton navigateur. Rien d’autre.<\/p>"}, "en": {"slug": "privacy", "title": "Privacy Policy", "metaTitle": "Privacy Policy · Nūr", "metaDesc": "Nūr works without an account, your recordings never leave your phone, and you can delete everything. What Nūr handles, in detail, and your rights.", "meta": "Last updated: 25 November 2026", "body": "<p>The <a data-doc=\"privacy\" data-doc-lang=\"fr\">French version<\/a> of this policy is the reference. This English text is a faithful copy of it.<\/p><h2>The short version<\/h2><ul><li><strong>Nūr works without an account.<\/strong> You can install it, set up your family and learn for as long as you like without giving us anything at all.<\/li><li><strong>Recordings never leave your phone.<\/strong> Not to us, not to anyone. They are stored in the app's private storage on your device and are never uploaded.<\/li><li><strong>A child never gets an account.<\/strong> Only a parent does. Everything about a child that Nūr holds was typed in by their parent: a first name and an age.<\/li><li><strong>No ads. No advertising identifiers. No behavioural tracking of children.<\/strong> We do not use analytics products that profile people, and we never will for children.<\/li><li><strong>You can delete everything from inside the app<\/strong>, in two taps, without emailing anybody.<\/li><\/ul><p>The rest of this document is the detail behind those five sentences.<\/p><h2>1. Who we are<\/h2><p>Nūr is made by Ahmed Agoummadane (\"we\", \"us\"). For anything in this policy, including a request to delete your data, write to <strong><a href=\"mailto:ahmed.agoummadane@gmail.com\">ahmed.agoummadane@gmail.com<\/a><\/strong>.<\/p><p>On the App Store and on Google Play alike, Nūr is published under this name.<\/p><p>For the purposes of the UK and EU General Data Protection Regulation, we are the data controller for the information described below.<\/p><h2>2. Nūr works without an account<\/h2><p>This matters enough to be its own section. Nūr is offline-first: your family's progress lives on your phone, and the app is complete without a server.<\/p><p>If you never create an account:<\/p><ul><li>We hold <strong>nothing<\/strong> about you or anyone in your household.<\/li><li>Your family's plan, progress, recordings and settings stay on your device.<\/li><li>Losing or wiping the phone loses them, because there is no copy anywhere else.<\/li><\/ul><p>An account exists for exactly one reason: so that a new phone can recover your family's progress. Creating one is your choice and you can make it at any time, or never.<\/p><h2>3. What we collect, and only when<\/h2><h3>3.1 Your account — only if you create one<\/h3><table><thead><tr><th>What<\/th><th>Why<\/th><th>Who holds it<\/th><\/tr><\/thead><tbody><tr><td>Your email address<\/td><td>To identify your account and let you sign back in<\/td><td>Supabase<\/td><\/tr><tr><td>Your password<\/td><td>To protect the account. We never see it — it is hashed by our authentication provider before storage<\/td><td>Supabase<\/td><\/tr><\/tbody><\/table><p>If you sign in with Apple or Google instead, we receive what that provider sends us. Apple sends an email address and an account identifier. Google also sends the name on your Google account and the address of its profile picture: Supabase keeps them with your account, and Nūr never uses them. If you use Apple's <strong>Hide My Email<\/strong>, we receive a relay address and never your real one. We do not receive your password from either.<\/p><p>If you sign in with Apple, we also keep a token Apple gives us, somewhere the app cannot read. It has one use: when you delete your account, we hand it back to Apple so that Nūr leaves your \"Sign in with Apple\" list. It is deleted with your account.<\/p><h3>3.2 Your family's plan — only if you have an account<\/h3><p>When you have an account, the app saves one document to our database so it can be restored on another phone. It contains:<\/p><ul><li>Each learner's <strong>first name<\/strong>, <strong>age<\/strong>, and chosen avatar colour<\/li><li>Where each learner has reached in the course, and their placement result<\/li><li>Stars, streaks, hearts, garden items, story progress and league standing<\/li><li>Your household's chosen intentions, and your reminder time<\/li><\/ul><p>That is the whole list. It is stored as a single document belonging to your account, and database rules ensure that no other account can read it.<\/p><p><strong>What is deliberately excluded from that document:<\/strong><\/p><ul><li><strong>Recordings.<\/strong> See below — they never travel.<\/li><li>Your account identity itself, which is what the document is stored <em>under<\/em>.<\/li><\/ul><h3>3.3 Recordings — these never leave your device<\/h3><p>When a learner recites, Nūr can record their voice so a parent can listen back.<\/p><p><strong>Those recordings are never uploaded — not to our servers, not to a third party, not anywhere.<\/strong> They are written to the app's private storage on your phone and stay there. Our database has no table, column or storage bucket that could hold one, by design and on purpose.<\/p><p>In Settings, on a learner's page, you can listen to their recordings again and choose to keep some. The ones you do not keep are erased after 30 days. All of them stay on this phone.<\/p><p>The consequence is real and we accept it: <strong>a lost, reset or replaced phone loses every recording permanently.<\/strong> Restoring your account brings back progress, never audio.<\/p><h3>3.4 Reminders<\/h3><p>The daily practice reminder, and the one that tells you 2 days before a free trial ends, are scheduled <strong>by your phone, on your phone<\/strong>. There is no push server, no device token sent to us, and no record anywhere of whether you opened them. Turning them on tells us nothing, because nothing is sent.<\/p><h3>3.5 Crash reports<\/h3><p>If the app crashes, we receive a technical report so we can fix it. Those reports carry the error, the line of code, the app version and the device model.<\/p><p>They are <strong>scrubbed of user identifiers<\/strong>: no email address, no account identifier, no learner name, no recording, and nothing a learner typed or said. Alongside them, the app keeps simple counters on your own device, which you can see in Settings and which are not transmitted.<\/p><p>Our crash reporting provider is Sentry.<\/p><h3>3.6 Subscriptions<\/h3><p>If you subscribe, the payment is handled entirely by <strong>Apple's App Store or Google Play<\/strong>. We never see your card, your billing address or your full name. We receive confirmation that a subscription is active, through RevenueCat, which manages subscription state for us. If you have an account, RevenueCat files that subscription under your account's identifier, so it follows you to another phone.<\/p><p>Nothing else is ever sold inside the app.<\/p><h3>3.7 App updates<\/h3><p>Each time it opens, the app asks Expo whether an update exists. The request carries an id drawn at random when the app was installed, your phone's operating system and the app's version. If the app crashed while starting, the next request also carries the text of that error. It says nothing about you or your household.<\/p><h2>4. What we do not collect<\/h2><p>We think this list is as important as the one above.<\/p><ul><li><strong>No advertising.<\/strong> No ads, no ad networks, no advertising identifiers (IDFA, Android Advertising ID), no ad measurement SDKs.<\/li><li><strong>No behavioural analytics on children.<\/strong> No PostHog, no Amplitude, no Firebase Analytics, no event stream of what a child did. This was a deliberate decision and it is written down in our engineering records, so that a future engineer reads it as a decision rather than as a gap.<\/li><li><strong>No location data.<\/strong> Ever, in any form.<\/li><li><strong>No contacts, no photo library, no microphone access except while a learner is actively recording a recitation they chose to record.<\/strong><\/li><li><strong>No selling or sharing of personal information<\/strong>, in the sense those terms carry under the California Consumer Privacy Act or any comparable law. We do not sell data, and we do not share it for cross-context behavioural advertising.<\/li><li><strong>No social features, no messaging, no friend-finding, no user-generated content between households.<\/strong> The league shows first names and nothing else: no photos, no messages, and no way to find or contact anyone.<\/li><\/ul><h2>5. Children's privacy<\/h2><p>Nūr is built for families and is designed so that a child can use it without a service ever learning who they are.<\/p><p><strong>No child ever has an account.<\/strong> A learner is a profile inside their parent's household, not a login. Only a parent can create an account. A family can lock the settings, the recordings and the account controls with a PIN, which it switches on in Settings.<\/p><p><strong>A parent provides the only information about a child, and it is minimal:<\/strong> a first name and an age. We ask for an age because the app changes how it teaches and how it speaks for a four-year-old versus an adult, not to profile anyone. We never ask a child for an email address, a phone number, a photograph, a surname, or anything that could identify them outside the app.<\/p><p><strong>Recordings of a child's voice never leave the device<\/strong> (section 3.3). This is the strongest privacy commitment in the product and the one we would ask you to judge us on.<\/p><p><strong>We do not use persistent identifiers to build a profile of a child or to serve advertising<\/strong>, which is the practice the Children's Online Privacy Protection Act (COPPA) and Article 8 of the GDPR exist to police.<\/p><p>If you believe a child has given us information directly — which the app provides no way to do — write to us and we will delete it.<\/p><h2>6. Our legal bases (UK/EU GDPR)<\/h2><table><thead><tr><th>What<\/th><th>Legal basis<\/th><\/tr><\/thead><tbody><tr><td>Holding your account so you can sign back in<\/td><td>Performance of a contract with you<\/td><\/tr><tr><td>Storing your family's plan so it can be restored<\/td><td>Performance of a contract with you<\/td><\/tr><tr><td>Crash reports<\/td><td>Our legitimate interest in a working app, balanced by scrubbing every identifier<\/td><\/tr><tr><td>Subscription status<\/td><td>Performance of a contract with you<\/td><\/tr><\/tbody><\/table><p>Where a child's information is processed, it is provided by the holder of parental responsibility, who is our account holder.<\/p><h2>7. Who else touches your data<\/h2><p>We use a small number of processors, and we use them for one job each.<\/p><table><thead><tr><th>Processor<\/th><th>What they do<\/th><th>What they receive<\/th><\/tr><\/thead><tbody><tr><td><strong>Supabase<\/strong><\/td><td>Authentication and the database holding your family's plan<\/td><td>Email address, hashed password, the plan document in section 3.2, and with Google sign-in the name and picture address of your Google account<\/td><\/tr><tr><td><strong>Sentry<\/strong><\/td><td>Crash reports<\/td><td>Technical crash data, scrubbed of identifiers<\/td><\/tr><tr><td><strong>RevenueCat<\/strong><\/td><td>Subscription status<\/td><td>A subscriber identifier, anonymous or your account's if you have one, and the store's purchase receipt<\/td><\/tr><tr><td><strong>Resend<\/strong><\/td><td>Sending the code that lets you choose a new password<\/td><td>Your email address and the code, only when you ask for one<\/td><\/tr><tr><td><strong>Expo<\/strong><\/td><td>App updates<\/td><td>A random installation id, the phone's operating system, the app's version and, after a crash at start-up, the error's text<\/td><\/tr><tr><td><strong>Apple / Google<\/strong><\/td><td>Payment, sign-in if you choose it, and cancelling that sign-in when you delete your account<\/td><td>Whatever their own terms describe; we never see payment details<\/td><\/tr><\/tbody><\/table><p>We do not give your data to anyone else. We would disclose it if compelled by a valid legal order, and we would tell you unless prohibited from doing so.<\/p><h2>8. Where it is stored, and for how long<\/h2><p>Your account and your family's plan are stored on Supabase's infrastructure. Recordings are stored only on your own device.<\/p><p>We keep your account and its plan <strong>for as long as your account exists<\/strong>. When you delete your account, both are deleted (section 9). Two things stay, because neither can lead back to you: crash reports, which Sentry keeps for a limited time and then discards; and your subscription status at RevenueCat, under an identifier that no longer points to any account (write to us with your purchase receipt and we will have it erased).<\/p><h2>9. Your rights, and how to use them<\/h2><p><strong>Deletion, without asking us.<\/strong> Nūr has account deletion built in. In the Profile tab, open Settings, go to your account, and choose to delete it. This removes your account and your family's plan from our database, and wipes everything on the device including recordings. It cannot be undone. If your household never made an account, the same control still wipes the device. This is the main way. Without the app, you can also ask for deletion by email (below), from your account's address.<\/p><p>Two things worth knowing before you use it:<\/p><ul><li><strong>If you are signed out but your family's plan was once saved to an account, we will ask you to sign in first.<\/strong> We could empty your phone without it, but then our copy would still be there and we would have told you otherwise.<\/li><li><strong>Deleting your account does not cancel a subscription.<\/strong> Apple or Google bills you, not us. Cancel it first: on Android, in the Google Play app, Payments &amp; subscriptions, then Subscriptions; on iPhone, in Settings, your name, then Subscriptions. We cannot do it for you.<\/li><\/ul><p>You also have the right to <strong>access<\/strong> the information we hold, to have it <strong>corrected<\/strong>, to have it <strong>exported<\/strong> in a portable form, to <strong>object<\/strong> to processing based on legitimate interests, and to <strong>complain<\/strong> to your data protection authority — in the EU, your national authority; in the UK, the Information Commissioner's Office.<\/p><p>To exercise any of these, write to <strong><a href=\"mailto:ahmed.agoummadane@gmail.com\">ahmed.agoummadane@gmail.com<\/a><\/strong>. We answer within 30 days.<\/p><h2>10. Security<\/h2><p>Passwords are hashed by our authentication provider and never stored or transmitted in a readable form by us. Every request between the app and our database travels over TLS. Access to your family's plan is enforced at the database itself by row-level security rules, so one account cannot read another's — this is not left to the app to get right.<\/p><p>No system is perfect, and we will not claim otherwise. If we ever discover a breach affecting your data, we will tell you and the relevant authority within the timeframes the law requires.<\/p><h2>11. International transfers<\/h2><p>Our processors may store or process data outside your country, including in the United States. Where that involves personal data from the UK or EU, those transfers rely on the European Commission's Standard Contractual Clauses or an adequacy decision, as set out in each processor's own terms.<\/p><h2>12. Changes to this policy<\/h2><p>If we change this policy we will update the date at the top. If a change materially affects what we collect or who receives it, we will tell you in the app before it takes effect.<\/p><h2>13. Contact<\/h2><p><strong>Email:<\/strong> <a href=\"mailto:ahmed.agoummadane@gmail.com\">ahmed.agoummadane@gmail.com<\/a><\/p><h2 id=\"cookies\">14. This site, getnurapp.com<\/h2><p>This section is about the getnurapp.com website, not the app.<\/p><p><strong>Visit counting, only with your consent.<\/strong> On your first visit, a banner asks whether you agree to us measuring your visit with Google Analytics. If you decline, nothing is measured and no analytics cookie is set. If you accept, Google Analytics sets its cookies and tells us, without naming you, which pages are read, where visits come from (a search engine, an assistant such as ChatGPT, a link) and what kind of device they use. Google Analytics’ advertising features are turned off.<\/p><p><strong>Who receives this data.<\/strong> Google Ireland Limited, with Google LLC in the United States. The transfer to the United States relies on the EU-U.S. Data Privacy Framework, which Google has joined.<\/p><p><strong>How long.<\/strong> Your choice is kept for 6 months, then the banner asks again. Analytics data is kept for 14 months in Google Analytics.<\/p><p><strong>Changing your mind.<\/strong> The “Manage cookies” link at the bottom of every page opens the banner again. Withdrawing your consent is as easy as giving it.<\/p><p><strong>Legal basis.<\/strong> Your consent (GDPR article 6(1)(a), and article 82 of the French Data Protection Act).<\/p><p><strong>What the site keeps on your device.<\/strong> Your cookie choice, in your browser’s storage. Nothing else.<\/p>"}}, {"id": "terms", "fr": {"slug": "conditions", "title": "Conditions d’utilisation", "metaTitle": "Conditions d’utilisation · Nūr", "metaDesc": "Les conditions d’utilisation de l’appli Nūr : le compte, l’abonnement, tes enregistrements, et ce que chacun s’engage à faire.", "meta": "Dernière mise à jour : 25 novembre 2026", "body": "<p>Ce texte français est la version de référence. La <a data-doc=\"terms\" data-doc-lang=\"en\">version anglaise<\/a> en est une traduction fidèle.<\/p><h2>En bref<\/h2><ul><li>C’est <strong>un parent ou un autre adulte<\/strong> qui tient le compte. Les enfants apprennent à l’intérieur ; ils n’en ont jamais un à eux.<\/li><li>Nūr est <strong>une aide à l’apprentissage<\/strong>, pas un enseignant, et y terminer quoi que ce soit n’est un diplôme d’aucune sorte.<\/li><li><strong>Tes enregistrements t’appartiennent.<\/strong> Ils restent sur ton téléphone, et nous ne revendiquons aucun droit sur eux.<\/li><li>Les abonnements sont facturés par <strong>Apple ou Google<\/strong>, et c’est là que tu les résilies.<\/li><li>Tu peux <strong>supprimer ton compte et tout ce qu’il contient<\/strong> depuis l’appli.<\/li><\/ul><h2>1. Accord<\/h2><p>Ces Conditions sont conclues entre toi et Ahmed Agoummadane (« nous ») et régissent ton utilisation de l’application mobile Nūr. En utilisant Nūr, tu les acceptes. Si tu ne les acceptes pas, n’utilise pas l’appli.<\/p><p>Notre <a data-doc=\"privacy\" data-doc-lang=\"fr\">Politique de confidentialité<\/a> fait partie de ces Conditions.<\/p><h2>2. Qui peut utiliser Nūr<\/h2><p>Tu dois avoir <strong>18 ans, ou l’âge de la majorité là où tu vis<\/strong>, pour créer un compte et accepter ces Conditions.<\/p><p>Les enfants utilisent Nūr <strong>dans le compte et sous la surveillance d’un parent ou d’un tuteur<\/strong>. Un enfant ne peut pas créer de compte ni s’abonner. Pour qu’un enfant n’atteigne pas le compte ni les réglages, une famille active un code PIN dans les Réglages. Si tu installes Nūr pour un enfant, tu confirmes que tu exerces l’autorité parentale à son égard, et tu acceptes ces Conditions en son nom.<\/p><h2>3. Ton compte<\/h2><p>Tu peux utiliser Nūr sans compte. Si tu en crées un :<\/p><ul><li>Garde ton mot de passe pour toi. Tu es responsable de ce qui se passe sous ton compte.<\/li><li>Donne-nous une adresse où tu reçois vraiment tes e-mails, pour pouvoir récupérer l’accès.<\/li><li>Dis-nous si tu penses que quelqu’un d’autre utilise ton compte.<\/li><\/ul><p>Un compte existe pour qu’un nouveau téléphone puisse retrouver la progression de ta famille. Il n’est pas nécessaire pour apprendre.<\/p><h2>4. Abonnements et paiement<\/h2><p>Certaines parties de Nūr demandent un abonnement payant.<\/p><ul><li><strong>C’est Apple ou Google qui te facture<\/strong>, par la boutique où tu as installé l’appli, selon leurs conditions de paiement. Nous ne touchons jamais à ta carte.<\/li><li>Un abonnement <strong>se renouvelle automatiquement<\/strong> jusqu’à ce que tu le résilies. Résilie-le dans les réglages de ton compte Apple ou Google, pas auprès de nous, car nous ne pouvons pas le résilier à ta place.<\/li><li>Résilier arrête le prochain renouvellement. Cela ne raccourcit pas la période que tu as déjà payée.<\/li><li><strong>Les remboursements sont gérés par Apple ou Google<\/strong>, selon leurs propres règles. Si tu penses qu’un paiement a été prélevé par erreur, commence par là ; écris-nous aussi, et nous t’aiderons quand nous le pourrons.<\/li><li>Si nous changeons le prix, nous te le dirons avant qu’il ne s’applique, et tu pourras résilier.<\/li><\/ul><p>Rien d’autre n’est vendu dans l’appli. Quand l’appli renvoie vers des livres ou d’autres produits, ils sont vendus sur notre site, selon des conditions distinctes.<\/p><h2>5. Le contenu religieux, et comment il est relu<\/h2><p>Nūr enseigne l’écriture arabe, la récitation du Coran, des histoires et le bon comportement. Nous prenons l’exactitude de ce contenu au sérieux, et deux engagements en découlent.<\/p><p><strong>Nous ne publions aucun texte coranique, aucune récitation, aucune question ni aucun contenu d’enseignement que des savants qualifiés n’ont pas relu.<\/strong> Cette relecture a lieu avant la publication, et elle couvre les passages en arabe, leurs translittérations et les questions posées à leur sujet.<\/p><p><strong>Les articles de conseils pour les parents sont nos propres textes éditoriaux et ne font pas partie de cette relecture.<\/strong> Quand nous disons que notre contenu coranique est relu par des savants, cela couvre le contenu d’apprentissage, jamais les articles.<\/p><p>L’audio de récitation est le murattal du Cheikh Maḥmūd Khalīl al-Ḥuṣarī, issu de QUL. Les crédits de chaque source audio et visuelle figurent dans l’appli.<\/p><p><strong>Si tu trouves une erreur dans un contenu coranique ou religieux, dis-le-nous à <a href=\"mailto:ahmed.agoummadane@gmail.com\">ahmed.agoummadane@gmail.com<\/a>.<\/strong> Nous la corrigerons et, quand c’est important, nous le dirons. Nous préférons l’apprendre que l’ignorer.<\/p><h2>6. Ce que Nūr n’est pas<\/h2><p>Nūr est une aide à l’apprentissage. L’utiliser, terminer une unité, atteindre une étape ou tenir une série :<\/p><ul><li>n’est <strong>pas un diplôme, une ijāza, une certification ni une habilitation<\/strong> d’aucune sorte ;<\/li><li>ne fait <strong>pas<\/strong> de qui que ce soit un ḥāfiẓ ou un qāriʾ ;<\/li><li><strong>ne remplace pas un enseignant<\/strong>, un maktab, une madrasa ou un savant.<\/li><\/ul><p>Quand l’appli te montre comment un apprenant progresse, c’est notre meilleure lecture de ce qu’il a fait dans l’appli. Ce n’est pas une évaluation d’une personne, et nous ne la présentons pas comme telle.<\/p><h2>7. Les enregistrements<\/h2><p>Les enregistrements d’un apprenant t’appartiennent. Ils sont stockés sur ton propre appareil et ne nous sont jamais envoyés (voir la <a data-doc=\"privacy\" data-doc-lang=\"fr\">Politique de confidentialité<\/a>, section 3.3). Nous ne revendiquons aucune licence sur eux, puisque nous ne les recevons jamais.<\/p><p>Comme ils ne vivent que sur ton téléphone, <strong>perdre, réinitialiser ou remplacer le téléphone les fait disparaître définitivement.<\/strong> Dans les Réglages, tu peux garder un enregistrement pour qu’il ne soit pas effacé au bout de 30 jours. Il reste sur ce téléphone.<\/p><h2>8. Comment tu peux utiliser Nūr<\/h2><p>Merci de ne pas :<\/p><ul><li>désosser, décompiler ou modifier l’appli, sauf là où la loi te le permet ;<\/li><li>contourner l’abonnement, le code PIN de parent ou tout autre contrôle ;<\/li><li>utiliser l’appli pour quoi que ce soit d’illégal ;<\/li><li>revendre, redistribuer ou diffuser publiquement le contenu de l’appli, y compris l’audio et les illustrations, en dehors de ton propre foyer ;<\/li><li>accéder à nos serveurs de façon automatisée, ou tenter d’atteindre les données d’un autre foyer.<\/li><\/ul><p>Nous pouvons suspendre ou fermer un compte qui fait ces choses.<\/p><h2>9. Notre contenu et le tien<\/h2><p>L’appli — son code, son design, ses illustrations, sa mascotte, sa production audio, la structure de son parcours, ses textes et sa marque — nous appartient ou appartient à nos concédants, et elle est protégée par le droit d’auteur et d’autres droits. Ces Conditions te donnent une licence personnelle et non transférable pour l’utiliser dans ton propre foyer, et rien de plus.<\/p><p>Le texte du Coran lui-même n’appartient à personne et appartient à tous. Rien ici ne revendique le moindre droit sur lui.<\/p><h2>10. Supprimer ton compte<\/h2><p>Tu peux supprimer ton compte depuis l’appli : dans l’onglet Profil, ouvre les Réglages, puis ton compte. Cela supprime ton compte et le plan de ta famille de nos serveurs, et efface tout sur l’appareil, enregistrements compris.<\/p><p><strong>C’est irréversible<\/strong>, et nous n’avons aucune sauvegarde à restaurer. Prends le temps d’y réfléchir.<\/p><h2>11. Disponibilité et changements<\/h2><p>Nous travaillons à garder Nūr disponible et juste, mais nous ne promettons pas qu’il fonctionnera sans interruption ni sans erreur. Nous pouvons modifier, ajouter ou retirer des fonctions, et nous pouvons cesser de proposer l’appli. Si nous arrêtons, nous te préviendrons dans un délai raisonnable, et nous ne te facturerons pas une période d’abonnement que tu ne peux pas utiliser.<\/p><h2>12. Garanties<\/h2><p>Dans toute la mesure permise par la loi, Nūr est fourni <strong>en l’état<\/strong>. Nous ne donnons aucune garantie au-delà de celles qui ne peuvent pas être exclues, et nous ne garantissons pas que l’appli atteindra un résultat d’apprentissage particulier.<\/p><p>Rien dans ces Conditions ne limite tes droits de consommateur selon la loi du pays où tu vis, y compris toute garantie légale à laquelle on ne peut pas renoncer.<\/p><h2>13. Responsabilité<\/h2><p>Dans toute la mesure permise par la loi, nous ne sommes pas responsables des pertes indirectes, accessoires, particulières ou consécutives, ni des pertes de données ou de profits, qui découleraient de ton utilisation de Nūr.<\/p><p>Quand notre responsabilité est engagée, elle est limitée au montant que tu nous as payé au cours des douze mois précédant la réclamation.<\/p><p>Cette section n’exclut pas la responsabilité en cas de décès ou de dommage corporel causé par une négligence, en cas de fraude, ni pour tout ce qui ne peut pas être exclu légalement.<\/p><h2>14. Fin de ces Conditions<\/h2><p>Tu peux arrêter d’utiliser Nūr et supprimer ton compte à tout moment. Nous pouvons mettre fin à ton accès si tu enfreins ces Conditions de façon importante. Les sections qui, par nature, doivent survivre — propriété, garanties, responsabilité, droit applicable — survivent.<\/p><h2>15. Modifications de ces Conditions<\/h2><p>Si nous modifions ces Conditions, nous mettrons à jour la date en haut de la page, et nous te le dirons dans l’appli avant qu’une modification importante ne s’applique. Continuer à utiliser Nūr ensuite signifie que tu acceptes la modification.<\/p><h2>16. Droit applicable<\/h2><p>Ces Conditions sont régies par le droit français. Les litiges seront portés devant les tribunaux français, sauf si la loi de ton pays de résidence te donne le droit d’agir devant les tiens.<\/p><h2>17. Contact<\/h2><p><strong>E-mail :<\/strong> <a href=\"mailto:ahmed.agoummadane@gmail.com\">ahmed.agoummadane@gmail.com<\/a><\/p>"}, "en": {"slug": "terms", "title": "Terms of Service", "metaTitle": "Terms of Service · Nūr", "metaDesc": "The terms of use of the Nūr app: the account, the subscription, your recordings, and what each side agrees to do.", "meta": "Last updated: 25 November 2026", "body": "<p>The <a data-doc=\"terms\" data-doc-lang=\"fr\">French version<\/a> of these Terms is the reference. This English text is a faithful copy of it.<\/p><h2>The short version<\/h2><ul><li>A <strong>parent or other adult<\/strong> holds the account. Children learn inside it; they never hold one themselves.<\/li><li>Nūr is a <strong>learning aid<\/strong>, not a teacher, and finishing anything in it is not a qualification of any kind.<\/li><li><strong>Your recordings are yours.<\/strong> They stay on your phone and we claim no rights over them.<\/li><li>Subscriptions are billed by <strong>Apple or Google<\/strong>, and you cancel them there.<\/li><li>You can <strong>delete your account and everything in it<\/strong> from inside the app.<\/li><\/ul><h2>1. Agreement<\/h2><p>These Terms are between you and Ahmed Agoummadane (\"we\", \"us\") and govern your use of the Nūr mobile application. By using Nūr you accept them. If you do not accept them, please do not use the app.<\/p><p>Our <a data-doc=\"privacy\" data-doc-lang=\"en\">Privacy Policy<\/a> forms part of these Terms.<\/p><h2>2. Who may use Nūr<\/h2><p>You must be <strong>18, or the age of majority where you live<\/strong>, to create an account and to agree to these Terms.<\/p><p>Children use Nūr <strong>under a parent's or guardian's account and supervision<\/strong>. A child cannot create an account or subscribe. To keep a child out of the account and the settings, a family switches on a PIN in Settings. If you set up Nūr for a child, you confirm that you hold parental responsibility for them and you agree to these Terms on their behalf.<\/p><h2>3. Your account<\/h2><p>You can use Nūr without an account. If you create one:<\/p><ul><li>Keep your password to yourself. You are responsible for what happens under your account.<\/li><li>Give us an address you can actually receive mail at, so you can recover access.<\/li><li>Tell us if you believe someone else is using your account.<\/li><\/ul><p>An account exists so a new phone can restore your family's progress. It is not required to learn.<\/p><h2>4. Subscriptions and payment<\/h2><p>Some parts of Nūr require a paid subscription.<\/p><ul><li><strong>Apple or Google bills you<\/strong>, through the store you installed the app from, under their payment terms. We never handle your card.<\/li><li>A subscription <strong>renews automatically<\/strong> until you cancel it. Cancel through your Apple or Google account settings — not through us, because we cannot cancel it for you.<\/li><li>Cancelling stops the next renewal. It does not shorten the period you have already paid for.<\/li><li><strong>Refunds are handled by Apple or Google<\/strong> under their own policies. If you believe you have been charged in error, start there; write to us as well and we will help where we can.<\/li><li>If we change the price, you will be told before it takes effect and you can cancel.<\/li><\/ul><p>Nothing else is sold inside the app. Where the app points to books or other products, those are sold on our website under separate terms.<\/p><h2>5. Religious content, and how it is reviewed<\/h2><p>Nūr teaches the Arabic script, Qur'anic recitation, stories and manners. We take the accuracy of that content seriously, and two commitments follow from it.<\/p><p><strong>We do not ship Qur'anic text, recitation, quiz questions or teaching content that qualified scholars have not reviewed.<\/strong> That review happens before release, and it covers the Arabic passages, their transliterations and the questions asked about them.<\/p><p><strong>Guidance articles for parents are our own editorial writing and are not part of that review.<\/strong> Where we say our Qur'an content is scholar-reviewed, that statement covers the learning content and never the articles.<\/p><p>Recitation audio is the murattal of Shaykh Maḥmūd Khalīl al-Ḥuṣarī, sourced from QUL. Attributions for every audio and art source are listed in the app.<\/p><p><strong>If you find an error in any Qur'anic or religious content, please tell us at <a href=\"mailto:ahmed.agoummadane@gmail.com\">ahmed.agoummadane@gmail.com<\/a>.<\/strong> We will correct it and, where it matters, say so. We would rather hear it than not.<\/p><h2>6. What Nūr is not<\/h2><p>Nūr is a learning aid. Using it, completing a unit, reaching a stage or holding a streak:<\/p><ul><li>is <strong>not a qualification, ijāzah, certification or licence<\/strong> of any kind;<\/li><li>does <strong>not<\/strong> make anyone a ḥāfiẓ or a qārī;<\/li><li>is <strong>not a substitute for a teacher<\/strong>, a maktab, a madrasa or a scholar.<\/li><\/ul><p>Where the app tells you how a learner is progressing, that is our best reading of what they have done in the app. It is not an assessment of a person, and we do not offer it as one.<\/p><h2>7. Recordings<\/h2><p>Recordings a learner makes belong to you. They are stored on your own device and are never uploaded to us (see the <a data-doc=\"privacy\" data-doc-lang=\"en\">Privacy Policy<\/a>, section 3.3). We claim no licence over them, because we never receive them.<\/p><p>Because they live only on your phone, <strong>losing, resetting or replacing the phone loses them permanently.<\/strong> In Settings, you can keep a recording so it is not erased after 30 days. It stays on this phone.<\/p><h2>8. How you may use Nūr<\/h2><p>Please do not:<\/p><ul><li>reverse-engineer, decompile or tamper with the app, except where the law says you may;<\/li><li>circumvent the subscription, the parent PIN, or any other control;<\/li><li>use the app for anything unlawful;<\/li><li>resell, redistribute or publicly perform the app's content, including the audio and artwork, outside your own household;<\/li><li>automate access to our servers, or attempt to reach another household's data.<\/li><\/ul><p>We may suspend or close an account that does these things.<\/p><h2>9. Our content and yours<\/h2><p>The app — its code, design, artwork, mascot, audio production, course structure, written content and branding — belongs to us or to our licensors and is protected by copyright and other rights. These Terms give you a personal, non-transferable licence to use it for your own household, and nothing more.<\/p><p>The Qur'anic text itself belongs to no one and to everyone. Nothing here claims any right over it.<\/p><h2>10. Deleting your account<\/h2><p>You can delete your account from inside the app: in the Profile tab, open Settings, then your account. Doing so removes your account and your family's plan from our servers, and wipes everything on the device including recordings.<\/p><p><strong>It cannot be undone<\/strong>, and there is no backup we can restore from. Take the time to think it over.<\/p><h2>11. Availability and changes<\/h2><p>We work to keep Nūr available and correct, but we do not promise it will be uninterrupted or error-free. We may change, add or remove features, and we may stop offering the app. If we stop, we will give reasonable notice and will not charge you for a subscription period you cannot use.<\/p><h2>12. Disclaimers<\/h2><p>To the fullest extent the law allows, Nūr is provided <strong>as is<\/strong>. We make no warranties beyond those that cannot be excluded, and we do not warrant that the app will meet any particular learning outcome.<\/p><p>Nothing in these Terms limits your rights as a consumer under the law where you live, including any statutory guarantee that cannot be waived.<\/p><h2>13. Liability<\/h2><p>To the fullest extent the law allows, we are not liable for indirect, incidental, special or consequential loss, or for lost data or lost profits, arising from your use of Nūr.<\/p><p>Where we are liable, our total liability is limited to the amount you paid us in the twelve months before the claim.<\/p><p>This section does not exclude liability for death or personal injury caused by negligence, for fraud, or for anything else that cannot lawfully be excluded.<\/p><h2>14. Ending these Terms<\/h2><p>You may stop using Nūr and delete your account at any time. We may end your access if you materially break these Terms. Sections that by their nature should survive — ownership, disclaimers, liability, governing law — survive.<\/p><h2>15. Changes to these Terms<\/h2><p>If we change these Terms we will update the date at the top, and we will tell you in the app before a material change takes effect. Continuing to use Nūr after that means you accept the change.<\/p><h2>16. Governing law<\/h2><p>These Terms are governed by the laws of France. Disputes will be heard in the courts of France, except where the law of your own country of residence gives you the right to bring a claim there.<\/p><h2>17. Contact<\/h2><p><strong>Email:<\/strong> <a href=\"mailto:ahmed.agoummadane@gmail.com\">ahmed.agoummadane@gmail.com<\/a><\/p>"}}]/*/DOCS*/;
$$('[data-doc]').forEach(a => a.setAttribute('href', docHref(a.dataset.doc, a.dataset.docLang || LANG)));

/* (v80) the stores: their listings' addresses once they are live. Until then the badges keep Apple's and Google's
   artwork untouched, a « Bientôt disponible » pill sits above them, and a tap says so */
const STORE = { ios: '', android: '' };
function storeBadges() {
  const urls = [STORE.ios, STORE.android], none = !urls.some(Boolean);
  $$('.stores').forEach(st => {
    const b = $('.badges', st); if (!b) return;
    if (none && !$('.soon', st)) st.insertAdjacentHTML('afterbegin', `<span class="soon">${tr('Bientôt disponible', 'Coming soon')}</span>`);
    if (!none) $$('.soon', st).forEach(x => x.remove());
    $$('.store-link', b).forEach((a, i) => {
      if (urls[i]) { a.href = urls[i]; a.target = '_blank'; a.rel = 'noopener'; a.removeAttribute('aria-disabled'); return; }
      a.setAttribute('aria-disabled', 'true');
      a.setAttribute('aria-label', i === 0 ? tr('App Store : bientôt disponible', 'App Store: coming soon') : tr('Google Play : bientôt disponible', 'Google Play: coming soon'));
    });
  });
}
document.addEventListener('click', e => {
  const a = e.target.closest('.stores .store-link[aria-disabled="true"]'); if (!a) return;
  e.preventDefault(); e.stopPropagation();
  const i = $$('.store-link', a.parentElement).indexOf(a), none = !STORE.ios && !STORE.android;
  toast(none ? tr('Bientôt sur l’App Store et Google Play.', 'Coming soon to the App Store and Google Play.') : i === 0 ? tr('Bientôt sur l’App Store.', 'Coming soon to the App Store.') : tr('Bientôt sur Google Play.', 'Coming soon to Google Play.'));
}, true);
storeBadges();

/* (v80) the cookie banner (CNIL). Google Analytics only after « Accepter »; « Refuser » as easy and as plain; the choice
   kept 6 months; « Gérer les cookies » opens it again, and a refusal then removes GA's cookies. GA_ID is set once the
   property exists (Ahmed's account): until then nothing loads either way */
const GA_ID = 'G-H0917HZEBX';   // (v82) the property « Nūr – site » (Ahmed, 2026-11-10)
const Consent = (() => {
  const KEY = 'nur-consent', KEEP = 182 * 864e5;
  let box = null;
  const read = () => { try { const v = JSON.parse(localStorage.getItem(KEY) || 'null'); return v && Date.now() - v.t < KEEP ? v.ok : null; } catch (e) { return null; } };
  const write = ok => { try { localStorage.setItem(KEY, JSON.stringify({ ok, t: Date.now() })); } catch (e) { /* not kept: asked again next time */ } };
  function load() {
    if (!GA_ID || window.gtag || !STATIC) return;   // (v82) only on the built site, never in the demo artifact
    window.dataLayer = window.dataLayer || []; window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date()); window.gtag('config', GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false, cookie_expires: 182 * 86400 });   // (v82) as long as the choice
    const sc = document.createElement('script'); sc.async = true; sc.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID; document.head.appendChild(sc);
  }
  function forget() {
    document.cookie.split(';').map(c => c.split('=')[0].trim()).filter(n => /^_ga/.test(n)).forEach(n => {
      document.cookie = n + '=; Max-Age=0; path=/';
      document.cookie = n + '=; Max-Age=0; path=/; domain=.' + location.hostname.replace(/^www\./, '');
    });
  }
  let back = null;
  function close() { if (box) { box.remove(); box = null; } root.classList.remove('consent-open'); if (back && back.isConnected && back.offsetParent) back.focus(); back = null; }
  function open(asked) {
    if (box) return;
    if (asked) back = document.activeElement;
    box = document.createElement('div'); box.className = 'consent'; box.setAttribute('role', 'region'); box.setAttribute('aria-label', 'Cookies');
    box.innerHTML = `<p>${tr('Ce site peut mesurer ta visite avec Google Analytics, pour savoir quelles pages sont lues. Rien n’est mesuré sans ton accord.', 'This site can measure your visit with Google Analytics, to see which pages are read. Nothing is measured without your consent.')} <a href="${docHref('privacy')}" data-doc="privacy">${tr('En savoir plus', 'Learn more')}</a></p>`
      + `<div class="consent-row"><button type="button" class="btn btn--ghost btn--sm" data-c="no">${tr('Refuser', 'Decline')}</button><button type="button" class="btn btn--ghost btn--sm" data-c="yes">${tr('Accepter', 'Accept')}</button></div>`;
    box.addEventListener('click', e => {
      const b = e.target.closest('[data-c]'); if (!b) return;
      const ok = b.dataset.c === 'yes'; write(ok); close();
      if (ok) load(); else { if (GA_ID) window['ga-disable-' + GA_ID] = true; forget(); if (window.gtag) location.reload(); }
    });
    document.body.prepend(box);   // (v82) first in the page's order, before the header
    root.classList.add('consent-open'); root.style.setProperty('--consent-h', box.offsetHeight + 'px');
    if (asked) box.querySelector('button').focus();
  }
  return { start() { const v = read(); if (v === true) load(); else if (v === null) open(); }, open };
})();
Consent.start();

/* ---------------- Home enter ---------------- */
enter.home = () => { requestAnimationFrame(() => { Orbit.start(); }); };

/* ---------------- Boot ---------------- */
const start = parse(STATIC ? location.pathname : location.hash);
swap(start.r, start);
// the gate is always shut: the page ends at the first node (v69: nothing below it any more)
closeGate();
if (start.r === 'home') intro();
motion();
requestAnimationFrame(() => { Orbit.start(); startArrival(); if (start.go) setTimeout(() => goTo(start.go, true), 60); });
window.__nur = { navigate, Player, get route() { return route; } };
})();
