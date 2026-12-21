// Scans the vault for .md files and produces the static site in _site/.
// Usage: node .site/build.mjs [vaultRoot] [outDir] [siteUrl]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(process.argv[2] || process.cwd());
const out = path.resolve(process.argv[3] || path.join(root, '_site'));
const rawSiteUrl = process.argv[4] || process.env.SITE_URL || 'https://melvinvarghese.github.io/Knowledge-Base';
const siteUrl = rawSiteUrl.replace(/\/+$/, '') + '/';

const SKIP_DIRS = new Set(['node_modules', '_site', 'assets']);
const isSkippedFile = (rel) => {
  const base = path.basename(rel);
  return base.startsWith('_') || (rel === 'README.md');
};

function walk(dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.') || SKIP_DIRS.has(e.name)) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, acc);
    else if (e.isFile() && e.name.toLowerCase().endsWith('.md')) acc.push(full);
  }
  return acc;
}

const unquote = (s) => s.trim().replace(/^(["'])(.*)\1$/, '$2');

function parseFrontmatter(text) {
  const m = text.match(/^---[ \t]*\n([\s\S]*?)\n---[ \t]*(?:\n|$)/);
  if (!m) return { fm: {}, body: text };
  const fm = {};
  let key = null;
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    const li = line.match(/^\s+-\s+(.*)$/);
    if (kv) {
      key = kv[1].toLowerCase();
      const v = kv[2].trim();
      if (!v) fm[key] = [];
      else if (v.startsWith('[') && v.endsWith(']'))
        fm[key] = v.slice(1, -1).split(',').map(unquote).filter(Boolean);
      else fm[key] = unquote(v);
    } else if (li && key) {
      if (!Array.isArray(fm[key])) fm[key] = [];
      fm[key].push(unquote(li[1]));
    }
  }
  return { fm, body: text.slice(m[0].length) };
}

const norm = (s) =>
  s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

const enc = (rel) =>
  rel.split('/').map((s) => encodeURIComponent(s).replace(/[()']/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase())).join('/');

// apply fn to text outside fenced code blocks
const outsideFences = (text, fn) =>
  text.split(/(^\\`\\`\\`[\\s\\S]*?^\\`\\`\\`[^\\n]*$)/m).map((part, i) => (i % 2 ? part : fn(part))).join('');

const WIKI = /\\[\\[([^\\]|#]+?)(?:#[^\\]|]*)?(?:\\|([^\\]]+))?\\]\\]/g;

// ---------- load notes ----------
const files = walk(root).sort((a, b) => a.localeCompare(b));
const notes = [];
for (const file of files) {
  const rel = path.relative(root, file).split(path.sep).join('/');
  if (isSkippedFile(rel)) continue;
  const raw = fs.readFileSync(file, 'utf8').replace(/^\\uFEFF/, '').replace(/\\r\\n?/g, '\n');
  const { fm, body } = parseFrontmatter(raw);
  const id = rel.replace(/\\.md$/i, '');
  const stem = path.posix.basename(id);
  const h1 = body.match(/^#\\s+(.+?)\\s*$/m);
  const title = (typeof fm.title === 'string' && fm.title) || (h1 && h1[1]) || stem;
  const tags = (Array.isArray(fm.tags) ? fm.tags : typeof fm.tags === 'string' ? fm.tags.split(',') : [])
    .map((t) => t.replace(/^#/, '').trim()).filter(Boolean);
  notes.push({
    id, stem, title, tags, fm, body,
    folder: path.posix.dirname(id) === '.' ? '' : path.posix.dirname(id),
    created: typeof fm.created === 'string' ? fm.created : '',
  });
}

// resolver: filename stem, title and aliases -> note index
const lookup = new Map();
const add = (k, i) => { const n = norm(k); if (n && !lookup.has(n)) lookup.set(n, i); };
notes.forEach((n, i) => add(n.stem, i));
notes.forEach((n, i) => { add(n.title, i); (Array.isArray(n.fm.aliases) ? n.fm.aliases : []).forEach((a) => add(a, i)); });
const resolve = (name) => lookup.get(norm(name));

// ---------- links, snippets, search text ----------
const strip = (s) => s
  .replace(/!?\\[\\[([^\\]|]+)(?:\\|([^\\]]+))?\\]\\]/g, (_, a, b) => b || a)
  .replace(/!?\\[([^\\]]*)\\]\\([^)]*\\)/g, '$1')
  .replace(/<[^>]+>/g, '')
  .replace(/[*_`~>#|]/g, '')
  .replace(/\\s+/g, ' ').trim();

for (const n of notes) {
  n.out = new Set(); n.back = new Set(); n.related = [];
}
notes.forEach((n, i) => {
  outsideFences(n.body, (t) => { t.replace(WIKI, (_, name) => { const j = resolve(name); if (j != null && j !== i) n.out.add(j); return ''; }); return t; });
  for (const r of Array.isArray(n.fm.related) ? n.fm.related : []) {
    const m = r.match(/\\[\\[([^\\]|#]+)/); const j = resolve(m ? m[1] : r);
    if (j != null && j !== i && !n.related.includes(j)) n.related.push(j);
  }
});
notes.forEach((n, i) => { for (const j of [...n.out, ...n.related]) notes[j].back.add(i); });

const escHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const escXml = (s) => String(s).replace(/[&<>'"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&apos;', '"': '&quot;' }[c]));
const indexTpl = fs.readFileSync(path.join(here, 'index.html'), 'utf8');

const searchText = [];
const sitemapEntries = [`  <url>\\n    <loc>${escXml(siteUrl)}</loc>\\n  </url>`];

// One responsive AdSense unit is included on the home page and every generated note page.
const responsiveAd = `
    <div class="ad-slot" style="max-width:740px;margin:40px auto 0;">
      <ins class="adsbygoogle"
           style="display:block"
           data-ad-client="ca-pub-9405350258891799"
           data-ad-slot="1423339757"
           data-ad-format="auto"
           data-full-width-responsive="true"></ins>
      <script>
        (adsbygoogle = window.adsbygoogle || []).push({});
      </script>
    </div>`;

const meta = notes.map((n, i) => {
  let body = n.body.replace(/^\\s*#\\s+.+\\n/, '');           // title is shown separately
  const noFence = body.replace(/^\\`\\`\\`[\\s\\S]*?^\\`\\`\\`[^\\n]*$/gm, ' ');
  const quote = noFence.match(/^>\\s*(.+)$/m);
  const para = noFence.split('\n').map((l) => l.trim()).find((l) => l && !/^([#|>\\-*+\\d]|---|<)/.test(l));
  let snippet = strip(quote ? quote[1] : para || '');
  if (snippet.length > 200) snippet = snippet.slice(0, 197).replace(/\\s+\\S*$/, '') + '…';
  const plain = strip(noFence);
  const words = plain ? plain.split(' ').length : 0;
  searchText.push(plain.toLowerCase().slice(0, 3000));

  const spaBody = outsideFences(body, (t) => t.replace(WIKI, (_, name, alias) => {
    const j = resolve(name); const label = (alias || name).trim();
    if (j == null && /^_?knowledge base index$/i.test(name.trim())) return `[${label}](#/)`;
    return j == null ? `<span class="wl-missing">${label}</span>` : `[${label}](#/n/${enc(notes[j].id)})`;
  }));
  const dest = path.join(out, 'notes', n.id + '.md');
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, spaBody.replace(/^\\s+/, ''));

  // Pre-rendered crawlable HTML page for search engines & direct links
  const seoBody = outsideFences(body, (t) => t.replace(WIKI, (_, name, alias) => {
    const j = resolve(name); const label = (alias || name).trim();
    if (j == null && /^_?knowledge base index$/i.test(name.trim())) return `[${label}](index.html)`;
    return j == null ? `<span class="wl-missing">${escHtml(label)}</span>` : `[${label}](n/${enc(notes[j].id)}.html)`;
  }));
  const relRoot = '../'.repeat(n.id.split('/').length);
  const noteRelUrl = 'n/' + enc(n.id) + '.html';
  const canonicalUrl = siteUrl + noteRelUrl;
  const renderedHtml = marked.parse(seoBody.replace(/^\\s+/, ''), { gfm: true });
  const desc = snippet || `${n.title} — Knowledge Base note.`;

  let pageHtml = indexTpl
    .replace('<meta name="viewport" content="width=device-width,initial-scale=1">', `<meta name="viewport" content="width=device-width,initial-scale=1">\\n<base href="${relRoot}">\\n<link rel="canonical" href="${escHtml(canonicalUrl)}">`)
    .replace('<title>Knowledge Base</title>', `<title>${escHtml(n.title)} · Knowledge Base</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${escHtml(desc)}">`)
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${escHtml(n.title)} · Knowledge Base">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${escHtml(desc)}">\\n<meta property="og:type" content="article">\\n<meta property="og:url" content="${escHtml(canonicalUrl)}">`)
    .replace('<div id="view"><p class="loading">Loading…</p></div>', `<div id="view"><article class="article"><header><h1>${escHtml(n.title)}</h1></header><div class="prose">${renderedHtml}</div></article></div>${responsiveAd}<script>window.__KB_INITIAL_ROUTE__=${JSON.stringify('/n/' + n.id)};</script>`);

  const htmlDest = path.join(out, 'n', n.id + '.html');
  fs.mkdirSync(path.dirname(htmlDest), { recursive: true });
  fs.writeFileSync(htmlDest, pageHtml);

  const lastmod = (typeof n.fm.updated === 'string' && /^\\d{4}-\\d{2}-\\d{2}$/.test(n.fm.updated))
    ? n.fm.updated
    : (/^\\d{4}-\\d{2}-\\d{2}$/.test(n.created) ? n.created : '');
  sitemapEntries.push(
    lastmod
      ? `  <url>\\n    <loc>${escXml(canonicalUrl)}</loc>\\n    <lastmod>${lastmod}</lastmod>\\n  </url>`
      : `  <url>\\n    <loc>${escXml(canonicalUrl)}</loc>\\n  </url>`
  );

  return {
    p: n.id, t: n.title, f: n.folder, g: n.tags, s: snippet, w: words, c: n.created,
    r: n.related, b: [...n.back],
  };
});

// ---------- write site ----------
fs.mkdirSync(path.join(out, 'data'), { recursive: true });
fs.writeFileSync(path.join(out, 'data', 'notes.json'), JSON.stringify(meta));
fs.writeFileSync(path.join(out, 'data', 'search.json'), JSON.stringify(searchText));
fs.writeFileSync(
  path.join(out, 'index.html'),
  indexTpl
    .replace('<meta name="viewport" content="width=device-width,initial-scale=1">', `<meta name="viewport" content="width=device-width,initial-scale=1">\\n<link rel="canonical" href="${escHtml(siteUrl)}">`)
    .replace('<div id="view"><p class="loading">Loading…</p></div>', `<div id="view"><p class="loading">Loading…</p></div>${responsiveAd}`)
);
for (const f of ['app.css', 'app.js']) fs.copyFileSync(path.join(here, f), path.join(out, f));
fs.writeFileSync(
  path.join(out, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\\n${sitemapEntries.join('\n')}\\n</urlset>\\n`
);
fs.writeFileSync(
  path.join(out, 'robots.txt'),
  `User-agent: *\\nAllow: /\\n\\nSitemap: ${siteUrl}sitemap.xml\\n`
);
fs.writeFileSync(
  path.join(out, 'ads.txt'),
  'google.com, pub-9405350258891799, DIRECT, f08c47fec0942fa0\\n'
);
const nm = path.join(here, 'node_modules');
const vend = path.join(out, 'vendor');
fs.mkdirSync(path.join(vend, 'katex'), { recursive: true });
fs.copyFileSync(path.join(nm, 'marked/marked.min.js'), path.join(vend, 'marked.min.js'));
fs.copyFileSync(path.join(nm, 'dompurify/dist/purify.min.js'), path.join(vend, 'purify.min.js'));
for (const f of ['katex.min.js', 'katex.min.css']) fs.copyFileSync(path.join(nm, 'katex/dist', f), path.join(vend, 'katex', f));
fs.cpSync(path.join(nm, 'katex/dist/fonts'), path.join(vend, 'katex/fonts'), { recursive: true });
if (fs.existsSync(path.join(root, 'assets'))) fs.cpSync(path.join(root, 'assets'), path.join(out, 'assets'), { recursive: true });
fs.writeFileSync(path.join(out, '.nojekyll'), '');

console.log(`Built ${notes.length} notes -> ${path.relative(process.cwd(), out) || out}`);
