# KrishiNext — Python Edition

**B2B agricultural marketplace prototype for Bangladesh.**
The Electron/Node application has been converted into a multi-module **Python 3** application. It runs locally, keeps the same data, the same screens and the same behaviour.

- No Node.js, no `npm install`, no `node_modules`, no Electron.
- No third-party Python packages are required.
- One command (or one double-click) starts the app.
- Every file is far below GitHub's 25 MB per-file limit (largest: ~340 KB).

---

## 1. What you received

| Item | Location |
|---|---|
| Python source code | `krishinext-python/` |
| Launcher (Windows) | `run.bat` |
| Launcher (any OS) | `run.py` |
| Dataset in Python | `krishinext/seed.py` |
| UI (unchanged design) | `krishinext/ui/` |
| Vercel WSGI entrypoint | `krishinext/wsgi.py` |
| Vercel local preview | `dev_wsgi.py` |
| Tests | `tests/test_app.py` |
| GitHub upload guide | `PUBLISH-TO-GITHUB.md` |

---

## 2. Language conversion — what changed and what did not

The original prototype was an **Electron** app: a small Node.js shell (`main.js`, `preload.js`) around a self-contained HTML/CSS/JS interface, plus a JavaScript dataset (`data.js`).

The conversion replaces the application runtime and the data layer with Python:

| Original (JavaScript / Node) | Python edition |
|---|---|
| `main.js` (Electron window) | `krishinext/app.py` + `krishinext/window.py` |
| `preload.js` (bridge) | `krishinext/api.py` → generated `bridge.js` |
| `renderer/data.js` (dataset) | `krishinext/seed.py` |
| Local static `file://` page | `krishinext/server.py` (local HTTP server) |
| `package.json` / `package-lock.json` | `pyproject.toml` / `requirements.txt` |
| `npm start` | `python run.py` / `run.bat` |

**The visual layer remains HTML, CSS and JavaScript.** That is not a leftover: a browser engine can only render HTML/CSS/JS. Rewriting `app.js` in Python would require rebuilding the entire interface in a different GUI toolkit, which would change the design and risk breaking features. Instead, the original UI files are included **unchanged** (only one `<script src="bridge.js">` tag was added), and all application logic around them is Python. Every screen, interaction and data value is therefore identical to the prototype.

One cosmetic difference: the desktop window uses the standard Windows title bar instead of Electron's hidden title bar. The page itself — layout, colours, fonts and controls — is unchanged.

---

## 3. Quick start (Windows)

### Easiest: double-click

Open the project folder and double-click:

```
run.bat
```

A desktop window opens. Close it to stop the app.

### From PowerShell / Command Prompt

```powershell
cd "C:\Users\Nuha23\Documents\Default Project\krishinext-python"
python run.py
```

or, if your Python launcher is installed:

```powershell
py run.py
```

From inside the project folder you can also run the package directly:

```powershell
python -m krishinext
```

> **Run from any folder.** `run.py` and `run.bat` resolve the project path from their own location, not from the current directory. Commands like `cd` are optional.

### macOS / Linux

```bash
cd krishinext-python
chmod +x run.sh
./run.sh
```

or:

```bash
python3 run.py
```

---

## 4. Python file-location issue on this laptop — what was wrong and what was fixed

**Problem:** `python` produced no output because Python was not actually installed / not on `PATH`. The `WindowsApps` folder contained only Microsoft Store aliases, not a real `python.exe`. Any command that depended on the current folder also failed.

**Fixed on this laptop:**

1. Installed **Python 3.12.10** from python.org (per-user, no admin required):
   `C:\Users\Nuha23\AppData\Local\Programs\Python\Python312\python.exe`
2. Added Python and the `py` launcher to the **user PATH**:
   - `%LOCALAPPDATA%\Programs\Python\Python312\`
   - `%LOCALAPPDATA%\Programs\Python\Python312\Scripts\`
   - `%LOCALAPPDATA%\Programs\Python\Launcher\`
3. Installed the optional native-window package `pywebview`.
4. Made every app path independent of the current directory:
   - `run.bat` starts with `cd /d "%~dp0"`, refreshes `PATH` from the user environment, and falls back to the known install folder.
   - `run.py` adds its own folder to `sys.path`.
   - `krishinext/paths.py` builds absolute paths from `__file__`.

**Verify in a NEW terminal** (existing terminals keep the old environment):

```powershell
python --version
py --version
where python
```

Expected:

```
Python 3.12.10
Python 3.12.10
C:\Users\Nuha23\AppData\Local\Programs\Python\Python312\python.exe
```

If `python` still opens the Microsoft Store, turn off **Settings → Apps → Advanced app settings → App execution aliases → `python.exe` / `python3.exe`**, then reopen the terminal. If Python is missing on another PC, install it from <https://www.python.org/downloads/> and tick **“Add python.exe to PATH”**.

**Fallback:** `run.bat` tries `py -3`, then `python`, and prints a clear message if neither exists. You can always run the interpreter by full path:

```powershell
& "$env:LOCALAPPDATA\Programs\Python\Python312\python.exe" run.py
```

---

## 5. Command-line options

```text
python run.py [--host HOST] [--port PORT] [--window MODE] [--quiet]

