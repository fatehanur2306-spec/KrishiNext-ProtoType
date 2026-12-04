"""Command-line entry point for the Python KrishiNext app."""

from __future__ import annotations

import argparse
import sys
from typing import List, Optional

from . import app
from .config import DEFAULT_HOST, DEFAULT_PORT, VERSION


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        prog="krishinext",
        description="KrishiNext - B2B agricultural marketplace prototype (Python edition).",
    )
    parser.add_argument(
        "--host",
        default=DEFAULT_HOST,
        help=f"interface to bind (default: {DEFAULT_HOST}, this PC only)",
    )
    parser.add_argument(
        "--port",
        type=int,
        default=DEFAULT_PORT,
        help=f"local port (default: {DEFAULT_PORT}; 0 = pick a free port)",
    )
    parser.add_argument(
        "--window",
        choices=["auto", "pywebview", "edge", "browser", "none"],
        default="auto",
        help="how to display the app (default: auto)",
    )
    parser.add_argument(
        "--quiet",
        action="store_true",
        help="only print errors",
    )
    parser.add_argument(
        "--version",
        action="version",
        version=f"KrishiNext {VERSION}",
    )
    return parser


def main(argv: Optional[List[str]] = None) -> int:
    args = build_parser().parse_args(argv)
    return app.run(
        host=args.host,
        port=args.port,
        window_mode=args.window,
        quiet=args.quiet,
    )


if __name__ == "__main__":  # pragma: no cover
    raise SystemExit(main())
