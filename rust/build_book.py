#!/usr/bin/env python3
"""Split the Rust book HTML into per-chapter docs and refresh chapters 7–8 from Markdown."""
from __future__ import annotations

import json
import re
from pathlib import Path

import markdown
from bs4 import BeautifulSoup, Tag

ROOT = Path(__file__).resolve().parent
SRC_HTML = ROOT / "text_enhanced (3).html"
DOCS = ROOT / "docs"
ASSETS = ROOT / "assets"
INDEX = ROOT / "index.html"

CHAPTERS = [
    {"id": "intro", "file": "00-gioi-thieu.html", "title": "Giới thiệu", "start": 0},
    {"id": "c1", "file": "01-bat-dau-voi-rust.html", "title": "Chương 1: Bắt đầu với Rust", "start": 19},
    {"id": "c2", "file": "02-tro-choi-doan-so.html", "title": "Chương 2: Trò chơi đoán số", "start": 392},
    {"id": "c3", "file": "03-khai-niem-lap-trinh.html", "title": "Chương 3: Khái niệm lập trình phổ biến", "start": 922},
    {"id": "c4", "file": "04-ownership.html", "title": "Chương 4: Quyền sở hữu", "start": 1661},
    {"id": "c5", "file": "05-struct.html", "title": "Chương 5: Struct", "start": 2177},
    {"id": "c6", "file": "06-enum-pattern.html", "title": "Chương 6: Enum và đối sánh mẫu", "start": 2557},
    {"id": "c7", "file": "07-package-crate-module.html", "title": "Chương 7: Package, Crate và Module", "start": 3043},
    {"id": "c8", "file": "08-collection.html", "title": "Chương 8: Collection phổ biến", "start": 3568},
]

MD_CHAPTERS = {
    "c7": DOCS / "Rust Book chương 7 Package, Crate và Module.md",
    "c8": DOCS / "Rust Book chương 8 Collection phổ biến.md",
}

EXTRA_CSS = """
.ch-nav{display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap;max-width:var(--rb-w);margin:0 auto;padding:3.4rem 1.5rem .4rem;font:14px/1.4 system-ui,sans-serif}
.ch-nav a{color:#6cb2ff;text-decoration:none}
.ch-nav a:hover{text-decoration:underline}
html[data-theme=light] .ch-nav a{color:#0b5cab}
.ch-nav .sp{flex:1}
.rb-chapters{margin:0 0 10px;padding:0 0 8px;border-bottom:1px solid #3a3d41}
html[data-theme=light] .rb-chapters{border-color:#dedbd4}
.rb-chapters a.toc-link{font-size:13px}
.idx-wrap{max-width:44rem;margin:0 auto;padding:3rem 1.5rem 5rem}
.idx-wrap h1{margin-top:0}
.idx-list{list-style:none;padding:0;margin:1.5rem 0}
.idx-list li{margin:.55rem 0}
.idx-list a{font-size:1.12rem}
.idx-actions{display:flex;gap:.6rem;flex-wrap:wrap;margin:1.2rem 0 2rem}
.idx-actions a,.idx-actions button{background:#2563a8;color:#fff;border:0;border-radius:8px;padding:.55rem .9rem;font:600 14px system-ui,sans-serif;text-decoration:none;cursor:pointer}
"""


def extract_between(text: str, start: str, end: str) -> str:
    i = text.find(start)
    j = text.find(end, i + len(start))
    if i < 0 or j < 0:
        raise SystemExit(f"Không tìm thấy khối {start!r} … {end!r}")
    return text[i + len(start) : j]


def md_to_nodes(path: Path) -> list[Tag]:
    raw = path.read_text(encoding="utf-8")
    html = markdown.markdown(raw, extensions=["tables", "fenced_code", "sane_lists"])
    frag = BeautifulSoup(html, "lxml")
    body = frag.body or frag
    return [c for c in body.children if isinstance(c, Tag)]


def stamp_bids(nodes: list[Tag], start: int) -> int:
    n = start
    for node in nodes:
        if not node.get("data-bid"):
            node["data-bid"] = f"b{n}"
        n += 1
    return n


def chapter_page(ch: dict, nodes: list[Tag], prev_ch: dict | None, next_ch: dict | None) -> str:
    soup = BeautifulSoup("<main></main>", "lxml")
    main = soup.main
    for node in nodes:
        main.append(node)
    nav_top = []
    nav_bot = []
    home = '<a href="../index.html">Mục lục sách</a>'
    prev_a = f'<a href="{prev_ch["file"]}">← {prev_ch["title"]}</a>' if prev_ch else "<span></span>"
    next_a = f'<a href="{next_ch["file"]}">{next_ch["title"]} →</a>' if next_ch else "<span></span>"
    nav = f'<nav class="ch-nav">{prev_a}<span class="sp"></span>{home}<span class="sp"></span>{next_a}</nav>'
    inner = "".join(str(c) for c in main.children)
    return f"""<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{ch["title"]} – The Rust Programming Language</title>
<link rel="stylesheet" href="../assets/book.css">
</head>
<body>
{nav}
<main data-chapter="{ch["id"]}">
{inner}
</main>
{nav}
<script src="../assets/manifest.js"></script>
<script src="../assets/book.js"></script>
</body>
</html>
"""