--host      Interface to bind            default: 127.0.0.1 (this PC only)
--port      Local port                   default: 8734 (0 = any free port)
--window    auto | pywebview | edge | browser | none
--quiet     Only print errors
--version   Show the version
```

Examples:

```powershell
python run.py                      # native window, automatic backend
python run.py --window edge        # force an Edge app window
python run.py --window browser     # open in the default browser
python run.py --window none        # server only, no window (development)
python run.py --port 9000          # use another port
```

`--window auto` chooses:

1. **pywebview** native WebView2 window (if installed),
2. **Microsoft Edge** in `--app` mode (always available on Windows),
3. your default browser.

---

## 6. Project structure

```text
krishinext-python/
├── run.py                  # entry point: python run.py
├── run.bat                 # Windows double-click launcher
├── run.sh                  # macOS / Linux launcher
├── dev_wsgi.py             # local preview of the Vercel entrypoint
├── pyproject.toml          # packaging metadata + Vercel entrypoint
├── vercel.json             # bundles krishinext/ui with the function
├── requirements.txt        # stdlib only; pywebview is optional
├── .python-version         # Python 3.12 for Vercel
├── README.md
├── PUBLISH-TO-GITHUB.md
├── LICENSE
├── .gitignore
├── krishinext/
│   ├── __init__.py
│   ├── __main__.py         # python -m krishinext
│   ├── app.py              # orchestration: server + window + shutdown
│   ├── cli.py              # command-line arguments
│   ├── config.py           # constants, window size, default port
│   ├── paths.py            # absolute paths (fixes "file location" errors)
│   ├── seed.py             # the demo dataset, now in Python
│   ├── api.py              # /data.js, /bridge.js, /api/data, /api/health
│   ├── server.py           # threaded local HTTP server
│   ├── wsgi.py             # WSGI app for Vercel (same UI + data)
│   ├── window.py           # pywebview / Edge / browser launcher
│   └── ui/
│       ├── index.html      # unchanged UI shell
│       ├── styles.css      # unchanged styling
│       ├── app.js          # unchanged interface logic
│       └── assets/         # icons, logos and fonts
└── tests/
    └── test_app.py         # 23 standard-library tests
```

---

## 7. How the pieces fit together

```text
 run.bat / run.py
        │
        ▼
   krishinext/cli.py  ──►  krishinext/app.py
                                │
                 ┌──────────────┴──────────────┐
                 ▼                             ▼
        krishinext/server.py            krishinext/window.py
        (127.0.0.1:8734)                (pywebview / Edge / browser)
                 │
      ┌──────────┼───────────────┬──────────────────┐
      ▼          ▼               ▼                  ▼
  /index.html  /data.js       /bridge.js        /api/data
  /styles.css  (generated     (generated        /api/health
  /app.js       by Python)     by Python)
      │
      ▼
  krishinext/seed.py  ── the Python dataset behind every screen
```

- The UI is served over `http://127.0.0.1:8734`, not `file://`.
- `data.js` and `bridge.js` are **generated at runtime by Python**; there is no duplicate JavaScript dataset.
- The UI's existing `localStorage` persistence works because the origin (host + port) is stable.
- Closing the window stops the Python server automatically.

---

## 8. Features preserved

- Farmer and Buyer workspaces with role switching.
- Overview dashboards, KPIs, recent activity.
- Marketplace with 12 products, category filters, search and sorting.
- Product detail drawer and quantity selection.
- Cart, quantity changes, estimated transport, checkout grouped by farmer.
- Orders list, shared tracking timeline, status advancement, decline.
- My Listings, create/pause listings, supplier directory.
- Price board with middleman comparison toggle.
- Impact page.
- Notifications drawer, toasts, keyboard shortcuts (`Ctrl+K`, `Esc`).
- Demo reset button and persistent demo state.
- Identical visual design, fonts, icons and produce artwork.

---

## 9. Editing the demo data

All records live in one Python file: `krishinext/seed.py`.

