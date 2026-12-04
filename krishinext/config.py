"""Application-wide constants for the KrishiNext Python runtime."""

from __future__ import annotations

APP_NAME = "KrishiNext"
APP_TITLE = "KrishiNext"
VERSION = "1.0.0"

# Default local address. Binding to loopback keeps the demo private to this PC.
DEFAULT_HOST = "127.0.0.1"
DEFAULT_PORT = 8734

# Electron opened a 1440x900 window with the same minimum size.
WINDOW_WIDTH = 1440
WINDOW_HEIGHT = 900
WINDOW_MIN_WIDTH = 1120
WINDOW_MIN_HEIGHT = 720
BACKGROUND_COLOR = "#F7F5EA"

# localStorage (used by the UI for demo state) is scoped to host + port.
# Keeping one stable port keeps saved state between launches.
PORT_SCAN_RANGE = 20