def index_page(chapters: list[dict]) -> str:
    items = "\n".join(
        f'<li><a href="docs/{c["file"]}">{c["title"]}</a></li>' for c in chapters
    )
    return f"""<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>The Rust Programming Language – Bản dịch tiếng Việt</title>
<link rel="stylesheet" href="assets/book.css">
</head>
<body>
<div class="idx-wrap">
<h1>The Rust Programming Language – Bản dịch tiếng Việt</h1>
<p>Sách được tách theo chương để mỗi file HTML ngắn hơn. Chương 7 và 8 dùng bản dịch cập nhật.</p>
<p>Tác giả: Steve Klabnik, Carol Nichols và Chris Krycho, cùng cộng đồng Rust.</p>
<div class="idx-actions">
<a id="idx-continue" href="docs/{chapters[0]["file"]}">Bắt đầu đọc</a>
</div>
<ul class="idx-list">
{items}
</ul>
<p>Mở bằng <code>python3 serve.py</code> để lưu ghi chú, dấu trang và tiến độ vào thư mục <code>data/</code>.</p>
</div>
<script src="assets/manifest.js"></script>
<script>
(function () {{
  var m = window.RB_MANIFEST || {{}};
  var a = document.getElementById('idx-continue');
  function go(last) {{
    if (!last || !m.bidPage || !m.bidPage[last]) return;
    a.href = 'docs/' + m.bidPage[last] + '#' + last;
    a.textContent = 'Tiếp tục đọc';
  }}
  try {{
    var ui = JSON.parse(localStorage.getItem('rustbook-vi-ui-v1') || 'null');
    if (ui && ui.last) go(ui.last);
  }} catch (e) {{}}
  if (location.protocol === 'http:' || location.protocol === 'https:') {{
    try {{
      var x = new XMLHttpRequest();
      x.open('GET', '/api/state', false);
      x.send(null);
      if (x.status >= 200 && x.status < 300) {{
        var st = JSON.parse(x.responseText);
        if (st.settings && st.settings.theme) document.documentElement.setAttribute('data-theme', st.settings.theme);
        if (st.progress && st.progress.last) go(st.progress.last);
      }}
    }} catch (e) {{}}
  }}
}})();
</script>
</body>
</html>
"""


