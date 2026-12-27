(function () {
'use strict';
var KEY = 'rustbook-vi-annotations-v1', UIKEY = 'rustbook-vi-ui-v1';
var main = document.querySelector('main');
if (!main) return;
var DISK = location.protocol === 'http:' || location.protocol === 'https:';

function load(k, def) { try { var s = localStorage.getItem(k); return s ? JSON.parse(s) : def; } catch (e) { return def; } }
function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
function xhrJson(method, url, body) {
  try {
    var x = new XMLHttpRequest();
    x.open(method, url, false);
    if (body != null) x.setRequestHeader('Content-Type', 'application/json');
    x.send(body != null ? JSON.stringify(body) : null);
    if (x.status >= 200 && x.status < 300) return x.responseText ? JSON.parse(x.responseText) : true;
  } catch (e) {}
  return null;
}
function putDisk(url, obj) {
  if (!DISK) return;
  try {
    fetch(url, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(obj), keepalive: true }).catch(function () {});
  } catch (e) {}
}
function cleanNotes(list) {
  return (list || []).map(function (n) { var c = {}; for (var k in n) if (k !== 'orphan') c[k] = n[k]; return c; });
}
function settingsObj() {
  return { open: ui.open, tab: ui.tab, theme: ui.theme, fs: ui.fs, w: ui.w, font: ui.font, season: ui.season };
}
var data = load(KEY, null) || { bookmarks: [], notes: [], highlights: [] };
data.bookmarks = data.bookmarks || []; data.notes = data.notes || []; data.highlights = data.highlights || [];
var ui = load(UIKEY, null) || { open: null, tab: 'toc', last: null };
var diskReady = false;
if (DISK) {
  var st = xhrJson('GET', '/api/state');
  if (st) {
    diskReady = true;
    var diskEmpty = !(st.notes && st.notes.length) && !(st.highlights && st.highlights.length) && !(st.bookmarks && st.bookmarks.length) && !(st.progress && st.progress.last) && !(st.settings && Object.keys(st.settings).length);
    if (!diskEmpty) {
      if (Array.isArray(st.notes)) data.notes = st.notes;
      if (Array.isArray(st.highlights)) data.highlights = st.highlights;
      if (Array.isArray(st.bookmarks)) data.bookmarks = st.bookmarks;
      if (st.settings && typeof st.settings === 'object') {
        ['open', 'tab', 'theme', 'fs', 'w', 'font', 'season'].forEach(function (k) { if (st.settings[k] != null) ui[k] = st.settings[k]; });
      }
      if (st.progress && st.progress.last) ui.last = st.progress.last;
      if (st.progress && st.progress.pct != null) ui.pct = st.progress.pct;
    }
  }
}
// Sync PUT: a reload's GET /api/state can't overtake it, and rapid saves land in order.
// Falls back to keepalive fetch where sync XHR is refused (e.g. during beforeunload).
function saveDisk(url, obj) {
  if (!DISK) return;
  if (!xhrJson('PUT', url, obj)) putDisk(url, obj);
}
function persist() {
  save(KEY, { bookmarks: data.bookmarks, notes: cleanNotes(data.notes), highlights: cleanNotes(data.highlights) });
  saveDisk('/api/notes', cleanNotes(data.notes));
  saveDisk('/api/highlights', cleanNotes(data.highlights));
  saveDisk('/api/bookmarks', data.bookmarks);
}
var uiDiskT;
function persistUI() {
  save(UIKEY, ui);
  if (!DISK) return;
  clearTimeout(uiDiskT);
  uiDiskT = setTimeout(function () {
    putDisk('/api/settings', settingsObj());
    putDisk('/api/progress', { last: ui.last, pct: ui.pct || 0, page: (location.pathname.split('/').pop() || ''), ts: Date.now() });
  }, 250);
}
function uid(p) { return p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
function norm(s) { return (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase(); }
function fmt(ts) { try { return new Date(ts).toLocaleString('vi-VN'); } catch (e) { return ''; } }
function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

/* ---------- Gán ID ổn định cho từng khối ---------- */
var blocks = [].slice.call(main.children);
var bidIndex = {};
blocks.forEach(function (b, i) {
  var bid = b.getAttribute('data-bid') || ('b' + i);
  b.setAttribute('data-bid', bid);
  bidIndex[bid] = i;
});
function blockEl(bid) { return bid ? main.querySelector('[data-bid="' + bid + '"]') : null; }
function bidNum(bid) { var m = String(bid || '').match(/(\d+)/); return m ? +m[1] : 0; }
function pageOf(bid) {
  var man = window.RB_MANIFEST;
  return man && man.bidPage ? man.bidPage[bid] : null;
}
function chapterHref(file, hash) {
  return file + (hash ? '#' + hash : '');
}

/* ---------- Tiêu đề & mục lục ---------- */
var allHeads = [], secText = [], curSec = '';
blocks.forEach(function (b, i) {
  if (/^H[1-4]$/.test(b.tagName)) {
    var t = b.textContent.replace(/\s+/g, ' ').trim();
    allHeads.push({ el: b, bid: b.getAttribute('data-bid'), level: +b.tagName[1], text: t });
    if (!/^Tiến độ/i.test(t)) curSec = t;
  }
  secText[i] = curSec;
});
function sectionOf(bid) {
  if (bidIndex[bid] != null) return secText[bidIndex[bid]] || '';
  var man = window.RB_MANIFEST;
  if (man && man.bidChap && man.bidChap[bid] && man.chapTitle) return man.chapTitle[man.bidChap[bid]] || '';
  return '';
}

var chapText = [], chapTitle = {}, curChap = 'other';
chapTitle.other = 'Khác';
blocks.forEach(function (b, i) {
  if (b.tagName === 'H1') {
    var t = b.textContent.replace(/\s+/g, ' ').trim();
    var m = t.match(/chương\s*(\d+)/i);
    if (m) { curChap = 'c' + m[1]; if (!chapTitle[curChap]) chapTitle[curChap] = t; }
    else if (/phần giới thiệu/i.test(t)) { curChap = 'intro'; chapTitle.intro = t; }
  }
  chapText[i] = curChap;
});
function chapterOf(bid) {
  if (bidIndex[bid] != null) return chapText[bidIndex[bid]] || 'other';
  var man = window.RB_MANIFEST;
  return (man && man.bidChap && man.bidChap[bid]) || 'other';
}
function chapterTitle(key) {
  if (chapTitle[key]) return chapTitle[key];
  var man = window.RB_MANIFEST;
  return (man && man.chapTitle && man.chapTitle[key]) || 'Khác';
}
var noteGroupOpen = {};

var tocHeads = allHeads.filter(function (h) { return h.level <= 3 && !/^Tiến độ/i.test(h.text) && h.text; });

/* ---------- Giao diện panel ---------- */
var panel = el('aside'); panel.id = 'rb-panel';
panel.innerHTML =
  '<div class="rb-top"><div class="rb-tabs">' +
  '<button class="rb-tab" data-tab="toc">Mục lục</button>' +
  '<button class="rb-tab" data-tab="bm">Dấu trang</button>' +
  '<button class="rb-tab" data-tab="notes">Ghi chú</button></div>' +
  '<button class="rb-theme" title="Đổi chế độ sáng/tối"></button><button class="rb-close" title="Đóng">✕</button></div>' +
  '<input id="rb-search" type="search" placeholder="Tìm trong danh sách…">' +
  '<div class="rb-view" id="rb-toc"></div>' +
  '<div class="rb-view" id="rb-bm" hidden></div>' +
  '<div class="rb-view" id="rb-notes" hidden></div>' +
  '<div class="rb-set"><span class="lbl">Chữ</span><button class="rb-btn" data-a="fs-">A−</button><button class="rb-btn" data-a="fs+">A+</button>' +
  '<span class="lbl">Rộng</span><button class="rb-btn" data-w="38rem">Hẹp</button><button class="rb-btn" data-w="44rem">Vừa</button><button class="rb-btn" data-w="54rem">Rộng</button>' +
  '<button class="rb-btn" data-a="font">Serif/Sans</button><button class="rb-btn" data-a="focus" title="Phím f">Tập trung</button></div>' +
  '<div class="rb-bar" style="padding:8px;border-top:1px solid #3a3d41;margin:0">' +
  '<button class="rb-btn" id="rb-exp" title="Sao lưu dấu trang và ghi chú">Xuất JSON</button>' +
  '<button class="rb-btn" id="rb-imp">Nhập JSON</button>' +
  '<button class="rb-btn" id="rb-md" title="Xuất ghi chú sang Markdown">Xuất .md</button>' +
  '<input type="file" id="rb-file" accept="application/json,.json" hidden></div>';
document.body.appendChild(panel);
var toggle = el('button', null, '☰'); toggle.id = 'rb-toggle'; toggle.title = 'Mở mục lục, dấu trang, ghi chú'; toggle.setAttribute('aria-label', 'Mục lục');
document.body.appendChild(toggle);

var viewToc = panel.querySelector('#rb-toc'), viewBm = panel.querySelector('#rb-bm'), viewNotes = panel.querySelector('#rb-notes');
var search = panel.querySelector('#rb-search');
var tabs = panel.querySelectorAll('.rb-tab');

function setOpen(v) { ui.open = v; document.body.classList.toggle('rb-open', v); persistUI(); }
function setTab(t) {
  ui.tab = t; persistUI();
  [].forEach.call(tabs, function (b) { b.classList.toggle('on', b.getAttribute('data-tab') === t); });
  viewToc.hidden = t !== 'toc'; viewBm.hidden = t !== 'bm'; viewNotes.hidden = t !== 'notes';
  applySearch();
}
toggle.onclick = function () { setOpen(true); };
panel.querySelector('.rb-close').onclick = function () { setOpen(false); };
[].forEach.call(tabs, function (b) { b.onclick = function () { setTab(b.getAttribute('data-tab')); }; });
search.addEventListener('input', applySearch);

/* ---------- Toast ---------- */
var toastT;
function toast(msg) {
  var t = document.querySelector('.rb-toast'); if (t) t.remove();
  t = el('div', 'rb-toast', msg); document.body.appendChild(t);
  clearTimeout(toastT); toastT = setTimeout(function () { t.remove(); }, 2600);
}

/* ---------- Di chuyển tới vị trí ---------- */
function flash(e) { e.classList.remove('rb-flash'); void e.offsetWidth; e.classList.add('rb-flash'); }
function goTo(bid, noteId) {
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
}

/* ---------- Mục lục ---------- */
var tocRows = [], groups = [];
(function buildToc() {
  var cur = null;
  tocHeads.forEach(function (h) {
    var lvl = h.level;
    if (lvl === 1 || !cur) {
      cur = { box: el('div', 'toc-group'), head: el('div', 'toc-row l1'), kids: el('div', 'toc-kids'), items: [] };
      var tg = el('button', 'toc-tg', '▸'); tg.type = 'button';
      cur.tg = tg;
      tg.onclick = function () { cur.box.classList.toggle('open'); tg.textContent = cur.box.classList.contains('open') ? '▾' : '▸'; };
      var a = el('a', 'toc-link', h.text); a.href = '#';
      a.onclick = function (ev) { ev.preventDefault(); goTo(h.bid); };
      cur.head.appendChild(tg); cur.head.appendChild(a);
      cur.box.appendChild(cur.head); cur.box.appendChild(cur.kids);
      viewToc.appendChild(cur.box);
      var rec = { h: h, a: a, row: cur.head, group: cur }; tocRows.push(rec); cur.items.push(rec);
      groups.push(cur);
      tg.style.visibility = 'hidden';
    } else {
      var row = el('div', 'toc-row l' + lvl);
      var sp = el('span', 'toc-tg'); row.appendChild(sp);
      var a2 = el('a', 'toc-link', h.text); a2.href = '#';
      a2.onclick = function (ev) { ev.preventDefault(); goTo(h.bid); };
      row.appendChild(a2); cur.kids.appendChild(row);
      var rec2 = { h: h, a: a2, row: row, group: cur }; tocRows.push(rec2); cur.items.push(rec2);
      cur.tg.style.visibility = 'visible';
    }
  });
  var top = el('div', 'rb-bar');
  var cont = el('button', 'rb-btn primary', '↩ Tiếp tục đọc'); cont.id = 'rb-continue';
  cont.onclick = function () { if (ui.last) goTo(ui.last); else toast('Chưa có vị trí đọc gần nhất'); };
  var exp = el('button', 'rb-btn', 'Mở hết'); var col = el('button', 'rb-btn', 'Thu gọn');
  exp.onclick = function () { groups.forEach(function (g) { g.box.classList.add('open'); g.tg.textContent = '▾'; }); };
  col.onclick = function () { groups.forEach(function (g) { g.box.classList.remove('open'); g.tg.textContent = '▸'; }); };
  top.appendChild(cont); top.appendChild(exp); top.appendChild(col);
  viewToc.insertBefore(top, viewToc.firstChild);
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
})();

function applySearch() {
  var q = norm(search.value.trim());
  if (ui.tab === 'toc') {
    groups.forEach(function (g) {
      var any = false;
      g.items.forEach(function (r) {
        var m = !q || norm(r.h.text).indexOf(q) >= 0;
        r.row.hidden = !m; if (m) any = true;
      });
      g.box.hidden = !any;
      if (q && any) { g.box.classList.add('open'); g.tg.textContent = '▾'; }
    });
  } else if (ui.tab === 'bm') renderBm();
  else renderNotes();
}

/* ---------- Scroll spy + vị trí đọc ---------- */
var activeRec = null, ticking = false, saveT;
function spy() {
  ticking = false;
  var cur = null;
  for (var i = 0; i < tocRows.length; i++) {
    if (tocRows[i].h.el.getBoundingClientRect().top <= 100) cur = tocRows[i]; else break;
  }
  if (cur !== activeRec) {
    if (activeRec) activeRec.a.classList.remove('active');
    activeRec = cur;
    if (cur) {
      cur.a.classList.add('active');
      if (!search.value && !cur.group.box.classList.contains('open')) { cur.group.box.classList.add('open'); cur.group.tg.textContent = '▾'; }
      if (ui.tab === 'toc' && document.body.classList.contains('rb-open') && !search.value) {
        var vr = viewToc.getBoundingClientRect(), ar = cur.a.getBoundingClientRect();
        if (ar.top < vr.top + 40 || ar.bottom > vr.bottom - 20) viewToc.scrollTop += ar.top - vr.top - vr.height / 3;
      }
    }
  }
  clearTimeout(saveT);
  saveT = setTimeout(function () {
    var lo = 0, hi = blocks.length - 1, ans = 0;
    while (lo <= hi) { var mid = (lo + hi) >> 1; if (blocks[mid].getBoundingClientRect().bottom > 60) { ans = mid; hi = mid - 1; } else lo = mid + 1; }
    ui.last = blocks[ans].getAttribute('data-bid'); persistUI();
  }, 400);
}
window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(spy); } }, { passive: true });

