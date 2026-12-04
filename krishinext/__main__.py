"""Allow ``python -m krishinext`` from the project root."""

from .cli import main

if __name__ == "__main__":
    raise SystemExit(main())