def patch_js(js: str) -> str:
    old_bids = """var blocks = [].slice.call(main.children);
var bidIndex = {};
blocks.forEach(function (b, i) { b.setAttribute('data-bid', 'b' + i); bidIndex['b' + i] = i; });
function blockEl(bid) { return main.querySelector('[data-bid="' + bid + '"]'); }"""
    new_bids = """var blocks = [].slice.call(main.children);
var bidIndex = {};
blocks.forEach(function (b, i) {
  var bid = b.getAttribute('data-bid') || ('b' + i);
  b.setAttribute('data-bid', bid);
  bidIndex[bid] = i;
});
function blockEl(bid) { return bid ? main.querySelector('[data-bid="' + bid + '"]') : null; }
function bidNum(bid) { var m = String(bid || '').match(/(\\d+)/); return m ? +m[1] : 0; }
function pageOf(bid) {
  var man = window.RB_MANIFEST;
  return man && man.bidPage ? man.bidPage[bid] : null;
}
function chapterHref(file, hash) {
  return file + (hash ? '#' + hash : '');
}"""
    if old_bids not in js:
        raise SystemExit("Không vá được phần gán bid")
    js = js.replace(old_bids, new_bids, 1)

    js = js.replace(
        "allHeads.push({ el: b, bid: 'b' + i, level: +b.tagName[1], text: t });",
        "allHeads.push({ el: b, bid: b.getAttribute('data-bid'), level: +b.tagName[1], text: t });",
        1,
    )
    js = js.replace(
        "function sectionOf(bid) { return secText[bidIndex[bid]] || ''; }",
        """function sectionOf(bid) {
  if (bidIndex[bid] != null) return secText[bidIndex[bid]] || '';
  var man = window.RB_MANIFEST;
  if (man && man.bidChap && man.bidChap[bid] && man.chapTitle) return man.chapTitle[man.bidChap[bid]] || '';
  return '';
}""",
        1,
    )
    js = js.replace(
        "function chapterOf(bid) { return chapText[bidIndex[bid]] || 'other'; }",
        """function chapterOf(bid) {
  if (bidIndex[bid] != null) return chapText[bidIndex[bid]] || 'other';
  var man = window.RB_MANIFEST;
  return (man && man.bidChap && man.bidChap[bid]) || 'other';
}""",
        1,
    )
    js = js.replace(
        "function chapterTitle(key) { return chapTitle[key] || 'Khác'; }",
        """function chapterTitle(key) {
  if (chapTitle[key]) return chapTitle[key];
  var man = window.RB_MANIFEST;
  return (man && man.chapTitle && man.chapTitle[key]) || 'Khác';
}""",
        1,
    )

    old_goto = """function goTo(bid, noteId) {
  var target = null;
  if (noteId) target = document.querySelector('mark[data-nid="' + noteId + '"]');
  var blk = blockEl(bid);
  var scrollEl = target || blk;
  if (!scrollEl) { toast('Không tìm thấy vị trí này'); return; }
  scrollEl.scrollIntoView({ block: target ? 'center' : 'start', behavior: 'smooth' });
  flash(target || blk);
  if (window.innerWidth < 1100) setOpen(false);
}"""
    new_goto = """function goTo(bid, noteId) {
  var target = null;
  if (noteId) target = document.querySelector('mark[data-nid="' + noteId + '"]');
  var blk = blockEl(bid);
  var scrollEl = target || blk;
  if (!scrollEl) {
    var page = pageOf(bid);
    if (page) {
      location.href = chapterHref(page, bid + (noteId ? '~' + noteId : ''));
      return;
    }
    toast('Không tìm thấy vị trí này'); return;
  }
  scrollEl.scrollIntoView({ block: target ? 'center' : 'start', behavior: 'smooth' });
  flash(target || blk);
  if (window.innerWidth < 1100) setOpen(false);
}"""
    if old_goto not in js:
        raise SystemExit("Không vá được goTo")
    js = js.replace(old_goto, new_goto, 1)

    old_toc_insert = "  viewToc.insertBefore(top, viewToc.firstChild);\n})();"
    new_toc_insert = """  viewToc.insertBefore(top, viewToc.firstChild);
  var man = window.RB_MANIFEST;
  if (man && man.chapters) {
    var chapBox = el('div', 'rb-chapters');
    var home = el('a', 'toc-link', '← Mục lục sách');
    home.href = '../index.html';
    chapBox.appendChild(home);
    var here = (location.pathname.split('/').pop() || '');
    man.chapters.forEach(function (ch) {
      var a = el('a', 'toc-link', ch.title);
      a.href = chapterHref(ch.file);
      if (ch.file === here) a.classList.add('active');
      chapBox.appendChild(a);
    });
    viewToc.insertBefore(chapBox, top.nextSibling);
  }
})();"""
    if old_toc_insert not in js:
        raise SystemExit("Không vá được mục lục chương")
    js = js.replace(old_toc_insert, new_toc_insert, 1)

    js = js.replace(
        "cont.onclick = function () { if (ui.last && blockEl(ui.last)) goTo(ui.last); else toast('Chưa có vị trí đọc gần nhất'); };",
        "cont.onclick = function () { if (ui.last) goTo(ui.last); else toast('Chưa có vị trí đọc gần nhất'); };",
        1,
    )
    js = js.replace(
        "    ui.last = 'b' + ans; persistUI();",
        "    ui.last = blocks[ans].getAttribute('data-bid'); persistUI();",
        1,
    )
    js = js.replace(
        "  var list = data.bookmarks.slice().sort(function (a, b) { return (bidIndex[a.bid] || 0) - (bidIndex[b.bid] || 0); })",
        "  var list = data.bookmarks.slice().sort(function (a, b) { return bidNum(a.bid) - bidNum(b.bid); })",
        1,
    )
    js = js.replace(
        "    .sort(function (a, b) { return ((bidIndex[a.bid] || 0) - (bidIndex[b.bid] || 0)) || (a.start - b.start); })",
        "    .sort(function (a, b) { return (bidNum(a.bid) - bidNum(b.bid)) || (a.start - b.start); })",
        1,
    )
    js = js.replace(
        "  var bm = data.bookmarks.slice().sort(function (a, b) { return bidIndex[a.bid] - bidIndex[b.bid]; });",
        "  var bm = data.bookmarks.slice().sort(function (a, b) { return bidNum(a.bid) - bidNum(b.bid); });",
        1,
    )
    js = js.replace(
        "  var ns = data.notes.slice().sort(function (a, b) { return (bidIndex[a.bid] - bidIndex[b.bid]) || (a.start - b.start); });",
        "  var ns = data.notes.slice().sort(function (a, b) { return (bidNum(a.bid) - bidNum(b.bid)) || (a.start - b.start); });",
        1,
    )
    js = js.replace(
        "    putDisk('/api/progress', { last: ui.last, pct: ui.pct || 0, ts: Date.now() });",
        "    putDisk('/api/progress', { last: ui.last, pct: ui.pct || 0, page: (location.pathname.split('/').pop() || ''), ts: Date.now() });",
        1,
    )
    js = js.replace(
        "if (!location.hash && ui.last && ui.last !== 'b0' && blockEl(ui.last)) { setTimeout(function () { blockEl(ui.last).scrollIntoView(); }, 50); }",
        """var hash = (location.hash || '').replace(/^#/, '');
var hashBid = hash.split('~')[0], hashNote = hash.split('~')[1] || null;
if (hashBid && blockEl(hashBid)) { setTimeout(function () { goTo(hashBid, hashNote); }, 50); }
else if (ui.last && ui.last !== 'b0' && blockEl(ui.last)) { setTimeout(function () { blockEl(ui.last).scrollIntoView(); }, 50); }""",
        1,
    )
    return js


