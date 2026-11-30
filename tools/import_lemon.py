"""Copy the "Lemon or orange?" pages into the site (the machine-learning path, /learn/ml/).

    python tools/import_lemon.py <folder with the built pages>

The nine steps and their start page are written and built outside this repository, each as one HTML file with
its own styles and scripts inside (index.html, step1-dot-product.html ... step9-picture-map.html). This script
copies them to ``site_src/learn/ml/lemon-or-orange/`` and makes four small changes to each, so that they sit in
this site without changing what they teach:

1. The links to Google Fonts and to the pages' own font files are removed. This site fetches nothing from
   Google, and it already carries its fonts (About > Third-party notices). The pages use those instead.
2. A line at the top links back to the path page, "How machines learn".
3. A button at the foot of each step, "Mark this step as done", writes the step into the browser's storage
   (the key ``funground-progress``, the same one ``javascripts/progress.js`` reads on the path pages). Nothing
   leaves the browser. The start page gets no button.
4. A small ``<style>`` block holds the styles for 1 to 3.

Run it again whenever the pages change: it replaces the copies. Standard library only, Python 3.11 or newer.
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent
TARGET = HERE / "site_src" / "learn" / "ml" / "lemon-or-orange"

PAGES = [
    "index.html",
    "step1-dot-product.html",
    "step2-perceptron.html",
    "step3-gradient-descent.html",
    "step4-python.html",
    "step5-network.html",
    "step6-nearest-neighbour.html",
    "step7-new-fruit.html",
    "step8-new-words.html",
    "step9-picture-map.html",
]

# A line with one of these is a link to fonts this site does not use.
FONT_LINKS = ("fonts.googleapis.com", "fonts.gstatic.com", "vendor/fonts/fonts.css")

# The pages are at /learn/ml/lemon-or-orange/, so the site's fonts are three folders up.
STYLE = """<style>
/* Added by tools/import_lemon.py: this site's fonts, the link back to the path and the "done" button. */
@font-face { font-family: "Bricolage Grotesque"; src: url("../../../assets/fonts/BricolageGrotesque-Variable.woff2") format("woff2"); font-weight: 200 800; font-style: normal; font-display: swap; }
@font-face { font-family: "Atkinson Hyperlegible Next"; src: url("../../../assets/fonts/AtkinsonHyperlegibleNext-400.woff2") format("woff2"); font-weight: 400; font-style: normal; font-display: swap; }
@font-face { font-family: "Atkinson Hyperlegible Next"; src: url("../../../assets/fonts/AtkinsonHyperlegibleNext-400-italic.woff2") format("woff2"); font-weight: 400; font-style: italic; font-display: swap; }
@font-face { font-family: "Atkinson Hyperlegible Next"; src: url("../../../assets/fonts/AtkinsonHyperlegibleNext-700.woff2") format("woff2"); font-weight: 700; font-style: normal; font-display: swap; }
:root { --serif: "Bricolage Grotesque", Georgia, "Times New Roman", serif; --sans: "Atkinson Hyperlegible Next", ui-sans-serif, system-ui, sans-serif; }
.fg-back { margin: 18px 0 0; font-size: 14px; color: var(--ink-soft); }
.fg-back a { font-weight: 600; text-decoration: none; }
.fg-back a:hover { text-decoration: underline; }
.fg-done { display: flex; flex-wrap: wrap; gap: 12px 18px; align-items: center; margin: 32px 0 0; padding-top: 24px; border-top: 1px solid var(--rule); }
.fg-done [data-done="true"] { background: var(--pine-soft); }
@media print { .fg-back, .fg-done { display: none; } }
</style>
"""

BACK = '<p class="fg-back"><a href="../">&larr; How machines learn</a> &middot; a funground learning path</p>\n'

DONE = """<p class="fg-done"><button type="button" id="fg-done" class="primary">Mark this step as done</button>
  <a href="../">Back to the path</a></p>
"""

# The step's name in the browser's storage is "ml/lemon-<number>": progress.js looks for the same names.
SCRIPT = """<script>
// Added by tools/import_lemon.py: remember in this browser that the step is done. Nothing is sent anywhere.
(function () {
  var STEP = "ml/lemon-%d", KEY = "funground-progress", button = document.getElementById("fg-done");
  if (!button) return;
  function read() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function show(done) {
    button.dataset.done = done ? "true" : "false";
    button.textContent = done ? "Done. Press to undo" : "Mark this step as done";
  }
  var here = !!read()[STEP];
  show(here);
  button.addEventListener("click", function () {
    var all = read();
    here = !here;
    if (here) all[STEP] = true; else delete all[STEP];
    try { localStorage.setItem(KEY, JSON.stringify(all)); } catch (e) { /* storage is off: the button still shows the change */ }
    show(here);
  });
})();
</script>
"""


def convert(text: str, name: str) -> str:
    """One page, changed as the module's docstring says. Stops with a clear message if a page has another shape."""
    lines = [line for line in text.splitlines(keepends=True) if not any(mark in line for mark in FONT_LINKS)]
    text = "".join(lines)
    for anchor in ("</head>", '<div class="wrap">', "<footer>", "</body>"):
        if text.count(anchor) != 1:
            raise SystemExit(f"{name}: expected one {anchor!r} and found {text.count(anchor)}; the pages have changed shape")
    text = text.replace("</head>", STYLE + "</head>")
    text = text.replace('<div class="wrap">', '<div class="wrap">\n' + BACK)
    step = re.match(r"step(\d+)-", name)
    if step:
        text = text.replace("<footer>", DONE + "<footer>")
        text = text.replace("</body>", SCRIPT % int(step.group(1)) + "</body>")
    return text


def main(argv: list[str]) -> int:
    if len(argv) != 2:
        print(__doc__)
        return 2
    source = Path(argv[1])
    missing = [name for name in PAGES if not (source / name).is_file()]
    if missing:
        print(f"not found in {source}: {', '.join(missing)}")
        return 1
    TARGET.mkdir(parents=True, exist_ok=True)
    for name in PAGES:
        (TARGET / name).write_text(convert((source / name).read_text(encoding="utf-8"), name), encoding="utf-8", newline="\n")
        print("wrote", (TARGET / name).relative_to(HERE))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
