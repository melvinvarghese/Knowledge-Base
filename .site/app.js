(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const view = $('#view'), tocEl = $('#toc'), treeEl = $('#tree');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const enc = (p) => p.split('/').map((s) => encodeURIComponent(s).replace(/[()']/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase())).join('/');
const norm = (s) => s.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const noteHref = (n) => '#/n/' + enc(n.p);
const folderHref = (f) => '#/f/' + enc(f);
const byTitle = (a, b) => a.t.localeCompare(b.t, undefined, { sensitivity: 'base', numeric: true });
const plural = (n, w) => `${n.toLocaleString()} ${w}${n === 1 ? '' : 's'}`;

const ICONS = [[/art|music|architect/, '🎨'], [/book|learn/, '📚'], [/econom|financ|geopol/, '💹'], [/histor|civiliz/, '🏛️'],
  [/law|govern|politic/, '⚖️'], [/lingu|language/, '🗣️'], [/philos|mind/, '🧠'], [/psych|cogni/, '🧩'], [/relig|spirit/, '🕉️'],
  [/scien|tech/, '🔬'], [/sociol|anthrop/, '👥'], [/literat|mytholog/, '📖'], [/math|logic/, '∑'], [/physic/, '⚛️'], [/chem/, '🧪'],
  [/space|astro/, '🪐'], [/earth|geolog/, '🌋'], [/anatom|physiol|medic|disease/, '🫀'], [/plant|ecolog/, '🌿'], [/animal|zoolog/, '🦉'],
  [/invent|comput/, '⚙️'], [/prehist|dinosaur/, '🦕'], [/cinema|media|film/, '🎬'], [/design|visual/, '📐'], [/food|culinar|nutrit/, '🍽️']];
const HUES = ['#b4491f', '#2f6f8f', '#7a5a9e', '#3f7d4f', '#b0801a', '#a1415d', '#2f7d7a', '#6b6f2a', '#8a5a3c', '#3f5fa8', '#9b4d2d', '#4d7a5a'];
const iconFor = (name) => { const n = name.toLowerCase(); for (const [re, e] of ICONS) if (re.test(n)) return e; return '📁'; };

let notes = [], texts = null, root, folderNodes = new Map();

// ---------- data ----------
async function load() {
  const res = await fetch('data/notes.json');
  notes = await res.json();
  notes.forEach((n, i) => { n.i = i; n._t = norm(n.t); n._g = n.g.map(norm); });
  root = { name: '', path: '', folders: new Map(), notes: [], total: 0 };
  folderNodes.set('', root);
  for (const n of notes) {
    let node = root; const parts = n.f ? n.f.split('/') : [];
    let acc = '';
    for (const part of parts) {
      acc = acc ? acc + '/' + part : part;
      if (!node.folders.has(part)) { const c = { name: part, path: acc, folders: new Map(), notes: [], total: 0, parent: node }; node.folders.set(part, c); folderNodes.set(acc, c); }
      node = node.folders.get(part);
    }
    node.notes.push(n);
    for (let p = node; p; p = p.parent) p.total++;
  }
  for (const f of folderNodes.values()) f.notes.sort(byTitle);
}
const subfolders = (node) => [...node.folders.values()].sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
const hueOf = (name) => { const top = subfolders(root).findIndex((f) => f.name === name); return HUES[(top < 0 ? 0 : top) % HUES.length]; };

// ---------- sidebar ----------
const liByPath = new Map();
const chev = '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>';

function folderLi(node) {
  const li = document.createElement('li');
  li.className = 'folder'; li.dataset.path = node.path;
  li.innerHTML = `<button class="row" type="button" aria-expanded="false">${chev}<span class="name">${esc(node.name)}</span><span class="count">${node.total}</span></button><ul></ul>`;
  li.querySelector('.row').addEventListener('click', () => { toggleFolder(node.path); });
  liByPath.set(node.path, li);
  return li;
}
function fillFolder(node) {
  const li = liByPath.get(node.path);
  if (li.dataset.filled) return;
  li.dataset.filled = '1';
  const ul = li.querySelector('ul');
  for (const f of subfolders(node)) ul.appendChild(folderLi(f));
  for (const n of node.notes) {
    const l = document.createElement('li'); l.className = 'leaf';
    l.innerHTML = `<a class="row" href="${noteHref(n)}" data-id="${n.i}"><span class="name">${esc(n.t)}</span></a>`;
    ul.appendChild(l);
  }
}
function toggleFolder(path, force) {
  const li = liByPath.get(path); if (!li) return;
  fillFolder(folderNodes.get(path));
  const open = li.classList.toggle('open', force ?? !li.classList.contains('open'));
  const btn = li.querySelector(':scope > .row');
  if (btn) btn.setAttribute('aria-expanded', String(open));
}
function openFolder(path) {
  if (!path) return;
  const parent = path.includes('/') ? path.slice(0, path.lastIndexOf('/')) : '';
  openFolder(parent);
  if (!liByPath.has(path)) return;
  fillFolder(folderNodes.get(path));
  const li = liByPath.get(path);
  li.classList.add('open');
  const btn = li.querySelector(':scope > .row');
  if (btn) btn.setAttribute('aria-expanded', 'true');
}
function buildTree() {
  treeEl.innerHTML = '<ul class="tree" id="treeRoot"></ul>';
  const ul = $('#treeRoot');
  for (const f of subfolders(root)) ul.appendChild(folderLi(f));
  for (const n of root.notes) {
    const l = document.createElement('li'); l.className = 'leaf';
    l.innerHTML = `<a class="row" href="${noteHref(n)}" data-id="${n.i}"><span class="name">${esc(n.t)}</span></a>`;
    ul.appendChild(l);
  }
}
function markActive(id) {
  document.querySelectorAll('.tree .row.active').forEach((e) => e.classList.remove('active'));
  if (id == null) return;
  const n = notes[id]; openFolder(n.f);
  const a = treeEl.querySelector(`.row[data-id="${id}"]`);
  if (a) { a.classList.add('active'); const box = $('#sidebar'); const r = a.getBoundingClientRect(), b = box.getBoundingClientRect(); if (r.top < b.top + 40 || r.bottom > b.bottom - 20) box.scrollTop += r.top - b.top - b.height / 3; }
}
$('#filter').addEventListener('input', (e) => {
  const q = norm(e.target.value);
  if (!q) { buildTreeKeep(); return; }
  const toks = q.split(' ');
  const hits = notes.filter((n) => toks.every((t) => n._t.includes(t))).slice(0, 80);
  treeEl.innerHTML = '<ul class="tree">' + (hits.map((n) => `<li class="leaf"><a class="row" href="${noteHref(n)}"><span class="name">${esc(n.t)}</span></a></li>`).join('') || '<li class="leaf"><span class="row">No matches</span></li>') + '</ul>';
});
function buildTreeKeep() { liByPath.clear(); buildTree(); const cur = currentId(); markActive(cur); }

// ---------- helpers ----------
let curId = null; const currentId = () => curId;
const crumbs = (folder, last) => {
  const parts = folder ? folder.split('/') : []; let acc = '';
  const links = parts.map((p) => { acc = acc ? acc + '/' + p : p; return `<a href="${folderHref(acc)}">${esc(p)}</a>`; });
  return `<nav class="crumbs"><a href="#/">Home</a>${links.map((l) => `<i>/</i>${l}`).join('')}${last ? `<i>/</i><span>${esc(last)}</span>` : ''}</nav>`;
};
const itemHtml = (n, showFolder) => `<a class="item" href="${noteHref(n)}"><b>${esc(n.t)}</b>${n.s ? `<span>${esc(n.s)}</span>` : ''}${showFolder ? `<em>${esc(n.f.split('/').join(' / '))}</em>` : ''}</a>`;
const chipsHtml = (tags) => tags.map((t) => `<a class="chip" href="#/tag/${encodeURIComponent(t)}">#${esc(t)}</a>`).join('');
const setTitle = (t) => { document.title = t ? `${t} · Knowledge Base` : 'Knowledge Base'; };
function done(id) {
  curId = id; markActive(id); window.scrollTo(0, 0); tocEl.innerHTML = '';
  document.body.classList.remove('has-toc');
  const ae = document.activeElement;
  if (ae && ae.closest('.sidebar')) $('#main').focus({ preventScroll: true });
}
function more(list, render, mount, step = 60) {
  let shown = 0;
  const btn = document.createElement('button'); btn.className = 'btn'; btn.style.marginTop = '12px';
  const next = () => { mount.insertAdjacentHTML('beforeend', list.slice(shown, shown + step).map(render).join('')); shown = Math.min(list.length, shown + step); btn.hidden = shown >= list.length; btn.textContent = `Show more (${list.length - shown} left)`; };
  btn.onclick = next; mount.after(btn); next();
}

// ---------- views ----------
function home() {
  setTitle(''); done(null);
  const tops = subfolders(root);
  const tagCount = new Map();
  notes.forEach((n) => n.g.forEach((t) => tagCount.set(t, (tagCount.get(t) || 0) + 1)));
  const topTags = [...tagCount].sort((a, b) => b[1] - a[1]).slice(0, 36);
  const newest = notes.filter((n) => n.c).sort((a, b) => b.c.localeCompare(a.c) || byTitle(a, b));
  const seenDom = new Set(), recent = [];
  for (const n of newest) {
    const dom = (n.f || '').split('/')[0];
    if (!seenDom.has(dom)) { seenDom.add(dom); recent.push(n); if (recent.length >= 8) break; }
  }
  for (const n of newest) { if (recent.length >= 8) break; if (!recent.includes(n)) recent.push(n); }
  const words = notes.reduce((s, n) => s + n.w, 0);
  view.innerHTML = `
  <section class="hero">
    <div class="eyebrow">Personal knowledge base</div>
    <h1>Everything I’m<br>learning, connected.</h1>
    <p>A growing library of notes across philosophy, science, history, religion, art, law, languages and more — linked together and searchable.</p>
    <div class="stats">
      <div><b>${notes.length.toLocaleString()}</b><span>Notes</span></div>
      <div><b>${tops.length}</b><span>Domains</span></div>
      <div><b>${Math.round(words / 1000).toLocaleString()}k</b><span>Words</span></div>
    </div>
    <div class="chips"><button class="btn primary" id="homeSearch">Search the library</button><button class="btn" id="homeRandom">Surprise me</button></div>
  </section>
  <h2 class="section">Browse by domain</h2>
  <div class="grid">${tops.map((f) => {
    const sample = [...f.notes, ...[...f.folders.values()].flatMap((x) => x.notes)].slice(0, 3);
    return `<a class="card" style="--hue:${hueOf(f.name)}" href="${folderHref(f.path)}"><span class="ico">${iconFor(f.name)}</span><h3>${esc(f.name)}</h3><small>${plural(f.total, 'note')}</small><ul>${sample.map((n) => `<li>${esc(n.t)}</li>`).join('')}</ul></a>`;
  }).join('')}</div>
  ${recent.length ? `<h2 class="section">Recently added</h2><div class="list">${recent.map((n) => itemHtml(n, true)).join('')}</div>` : ''}
  <h2 class="section">Popular topics</h2>
  <div class="chips">${topTags.map(([t, c]) => `<a class="chip" href="#/tag/${encodeURIComponent(t)}">#${esc(t)} <small style="margin-left:6px;color:var(--faint)">${c}</small></a>`).join('')}</div>`;
  $('#homeSearch').onclick = openPalette; $('#homeRandom').onclick = randomNote;
}

function folder(path) {
  const node = folderNodes.get(path);
  if (!node) return notFound();
  setTitle(node.name); done(null); openFolder(path);
  const subs = subfolders(node);
  view.innerHTML = `<div class="article" style="max-width:900px">${crumbs(node.parent ? node.parent.path : '', node.name)}
    <header><div class="eyebrow">${iconFor(node.name)} Folder</div><h1 class="view-title">${esc(node.name)}</h1><p style="color:var(--muted);margin:0 0 28px">${plural(node.total, 'note')}${subs.length ? ` in ${plural(subs.length, 'section')}` : ''}</p></header>
    ${subs.length ? `<div class="grid" style="margin-bottom:34px">${subs.map((f) => `<a class="card" style="--hue:${hueOf((path || f.name).split('/')[0])}" href="${folderHref(f.path)}"><span class="ico">${iconFor(f.name)}</span><h3>${esc(f.name)}</h3><small>${plural(f.total, 'note')}</small></a>`).join('')}</div>` : ''}
    ${node.notes.length ? `<div class="list" id="flist"></div>` : ''}</div>`;
  if (node.notes.length) more(node.notes, (n) => itemHtml(n, false), $('#flist'), 80);
}

function tag(t) {
  const k = norm(t); const list = notes.filter((n) => n._g.includes(k)).sort(byTitle);
  setTitle('#' + t); done(null);
  view.innerHTML = `<div class="article" style="max-width:900px"><nav class="crumbs"><a href="#/">Home</a><i>/</i><span>Topics</span></nav><div class="eyebrow">Topic</div><h1 class="view-title">#${esc(t)}</h1><p style="color:var(--muted);margin:0 0 24px">${plural(list.length, 'note')}</p><div class="list" id="tlist"></div></div>`;
  if (list.length) more(list, (n) => itemHtml(n, true), $('#tlist'), 80); else $('#tlist').innerHTML = '<p class="notfound">No notes with this topic.</p>';
}

function notFound() { setTitle('Not found'); done(null); view.innerHTML = '<div class="article"><h1>Not found</h1><p class="notfound">That page doesn’t exist. <a href="#/">Go home</a>.</p></div>'; }

// math: pull $…$ / $$…$$ out before markdown so it isn't mangled
function mathPrep(md) {
  return md.split(/(^```[\s\S]*?^```[^\n]*$|`[^`\n]*`)/m).map((p, i) => i % 2 ? p : p.replace(/\$\$([\s\S]+?)\$\$|\$((?:\\.|[^$\\\n])+)\$/g, (m, d, s) => {
    const t = d != null ? d : s;
    return /\\[a-zA-Z]|[\^_]/.test(t) ? `<span class="m" data-d="${d != null ? 1 : 0}" data-tex="${encodeURIComponent(t)}"></span>` : m;
  })).join('');
}
function renderMath(el) {
  const spans = el.querySelectorAll('span.m'); if (!spans.length) return;
  if (!window.katex) { window.addEventListener('load', () => renderMath(el), { once: true }); return; }
  spans.forEach((s) => { try { katex.render(decodeURIComponent(s.dataset.tex), s, { displayMode: s.dataset.d === '1', throwOnError: false }); } catch (e) { s.textContent = decodeURIComponent(s.dataset.tex); } });
}

let noteToken = 0;
async function note(path) {
  const n = notes.find((x) => x.p === path);
  if (!n) return notFound();
  const token = ++noteToken;
  setTitle(n.t); done(n.i);
  view.innerHTML = '<p class="loading">Loading…</p>';
  let md;
  try { const r = await fetch('notes/' + enc(n.p) + '.md'); if (!r.ok) throw 0; md = await r.text(); } catch (e) { if (token === noteToken) view.innerHTML = '<p class="notfound">Couldn’t load this note.</p>'; return; }
  if (token !== noteToken) return;
  const html = DOMPurify.sanitize(marked.parse(mathPrep(md), { gfm: true }), { ADD_ATTR: ['target'] });
  const mins = Math.max(1, Math.round(n.w / 220));
  const sibs = (folderNodes.get(n.f) || root).notes; const at = sibs.indexOf(n);
  const prev = sibs[at - 1], next = sibs[at + 1];
  const rel = n.r.map((i) => notes[i]);
  const back = n.b.filter((i) => !n.r.includes(i)).map((i) => notes[i]).slice(0, 12);
  view.innerHTML = `<article class="article">${crumbs(n.f)}
    <header><h1>${esc(n.t)}</h1><div class="meta"><span>${mins} min read</span><span>·</span><span>${plural(n.w, 'word')}</span>${n.c ? `<span>·</span><span>Added ${esc(n.c)}</span>` : ''}</div></header>
    <div class="prose" id="prose">${html}</div></article>
    <div class="below">
      ${n.g.length ? `<section><h3>Topics</h3><div class="chips">${chipsHtml(n.g)}</div></section>` : ''}
      ${rel.length ? `<section><h3>Related notes</h3><div class="list">${rel.map((x) => itemHtml(x, false)).join('')}</div></section>` : ''}
      ${back.length ? `<section><h3>Linked from</h3><div class="list">${back.map((x) => itemHtml(x, false)).join('')}</div></section>` : ''}
      <section><div class="pager">${prev ? `<a href="${noteHref(prev)}"><small>← Previous</small><b>${esc(prev.t)}</b></a>` : '<a class="none"></a>'}${next ? `<a href="${noteHref(next)}"><small>Next →</small><b>${esc(next.t)}</b></a>` : '<a class="none"></a>'}</div></section>
    </div>`;
  const prose = $('#prose');
  prose.querySelectorAll('a[href^="http"]').forEach((a) => { a.target = '_blank'; a.rel = 'noopener noreferrer'; });
  prose.querySelectorAll('table').forEach((t) => { const w = document.createElement('div'); w.className = 'tablewrap'; t.replaceWith(w); w.appendChild(t); });
  const used = new Map(); const heads = [...prose.querySelectorAll('h2,h3')];
  heads.forEach((h) => { let id = norm(h.textContent).replace(/ /g, '-') || 'section'; const c = used.get(id) || 0; used.set(id, c + 1); if (c) id += '-' + c; h.id = id; h.insertAdjacentHTML('afterbegin', `<a class="anchor" href="#" data-h="${id}" aria-hidden="true">#</a>`); });
  prose.querySelectorAll('.anchor').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); document.getElementById(a.dataset.h).scrollIntoView({ behavior: 'smooth' }); }));
  renderMath(prose);
  if (heads.length > 2) {
    document.body.classList.add('has-toc');
    tocEl.innerHTML = '<h4>On this page</h4>' + heads.map((h) => `<a href="#" class="${h.tagName === 'H3' ? 'l3' : ''}" data-h="${h.id}">${esc(h.textContent.replace(/^#/, ''))}</a>`).join('');
    tocEl.querySelectorAll('a').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); document.getElementById(a.dataset.h).scrollIntoView({ behavior: 'smooth' }); }));
  }
  spy();
}

