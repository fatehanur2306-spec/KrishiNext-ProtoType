"""Application orchestration: server + desktop window + clean shutdown."""

from __future__ import annotations

import json
import sys
import time
import urllib.request
from typing import Any, Dict, Optional

from . import window
from .config import APP_NAME, DEFAULT_HOST, DEFAULT_PORT, PORT_SCAN_RANGE, VERSION
from .paths import UI_DIR, validate_layout
from .server import RunningServer, start_server, try_ports

BANNER = f"{APP_NAME} {VERSION} (Python)"


def _probe(host: str, port: int, timeout: float = 0.7) -> Optional[Dict[str, Any]]:
    """Return the health payload if a KrishiNext server already owns the port."""
    if port <= 0:
        return None
    probe_host = "127.0.0.1" if host in ("0.0.0.0", "::") else host
    url = f"http://{probe_host}:{port}/api/health"
    try:
        with urllib.request.urlopen(url, timeout=timeout) as response:
            payload = json.loads(response.read().decode("utf-8"))
    except Exception:
        return None
    if payload.get("app") == APP_NAME and payload.get("status") == "ok":
        return payload
    return None


def _wait_forever() -> None:
    try:
        while True:
            time.sleep(3600)
    except KeyboardInterrupt:
        pass


def _print_ready(server: RunningServer, backend: str) -> None:
    print("")
    print(f"  {BANNER}")
    print(f"  UI folder : {UI_DIR}")
    print(f"  Server    : {server.url}")
    print(f"  Window    : {backend}")
    print("  Stop      : close the window, or press Ctrl+C here")
    print("", flush=True)


def run(
    host: str = DEFAULT_HOST,
    port: int = DEFAULT_PORT,
    window_mode: str = "auto",
    *,
    quiet: bool = False,
) -> int:
    """Start KrishiNext and block until the window is closed."""
    validate_layout()

    if not quiet:
        print(f"{BANNER}")
        print(f"UI folder: {UI_DIR}")
        print(f"Python: {sys.version.split()[0]} ({sys.executable})")
        print(f"Backends: {window.describe_backends()}")
        print("", flush=True)

    # A second double-click should focus the already-running app, not fail.
    existing = _probe(host, port)
    if existing is not None:
        url = f"http://127.0.0.1:{port}/"
        print(f"{APP_NAME} is already running at {url}")
        if window_mode == "none":
            return 0
        backend = window.open_window(url, window_mode)
        print(f"Opened a new {backend} window for the running instance.")
        return 0

    if port == 0:
        server = start_server(host, 0)
        error = None
    else:
        server, error = try_ports(host, port, PORT_SCAN_RANGE)

    if server is None:
        print(f"Could not start the local server on {host}:{port}: {error}", file=sys.stderr)
        print(
            "Another program may be using these ports. Try: python run.py --port 9000",
            file=sys.stderr,
        )
        return 1

    if not quiet:
        _print_ready(server, "starting...")
        if server.port != port and port != 0:
            print(f"  Note: port {port} was busy, so port {server.port} is in use.\n")

    try:
        if window_mode == "none":
            print(f"Serving only. Open {server.url} in a browser. Press Ctrl+C to stop.")
            _wait_forever()
            backend = "none"
        else:
            backend = window.open_window(server.url, window_mode)
        if not quiet:
            print(f"{APP_NAME} window closed ({backend}). Shutting down.", flush=True)
        return 0
    except KeyboardInterrupt:
        print("\nStopping...", flush=True)
        return 0
    except Exception as exc:
        print(f"KrishiNext could not open a window: {exc}", file=sys.stderr)
        print("Try: python run.py --window edge", file=sys.stderr)
        return 1
    finally:
        server.stop()