/* ---------- Dấu trang ---------- */
function bmFor(bid) { for (var i = 0; i < data.bookmarks.length; i++) if (data.bookmarks[i].bid === bid) return data.bookmarks[i]; return null; }
function addBookmark(bid, label) {
  if (bmFor(bid)) { toast('Vị trí này đã có dấu trang'); return; }
  data.bookmarks.push({ id: uid('m'), bid: bid, label: label, ts: Date.now() });
  persist(); refreshBm(); toast('Đã thêm dấu trang');
}
function removeBookmark(id) { data.bookmarks = data.bookmarks.filter(function (b) { return b.id !== id; }); persist(); refreshBm(); }
function snippet(b) { var t = b.textContent.replace(/\s+/g, ' ').trim(); return t.length > 70 ? t.slice(0, 70) + '…' : t; }

allHeads.forEach(function (h) {
  var b = el('button', 'bm-btn'); b.type = 'button'; b.title = 'Đặt/bỏ dấu trang';
  b.setAttribute('data-bm', h.bid);
  b.onclick = function (ev) {
    ev.preventDefault(); ev.stopPropagation();
    var ex = bmFor(h.bid);
    if (ex) removeBookmark(ex.id); else addBookmark(h.bid, h.text);
  };
  h.el.appendChild(b);
});
function syncHeadingBtns() {
  [].forEach.call(main.querySelectorAll('.bm-btn'), function (b) { b.classList.toggle('on', !!bmFor(b.getAttribute('data-bm'))); });
}
function refreshBm() { syncHeadingBtns(); updateCounts(); if (ui.tab === 'bm') renderBm(); }

