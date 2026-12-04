"""WSGI entrypoint for Vercel and other web servers.

The desktop edition starts a threaded local HTTP server and opens a pywebview
window.  Vercel Functions are request/response only, so this module exposes the
same UI and data through a standard WSGI ``app`` callable instead.

It deliberately imports only ``api`` and ``paths``: no pywebview, no desktop
window, and no long-running server.  The existing folders and desktop launcher
stay exactly where they are.
"""

from __future__ import annotations

import json
import mimetypes
from pathlib import PurePosixPath
from typing import Any, Callable, Dict, Iterable, List, Optional, Tuple
from urllib.parse import unquote

from . import api
from .paths import UI_DIR

# Python's mimetypes database does not always know these.
mimetypes.add_type("font/woff2", ".woff2")
mimetypes.add_type("font/woff", ".woff")
mimetypes.add_type("image/x-icon", ".ico")
mimetypes.add_type("text/javascript", ".js")

StartResponse = Callable[[str, List[Tuple[str, str]]], Any]


def _respond(
    start_response: StartResponse,
    status: str,
    body: bytes,
    content_type: str,
    head_only: bool = False,
    extra_headers: Optional[List[Tuple[str, str]]] = None,
) -> Iterable[bytes]:
    headers = [
        ("Content-Type", content_type),
        ("Content-Length", str(len(body))),
        ("Cache-Control", "no-store"),
        ("X-Content-Type-Options", "nosniff"),
    ]
    if extra_headers:
        headers.extend(extra_headers)
    start_response(status, headers)
    return [b""] if head_only else [body]


def _json(
    start_response: StartResponse,
    payload: object,
    head_only: bool = False,
) -> Iterable[bytes]:
    body = json.dumps(payload, ensure_ascii=False, indent=2).encode("utf-8")
    return _respond(start_response, "200 OK", body, "application/json; charset=utf-8", head_only)


def _javascript(
    start_response: StartResponse,
    source: str,
    head_only: bool = False,
) -> Iterable[bytes]:
    return _respond(
        start_response,
        "200 OK",
        source.encode("utf-8"),
        "application/javascript; charset=utf-8",
        head_only,
    )


def _not_found(start_response: StartResponse, head_only: bool = False) -> Iterable[bytes]:
    return _respond(
        start_response,
        "404 Not Found",
        b"Not found\n",
        "text/plain; charset=utf-8",
        head_only,
    )


def _static(
    path: str,
    start_response: StartResponse,
    head_only: bool = False,
) -> Iterable[bytes]:
    relative = path.lstrip("/")
    if not relative or relative.endswith("/"):
        return _not_found(start_response, head_only)

    parts = PurePosixPath(relative).parts
    if any(part.startswith(".") or part in ("", "..") for part in parts):
        return _not_found(start_response, head_only)

    root = UI_DIR.resolve()
    target = (root / relative).resolve()
    try:
        target.relative_to(root)
    except ValueError:  # path traversal attempt
        return _not_found(start_response, head_only)

    if not target.is_file():
        return _not_found(start_response, head_only)

    try:
        body = target.read_bytes()
    except OSError:
        return _not_found(start_response, head_only)

    content_type = mimetypes.guess_type(target.name)[0] or "application/octet-stream"
    if content_type.startswith("text/") or content_type in (
        "application/javascript",
        "application/json",
        "image/svg+xml",
    ):
        content_type += "; charset=utf-8"

    return _respond(start_response, "200 OK", body, content_type, head_only)


def app(environ: Dict[str, Any], start_response: StartResponse) -> Iterable[bytes]:
    """Vercel loads this callable as ``krishinext.wsgi:app``."""
    method = (environ.get("REQUEST_METHOD") or "GET").upper()
    head_only = method == "HEAD"

    if method not in ("GET", "HEAD"):
        return _respond(
            start_response,
            "405 Method Not Allowed",
            b"Method not allowed\n",
            "text/plain; charset=utf-8",
            False,
            [("Allow", "GET, HEAD")],
        )

    path = unquote(environ.get("PATH_INFO") or "/")
    if not path.startswith("/"):
        path = "/" + path
    if path == "/":
        path = "/index.html"
    if path == "/favicon.ico":
        path = "/assets/icon.ico"

    if path == "/api/health":
        try:
            port = int(environ.get("SERVER_PORT") or 0)
        except (TypeError, ValueError):
            port = 0
        return _json(start_response, api.health_payload(port), head_only)

    if path == "/api/data":
        return _json(start_response, api.data_payload(), head_only)

    if path == "/data.js":
        return _javascript(start_response, api.data_js(), head_only)

    if path == "/bridge.js":
        return _javascript(start_response, api.bridge_js(), head_only)

    return _static(path, start_response, head_only)


# Some WSGI hosts look for ``application`` instead of ``app``.
application = app

__all__ = ["app", "application"]
