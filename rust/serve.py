#!/usr/bin/env python3
"""Serve the Rust book HTML and persist notes/bookmarks/progress/settings under data/."""
from __future__ import annotations

import json
import os
import tempfile
import threading
import urllib.error
import urllib.parse
import urllib.request
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import unquote, urlparse

ROOT = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(ROOT, "data")
HTML_NAME = "index.html"
HOST = "127.0.0.1"
PORT = 8765

FILES = {
    "/api/notes": os.path.join(DATA, "notes", "notes.json"),
    "/api/highlights": os.path.join(DATA, "highlights", "highlights.json"),
    "/api/bookmarks": os.path.join(DATA, "bookmarks", "bookmarks.json"),
    "/api/progress": os.path.join(DATA, "progress", "progress.json"),
    "/api/settings": os.path.join(DATA, "settings", "settings.json"),
}
DEFAULTS = {
    "/api/notes": [],
    "/api/highlights": [],
    "/api/bookmarks": [],
    "/api/progress": {},
    "/api/settings": {},
}
_LOCKS = {path: threading.Lock() for path in FILES.values()}
_TRANSLATE_CACHE: dict[tuple[str, str], str] = {}
_TRANSLATE_LOCK = threading.Lock()


def ensure_data_files() -> None:
    for path, default in (
        (FILES["/api/notes"], []),
        (FILES["/api/highlights"], []),
        (FILES["/api/bookmarks"], []),
        (FILES["/api/progress"], {}),
        (FILES["/api/settings"], {}),
    ):
        os.makedirs(os.path.dirname(path), exist_ok=True)
        if not os.path.exists(path):
            with open(path, "w", encoding="utf-8") as f:
                json.dump(default, f, ensure_ascii=False, indent=2)
                f.write("\n")


def read_json(path: str, default):
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except (OSError, json.JSONDecodeError):
        return default


def write_json(path: str, value) -> None:
    directory = os.path.dirname(path)
    os.makedirs(directory, exist_ok=True)
    lock = _LOCKS.setdefault(path, threading.Lock())
    with lock:
        fd, tmp = tempfile.mkstemp(prefix=os.path.basename(path) + ".", suffix=".tmp", dir=directory)
        try:
            with os.fdopen(fd, "w", encoding="utf-8") as f:
                json.dump(value, f, ensure_ascii=False, indent=2)
                f.write("\n")
            os.replace(tmp, path)
        except Exception:
            try:
                os.unlink(tmp)
            except OSError:
                pass
            raise


def translate_text(text: str, target: str) -> str:
    text = (text or "").strip()
    if not text:
        return ""
    if target not in ("en", "vi"):
        target = "en"
    key = (target, text)
    with _TRANSLATE_LOCK:
        cached = _TRANSLATE_CACHE.get(key)
    if cached is not None:
        return cached
    out = []
    rest = text
    while rest:
        chunk, rest = rest[:1500], rest[1500:]
        url = (
            "https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl="
            + target
            + "&dt=t&q="
            + urllib.parse.quote(chunk)
        )
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=15) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        out.append("".join(part[0] for part in data[0] if part and part[0]))
    result = "".join(out)
    with _TRANSLATE_LOCK:
        if len(_TRANSLATE_CACHE) > 300:
            _TRANSLATE_CACHE.clear()
        _TRANSLATE_CACHE[key] = result
    return result


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def end_headers(self) -> None:
        # Static files: make the browser revalidate so edited CSS/JS shows up on reload.
        if not self.path.startswith("/api/"):
            self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def log_message(self, fmt: str, *args) -> None:
        if self.path.startswith("/api/"):
            return
        super().log_message(fmt, *args)

    def _json(self, code: int, payload) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def _read_body(self):
        length = int(self.headers.get("Content-Length") or 0)
        if length <= 0:
            return None
        if length > 8_000_000:
            raise ValueError("payload too large")
        raw = self.rfile.read(length)
        return json.loads(raw.decode("utf-8"))

    def do_GET(self) -> None:
        parsed = urlparse(self.path)
        path = unquote(parsed.path)
        if path in ("/", "/index.html", "/text_enhanced (3).html", "/text_enhanced%20(3).html"):
            if path != "/index.html":
                self.send_response(302)
                self.send_header("Location", "/index.html")
                self.end_headers()
                return
        if path == "/api/state":
            self._json(
                200,
                {
                    "notes": read_json(FILES["/api/notes"], []),
                    "highlights": read_json(FILES["/api/highlights"], []),
                    "bookmarks": read_json(FILES["/api/bookmarks"], []),
                    "progress": read_json(FILES["/api/progress"], {}),
                    "settings": read_json(FILES["/api/settings"], {}),
                },
            )
            return
        if path in FILES:
            self._json(200, read_json(FILES[path], DEFAULTS[path]))
            return
        super().do_GET()

    def do_PUT(self) -> None:
        path = unquote(urlparse(self.path).path)
        if path not in FILES:
            self._json(404, {"error": "not found"})
            return
        try:
            payload = self._read_body()
        except (ValueError, json.JSONDecodeError, UnicodeDecodeError):
            self._json(400, {"error": "invalid json"})
            return
        if path in ("/api/notes", "/api/highlights", "/api/bookmarks") and not isinstance(payload, list):
            self._json(400, {"error": "expected array"})
            return
        if path in ("/api/progress", "/api/settings") and not isinstance(payload, dict):
            self._json(400, {"error": "expected object"})
            return
        try:
            write_json(FILES[path], payload)
        except OSError:
            self._json(500, {"error": "write failed"})
            return
        self._json(200, {"ok": True})

    def do_POST(self) -> None:
        path = unquote(urlparse(self.path).path)
        if path != "/api/translate":
            self._json(404, {"error": "not found"})
            return
        try:
            payload = self._read_body()
        except (ValueError, json.JSONDecodeError, UnicodeDecodeError):
            self._json(400, {"error": "invalid json"})
            return
        if not isinstance(payload, dict) or not isinstance(payload.get("text"), str):
            self._json(400, {"error": "expected text"})
            return
        text = payload["text"].strip()
        if not text:
            self._json(400, {"error": "empty text"})
            return
        if len(text) > 8000:
            self._json(400, {"error": "text too long"})
            return
        target = payload.get("target") if payload.get("target") in ("en", "vi") else "en"
        try:
            translated = translate_text(text, target)
        except (urllib.error.URLError, TimeoutError, json.JSONDecodeError, KeyError, IndexError, TypeError):
            self._json(502, {"error": "translate failed"})
            return
        self._json(200, {"text": translated, "target": target})


def main() -> None:
    ensure_data_files()
    httpd = ThreadingHTTPServer((HOST, PORT), Handler)
    url = f"http://{HOST}:{PORT}/"
    print(f"Mở sách tại {url}")
    print("Ghi chú / dấu trang / tiến độ / cài đặt lưu trong thư mục data/")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nĐã dừng.")


if __name__ == "__main__":
    main()
