"""JSON and JavaScript payloads exposed by the local Python server."""

from __future__ import annotations

import json
import os
import sys
from typing import Any, Dict

from . import seed
from .config import APP_NAME, VERSION

_JSON_KWARGS = {"ensure_ascii": False, "separators": (",", ":")}


def platform_id() -> str:
    """Mirror Node's ``process.platform`` naming used by the original UI."""
    if sys.platform == "win32":
        return "win32"
    if sys.platform == "darwin":
        return "darwin"
    return "linux"


def data_payload() -> Dict[str, Any]:
    """The marketplace dataset, freshly copied from the Python seed module."""
    return seed.snapshot()


def data_js() -> str:
    """The dataset as the ``window.KN_DATA`` script the browser expects."""
    return "window.KN_DATA = " + json.dumps(data_payload(), **_JSON_KWARGS) + ";\n"


def bridge_js() -> str:
    """Small replacement for the old Electron preload bridge.

    The UI only reads ``window.KN.platform``; exposing it keeps the Windows
    keyboard hint and the platform class identical to the Electron build.
    """
    payload = {"platform": platform_id(), "version": VERSION, "runtime": "python"}
    return "window.KN = " + json.dumps(payload, **_JSON_KWARGS) + ";\n"


def health_payload(port: int) -> Dict[str, Any]:
    return {
        "app": APP_NAME,
        "status": "ok",
        "version": VERSION,
        "runtime": "python",
        "platform": platform_id(),
        "port": port,
        "pid": os.getpid(),
        "data": {
            "farmers": len(seed.FARMERS),
            "products": len(seed.PRODUCTS),
            "orders": len(seed.ORDERS),
            "notes": len(seed.NOTES),
        },
    }