function renderBm() {
  viewBm.textContent = '';
  var bar = el('div', 'rb-bar');
  var add = el('button', 'rb-btn primary', '＋ Dấu trang tại vị trí đang đọc');
  add.onclick = function () {
    var bid = ui.last || 'b0'; var bk = blockEl(bid);
    var sec = sectionOf(bid);
    addBookmark(bid, (sec ? sec + ' — ' : '') + (bk ? snippet(bk) : ''));
  };
  bar.appendChild(add); viewBm.appendChild(bar);
  viewBm.appendChild(el('div', 'rb-hint', 'Mẹo: rê chuột vào tiêu đề và bấm ☆ để đặt dấu trang cho tiêu đề đó.'));
  var q = norm(search.value.trim());
  var list = data.bookmarks.slice().sort(function (a, b) { return bidNum(a.bid) - bidNum(b.bid); })
    .filter(function (b) { return !q || norm(b.label + ' ' + sectionOf(b.bid)).indexOf(q) >= 0; });
  if (!list.length) { viewBm.appendChild(el('div', 'rb-empty', 'Chưa có dấu trang nào.')); return; }
  list.forEach(function (b) {
    var c = el('div', 'card');
    c.appendChild(el('div', 'card-sec', sectionOf(b.bid)));
    c.appendChild(el('div', null, '★ ' + b.label));
    var meta = el('div', 'card-meta'); meta.appendChild(el('span', null, fmt(b.ts)));
    var acts = el('span', 'card-acts'); var del = el('button', null, '🗑'); del.title = 'Xóa';
    del.onclick = function (ev) { ev.stopPropagation(); removeBookmark(b.id); };
    acts.appendChild(del); meta.appendChild(acts); c.appendChild(meta);
    c.onclick = function () { goTo(b.bid); };
    viewBm.appendChild(c);
  });
}

/* ---------- Ghi chú ---------- */
function noteById(id) { for (var i = 0; i < data.notes.length; i++) if (data.notes[i].id === id) return data.notes[i]; return null; }
function hlById(id) { for (var i = 0; i < data.highlights.length; i++) if (data.highlights[i].id === id) return data.highlights[i]; return null; }
function markById(id) { return noteById(id) || hlById(id); }

function wrap(block, s, e, id) {
  var walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT, null);
  var pos = 0, nodes = [], n;
  while ((n = walker.nextNode())) {
    var len = n.nodeValue.length;
    if (pos + len > s && pos < e) nodes.push({ n: n, from: Math.max(s - pos, 0), to: Math.min(e - pos, len) });
    pos += len; if (pos >= e) break;
  }
  nodes.forEach(function (o) {
    var t = o.n;
    if (o.to < t.nodeValue.length) t.splitText(o.to);
    var mid = o.from > 0 ? t.splitText(o.from) : t;
    var m = document.createElement('mark'); m.className = 'note-mark'; m.setAttribute('data-nid', id);
    var nt = noteById(id); if (nt && nt.note) m.classList.add('has-note');
    if (hlById(id)) m.classList.add('hl-only');
    mid.parentNode.insertBefore(m, mid); m.appendChild(mid);
  });
}
function noteParts(note) {
  if (note.parts && note.parts.length) return note.parts;
  return [{ bid: note.bid, start: note.start, end: note.end, quote: note.quote }];
}
function applyPart(part, id) {
  var block = blockEl(part.bid); if (!block) return false;
  var txt = block.textContent, s = part.start, e = part.end;
  if (txt.slice(s, e) !== part.quote) {
    var idx = txt.indexOf(part.quote); if (idx < 0) return false;
    s = idx; e = idx + part.quote.length;
  }
  wrap(block, s, e, id); return true;
}
function applyHighlight(note) {
  var ok = false;
  noteParts(note).forEach(function (p) { if (applyPart(p, note.id)) ok = true; });
  return ok;
}
function removeHighlight(id) {
  [].forEach.call(document.querySelectorAll('mark[data-nid="' + id + '"]'), function (m) {
    var p = m.parentNode; while (m.firstChild) p.insertBefore(m.firstChild, m); p.removeChild(m); p.normalize();
  });
}
function restyleMark(note) {
  [].forEach.call(document.querySelectorAll('mark[data-nid="' + note.id + '"]'), function (m) { m.classList.toggle('has-note', !!note.note); });
}
data.notes.forEach(function (n) { n.orphan = !applyHighlight(n); });
data.highlights.forEach(function (n) { n.orphan = !applyHighlight(n); });