// ---------- scroll: progress + toc spy ----------
let ticking = false;
function spy() {
  const h = document.documentElement; const max = h.scrollHeight - h.clientHeight;
  $('#progress').style.width = (max > 0 ? Math.min(100, (h.scrollTop / max) * 100) : 0) + '%';
  const links = [...tocEl.querySelectorAll('a')]; if (!links.length) return;
  let on = null;
  for (const a of links) { const el = document.getElementById(a.dataset.h); if (el && el.getBoundingClientRect().top < 120) on = a; }
  links.forEach((a) => a.classList.toggle('on', a === on));
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { spy(); ticking = false; }); } }, { passive: true });

// ---------- router ----------
function setNav(open) {
  document.body.classList.toggle('nav-open', open);
  $('#menuBtn').setAttribute('aria-expanded', String(open));
}
function route() {
  setNav(false);
  const h = location.hash.slice(1) || window.__KB_INITIAL_ROUTE__ || '/';
  const dec = (s) => { try { return decodeURIComponent(s); } catch (e) { return s; } };
  if (h.startsWith('/n/')) note(dec(h.slice(3)));
  else if (h.startsWith('/f/')) folder(dec(h.slice(3)));
  else if (h.startsWith('/tag/')) tag(dec(h.slice(5)));
  else home();
}
function randomNote() { const n = notes[Math.floor(Math.random() * notes.length)]; location.hash = noteHref(n); }