```python
PRODUCTS = [
    {
        "id": "p1", "name": "Miniket Rice", "kind": "rice", "farmerId": "f1",
        "price": 68, "unit": "kg", "stock": 320, "category": "Grains",
        ...
    },
]
```

Change a value, restart the app, and the UI receives the new data automatically. To restore the original demo state after using the app, click the **refresh** icon in the top bar (it clears `localStorage` and reloads).

---

## 10. Tests

```powershell
python -m unittest discover -s tests -v
```

The 23 tests check the dataset, generated scripts, static assets, API endpoints, hidden-file protection, the Vercel WSGI entrypoint (home page, JSON API, generated JavaScript, fonts, HEAD requests, 404s and method rejection), and the Vercel entrypoint/bundling configuration.

---

## 11. Optional: native window instead of Edge

`pywebview` is installed on this laptop. It is optional:

```powershell
python -m pip install pywebview
```

Without it, KrishiNext automatically uses an Edge app window, then the default browser. The UI and features are the same in every mode.

---

## 12. Deploy the web version to Vercel

The desktop launcher (`run.py`) starts a long-running server and opens a window.
Vercel Functions are request/response only, so the project also exposes a
standard WSGI `app` in `krishinext/wsgi.py`. It reuses the same `api.py`,
`seed.py` and `krishinext/ui/` files; no folder was moved or duplicated.

`pyproject.toml` tells Vercel where the entrypoint is:

```toml
[tool.vercel]
entrypoint = "krishinext.wsgi:app"
```

The old `[project.scripts]` entry has been removed. Vercel was reading it as
`krishinext/cli.py`, which caused:

```text
[PYTHON_ENTRYPOINT_NOT_FOUND] No python entrypoint found in krishinext/cli.py
```

### Test the exact Vercel entrypoint locally

No Node.js and no Vercel CLI are needed:

```powershell
python dev_wsgi.py
```

Open <http://127.0.0.1:3000/>. This runs the same `krishinext.wsgi:app`
object Vercel loads, with the same routes: `/`, `/data.js`, `/bridge.js`,
`/api/data`, `/api/health`, and every file under `krishinext/ui/`.

### Deploy

1. Push the repository to GitHub (section 13).
2. In Vercel: **Add New → Project → Import** the repository.
3. Framework Preset: **Other**. Leave Build Command, Output Directory and
   Install Command empty.
4. Click **Deploy**.

If the project was already imported before this fix, open **Settings → Build
and Development Settings**, clear any custom Build/Output/Install command, then
use **Deployments → ⋯ → Redeploy**. Vercel reads `.python-version` (3.12) and
`pyproject.toml`; there are no Python packages to install because
`requirements.txt` is comments only.

> The deployed version is the web edition: same screens, same data, same
> behaviour. It cannot open a desktop window, which is expected on Vercel.

---

## 13. Upload to GitHub

See **[PUBLISH-TO-GITHUB.md](PUBLISH-TO-GITHUB.md)** for the click-by-click web upload. Short version:

1. Create a new repository on <https://github.com/new>.
2. Choose **Add file → Upload files**.
3. Drag the **contents** of `krishinext-python/` (not the parent folder) into the page.
4. Commit.

**Size check:** all files are below 25 MB. The largest is `krishinext/ui/assets/mark-1024.png` at about **340 KB**. The old 111 MB `KrishiNext.exe` is not part of this project and must not be uploaded.

---

## 14. Troubleshooting

| Symptom | Fix |
|---|---|
| `python` is not recognized | Open a **new** terminal. Check `where python`. Use `run.bat`, which searches for `py -3` and `python`. |
| `python` opens Microsoft Store | Disable the `python.exe` app execution alias, or use `py run.py`. |
| Port 8734 is busy | The app tries the next 20 ports automatically, or run `python run.py --port 9000`. |
| No window appears | Run `python run.py --window edge` or `--window browser`; check the console message. |
| Blank page | Make sure the `krishinext/ui/` folder is next to the Python files and that `styles.css`, `app.js` and `assets/` exist. |
| `pywebview could not start` | WebView2 is missing or damaged; the app falls back to Edge. Update Microsoft Edge, or use `--window edge`. |
| App starts from one folder but not another | Use `run.bat` or `python run.py`; paths are resolved from the file location, not the shell's current directory. |
| Double-click `run.bat` says Python is missing | `run.bat` now refreshes `PATH` and checks `%LOCALAPPDATA%\Programs\Python\Python3*`; if it still fails, install Python with “Add python.exe to PATH” ticked. |
| Reset demo data | Click the ↻ refresh icon in the top bar. |

---

## 15. License

MIT — see [LICENSE](LICENSE). Original concept and design: **Team GalPals**.