function blockOfNode(node) {
  var e = node.nodeType === 1 ? node : node.parentElement;
  while (e && e.parentElement !== main) e = e.parentElement;
  return e;
}
function offsetIn(block, container, offset) {
  var pre = document.createRange(); pre.selectNodeContents(block);
  try { pre.setEnd(container, offset); } catch (err) { return block.textContent.length; }
  return pre.toString().length;
}
function trimPart(txt, start, end) {
  if (start > end) { var sw = start; start = end; end = sw; }
  var q = txt.slice(start, end);
  var lead = q.length - q.replace(/^\s+/, '').length; var trail = q.length - q.replace(/\s+$/, '').length;
  start += lead; end -= trail; q = txt.slice(start, end);
  return q ? { start: start, end: end, quote: q } : null;
}
function rangeInfo(r) {
  var sb = blockOfNode(r.startContainer); if (!sb) return null;
  var eb = blockOfNode(r.endContainer) || sb;
  var si = bidIndex[sb.getAttribute('data-bid')], ei = bidIndex[eb.getAttribute('data-bid')];
  if (si == null || ei == null) return null;
  var startC = r.startContainer, startO = r.startOffset, endC = r.endContainer, endO = r.endOffset;
  if (si > ei) {
    var ti = si; si = ei; ei = ti;
    startC = r.endContainer; startO = r.endOffset; endC = r.startContainer; endO = r.startOffset;
  }
  var parts = [];
  for (var i = si; i <= ei; i++) {
    var block = blocks[i], txt = block.textContent;
    var start = i === si ? offsetIn(block, startC, startO) : 0;
    var end = i === ei ? offsetIn(block, endC, endO) : txt.length;
    var part = trimPart(txt, start, end);
    if (part) { part.bid = block.getAttribute('data-bid'); parts.push(part); }
  }
  if (!parts.length) return null;
  var first = parts[0];
  return { bid: first.bid, start: first.start, end: first.end, quote: parts.map(function (p) { return p.quote; }).join('\n'), parts: parts.length > 1 ? parts : null };
}

/* Nút nổi khi chọn văn bản */
var selBtn = null;
function hideSelBtn() { if (selBtn) { selBtn.remove(); selBtn = null; } }
function looksVi(s) { return /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(s || ''); }
function translateText(text, cb) {
  var target = looksVi(text) ? 'en' : 'vi';
  fetch('/api/translate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: text, target: target }) })
    .then(function (r) { return r.json().then(function (d) { if (!r.ok) throw new Error(d.error || 'fail'); return d; }); })
    .then(function (d) { cb(null, d.text, d.target); })
    .catch(function () { cb('Không dịch được. Kiểm tra mạng và chạy python serve.py.'); });
}
var transBox = null;
function closeTrans() { if (transBox) { transBox.remove(); transBox = null; } }
function placeBox(box, rect) {
  var w = box.offsetWidth, h = box.offsetHeight, x, y;
  if (rect && rect.width + rect.height > 0) { x = rect.left; y = rect.bottom + 10; if (y + h > window.innerHeight - 8) y = Math.max(rect.top - h - 10, 8); }
  else { x = (window.innerWidth - w) / 2; y = (window.innerHeight - h) / 2; }
  x = Math.min(Math.max(x, 8), window.innerWidth - w - 8);
  box.style.left = x + 'px'; box.style.top = y + 'px';
}
function openTranslate(text, rect, onInsert) {
  closeTrans(); closeEditor();
  transBox = el('div'); transBox.id = 'rb-trans';
  transBox.appendChild(el('div', 'rb-quote', text.length > 300 ? text.slice(0, 300) + '…' : text));
  var out = el('div', 'rb-tr', 'Đang dịch…'); transBox.appendChild(out);
  var row = el('div', 'rb-row');
  var copy = el('button', 'rb-btn', 'Chép'); copy.disabled = true;
  var ins = el('button', 'rb-btn primary', 'Đưa vào ghi chú'); ins.disabled = true;
  var close = el('button', 'rb-btn', 'Đóng');
  row.appendChild(copy); if (onInsert) row.appendChild(ins); row.appendChild(el('span', 'sp')); row.appendChild(close);
  transBox.appendChild(row); document.body.appendChild(transBox); placeBox(transBox, rect);
  close.onclick = closeTrans;
  translateText(text, function (err, translated, target) {
    if (!transBox) return;
    if (err) { out.textContent = err; return; }
    out.textContent = translated;
    copy.disabled = false; ins.disabled = false;
    copy.onclick = function () { copyText(translated, function (ok) { toast(ok ? 'Đã chép bản dịch' : 'Không chép được'); }); };
    ins.onclick = function () { closeTrans(); onInsert(translated, target); };
    placeBox(transBox, rect);
  });
}
function onSelEnd(ev) {
  if (ev && ev.target && ev.target.closest && ev.target.closest('.rb-selbtn,#rb-editor,#rb-trans,#rb-panel')) return;
  setTimeout(function () {
    hideSelBtn();
    var sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) return;
    var r = sel.getRangeAt(0);
    if (!main.contains(r.commonAncestorContainer)) return;
    var info = rangeInfo(r); if (!info) return;
    var rect = r.getBoundingClientRect();
    selBtn = el('div', 'rb-selbtn');
    var noteBtn = el('button', null, '📝 Ghi chú');
    var hlBtn = el('button', 'hl', '🖍 Highlight');
    var trBtn = el('button', 'tr', '🌐 Dịch');
    selBtn.addEventListener('mousedown', function (e) { e.preventDefault(); });
    noteBtn.onclick = function () {
      var rc = r.getBoundingClientRect();
      hideSelBtn(); sel.removeAllRanges();
      openEditor({ mode: 'new', info: info }, rc);
    };
    hlBtn.onclick = function () {
      hideSelBtn(); sel.removeAllRanges();
      addHighlight(info);
    };
    trBtn.onclick = function () {
      var rc = r.getBoundingClientRect();
      hideSelBtn(); sel.removeAllRanges();
      openTranslate(info.quote, rc, function (translated) {
        openEditor({ mode: 'new', info: info }, rc);
        var ta = document.querySelector('#rb-editor textarea'); if (ta) ta.value = translated;
      });
    };
    selBtn.appendChild(noteBtn); selBtn.appendChild(hlBtn); selBtn.appendChild(trBtn);
    document.body.appendChild(selBtn);
    var x = Math.min(Math.max(rect.right - 40, 8), window.innerWidth - 320);
    var y = rect.bottom + 8; if (y > window.innerHeight - 50) y = Math.max(rect.top - 44, 8);
    selBtn.style.left = x + 'px'; selBtn.style.top = y + 'px';
  }, 15);
}
document.addEventListener('mouseup', onSelEnd);
document.addEventListener('keyup', function (e) { if (e.key === 'Escape') { hideSelBtn(); closeEditor(); closeTrans(); } else onSelEnd(e); });
document.addEventListener('touchend', onSelEnd);
document.addEventListener('mousedown', function (e) { if (selBtn && !e.target.closest('.rb-selbtn')) hideSelBtn(); });