// ---------- search palette ----------
const pal = $('#palette'), qIn = $('#q'), resEl = $('#results');
let sel = 0, shownHits = [], lastFocus = null;
async function openPalette() {
  lastFocus = document.activeElement;
  pal.hidden = false; qIn.value = ''; qIn.focus(); renderResults('');
  if (!texts) { try { texts = await (await fetch('data/search.json')).json(); renderResults(qIn.value); } catch (e) { texts = []; } }
}
const closePalette = () => { if (!pal.hidden) { pal.hidden = true; if (lastFocus && lastFocus.focus) lastFocus.focus(); } };
function snippetAt(i, toks) {
  const t = texts && texts[i]; if (!t) return notes[i].s;
  const low = t.toLowerCase();
  const pos = toks.map((k) => low.indexOf(k)).filter((x) => x >= 0).sort((a, b) => a - b)[0];
  if (pos == null) return notes[i].s;
  const s = Math.max(0, pos - 50); return (s ? '…' : '') + t.slice(s, s + 160) + '…';
}
function mark(text, toks) {
  let out = esc(text);
  for (const k of toks) if (k.length > 1) out = out.replace(new RegExp('(' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi'), '<mark>$1</mark>');
  return out;
}
function renderResults(raw) {
  const q = norm(raw);
  if (!q) { shownHits = []; resEl.innerHTML = `<li class="empty">Search ${notes.length.toLocaleString()} notes by title, topic or text</li>`; return; }
  const toks = q.split(' ');
  const scored = [];
  for (const n of notes) {
    let s = 0;
    if (n._t === q) s += 100; else if (n._t.startsWith(q)) s += 60; else if (n._t.includes(q)) s += 40;
    for (const k of toks) { if (n._t.includes(k)) s += 12; if (n._g.some((g) => g.includes(k))) s += 5; if (texts && texts[n.i]) { const tx = texts[n.i].toLowerCase(); let c = 0, p = -1; while (c < 5 && (p = tx.indexOf(k, p + 1)) >= 0) c++; s += c * 1.2; } }
    if (toks.every((k) => n._t.includes(k))) s += 20;
    if (s >= 5) scored.push([s, n]);
  }
  scored.sort((a, b) => b[0] - a[0] || byTitle(a[1], b[1]));
  shownHits = scored.slice(0, 30).map((x) => x[1]); sel = 0;
  resEl.innerHTML = shownHits.length ? shownHits.map((n, k) => `<li class="${k === 0 ? 'sel' : ''}"><a href="${noteHref(n)}"><b>${mark(n.t, toks)}</b><small>${mark(snippetAt(n.i, toks), toks)}</small><small class="path">${esc(n.f.split('/').join(' / '))}</small></a></li>`).join('') : `<li class="empty">No results for “${esc(raw)}”</li>`;
}
function moveSel(d) { const items = [...resEl.querySelectorAll('li:not(.empty)')]; if (!items.length) return; items[sel]?.classList.remove('sel'); sel = (sel + d + items.length) % items.length; items[sel].classList.add('sel'); items[sel].scrollIntoView({ block: 'nearest' }); }
qIn.addEventListener('input', () => renderResults(qIn.value));
qIn.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown') { e.preventDefault(); moveSel(1); } else if (e.key === 'ArrowUp') { e.preventDefault(); moveSel(-1); }
  else if (e.key === 'Enter') { const n = shownHits[sel]; if (n) { location.hash = noteHref(n); closePalette(); } }
});
resEl.addEventListener('click', (e) => { if (e.target.closest('a')) closePalette(); });
pal.addEventListener('mousedown', (e) => { if (e.target === pal) closePalette(); });
addEventListener('keydown', (e) => {
  const typing = /input|textarea/i.test(document.activeElement.tagName);
  if (e.key === 'Escape') closePalette();
  else if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !typing)) { e.preventDefault(); openPalette(); }
});

// ---------- chrome ----------
$('#searchBtn').onclick = openPalette;
$('#randomBtn').onclick = randomNote;
$('#menuBtn').onclick = () => { const open = !document.body.classList.contains('nav-open'); setNav(open); if (open) $('#filter').focus(); };
$('#scrim').onclick = () => setNav(false);
$('#themeBtn').onclick = () => {
  const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = t; try { localStorage.setItem('kb-theme', t); } catch (e) {}
  document.querySelector('meta[name=theme-color]').content = t === 'dark' ? '#0b1017' : '#f3f6fa';
};
addEventListener('hashchange', route);

load().then(() => { buildTree(); route(); }).catch(() => { view.innerHTML = '<p class="notfound">Couldn’t load the library. Try refreshing.</p>'; });
})();
