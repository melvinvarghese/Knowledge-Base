:root{
  --bg:#faf7f2; --panel:#f3eee5; --card:#fffdf9; --ink:#1f1c18; --muted:#6b645a; --faint:#a39b8e;
  --line:#e6dfd2; --accent:#9a3412; --accent-soft:#f6e3d8; --accent-ink:#7c2a0d;
  --code:#f1ece1; --shadow:0 1px 2px rgba(60,40,10,.06),0 8px 24px -12px rgba(60,40,10,.18);
  --serif:'Newsreader',Georgia,'Times New Roman',serif; --sans:'Inter',system-ui,-apple-system,'Segoe UI',sans-serif;
  --mono:'JetBrains Mono',ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;
  --top:56px; --side:300px;
}
[data-theme=dark]{
  --bg:#13110f; --panel:#1a1714; --card:#1e1b17; --ink:#ece6da; --muted:#a39b8e; --faint:#6f685d;
  --line:#2b2621; --accent:#f59e6b; --accent-soft:#33241a; --accent-ink:#ffc6a3;
  --code:#1b1814; --shadow:0 1px 2px rgba(0,0,0,.4),0 8px 24px -12px rgba(0,0,0,.6);
}
*{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:calc(var(--top) + 16px)}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 var(--sans);-webkit-font-smoothing:antialiased;transition:background .2s,color .2s}
a{color:var(--accent);text-decoration:none}
a:hover{text-decoration:underline;text-underline-offset:3px}
button{font:inherit;color:inherit;cursor:pointer}
kbd{font:500 11px var(--mono);background:var(--panel);border:1px solid var(--line);border-bottom-width:2px;border-radius:5px;padding:1px 6px;color:var(--muted)}
::selection{background:var(--accent-soft);color:var(--accent-ink)}

#progress{position:fixed;top:0;left:0;height:3px;width:0;background:var(--accent);z-index:60;transition:width .08s}

/* header */
.top{position:fixed;inset:0 0 auto 0;height:var(--top);display:flex;align-items:center;gap:10px;padding:0 16px;background:color-mix(in srgb,var(--bg) 82%,transparent);backdrop-filter:saturate(1.4) blur(12px);border-bottom:1px solid var(--line);z-index:50}
.brand{display:flex;align-items:center;gap:10px;font:600 17px var(--serif);color:var(--ink);letter-spacing:.2px;margin-right:auto}
.brand:hover{text-decoration:none}
.logo{width:26px;height:26px;border-radius:7px;background:var(--accent);position:relative;flex:none}
.logo::after{content:'';position:absolute;inset:6px 6px 5px 6px;border:2px solid #fff;border-radius:3px 6px 3px 3px}
.icon-btn{width:38px;height:38px;display:grid;place-items:center;border:0;border-radius:10px;background:transparent;color:var(--muted)}
.icon-btn:hover{background:var(--panel);color:var(--ink)}
#menuBtn{display:none}
.search-btn{display:flex;align-items:center;gap:10px;width:min(340px,38vw);height:38px;padding:0 10px 0 12px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--faint)}
.search-btn:hover{border-color:var(--faint)}
.search-btn span{flex:1;text-align:left;font-size:14px}
.i-moon{display:none}[data-theme=dark] .i-moon{display:block}[data-theme=dark] .i-sun{display:none}

/* layout */
.shell{display:grid;grid-template-columns:var(--side) minmax(0,1fr) 250px;padding-top:var(--top);min-height:100vh}
.sidebar{position:sticky;top:var(--top);height:calc(100vh - var(--top));overflow:auto;padding:14px 10px 40px 14px;border-right:1px solid var(--line);background:var(--panel);overscroll-behavior:contain}
.filter{width:100%;height:34px;border:1px solid var(--line);border-radius:8px;padding:0 10px;background:var(--card);color:var(--ink);font:14px var(--sans);margin-bottom:10px;outline:none}
.filter:focus{border-color:var(--accent)}
.main{padding:40px clamp(20px,4vw,56px) 96px;min-width:0;outline:none}
.toc{position:sticky;top:var(--top);height:calc(100vh - var(--top));overflow:auto;padding:44px 20px 40px 0;font-size:13px}
.scrim{display:none}

/* tree */
.tree,.tree ul{list-style:none;margin:0;padding:0}
.tree ul{margin-left:12px;border-left:1px solid var(--line);padding-left:6px}
.tree li{margin:1px 0}
.tree .row{display:flex;align-items:center;gap:6px;width:100%;padding:5px 8px;border:0;border-radius:7px;background:transparent;text-align:left;font-size:14px;line-height:1.35;color:var(--ink)}
.tree .row:hover{background:color-mix(in srgb,var(--accent) 9%,transparent);text-decoration:none}
.tree .row.active{background:var(--accent-soft);color:var(--accent-ink);font-weight:600}
.tree .row .name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tree .folder>.row{font-weight:600}
.tree .count{font:500 11px var(--sans);color:var(--faint)}
.tree .chev{width:14px;height:14px;flex:none;color:var(--faint);transition:transform .15s}
.tree .folder.open>.row .chev{transform:rotate(90deg)}
.tree .folder>ul{display:none}.tree .folder.open>ul{display:block}
.tree .leaf .row{font-weight:400;color:var(--muted)}
.tree .more{padding:4px 10px;font-size:12px;color:var(--accent);background:none;border:0}