/* Hộp soạn ghi chú */
var editor = null;
function closeEditor() { if (editor) { editor.remove(); editor = null; } }
function openEditor(cfg, rect) {
  closeEditor(); closeTrans();
  var isNew = cfg.mode === 'new';
  var note = isNew ? null : cfg.note;
  var quote = isNew ? cfg.info.quote : note.quote;
  editor = el('div'); editor.id = 'rb-editor';
  var q = el('div', 'rb-quote', quote.length > 300 ? quote.slice(0, 300) + '…' : quote);
  var ta = el('textarea'); ta.rows = 6; ta.placeholder = 'Nhập ghi chú, Enter để xuống dòng (để trống = chỉ tô sáng)…'; ta.value = note ? note.note : '';
  var row = el('div', 'rb-row');
  var save_ = el('button', 'rb-btn primary', 'Lưu'); var cancel = el('button', 'rb-btn', 'Hủy');
  var trb = el('button', 'rb-btn', '🌐 Dịch');
  row.appendChild(save_); row.appendChild(cancel); row.appendChild(trb); row.appendChild(el('span', 'sp'));
  if (!isNew) { var del = el('button', 'rb-btn', '🗑 Xóa'); row.appendChild(del); del.onclick = function () { deleteNote(note.id); closeEditor(); }; }
  editor.appendChild(q); editor.appendChild(ta); editor.appendChild(row);
  document.body.appendChild(editor);
  var w = editor.offsetWidth, h = editor.offsetHeight;
  var x, y;
  if (rect && rect.width + rect.height > 0) { x = rect.left; y = rect.bottom + 10; if (y + h > window.innerHeight - 8) y = Math.max(rect.top - h - 10, 8); }
  else { x = (window.innerWidth - w) / 2; y = (window.innerHeight - h) / 2; }
  x = Math.min(Math.max(x, 8), window.innerWidth - w - 8);
  editor.style.left = x + 'px'; editor.style.top = y + 'px';
  setTimeout(function () { ta.focus(); }, 0);
  cancel.onclick = closeEditor;
  function commit() {
    var text = ta.value.trim();
    if (isNew) {
      var n = { id: uid('n'), bid: cfg.info.bid, start: cfg.info.start, end: cfg.info.end, quote: cfg.info.quote, note: text, ts: Date.now() };
      if (cfg.info.parts) n.parts = cfg.info.parts;
      data.notes.push(n); n.orphan = !applyHighlight(n);
    } else { note.note = text; note.ts = Date.now(); restyleMark(note); }
    persist(); updateCounts(); if (ui.tab === 'notes') renderNotes();
    closeEditor(); toast(isNew ? 'Đã lưu ghi chú' : 'Đã cập nhật ghi chú');
  }
  save_.onclick = commit;
  trb.onclick = function () {
    openTranslate(quote, editor.getBoundingClientRect(), function (translated) {
      openEditor(cfg, rect);
      var box = document.querySelector('#rb-editor textarea');
      if (box) box.value = (box.value ? box.value + '\n' : '') + translated;
    });
  };
  ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); commit(); } });
}
function deleteNote(id) {
  removeHighlight(id);
  data.notes = data.notes.filter(function (n) { return n.id !== id; });
  persist(); updateCounts(); if (ui.tab === 'notes') renderNotes();
}
function addHighlight(info) {
  var h = { id: uid('h'), bid: info.bid, start: info.start, end: info.end, quote: info.quote, ts: Date.now() };
  if (info.parts) h.parts = info.parts;
  data.highlights.push(h); h.orphan = !applyHighlight(h);
  persist(); updateCounts(); if (ui.tab === 'notes') renderNotes();
  toast('Đã highlight');
}
function deleteHighlight(id) {
  removeHighlight(id);
  data.highlights = data.highlights.filter(function (n) { return n.id !== id; });
  persist(); updateCounts(); if (ui.tab === 'notes') renderNotes();
}
function openHlMenu(hl, rect) {
  closeEditor(); closeTrans();
  editor = el('div'); editor.id = 'rb-editor';
  editor.appendChild(el('div', 'rb-quote', hl.quote.length > 300 ? hl.quote.slice(0, 300) + '…' : hl.quote));
  var row = el('div', 'rb-row');
  var toNote = el('button', 'rb-btn primary', 'Ghi chú');
  var del = el('button', 'rb-btn', 'Bỏ highlight');
  var cancel = el('button', 'rb-btn', 'Đóng');
  row.appendChild(toNote); row.appendChild(del); row.appendChild(el('span', 'sp')); row.appendChild(cancel);
  editor.appendChild(row); document.body.appendChild(editor); placeBox(editor, rect);
  cancel.onclick = closeEditor;
  del.onclick = function () { deleteHighlight(hl.id); closeEditor(); toast('Đã bỏ highlight'); };
  toNote.onclick = function () {
    var info = { bid: hl.bid, start: hl.start, end: hl.end, quote: hl.quote, parts: hl.parts || null };
    deleteHighlight(hl.id);
    openEditor({ mode: 'new', info: info }, rect);
  };
}
function renderNotes() {
  viewNotes.textContent = '';
  viewNotes.appendChild(el('div', 'rb-hint', 'Bôi đen văn bản rồi bấm “📝 Ghi chú”, “🖍 Highlight” hoặc “🌐 Dịch”. Bấm vào đoạn đã tô sáng để sửa hoặc xóa.'));
  var q = norm(search.value.trim());
  var list = data.notes.concat(data.highlights)
    .sort(function (a, b) { return (bidNum(a.bid) - bidNum(b.bid)) || (a.start - b.start); })
    .filter(function (n) { return !q || norm(n.quote + ' ' + (n.note || '') + ' ' + sectionOf(n.bid)).indexOf(q) >= 0; });
  if (!list.length) { viewNotes.appendChild(el('div', 'rb-empty', 'Chưa có ghi chú nào.')); return; }
  var bar = el('div', 'rb-bar');
  var exp = el('button', 'rb-btn', 'Mở hết'); var col = el('button', 'rb-btn', 'Thu gọn');
  bar.appendChild(exp); bar.appendChild(col); viewNotes.appendChild(bar);
  var buckets = [], seen = {};
  list.forEach(function (n) {
    var key = chapterOf(n.bid);
    if (!seen[key]) { seen[key] = { key: key, items: [] }; buckets.push(seen[key]); }
    seen[key].items.push(n);
  });
  var groupBoxes = [];
  buckets.forEach(function (g) {
    var open = q ? true : noteGroupOpen[g.key] !== false;
    var box = el('div', 'toc-group' + (open ? ' open' : ''));
    var head = el('div', 'toc-row l1');
    var tg = el('button', 'toc-tg', open ? '▾' : '▸'); tg.type = 'button';
    var lab = el('button', 'toc-link', chapterTitle(g.key) + ' (' + g.items.length + ')'); lab.type = 'button';
    function toggle() {
      var on = !box.classList.contains('open');
      box.classList.toggle('open', on); tg.textContent = on ? '▾' : '▸';
      noteGroupOpen[g.key] = on;
    }
    tg.onclick = toggle; lab.onclick = toggle;
    head.appendChild(tg); head.appendChild(lab); box.appendChild(head);
    var kids = el('div', 'toc-kids');
    g.items.forEach(function (n) {
      var isHl = !!hlById(n.id);
      var c = el('div', 'card' + (n.orphan ? ' orphan' : ''));
      c.appendChild(el('div', 'card-sec', (isHl ? 'Highlight · ' : '') + sectionOf(n.bid) + (n.orphan ? ' · (không định vị được đoạn văn)' : '')));
      c.appendChild(el('div', 'card-quote', n.quote.length > 200 ? n.quote.slice(0, 200) + '…' : n.quote));
      if (n.note) c.appendChild(el('div', 'card-note', n.note));
      var meta = el('div', 'card-meta'); meta.appendChild(el('span', null, fmt(n.ts)));
      var acts = el('span', 'card-acts');
      var trn = el('button', null, '🌐'); trn.title = 'Dịch đoạn đã chọn';
      var del = el('button', null, '🗑'); del.title = 'Xóa';
      if (!isHl) {
        var ed = el('button', null, '✎'); ed.title = 'Sửa';
        ed.onclick = function (ev) { ev.stopPropagation(); openEditor({ mode: 'edit', note: n }, null); };
        acts.appendChild(ed);
      }
      trn.onclick = function (ev) { ev.stopPropagation(); openTranslate(n.quote, c.getBoundingClientRect(), function (translated) { if (isHl) { var info = { bid: n.bid, start: n.start, end: n.end, quote: n.quote, parts: n.parts || null }; deleteHighlight(n.id); openEditor({ mode: 'new', info: info }, null); } else openEditor({ mode: 'edit', note: n }, null); var box2 = document.querySelector('#rb-editor textarea'); if (box2) box2.value = ((n.note || '') ? n.note + '\n' : '') + translated; }); };
      del.onclick = function (ev) { ev.stopPropagation(); if (isHl) deleteHighlight(n.id); else deleteNote(n.id); };
      acts.appendChild(trn); acts.appendChild(del); meta.appendChild(acts); c.appendChild(meta);
      c.onclick = function () { goTo(n.bid, n.orphan ? null : n.id); };
      kids.appendChild(c);
    });
    box.appendChild(kids); viewNotes.appendChild(box); groupBoxes.push(box);
  });
  exp.onclick = function () { groupBoxes.forEach(function (b) { b.classList.add('open'); b.querySelector('.toc-tg').textContent = '▾'; }); buckets.forEach(function (g) { noteGroupOpen[g.key] = true; }); };
  col.onclick = function () { groupBoxes.forEach(function (b) { b.classList.remove('open'); b.querySelector('.toc-tg').textContent = '▸'; }); buckets.forEach(function (g) { noteGroupOpen[g.key] = false; }); };
}
function updateCounts() {
  tabs[1].textContent = 'Dấu trang' + (data.bookmarks.length ? ' (' + data.bookmarks.length + ')' : '');
  var nc = data.notes.length + data.highlights.length;
  tabs[2].textContent = 'Ghi chú' + (nc ? ' (' + nc + ')' : '');
}