def main() -> None:
    if not SRC_HTML.exists():
        raise SystemExit(f"Thiếu file nguồn {SRC_HTML}")
    raw = SRC_HTML.read_text(encoding="utf-8")
    if "<main>" not in raw or "CHƯƠNG 1:" not in raw:
        raise SystemExit("File HTML nguồn không còn nội dung sách gốc. Dừng để tránh ghi đè.")

    css = extract_between(raw, "<style>", "</style>").strip() + "\n" + EXTRA_CSS
    js = extract_between(raw, "<script>", "</script>").strip() + "\n"
    js = patch_js(js)

    soup = BeautifulSoup(raw, "lxml")
    main_el = soup.find("main")
    kids = [c for c in main_el.children if isinstance(c, Tag)]
    if len(kids) < 4000:
        raise SystemExit(f"Số khối bất thường: {len(kids)}")

    for i, node in enumerate(kids):
        node["data-bid"] = f"b{i}"

    starts = [c["start"] for c in CHAPTERS] + [len(kids)]
    slices: dict[str, list[Tag]] = {}
    for i, ch in enumerate(CHAPTERS):
        slices[ch["id"]] = kids[starts[i] : starts[i + 1]]

    next_bid = len(kids)
    for ch_id, md_path in MD_CHAPTERS.items():
        nodes = md_to_nodes(md_path)
        next_bid = stamp_bids(nodes, next_bid)
        slices[ch_id] = nodes

    DOCS.mkdir(exist_ok=True)
    ASSETS.mkdir(exist_ok=True)
    (ASSETS / "book.css").write_text(css, encoding="utf-8")
    (ASSETS / "book.js").write_text(js, encoding="utf-8")

    bid_page: dict[str, str] = {}
    bid_chap: dict[str, str] = {}
    chap_title = {c["id"]: c["title"] for c in CHAPTERS}
    for i, ch in enumerate(CHAPTERS):
        prev_ch = CHAPTERS[i - 1] if i else None
        next_ch = CHAPTERS[i + 1] if i + 1 < len(CHAPTERS) else None
        html = chapter_page(ch, slices[ch["id"]], prev_ch, next_ch)
        (DOCS / ch["file"]).write_text(html, encoding="utf-8")
        for node in slices[ch["id"]]:
            bid = node.get("data-bid")
            if bid:
                bid_page[bid] = ch["file"]
                bid_chap[bid] = ch["id"]

    manifest = {
        "chapters": [{"id": c["id"], "file": c["file"], "title": c["title"]} for c in CHAPTERS],
        "bidPage": bid_page,
        "bidChap": bid_chap,
        "chapTitle": chap_title,
    }
    (ASSETS / "manifest.js").write_text(
        "window.RB_MANIFEST = " + json.dumps(manifest, ensure_ascii=False) + ";\n",
        encoding="utf-8",
    )
    INDEX.write_text(index_page(CHAPTERS), encoding="utf-8")
    SRC_HTML.write_text(
        """<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta http-equiv="refresh" content="0; url=index.html">
<title>The Rust Programming Language – Bản dịch tiếng Việt</title>
</head>
<body>
<p><a href="index.html">Mở mục lục sách</a></p>
</body>
</html>
""",
        encoding="utf-8",
    )
    print(f"Đã tách {len(CHAPTERS)} chương vào {DOCS}")
    print(f"Index: {INDEX}")
    print(f"Bid mới tới b{next_bid - 1}")


if __name__ == "__main__":
    main()
