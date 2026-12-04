"""Local HTTP server that serves the KrishiNext UI and its Python data.

Replacing ``file://`` with ``http://127.0.0.1`` is deliberate: browsers scope
``localStorage`` per origin, and a stable local origin lets the prototype keep
its saved demo state between launches just like the Electron build did.
"""

from __future__ import annotations

import json
import mimetypes
import os
import posixpath
import sys
import threading
from dataclasses import dataclass
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from typing import Optional, Tuple
from urllib.parse import unquote, urlsplit

from . import api
from .paths import UI_DIR

# Python's mimetypes database does not always know WOFF2.
mimetypes.add_type("font/woff2", ".woff2")
mimetypes.add_type("font/woff", ".woff")
mimetypes.add_type("image/x-icon", ".ico")
mimetypes.add_type("text/javascript", ".js")


class KrishiNextHandler(SimpleHTTPRequestHandler):
    """Static files from ``krishinext/ui`` plus a tiny JSON API."""

    server_version = "KrishiNext/1.0"
    protocol_version = "HTTP/1.1"

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(UI_DIR), **kwargs)

    # -- helpers ---------------------------------------------------------
    def _send_bytes(self, body: bytes, content_type: str, status: int = 200) -> None:
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)

    def _send_json(self, payload: object, status: int = 200) -> None:
        body = json.dumps(payload, ensure_ascii=False, indent=2).encode("utf-8")
        self._send_bytes(body, "application/json; charset=utf-8", status)

    def _send_js(self, source: str) -> None:
        self._send_bytes(source.encode("utf-8"), "application/javascript; charset=utf-8")

    # -- routing ---------------------------------------------------------
    def do_GET(self) -> None:  # noqa: N802 (stdlib naming)
        path = unquote(urlsplit(self.path).path)
        port = getattr(self.server, "app_port", 0)

        if path == "/api/health":
            self._send_json(api.health_payload(port))
            return
        if path == "/api/data":
            self._send_json(api.data_payload())
            return
        if path == "/data.js":
            self._send_js(api.data_js())
            return
        if path == "/bridge.js":
            self._send_js(api.bridge_js())
            return

        # Never expose hidden files or directory listings.
        parts = [part for part in posixpath.normpath(path).split("/") if part]
        if any(part.startswith(".") for part in parts):
            self.send_error(404, "Not found")
            return
        if path not in ("", "/") and path.endswith("/"):
            self.send_error(404, "Not found")
            return

        self.path = "/index.html" if path in ("", "/") else path
        super().do_GET()

    def log_message(self, fmt: str, *args) -> None:  # noqa: A003
        # Keep the console readable; set KRISHINEXT_HTTP_LOG=1 for access logs.
        if os.environ.get("KRISHINEXT_HTTP_LOG") == "1":
            super().log_message(fmt, *args)


class KrishiNextServer(ThreadingHTTPServer):
    daemon_threads = True
    allow_reuse_address = True
    app_port: int = 0

    def handle_error(self, request, client_address) -> None:
        """Ignore connections the browser closes while a request is in flight.

        WebView2/Edge routinely resets keep-alive sockets when its window is
        closed.  That is normal shutdown noise, not an app error, so it should
        not print a traceback in the terminal.
        """
        exc = sys.exc_info()[1]
        if isinstance(
            exc,
            (ConnectionResetError, ConnectionAbortedError, BrokenPipeError, TimeoutError),
        ):
            return
        super().handle_error(request, client_address)


@dataclass
class RunningServer:
    """A bound server plus the daemon thread that serves requests."""

    httpd: KrishiNextServer
    thread: threading.Thread
    host: str
    port: int

    @property
    def url(self) -> str:
        host = self.host
        if host in ("0.0.0.0", "::"):
            host = "127.0.0.1"
        return f"http://{host}:{self.port}/"

    def stop(self) -> None:
        self.httpd.shutdown()
        self.httpd.server_close()
        self.thread.join(timeout=2)


def start_server(host: str, port: int) -> RunningServer:
    """Bind ``host:port`` (port 0 picks a free one) and start serving."""
    httpd = KrishiNextServer((host, port), KrishiNextHandler)
    actual_port = httpd.server_address[1]
    httpd.app_port = actual_port
    thread = threading.Thread(
        target=httpd.serve_forever,
        name="krishinext-http",
        daemon=True,
    )
    thread.start()
    return RunningServer(httpd=httpd, thread=thread, host=host, port=actual_port)


def try_ports(host: str, preferred: int, scan: int) -> Tuple[Optional[RunningServer], Optional[OSError]]:
    """Try the preferred port, then a few neighbours; return the last error."""
    last_error: Optional[OSError] = None
    candidates = [preferred] + [preferred + n for n in range(1, scan + 1)]
    for candidate in candidates:
        try:
            return start_server(host, candidate), None
        except OSError as exc:
            last_error = exc
    return None, last_error