/* ---------- Ctrl + click để mở liên kết; bấm vào vùng tô sáng để sửa ghi chú ---------- */
main.querySelectorAll('a[href]').forEach(function (a) {
  var h = a.getAttribute('href');
  if (h && h.charAt(0) !== '#') a.title = 'Ctrl + click để mở liên kết';
  if (/^https?:/i.test(h)) { a.setAttribute('rel', 'noopener noreferrer'); }
});
main.addEventListener('click', function (e) {
  var a = e.target.closest('a[href]'), mk = e.target.closest('mark.note-mark');
  if (a && main.contains(a)) {
    var href = a.getAttribute('href') || '';
    if (href.charAt(0) === '#') return;
    e.preventDefault();
    if (e.ctrlKey || e.metaKey) { window.open(a.href, '_blank', 'noopener,noreferrer'); return; }
    if (mk) { openFromMark(mk, e); return; }
    toast('Giữ Ctrl (⌘ trên Mac) rồi nhấn vào liên kết để mở');
    return;
  }
  if (mk) openFromMark(mk, e);
});
function openFromMark(mk, e) {
  var sel = window.getSelection(); if (sel && !sel.isCollapsed) return;
  var id = mk.getAttribute('data-nid');
  var note = noteById(id); if (note) { openEditor({ mode: 'edit', note: note }, mk.getBoundingClientRect()); return; }
  var hl = hlById(id); if (hl) openHlMenu(hl, mk.getBoundingClientRect());
}