/* home */
.hero{padding:12px 0 36px}
.eyebrow{font:600 12px var(--sans);letter-spacing:.14em;text-transform:uppercase;color:var(--accent)}
.hero h1{font:500 clamp(38px,6vw,64px)/1.05 var(--serif);letter-spacing:-.02em;margin:10px 0 14px}
.hero p{max-width:620px;font:400 20px/1.5 var(--serif);color:var(--muted);margin:0 0 24px}
.stats{display:flex;gap:28px;flex-wrap:wrap;margin-bottom:26px}
.stats b{display:block;font:500 30px var(--serif);color:var(--ink)}.stats span{font-size:12px;color:var(--muted);text-transform:uppercase;letter-spacing:.08em}
.btn{display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 16px;border-radius:10px;border:1px solid var(--line);background:var(--card);font-weight:500;font-size:14px;color:var(--ink)}
.btn:hover{border-color:var(--faint);text-decoration:none}
.btn.primary{background:var(--accent);border-color:var(--accent);color:#fff}
[data-theme=dark] .btn.primary{color:#1a0e06}
h2.section{font:500 26px var(--serif);margin:44px 0 16px;letter-spacing:-.01em}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px}
.card{display:flex;flex-direction:column;gap:6px;padding:18px;border:1px solid var(--line);border-radius:14px;background:var(--card);color:var(--ink);box-shadow:var(--shadow);transition:transform .15s,border-color .15s;position:relative;overflow:hidden}
.card:hover{transform:translateY(-2px);border-color:var(--hue,var(--accent));text-decoration:none}
.card::before{content:'';position:absolute;inset:0 0 auto 0;height:3px;background:var(--hue,var(--accent))}
.card .ico{font-size:26px;line-height:1}
.card h3{margin:6px 0 0;font:500 20px/1.2 var(--serif)}
.card small{color:var(--muted);font-size:13px}
.card ul{margin:6px 0 0;padding:0;list-style:none;color:var(--faint);font-size:12.5px;line-height:1.5}
.card ul li{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.list{display:grid;gap:2px}
.item{display:block;padding:12px 14px;border-radius:10px;color:var(--ink)}
.item:hover{background:var(--panel);text-decoration:none}
.item b{font:500 17px var(--serif);display:block}
.item span{display:block;color:var(--muted);font-size:13.5px;margin-top:2px}
.item em{font-style:normal;color:var(--faint);font-size:12px}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.chip{display:inline-flex;align-items:center;height:26px;padding:0 10px;border-radius:99px;border:1px solid var(--line);background:var(--card);font-size:12.5px;color:var(--muted)}
.chip:hover{border-color:var(--accent);color:var(--accent);text-decoration:none}

/* crumbs */
.crumbs{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:13px;color:var(--faint);margin-bottom:18px}
.crumbs a{color:var(--muted)}.crumbs i{font-style:normal;opacity:.6}

/* article */
.article{max-width:740px;margin:0 auto}
.article>header h1{font:500 clamp(32px,4.4vw,46px)/1.12 var(--serif);letter-spacing:-.018em;margin:0 0 14px}
.meta{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;color:var(--muted);font-size:13.5px;margin-bottom:34px;padding-bottom:22px;border-bottom:1px solid var(--line)}
.prose{font:400 19px/1.72 var(--serif);overflow-wrap:break-word}
.prose>*:first-child{margin-top:0}
.prose h1,.prose h2,.prose h3,.prose h4{font-family:var(--serif);font-weight:600;line-height:1.25;letter-spacing:-.01em;margin:2.1em 0 .6em;position:relative}
.prose h1{font-size:1.9em}.prose h2{font-size:1.5em;padding-bottom:.25em;border-bottom:1px solid var(--line)}.prose h3{font-size:1.22em}.prose h4{font-size:1.05em;color:var(--muted)}
.prose h2 .anchor,.prose h3 .anchor{position:absolute;left:-1em;color:var(--faint);opacity:0;font-weight:400}
.prose h2:hover .anchor,.prose h3:hover .anchor{opacity:1;text-decoration:none}
.prose p{margin:0 0 1.1em}
.prose ul,.prose ol{padding-left:1.4em;margin:0 0 1.2em}.prose li{margin:.3em 0}.prose li::marker{color:var(--accent)}
.prose a{border-bottom:1px solid color-mix(in srgb,var(--accent) 35%,transparent)}.prose a:hover{text-decoration:none;border-bottom-color:var(--accent)}
.prose strong{font-weight:600}
.prose blockquote{margin:1.4em 0;padding:.9em 1.2em;border-left:3px solid var(--accent);background:var(--accent-soft);border-radius:0 12px 12px 0;color:var(--ink)}
.prose blockquote p:last-child{margin-bottom:0}
.prose hr{border:0;height:1px;background:var(--line);margin:2.2em 0}
.prose code{font:400 .84em var(--mono);background:var(--code);padding:.15em .4em;border-radius:6px}
.prose pre{margin:1.4em 0;padding:16px 18px;background:var(--code);border:1px solid var(--line);border-radius:12px;overflow:auto;font:400 13.5px/1.35 var(--mono);tab-size:4}
.prose pre code{background:none;padding:0;font:inherit;white-space:pre}
.prose img{max-width:100%;border-radius:10px}
.prose .tablewrap{overflow:auto;margin:1.4em 0;border:1px solid var(--line);border-radius:12px}
.prose table{border-collapse:collapse;width:100%;font:400 15px/1.5 var(--sans)}
.prose th,.prose td{padding:10px 14px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}
.prose th{background:var(--panel);font-weight:600;white-space:nowrap}.prose tr:last-child td{border-bottom:0}
.prose .wl-missing{color:var(--muted);border-bottom:1px dotted var(--faint);cursor:help}
.prose .katex-display{overflow:auto hidden;padding:4px 0}

.below{max-width:740px;margin:56px auto 0;padding-top:28px;border-top:1px solid var(--line)}
.below h3{font:600 12px var(--sans);letter-spacing:.12em;text-transform:uppercase;color:var(--muted);margin:0 0 12px}
.below section+section{margin-top:30px}
.pager{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.pager a{display:flex;flex-direction:column;gap:2px;padding:14px 16px;border:1px solid var(--line);border-radius:12px;background:var(--card);color:var(--ink)}
.pager a:hover{border-color:var(--accent);text-decoration:none}
.pager small{color:var(--faint);font-size:12px}.pager b{font:500 16px/1.3 var(--serif)}
.pager a:last-child{text-align:right}.pager .none{visibility:hidden}

/* toc */
.toc h4{margin:0 0 10px;font:600 11px var(--sans);letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
.toc a{display:block;padding:4px 0 4px 12px;border-left:2px solid var(--line);color:var(--muted);line-height:1.4}
.toc a:hover{color:var(--ink);text-decoration:none}
.toc a.on{color:var(--accent);border-left-color:var(--accent);font-weight:500}
.toc a.l3{padding-left:24px;font-size:12.5px}

/* palette */
.palette{position:fixed;inset:0;z-index:100;display:grid;place-items:start center;padding:12vh 16px 16px;background:rgba(20,15,8,.45);backdrop-filter:blur(3px)}
.palette[hidden]{display:none}
.palette-box{width:min(680px,100%);max-height:72vh;display:flex;flex-direction:column;background:var(--card);border:1px solid var(--line);border-radius:16px;box-shadow:0 24px 60px -12px rgba(0,0,0,.45);overflow:hidden}
.palette-input{display:flex;align-items:center;gap:10px;padding:0 16px;height:56px;border-bottom:1px solid var(--line);color:var(--muted)}
.palette-input input{flex:1;border:0;outline:0;background:transparent;font:17px var(--sans);color:var(--ink)}
.results{list-style:none;margin:0;padding:6px;overflow:auto;flex:1}
.results li a{display:block;padding:10px 12px;border-radius:10px;color:var(--ink)}
.results li a:hover{text-decoration:none}
.results li.sel a{background:var(--accent-soft)}
.results b{display:block;font:500 16px var(--serif)}
.results small{display:block;color:var(--muted);font-size:12.5px;margin-top:2px;line-height:1.45}
.results .path{color:var(--faint);font-size:11.5px}
.results mark{background:transparent;color:var(--accent);font-weight:600}
.results .empty{padding:28px;text-align:center;color:var(--muted)}
.palette-foot{display:flex;gap:16px;padding:10px 16px;border-top:1px solid var(--line);font-size:12px;color:var(--faint)}
.palette-foot kbd{margin-right:4px}
.loading,.notfound{color:var(--muted);padding:40px 0}

.foot{max-width:740px;margin:72px auto 0;padding-top:20px;border-top:1px solid var(--line);text-align:center;font-size:13px;color:var(--muted)}
.foot a{font-weight:600}

/* responsive */
@media(max-width:1200px){.shell{grid-template-columns:var(--side) minmax(0,1fr)}.toc{display:none}}
@media(max-width:860px){
  #menuBtn{display:grid}
  .shell{grid-template-columns:minmax(0,1fr)}
  .sidebar{position:fixed;top:var(--top);left:0;bottom:0;width:min(320px,86vw);height:auto;z-index:45;transform:translateX(-102%);transition:transform .22s;box-shadow:var(--shadow)}
  body.nav-open .sidebar{transform:none}
  body.nav-open .scrim{display:block;position:fixed;inset:var(--top) 0 0 0;background:rgba(0,0,0,.4);z-index:40}
  .search-btn{width:auto;flex:none}.search-btn span,.search-btn kbd{display:none}.search-btn{width:38px;padding:0;justify-content:center}
  .prose{font-size:18px}.pager{grid-template-columns:1fr}
}
@media print{.top,.sidebar,.toc,#progress,.below .pager{display:none}.shell{display:block;padding:0}}
