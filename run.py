#!/usr/bin/env python3
"""Launch KrishiNext from anywhere.

    python run.py
    python run.py --window edge
    python run.py --port 9000

The script adds its own folder to ``sys.path`` so the import works even when
the current working directory is different (double-click, shortcut, etc.).
"""

from __future__ import annotations

import os
import sys

PROJECT_ROOT = os.path.dirname(os.path.abspath(__file__))
if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)

from krishinext.cli import main  # noqa: E402  (import after sys.path setup)

if __name__ == "__main__":
    raise SystemExit(main())