/* ---------- Xuất / nhập ---------- */
function download(name, text, type) {
  var blob = new Blob([text], { type: type }), u = URL.createObjectURL(blob), a = document.createElement('a');
  a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 1000);
}
panel.querySelector('#rb-exp').onclick = function () {
  var clean = { version: 1, bookmarks: data.bookmarks, notes: data.notes.map(function (n) { var c = {}; for (var k in n) if (k !== 'orphan') c[k] = n[k]; return c; }), highlights: data.highlights.map(function (n) { var c = {}; for (var k in n) if (k !== 'orphan') c[k] = n[k]; return c; }) };
  download('rust-book-ghi-chu.json', JSON.stringify(clean, null, 2), 'application/json');
};
panel.querySelector('#rb-md').onclick = function () {
  var out = '# Ghi chú và dấu trang\n\n';
  var bm = data.bookmarks.slice().sort(function (a, b) { return bidNum(a.bid) - bidNum(b.bid); });
  if (bm.length) { out += '## Dấu trang\n\n'; bm.forEach(function (b) { out += '- ' + b.label + '\n'; }); out += '\n'; }
  var ns = data.notes.slice().sort(function (a, b) { return (bidNum(a.bid) - bidNum(b.bid)) || (a.start - b.start); });
  if (ns.length) {
    out += '## Ghi chú\n\n'; var last = null;
    ns.forEach(function (n) {
      var s = sectionOf(n.bid);
      if (s !== last) { out += '### ' + s + '\n\n'; last = s; }
      out += '> ' + n.quote.replace(/\n/g, '\n> ') + '\n\n';
      if (n.note) out += n.note + '\n\n';
    });
  }
  download('rust-book-ghi-chu.md', out, 'text/markdown');
};
var fileIn = panel.querySelector('#rb-file');
panel.querySelector('#rb-imp').onclick = function () { fileIn.click(); };
fileIn.onchange = function () {
  var f = fileIn.files[0]; if (!f) return;
  var rd = new FileReader();
  rd.onload = function () {
    try {
      var d = JSON.parse(rd.result), addedB = 0, addedN = 0;
      (d.bookmarks || []).forEach(function (b) { if (b && b.bid && !bmFor(b.bid)) { data.bookmarks.push(b); addedB++; } });
      (d.notes || []).forEach(function (n) { if (n && n.id && n.bid && !noteById(n.id)) { data.notes.push(n); n.orphan = !applyHighlight(n); addedN++; } });
      (d.highlights || []).forEach(function (n) { if (n && n.id && n.bid && !hlById(n.id)) { data.highlights.push(n); n.orphan = !applyHighlight(n); addedN++; } });
      persist(); refreshBm(); updateCounts(); if (ui.tab === 'notes') renderNotes();
      toast('Đã nhập ' + addedB + ' dấu trang và ' + addedN + ' ghi chú');
    } catch (err) { toast('File JSON không hợp lệ'); }
    fileIn.value = '';
  };
  rd.readAsText(f);
};

/* ---------- Chế độ sáng / tối ---------- */
var themeBtn = panel.querySelector('.rb-theme');
function applyTheme(t) {
  ui.theme = t; document.documentElement.setAttribute('data-theme', t);
  themeBtn.textContent = t === 'light' ? '🌙' : '☀️';
  themeBtn.title = t === 'light' ? 'Chuyển sang chế độ tối' : 'Chuyển sang chế độ sáng';
  persistUI();
}
themeBtn.onclick = function () { applyTheme(ui.theme === 'light' ? 'dark' : 'light'); };

/* ---------- Nút sao chép code ---------- */
function copyText(t, cb) {
  function fallback() {
    var ta = document.createElement('textarea'); ta.value = t; ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
    document.body.appendChild(ta); ta.select(); var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    ta.remove(); cb(ok);
  }
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(function () { cb(true); }, fallback);
  else fallback();
}
[].forEach.call(main.querySelectorAll('pre'), function (pre) {
  var b = el('button', 'cp-btn'); b.type = 'button'; b.setAttribute('aria-label', 'Sao chép code');
  b.onclick = function (ev) {
    ev.stopPropagation();
    var code = pre.querySelector('code') || pre;
    var clone = code.cloneNode(true); var x = clone.querySelectorAll('.cp-btn'); [].forEach.call(x, function (n) { n.remove(); });
    copyText(clone.textContent.replace(/\n$/, ''), function (ok) {
      b.classList.add(ok ? 'done' : 'fail');
      setTimeout(function () { b.classList.remove('done', 'fail'); }, 1600);
    });
  };
  pre.appendChild(b);
});

/* ---------- Thanh tiến độ đọc ---------- */
var bar = el('div'); bar.id = 'rb-progress'; document.body.appendChild(bar);
var pct = el('div'); pct.id = 'rb-pct'; document.body.appendChild(pct);
function progress() {
  var d = document.documentElement, max = d.scrollHeight - window.innerHeight;
  var p = max > 0 ? Math.min(100, Math.max(0, window.scrollY / max * 100)) : 0;
  bar.style.width = p + '%'; pct.textContent = Math.round(p) + '%';
  // Character animates only while scrolling: swap still PNG -> GIF, back after idle.
  bar.classList.add('rb-moving');
  // Face the way the reader scrolls: up = crawl back left.
  var y = window.scrollY;
  if (progress.y != null && y !== progress.y) bar.classList.toggle('rb-back', y < progress.y);
  progress.y = y;
  clearTimeout(progress.idle);
  progress.idle = setTimeout(function () { bar.classList.remove('rb-moving'); }, 250);
  ui.pct = Math.round(p * 10) / 10;
}
window.addEventListener('scroll', progress, { passive: true });
window.addEventListener('resize', progress);

/* ---------- Pháo hoa ngẫu nhiên ở hai lề ---------- */
// Seasonal themes live in assets/themes/<name>/; the button cycles through them, then off.
var SEASONS = { spring: 'Mùa xuân', christmas: 'Giáng sinh' }, ICONS = { spring: '🌸', christmas: '🎄' };
var ASSETS = (document.currentScript && document.currentScript.src || '').replace(/book\.js(\?.*)?$/, '');
(function season() {
  if (!document.getElementById('rb-progress')) return;
  var root = document.documentElement, loaded = {};
  if (ui.season == null) ui.season = new Date().getMonth() === 11 ? 'christmas' : 'spring';
  var b = el('button', null, '✨'); b.id = 'rb-fx';
  function load(name) {
    if (loaded[name]) return; loaded[name] = true;
    var base = ASSETS + 'themes/' + name + '/' + name;
    var l = el('link'); l.rel = 'stylesheet'; l.href = base + '.css'; document.head.appendChild(l);
    var s = el('script'); s.src = base + '.js'; document.body.appendChild(s);
  }
  function apply() {
    Object.keys(SEASONS).forEach(function (n) { root.classList.toggle('rb-season-' + n, ui.season === n); });
    if (SEASONS[ui.season]) load(ui.season);
    var on = !!SEASONS[ui.season], names = Object.keys(SEASONS), nx = names[names.indexOf(ui.season) + 1];
    b.textContent = on ? ICONS[ui.season] : '✨';
    b.title = 'Chủ đề: ' + (on ? SEASONS[ui.season] : 'tắt') + ' — bấm để ' + (nx ? 'chuyển sang ' + SEASONS[nx] : on ? 'tắt' : 'bật ' + SEASONS[names[0]]);
    b.setAttribute('aria-label', b.title); b.setAttribute('aria-pressed', on ? 'true' : 'false');
  }
  b.onclick = function () {
    var names = Object.keys(SEASONS), i = names.indexOf(ui.season);
    ui.season = i < 0 ? names[0] : (names[i + 1] || 'none'); apply(); persistUI();
  };
  apply(); document.body.appendChild(b);
})();


