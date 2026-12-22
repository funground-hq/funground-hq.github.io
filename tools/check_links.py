"""Check the assembled docs directory before MkDocs sees it.

    python tools/check_links.py <docs dir> <mkdocs.yml> [funground checkout]

Checks, and exits 1 if any fails:

* every page named in the ``nav`` of mkdocs.yml exists;
* every relative link and image in every page points at a file that exists;
* with a funground checkout given: there is one gallery page for each example;
* no page or script outside the runners (``play/``, and the github.dev extension's copy in ``extension/`` and ``runtime/``)
  names a public code server (jsDelivr, unpkg, cdnjs). Python runs in Play only (D-188 b): a page that needs it opens
  Play, as step 4 of "Lemon or orange?" does.

``mkdocs build --strict`` makes the same demands, so this finds the problems without MkDocs.
Standard library only.
"""
from __future__ import annotations

import json
import posixpath
import re
import sys
from pathlib import Path

LINK = re.compile(r"\]\(([^)\s]+)\)")
CODE_SERVER = re.compile(r"https?://(?:cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com)")
RUNNERS = {"play", "extension", "runtime"}   # Play's runner and its copy for the github.dev extension load Pyodide
NAV_PAGE = re.compile(r"^\s*(?:-\s*)?(?:[^:#]+:\s*|-\s*)?\"?([\w./-]+\.md)\"?\s*$")


def nav_pages(mkdocs_yml: Path) -> list[str]:
    """The .md files named in the nav section (it is the last section of the file)."""
    text = mkdocs_yml.read_text(encoding="utf-8")
    nav = text.split("\nnav:\n", 1)[1]
    return re.findall(r"([\w./-]+\.md)\s*$", nav, flags=re.MULTILINE)


def page_links(docs: Path, page: Path) -> list[str]:
    """Relative link targets in a page, leaving out code blocks and outside addresses."""
    targets, in_code = [], False
    for line in page.read_text(encoding="utf-8").splitlines():
        if line.lstrip().startswith("```"):
            in_code = not in_code
        elif not in_code:
            targets += LINK.findall(line)
    return [t for t in targets if not re.match(r"^[a-zA-Z][a-zA-Z0-9+.-]*:", t) and not t.startswith("#")]


# Pages with no file to edit (S-391): made from docstrings, or written by assemble.py itself.
NO_EDIT = ("reference/API.md", "reference/api/", "gallery/index.md",
           "preview/")       # preview pages are copies made in another repository (see assemble.py)


def edit_problems(docs: Path, funground: Path | None) -> list[str]:
    """Every page's Edit button (build/edit_sources.json, S-391) names a file that exists, and every page has one but
    the generated pages."""
    sources_file = docs.parent / "build" / "edit_sources.json"
    if not sources_file.is_file():
        return [f"{sources_file}: missing; tools/assemble.py writes it"]
    sources = json.loads(sources_file.read_text(encoding="utf-8"))
    roots = {"site": docs.parent, "funground": funground}
    found = []
    for page in sorted(docs.rglob("*.md")):
        name = page.relative_to(docs).as_posix()
        if name not in sources and not name.startswith(NO_EDIT):
            found.append(f"{name}: no source for its Edit button")
    for name, (repository, path) in sources.items():
        if not (docs / name).is_file():
            found.append(f"edit sources: {name} is not a page")
        elif roots[repository] is not None and not (roots[repository] / path).is_file():
            found.append(f"{name}: its Edit button names {repository}/{path}, which does not exist")
    return found


def main(argv: list[str]) -> int:
    if len(argv) not in (2, 3):
        print(__doc__)
        return 2
    docs, mkdocs_yml = Path(argv[0]).resolve(), Path(argv[1])
    problems = []

    pages = nav_pages(mkdocs_yml)
    for page in pages:
        if not (docs / page).is_file():
            problems.append(f"nav: {page} does not exist")

    checked = 0
    for page in sorted(docs.rglob("*.md")):
        here = page.relative_to(docs).parent.as_posix()
        for target in page_links(docs, page):
            checked += 1
            path = target.partition("#")[0]
            if not path:
                continue
            wanted = posixpath.normpath(posixpath.join(here, path))
            if wanted.startswith("..") or not (docs / wanted).exists():
                problems.append(f"{page.relative_to(docs).as_posix()}: broken link {target}")

    for page in sorted(docs.rglob("*")):
        if page.suffix not in (".md", ".html", ".js") or page.relative_to(docs).parts[0] in RUNNERS:
            continue
        if CODE_SERVER.search(page.read_text(encoding="utf-8", errors="replace")):
            problems.append(f"{page.relative_to(docs).as_posix()}: loads code from a public server; only Play may (D-188 b)")

    gallery_pages = [p for p in (docs / "gallery").glob("*/*.md")]
    if len(argv) == 3:
        examples = list((Path(argv[2]) / "examples" / "gallery").glob("*/[0-9][0-9]_*.py"))   # numbered files, as assemble.py: a helper (models/puppet.py) has no page
        if len(examples) != len(gallery_pages):
            problems.append(f"gallery: {len(examples)} examples but {len(gallery_pages)} pages")

    edits = edit_problems(docs, Path(argv[2]) if len(argv) == 3 else None)
    problems += edits

    print(f"nav pages: {len(pages)}; markdown pages: {len(list(docs.rglob('*.md')))}; "
          f"gallery pages: {len(gallery_pages)}; relative links checked: {checked}")
    for problem in problems:
        print("PROBLEM", problem)
    print("OK" if not problems else f"{len(problems)} problem(s)")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
