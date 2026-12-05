"""Static site generator for Orwa Horace W.'s personal portfolio.

Renders Jinja2 templates with structured CV data into a clean `dist/` directory
containing pure static HTML, CSS, and vanilla JavaScript ready for local preview
or static hosting (GitHub Pages, Cloudflare Pages, Netlify).
"""

from __future__ import annotations

import argparse
import functools
import http.server
import shutil
from pathlib import Path

from jinja2 import Environment, FileSystemLoader, select_autoescape

from content import SITE_DATA

ROOT_DIR = Path(__file__).resolve().parent
TEMPLATES_DIR = ROOT_DIR / "templates"
STATIC_DIR = ROOT_DIR / "static"
DIST_DIR = ROOT_DIR / "dist"


def build_site(output_dir: Path = DIST_DIR) -> Path:
    """Render templates and copy static assets into `output_dir`."""
    if output_dir.exists():
        shutil.rmtree(output_dir)
    output_dir.mkdir(parents=True, exist_ok=True)

    env = Environment(
        loader=FileSystemLoader(TEMPLATES_DIR),
        autoescape=select_autoescape(["html", "xml"]),
        trim_blocks=True,
        lstrip_blocks=True,
    )

    template = env.get_template("index.html")
    rendered_html = template.render(**SITE_DATA)
    (output_dir / "index.html").write_text(rendered_html, encoding="utf-8")

    if STATIC_DIR.exists():
        for item in STATIC_DIR.iterdir():
            target = output_dir / item.name
            if item.is_dir():
                shutil.copytree(item, target)
            else:
                shutil.copy2(item, target)

    # Prevent Jekyll processing on GitHub Pages while remaining harmless elsewhere.
    (output_dir / ".nojekyll").write_text("", encoding="utf-8")
    return output_dir


def serve_dist(output_dir: Path = DIST_DIR, host: str = "127.0.0.1", port: int = 8000) -> None:
    """Serve the generated `dist/` directory locally for previewing."""
    handler = functools.partial(
        http.server.SimpleHTTPRequestHandler,
        directory=str(output_dir),
    )
    server = http.server.ThreadingHTTPServer((host, port), handler)
    print(f"Serving local portfolio preview at http://{host}:{port} (Ctrl+C to stop)")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped local preview server.")
    finally:
        server.server_close()


def parse_args() -> argparse.Namespace:
    """Parse CLI arguments for building or serving the static portfolio."""
    parser = argparse.ArgumentParser(
        description="Build the static portfolio site into dist/ using Python and Jinja2.",
    )
    parser.add_argument(
        "--serve",
        action="store_true",
        help="Build the site and start a local HTTP server for previewing dist/.",
    )
    parser.add_argument(
        "--port",
        type=int,
        default=8000,
        help="Port to bind when using --serve (default: 8000).",
    )
    return parser.parse_args()


def main() -> None:
    """CLI entry point."""
    args = parse_args()
    out = build_site()
    print(f"Built static site into: {out}")
    if args.serve:
        serve_dist(output_dir=out, port=args.port)


if __name__ == "__main__":
    main()

