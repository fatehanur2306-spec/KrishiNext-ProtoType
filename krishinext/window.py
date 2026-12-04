"""Open KrishiNext in a real desktop window.

Order of preference:

1. ``pywebview`` (a native WebView2 window) if the optional package is installed.
2. Microsoft Edge in ``--app`` mode, which looks like a dedicated app window.
3. The default web browser.

The Python HTTP server stays alive for as long as the window is open.
"""

from __future__ import annotations

import os
import subprocess
import sys
import threading
import webbrowser
from pathlib import Path
from typing import Optional

from . import paths
from .config import (
    BACKGROUND_COLOR,
    WINDOW_HEIGHT,
    WINDOW_MIN_HEIGHT,
    WINDOW_MIN_WIDTH,
    WINDOW_WIDTH,
)

try:  # optional dependency; the app still runs without it
    import webview  # type: ignore
except Exception:  # pragma: no cover - depends on the machine
    webview = None  # type: ignore


def pywebview_available() -> bool:
    return webview is not None


def find_edge() -> Optional[Path]:
    """Locate Microsoft Edge on Windows (or a browser set via env var)."""
    override = os.environ.get("KRISHINEXT_EDGE")
    if override and Path(override).is_file():
        return Path(override)
    if sys.platform != "win32":
        return None
    candidates = [
        Path(os.environ.get("PROGRAMFILES(X86)", r"C:\Program Files (x86)"))
        / "Microsoft" / "Edge" / "Application" / "msedge.exe",
        Path(os.environ.get("PROGRAMFILES", r"C:\Program Files"))
        / "Microsoft" / "Edge" / "Application" / "msedge.exe",
        Path(os.environ.get("LOCALAPPDATA", ""))
        / "Microsoft" / "Edge" / "Application" / "msedge.exe",
    ]
    for candidate in candidates:
        if candidate.is_file():
            return candidate
    return None


def _run_pywebview(url: str) -> None:
    """Block until the pywebview window is closed."""
    if webview is None:
        raise RuntimeError("pywebview is not installed")

    window = webview.create_window(
        "KrishiNext",
        url,
        width=WINDOW_WIDTH,
        height=WINDOW_HEIGHT,
        min_size=(WINDOW_MIN_WIDTH, WINDOW_MIN_HEIGHT),
        background_color=BACKGROUND_COLOR,
        text_select=True,
    )
    storage = paths.ensure_data_dir() / "webview"
    storage.mkdir(parents=True, exist_ok=True)

    try:
        # Keep localStorage/cookies between launches, like the Electron build.
        webview.start(private_mode=False, storage_path=str(storage))
    except TypeError:  # older pywebview without those keyword arguments
        webview.start()
    finally:
        try:
            window.destroy()
        except Exception:
            pass


def _run_edge(edge: Path, url: str) -> None:
    """Block until the Edge app window is closed."""
    profile = paths.edge_profile_dir()
    args = [
        str(edge),
        f"--app={url}",
        f"--window-size={WINDOW_WIDTH},{WINDOW_HEIGHT}",
        f"--user-data-dir={profile}",
        "--no-first-run",
        "--no-default-browser-check",
        "--disable-features=Translate",
    ]
    process = subprocess.Popen(args)
    try:
        process.wait()
    except KeyboardInterrupt:
        pass


def _wait_for_browser() -> None:
    stop = threading.Event()
    try:
        while not stop.wait(1.0):
            pass
    except KeyboardInterrupt:
        pass


def open_window(url: str, mode: str = "auto") -> str:
    """Open ``url`` and block until the window/browser session is closed.

    Returns the backend that was used: ``pywebview``, ``edge`` or ``browser``.
    """
    if mode not in ("auto", "pywebview", "edge", "browser"):
        raise ValueError(f"Unknown window mode: {mode}")

    if mode in ("auto", "pywebview") and pywebview_available():
        try:
            _run_pywebview(url)
            return "pywebview"
        except Exception as exc:  # WebView2 missing, broken runtime, etc.
            print(f"[KrishiNext] pywebview could not start ({exc}).")
            if mode == "pywebview":
                raise

    if mode in ("auto", "edge"):
        edge = find_edge()
        if edge is not None:
            _run_edge(edge, url)
            return "edge"
        if mode == "edge":
            raise RuntimeError("Microsoft Edge was not found on this computer.")

    if mode in ("auto", "browser"):
        print("[KrishiNext] Opening in your default browser. Press Ctrl+C to stop.")
        webbrowser.open(url)
        _wait_for_browser()
        return "browser"

    raise RuntimeError("No window backend was available.")


def describe_backends() -> str:
    parts = []
    parts.append("pywebview: " + ("available" if pywebview_available() else "not installed (optional)"))
    edge = find_edge()
    parts.append("edge app window: " + (str(edge) if edge else "not found"))
    return "; ".join(parts)
