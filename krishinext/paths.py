"""Absolute filesystem paths.

Every path in KrishiNext is derived from this file's own location instead of
the current working directory.  That is what makes the app launch correctly
from a double-click, from PowerShell, from another folder, or from a shortcut:

    C:\\...\\krishinext-python> python run.py          works
    C:\\Users\\You> python "...\\krishinext-python\\run.py"  works
    double-click run.bat                                works

No ``cd`` and no hard-coded user path is required.
"""

from __future__ import annotations

import os
import sys
from pathlib import Path

# .../krishinext-python/krishinext/paths.py  ->  .../krishinext-python/krishinext
PACKAGE_DIR = Path(__file__).resolve().parent
# .../krishinext-python
PROJECT_ROOT = PACKAGE_DIR.parent
# Static front-end shipped inside the Python package.
UI_DIR = PACKAGE_DIR / "ui"
INDEX_FILE = UI_DIR / "index.html"


def _platform_data_home() -> Path:
    """Return the per-user data directory for this operating system."""
    if sys.platform == "win32":
        base = os.environ.get("LOCALAPPDATA") or os.environ.get("APPDATA")
        return Path(base) if base else Path.home() / "AppData" / "Local"
    if sys.platform == "darwin":
        return Path.home() / "Library" / "Application Support"
    base = os.environ.get("XDG_DATA_HOME")
    return Path(base) if base else Path.home() / ".local" / "share"


# Runtime files (browser profile, logs) never live inside the repo.
DATA_DIR = Path(os.environ.get("KRISHINEXT_DATA_DIR") or (_platform_data_home() / "KrishiNext"))


def ensure_data_dir() -> Path:
    """Create the per-user data directory and return it."""
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    return DATA_DIR


def edge_profile_dir() -> Path:
    """Dedicated Edge profile so the app window has its own localStorage."""
    directory = ensure_data_dir() / "edge-profile"
    directory.mkdir(parents=True, exist_ok=True)
    return directory


def asset(*parts: str) -> Path:
    """Resolve a file inside the bundled UI folder."""
    return UI_DIR.joinpath(*parts)


def validate_layout() -> None:
    """Fail with a helpful message if the checkout is incomplete."""
    missing = [p for p in (INDEX_FILE, UI_DIR / "app.js", UI_DIR / "styles.css") if not p.is_file()]
    if missing:
        names = ", ".join(str(p) for p in missing)
        raise FileNotFoundError(
            "KrishiNext is incomplete; these files are missing: "
            f"{names}.  Keep the 'krishinext/ui' folder next to the Python "
            "package and run the app from the project root."
        )