/* ---------- Phím tắt ---------- */
var navHeads = tocHeads.filter(function (h) { return h.level <= 3; });
function stepHeading(dir) {
  var cur = -1;
  for (var i = 0; i < navHeads.length; i++) { if (navHeads[i].el.getBoundingClientRect().top <= 20) cur = i; else break; }
  var next = dir > 0 ? cur + 1 : (navHeads[cur] && navHeads[cur].el.getBoundingClientRect().top < -4 ? cur : cur - 1);
  if (next < 0 || next >= navHeads.length) return;
  navHeads[next].el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
document.addEventListener('keydown', function (e) {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  var t = e.target; if (t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable)) return;
  var k = e.key;
  if (k === 'j' || k === 'J') { e.preventDefault(); stepHeading(1); }
  else if (k === 'k' || k === 'K') { e.preventDefault(); stepHeading(-1); }
  else if (k === 't' || k === 'T') { applyTheme(ui.theme === 'light' ? 'dark' : 'light'); }
  else if (k === '[') { setOpen(!ui.open); }
  else if (k === 'b' || k === 'B') {
    var bid = ui.last || 'b0', ex = bmFor(bid);
    if (ex) { removeBookmark(ex.id); toast('Đã bỏ dấu trang'); }
    else { var bk = blockEl(bid), sec = sectionOf(bid); addBookmark(bid, (sec ? sec + ' — ' : '') + (bk ? snippet(bk) : '')); }
  }
  else if (k === 'g') { window.scrollTo({ top: 0, behavior: 'smooth' }); }
  else if (k === 'G') { window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' }); }
  else if (k === '?') { toast('Phím tắt: j/k mục sau/trước · b dấu trang · t sáng/tối · f tập trung · +/- cỡ chữ · [ mục lục · g/G đầu/cuối'); }
});
toggle.title = 'Mở mục lục, dấu trang, ghi chú (phím [ ; bấm ? xem phím tắt)';

/* ---------- Cài đặt bố cục & chế độ tập trung ---------- */
var FS_MIN = 15, FS_MAX = 26;
function applyLayout() {
  var d = document.documentElement;
  d.style.setProperty('--rb-fs', (ui.fs || 19) + 'px');
  d.style.setProperty('--rb-w', ui.w || '44rem');
  if (ui.font === 'sans') d.setAttribute('data-font', 'sans'); else d.removeAttribute('data-font');
  [].forEach.call(panel.querySelectorAll('[data-w]'), function (b) { b.classList.toggle('on', b.getAttribute('data-w') === (ui.w || '44rem')); });
  persistUI();
}
var focusHint = el('div', null, 'Chế độ tập trung — bấm f hoặc Esc để thoát'); focusHint.id = 'rb-focus-hint'; document.body.appendChild(focusHint);
var curBlock = null;
function updateCur() {
  if (!document.body.classList.contains('rb-focus')) return;
  var mid = window.innerHeight * 0.42, best = null;
  for (var i = 0; i < blocks.length; i++) { var r = blocks[i].getBoundingClientRect(); if (r.top <= mid && r.bottom >= mid) { best = blocks[i]; break; } if (r.top > mid) { best = best || blocks[i]; break; } }
  if (best !== curBlock) { if (curBlock) curBlock.classList.remove('rb-cur'); curBlock = best; if (best) best.classList.add('rb-cur'); }
}
function setFocus(on) {
  document.body.classList.toggle('rb-focus', on);
  if (!on && curBlock) { curBlock.classList.remove('rb-cur'); curBlock = null; }
  if (on) updateCur();
}
window.addEventListener('scroll', updateCur, { passive: true });
panel.querySelector('.rb-set').addEventListener('click', function (e) {
  var b = e.target.closest('button'); if (!b) return;
  var a = b.getAttribute('data-a'), w = b.getAttribute('data-w');
  if (w) ui.w = w;
  else if (a === 'fs-') ui.fs = Math.max(FS_MIN, (ui.fs || 19) - 1);
  else if (a === 'fs+') ui.fs = Math.min(FS_MAX, (ui.fs || 19) + 1);
  else if (a === 'font') ui.font = ui.font === 'sans' ? 'serif' : 'sans';
  else if (a === 'focus') { setFocus(true); return; }
  applyLayout();
});
document.addEventListener('keydown', function (e) {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  var t = e.target; if (t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable)) return;
  if (e.key === 'f' || e.key === 'F') setFocus(!document.body.classList.contains('rb-focus'));
  else if (e.key === 'Escape' && document.body.classList.contains('rb-focus')) setFocus(false);
  else if ((e.key === '+' || e.key === '=') ) { ui.fs = Math.min(FS_MAX, (ui.fs || 19) + 1); applyLayout(); }
  else if (e.key === '-') { ui.fs = Math.max(FS_MIN, (ui.fs || 19) - 1); applyLayout(); }
});
applyLayout();

/* ---------- Khởi tạo ---------- */
applyTheme(ui.theme === 'light' ? 'light' : 'dark');
window.addEventListener('beforeunload', function () { persist(); persistUI(); });
if (ui.open === null) ui.open = window.innerWidth >= 1100;
if (window.innerWidth < 1100) ui.open = false;
syncHeadingBtns(); updateCounts();
setOpen(!!ui.open); setTab(ui.tab || 'toc'); spy(); progress();
var hash = (location.hash || '').replace(/^#/, '');
var hashBid = hash.split('~')[0], hashNote = hash.split('~')[1] || null;
if (hashBid && blockEl(hashBid)) { setTimeout(function () { goTo(hashBid, hashNote); }, 50); }
else if (ui.last && ui.last !== 'b0' && blockEl(ui.last)) { setTimeout(function () { blockEl(ui.last).scrollIntoView(); }, 50); }
if (diskReady) { persist(); persistUI(); }
else if (!DISK) setTimeout(function () { toast('Mở bằng python3 serve.py để lưu ghi chú vào thư mục data'); }, 400);
})();
