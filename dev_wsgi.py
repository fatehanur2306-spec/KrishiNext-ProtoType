"""Run the Vercel WSGI entrypoint locally, without installing Vercel CLI.

    python dev_wsgi.py
    # open http://127.0.0.1:3000

This uses the standard-library WSGI server and the exact same
``krishinext.wsgi:app`` object that Vercel loads, so it is a faithful local
preview of the deployed web version.
"""

from __future__ import annotations

import os
from wsgiref.simple_server import make_server

from krishinext.wsgi import app


def main() -> int:
    port = int(os.environ.get("PORT", "3000"))
    with make_server("127.0.0.1", port, app) as server:
        print(f"KrishiNext WSGI preview: http://127.0.0.1:{port}/")
        print("Press Ctrl+C to stop.")
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            print("\nStopping...")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
