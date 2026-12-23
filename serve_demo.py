#!/usr/bin/env python3
"""Local demo server that prevents stale browser caching of runtime files."""
from __future__ import annotations

import argparse
import webbrowser
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

NO_CACHE_SUFFIXES = {".html", ".htm", ".js", ".css"}


class DemoHandler(SimpleHTTPRequestHandler):
    """Static file server with no-store headers for editable runtime files."""

    def end_headers(self) -> None:
        suffix = Path(self.path.split("?", 1)[0]).suffix.lower()
        if suffix in NO_CACHE_SUFFIXES:
            self.send_header("Cache-Control", "no-store, must-revalidate")
            self.send_header("Pragma", "no-cache")
            self.send_header("Expires", "0")
        super().end_headers()

    def log_message(self, format: str, *args) -> None:
        # Keep classroom output readable; only errors need attention.
        if args and (" 200 " not in str(args[0]) and " 304 " not in str(args[0])):
            super().log_message(format, *args)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=8765)
    args = parser.parse_args()

    site_dir = Path(__file__).resolve().parent / "site"
    if not site_dir.is_dir():
        raise SystemExit(f"Missing demo directory: {site_dir}")

    handler = partial(DemoHandler, directory=str(site_dir))
    server = ThreadingHTTPServer((args.host, args.port), handler)
    url = f"http://{args.host}:{args.port}/index.html"
    print(f"冰雪世界演示服务已启动：{url}")
    print("关闭此窗口即可停止服务。")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
