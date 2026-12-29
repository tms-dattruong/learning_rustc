#!/usr/bin/env python3
"""Append Markdown chapters (11–17) as HTML pages; content kept as written in the .md files."""
from __future__ import annotations

import json
import re

from bs4 import BeautifulSoup

from build_book import ASSETS, DOCS, INDEX, chapter_page, md_to_nodes, stamp_bids

NEW = [
    {"id": "c11", "file": "11-testing.html", "title": "Chương 11: Kiểm thử tự động", "md": "chuong_11.md"},
    {"id": "c12", "file": "12-io-project.html", "title": "Chương 12: Dự án dòng lệnh I/O", "md": "chuong12.md"},
    {"id": "c13", "file": "13-functional.html", "title": "Chương 13: Iterator và Closure", "md": "chuong13.md"},
    {"id": "c14", "file": "14-cargo-crates.html", "title": "Chương 14: Cargo và Crates.io", "md": "chuong14.md"},
    {"id": "c15", "file": "15-smart-pointer.html", "title": "Chương 15: Smart Pointer", "md": "chuong15.md"},
    {"id": "c16", "file": "16-concurrency.html", "title": "Chương 16: Đồng thời an toàn", "md": "chuong-16.md"},
    {"id": "c17", "file": "17-async.html", "title": "Chương 17: Lập trình bất đồng bộ (Async/Await)", "md": "chuong-17.md"},
]

MANIFEST = ASSETS / "manifest.js"

# Figures the .md only captions: (caption prefix, svg in assets/img), inserted before the caption.
FIGURES = {
    "c15": [("Hình 15-1:", "trpl15-01.svg"), ("Hình 15-2:", "trpl15-02.svg")],
}


def add_figures(nodes, figs):
    out = []
    for node in nodes:
        for prefix, img in figs:
            if node.name == "p" and node.get_text().strip().startswith(prefix):
                out.append(BeautifulSoup(f'<p><img src="../assets/img/{img}" alt="{prefix[:-1]}"></p>', "lxml").p)
        out.append(node)
    return out


def main() -> None:
    src = MANIFEST.read_text(encoding="utf-8")
    man = json.loads(src[src.index("=") + 1 :].strip().rstrip(";"))
    have = {c["id"] for c in man["chapters"]}
    todo = [c for c in NEW if c["id"] not in have]
    if not todo:
        print("Không có chương mới.")
        return

    next_bid = max(int(k[1:]) for k in man["bidPage"]) + 1
    old_last = man["chapters"][-1]
    for c in todo:
        man["chapters"].append({k: c[k] for k in ("id", "file", "title")})
        man["chapTitle"][c["id"]] = c["title"]
    chaps = man["chapters"]

    for c in todo:
        i = next(n for n, x in enumerate(chaps) if x["id"] == c["id"])
        nodes = add_figures(md_to_nodes(DOCS / c["md"]), FIGURES.get(c["id"], []))
        next_bid = stamp_bids(nodes, next_bid)
        for node in nodes:
            man["bidPage"][node["data-bid"]] = c["file"]
            man["bidChap"][node["data-bid"]] = c["id"]
        nxt = chaps[i + 1] if i + 1 < len(chaps) else None
        (DOCS / c["file"]).write_text(chapter_page(c, nodes, chaps[i - 1], nxt), encoding="utf-8")

    # Old last chapter had no "next" link: point it at the first new chapter.
    first = todo[0]
    page = DOCS / old_last["file"]
    html = page.read_text(encoding="utf-8")
    html = re.sub(
        r'(<a href="\.\./index\.html">Mục lục sách</a><span class="sp"></span>)<span></span>',
        rf'\1<a href="{first["file"]}">{first["title"]} →</a>',
        html,
    )
    page.write_text(html, encoding="utf-8")

    MANIFEST.write_text("window.RB_MANIFEST = " + json.dumps(man, ensure_ascii=False) + ";\n", encoding="utf-8")

    idx = INDEX.read_text(encoding="utf-8")
    items = "".join(f'<li><a href="docs/{c["file"]}">{c["title"]}</a></li>\n' for c in todo)
    if "</ul>" not in idx:
        raise SystemExit("index.html thiếu </ul>")
    INDEX.write_text(idx.replace("</ul>", items + "</ul>", 1), encoding="utf-8")
    print(f"Đã thêm {len(todo)} chương, bid tới b{next_bid - 1}")


if __name__ == "__main__":
    main()
