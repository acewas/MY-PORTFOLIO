# Orwa Horace W. — Static Portfolio Site

Static personal portfolio website generated with **Python** and **Jinja2**. `build.py` compiles structured CV data (`content.py`), HTML templates (`templates/`), and assets (`static/`) into a pure static `dist/` directory (HTML, CSS, and minimal vanilla JS).

---

## 1. Run Locally in Your IDE First (No Git Needed)

You do **not** need Git, GitHub, or any remote repository to build, edit, and preview this site. Everything runs directly from this folder inside your IDE.

### Prerequisites

- Python 3.10 or newer (check with `python --version`)
- Your IDE (VS Code, PyCharm, Cursor, Antigravity, etc.) with its integrated terminal

### Step 1: Open the folder in your IDE

Open `MY PORTFOLIO` as your workspace folder in your IDE and open a terminal inside that folder.

### Step 2: Create a local virtual environment and install Jinja2

**Windows (PowerShell in IDE terminal):**

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

> If PowerShell blocks script activation, run directly using the virtual environment's Python without activating:
> ```powershell
> .\.venv\Scripts\python.exe -m pip install -r requirements.txt
> ```

**macOS / Linux:**

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

### Step 3: Build and preview locally

Run the generator and start the built-in local preview server in one command:

```bash
python build.py --serve
```

Then open **http://127.0.0.1:8000** in your browser (or your IDE's Simple Browser / Live Preview). Press `Ctrl+C` in the terminal to stop the server.

*(Alternative two-step local workflow:)*

```bash
# 1. Generate static files into dist/
python build.py

# 2. Preview dist/ on port 8000 (or any port, e.g. 8080)
python -m http.server 8000 -d dist
```

*(Windows unactivated shortcut: `.\.venv\Scripts\python.exe build.py --serve`)*

---

## 2. Editing Workflow (While Testing Locally)

1. Update CV text, links, experience, or projects in `content.py`.
2. Update HTML structure in `templates/index.html`.
3. Update styling or interactive behavior in `static/css/styles.css` and `static/js/main.js`.
4. Re-run `python build.py` (or restart `python build.py --serve`) and refresh `http://127.0.0.1:8000`.

---

## 3. Project Structure

```text
MY PORTFOLIO/
├── build.py              # Jinja2 static site generator (+ optional --serve preview)
├── content.py            # Structured CV & portfolio data
├── requirements.txt      # Python dependencies (Jinja2)
├── .gitignore            # Excludes .venv/, __pycache__/, and dist/ if using Git later
├── templates/
│   └── index.html        # Semantic HTML5 Jinja2 template
├── static/
│   ├── css/styles.css    # Dark charcoal (#121212) + orange (#FD6F00) portfolio theme
│   ├── js/main.js        # Competency filter, copy email, print/save CV, mobile nav
│   ├── images/portrait.png # Transparent monochrome executive portrait
│   └── favicon.svg       # Monogram favicon
└── dist/                 # Generated pure static output (index.html, css/, js/, images/, favicon.svg)
```

---

## 4. Optional Later Step: Static Hosting (When Ready)

Once you are happy with your local preview in `dist/`:

- **Netlify (no Git required):** Drag and drop the `dist/` folder directly in the Netlify dashboard, or set the build command to `pip install -r requirements.txt && python build.py` and publish directory to `dist`.
- **Cloudflare Pages:** Upload `dist/` directly via Direct Upload, or set build command `pip install -r requirements.txt && python build.py` and build output directory `dist`.
- **GitHub Pages:** Commit the source files and publish the `dist/` folder via GitHub Actions (`.nojekyll` is already generated inside `dist/`).
