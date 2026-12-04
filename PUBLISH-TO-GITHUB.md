# Publish KrishiNext to GitHub

This project is already in the right shape for GitHub: small text files, no `node_modules`, no build output, and no file anywhere near the 25 MB per-file limit.

The folder to upload is:

```
C:\Users\Nuha23\Documents\Default Project\krishinext-python
```

Upload the **contents** of that folder, not the folder itself.

---

## Option A — GitHub website (no Git installation needed)

1. Sign in at <https://github.com>.
2. Click **+** (top right) → **New repository**.
3. Repository name: `krishinext-python` (or any name you like).
4. Choose **Public** or **Private**.
5. Do **not** tick “Add a README file” (this project already has one).
6. Click **Create repository**.
7. On the empty repository page, click **uploading an existing file**.
8. Open `C:\Users\Nuha23\Documents\Default Project\krishinext-python` in File Explorer.
9. Select everything inside it — `run.py`, `run.bat`, `run.sh`, `dev_wsgi.py`, `README.md`, `pyproject.toml`, `vercel.json`, `requirements.txt`, `.python-version`, `LICENSE`, `.gitignore`, and the folders `krishinext` and `tests` — then drag it onto the GitHub upload page.
10. Wait until all files are listed. GitHub keeps the folder structure automatically.
11. Commit message: `Initial commit: KrishiNext Python edition`.
12. Click **Commit changes**.

GitHub's web uploader accepts up to 100 files per upload. This project has about 39 files, so one upload is enough.

> If Windows hides `.gitignore` or `.python-version`, enable **View → Show → Hidden items** in File Explorer. Both are small text files; `.python-version` tells Vercel to use Python 3.12, and `.gitignore` keeps build output out of the repository.

---

## Option B — GitHub Desktop

1. Install GitHub Desktop from <https://desktop.github.com/>.
2. **File → Add local repository**.
3. Choose `C:\Users\Nuha23\Documents\Default Project\krishinext-python`.
4. If prompted that it is not a Git repository, click **create a repository**.
5. Commit the files with the message `Initial commit: KrishiNext Python edition`.
6. Click **Publish repository**, choose the name and visibility, and publish.

---

## Option C — Git command line

Install Git from <https://git-scm.com/download/win>, then:

```powershell
cd "C:\Users\Nuha23\Documents\Default Project\krishinext-python"
git init
git add .
git commit -m "Initial commit: KrishiNext Python edition"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/krishinext-python.git
git push -u origin main
```

---

## After uploading

Open the repository page and confirm you can see:

```
README.md
run.py
run.bat
krishinext/
tests/
```

The repository's main page will render `README.md`, which contains the launch instructions.

To run the app on any computer after cloning:

```powershell
git clone https://github.com/YOUR-USERNAME/krishinext-python.git
cd krishinext-python
python run.py
```

or double-click `run.bat` on Windows.

---

## Deploy to Vercel (optional web version)

The repository is already configured. Vercel reads `pyproject.toml`:

```toml
[tool.vercel]
entrypoint = "krishinext.wsgi:app"
```

1. Go to <https://vercel.com/new> and import the GitHub repository.
2. Framework Preset: **Other**. Leave Build Command, Output Directory and
   Install Command empty.
3. Click **Deploy**.

If you already created the Vercel project before this fix, open **Settings →
Build and Development Settings**, clear any custom commands, then
**Deployments → ⋯ → Redeploy**.

To test the exact entrypoint on your PC before deploying:

```powershell
python dev_wsgi.py
```

Then open <http://127.0.0.1:3000/>.

The earlier error `[PYTHON_ENTRYPOINT_NOT_FOUND] ... krishinext/cli.py` came from
Vercel reading the old `[project.scripts]` entry. That entry has been removed;
the `[tool.vercel]` entrypoint above now points to the WSGI `app`.

---

## What **not** to upload

Do **not** upload the original `KrishiNext.exe` (about 111 MB) or the original ZIP. They are not source code, they exceed the 25 MB limit, and `.gitignore` already excludes `*.exe`, `*.zip`, `dist/` and build output.

The Python project itself is about **1.4 MB** in total, including all images and fonts.
