"""Assemble the MkDocs input for the funground website (S-150, S-141).

    python tools/assemble.py <funground checkout> <output docs dir> [--runner <funground-web runner dir>]

The site is made from two places:

* ``site_src/`` in this repository: the hand-written pages (home, get started, play, about).
* A checkout of ``funground-hq/funground``: the guide, the reference, the changelog
  and the examples gallery.

This script copies both into one directory, which ``mkdocs build`` then turns into the site. It
changes nothing in the funground checkout. Three jobs, and a fourth with ``--runner``:

1. Copy the pages and pictures into their place on the site.
2. Rewrite every link that points outside the site (``../../CREDITS.md``, ``../../examples/x.py``)
   to its address on GitHub, and every link between copied pages to the page's new place.
3. Write the gallery: an index with a grid of pictures, and one page per example. Each says which guide
   sections use it, found by reading the guide (S-215).
4. With ``--runner`` (the ``runner/`` folder of ``funground-hq/funground-web``, its ``runtime/`` built by
   that repository's ``tools/build_runtime.py``): copy the browser runner to ``play/runner/``, list the
   examples it can run in ``play/examples.json``, and give each of those gallery pages a "Play with it online"
   button that opens it on the Play page, the editor (S-151).
   It also writes ``play/stdlib_modules.json``, Python's module names (S-242): a file of a sketch may not use one.
5. Copy funground's ``funground/completions.json`` (the editor's suggestions, S-196) to ``play/completions.json``,
   if the checkout has it.
6. Count, over the gallery's sketches, which block follows which, for the phone's add list (S-314): blockly-fun's
   ``next_blocks``, vendored in ``site_src/play/vendor/blockly-fun/``, writes ``play/next_blocks.json``.
7. With ``--runner`` and funground's ``examples/course/play.json`` (S-216): list the course's experiments on the Play
   page, each with its lesson, and put an "Open in Play" link beside the lesson's link to the sketch.
8. With ``--runner``, the Learn to code lessons (``docs/lessons``, S-402): copy their pages, write ``play/lessons.json``
   (each lesson's "Change it" steps, read from the hidden ``<!-- step ... -->`` comments of its page, for Play's lesson
   panel) and put Play in each lesson page: its "Open it" line and its numbered steps give way to a frame of
   ``play/?lesson=<id>&embed=1``. The lesson sketches are listed on the Play page under "Lessons", after the gallery,
   so ``?example=<id>`` opens them.

Standard library only, Python 3.11 or newer.
"""
from __future__ import annotations

import argparse
import ast
import json
import os
import posixpath
import re
import shutil
import sys
import unicodedata
from dataclasses import dataclass
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent
SITE_SRC = HERE / "site_src"
GITHUB = "https://github.com/funground-hq/funground"
BRANCH = "main"

# Folders and files of the funground checkout that become site pages.
# (folder in funground, folder on the site). Every .md and .png inside is copied.
FOLDERS = [
    ("docs/guide", "guide"),
    ("docs/course", "course"),
    ("docs/lessons", "lessons"),                   # the Learn to code lessons (S-402); README.md is their index
    ("docs/reference/images", "reference/images"),
    ("docs/reference/api", "reference/api"),       # the API reference's pages (S-348); API.md is their index
    ("docs/gallery/images", "gallery/images"),
]
# (file in funground, page on the site)
FILES = [
    ("docs/reference/API.md", "reference/API.md"),
    ("docs/reference/Quick_Reference.md", "reference/Quick_Reference.md"),
    ("docs/reference/Compared_with_p5_and_DrawBot.md", "reference/Compared_with_p5_and_DrawBot.md"),
    ("CHANGELOG.md", "changelog.md"),
]

# Each page's true source, for its Edit button (S-391): written by assemble, read by tools/edit_links.py and checked by
# tools/check_links.py. Pages generated from docstrings (the API reference) or by this script (the gallery index) have none.
EDIT_SOURCES = HERE / "build" / "edit_sources.json"

# Preview pages: drafts that only the test site may show (site_src/preview/). They are copies, written by
# funground-product's ux/courses/tools/make_preview.py; their source is that repository, so they get no Edit button.
# main() removes the folder from every build but these three: the test site's (its workflow runs in the organisation
# funground-hq-test), a pull request's check (which publishes nothing), and a build that asks for it with
# FUNGROUND_PREVIEW=1. So a release of the real site never has them, whatever commit of this repository it is built from.
PREVIEW = "preview"
TEST_SITE_OWNER = "funground-hq-test"
GENERATED_SOURCES = ("docs/reference/API.md", "docs/reference/api/")

# The browser runner's own files (funground-web runner/), named one by one; runtime/ is copied whole. A script the runner
# loads must be added here: models-glue.js and models-worker.js were missing, and Play could not start (7 Nov 2026).
RUNNER_FILES = ("runner.js", "worker.js", "audio.js", "camera.js", "microphone-worklet.js", "models-glue.js",
                "models-worker.js", "serial.js")
# The examples that are not gallery examples, and their heading on the Play page.
OTHER_AREAS = {"session1": "Session 1: first steps", "make": "Make: boxes to cut"}
# Example folders with no gallery page: a page's link to one of their sketches gets "Open in Play" (S-409: the box sketches).
PLAY_LINKED_AREAS = ("make",)
# The course's experiments for Play (S-216): funground's list of them, and the folder of the course sketches.
COURSE_PLAY = "examples/course/play.json"
COURSE_AREA = "course"

# The Learn to code lessons (S-402): each "Change it" item of a lesson page is followed by a hidden comment,
# <!-- step KIND key="value" ... -->, that Play's lesson panel reads. The kinds, and the attributes each one needs.
LESSON_PAGES = "docs/lessons/code"
LESSON_DONE = "Now read on, on the lesson page, to see how it works."
LESSON_DONE_EMBED = "Done. Read on below to see how it works."          # in the frame on the lesson page itself
STEP = re.compile(r"<!-- step (\w+)((?: \w+=(?:\"[^\"]*\"|'[^']*'))*) -->")
STEP_PAIR = re.compile(r"(\w+)=(?:\"([^\"]*)\"|'([^']*)')")
# "run" is the step before the changes, in a lesson's "## Run it" section: press Run and try the sketch as it is.
STEP_KINDS = {"change": {"anchor", "old", "praise"}, "edit": {"praise"}, "error": {"error", "praise"}, "look": set(), "run": set()}
RUN_IT = re.compile(r"^## Run it\s*$(.*?)(?=^## |\Z)", re.M | re.S)
OPEN_IT = "**Open it:**"

LINK = re.compile(r"(\]\()([^)\s]+)(\))")        # the (target) of a markdown link or image
HAS_SCHEME = re.compile(r"^[a-zA-Z][a-zA-Z0-9+.-]*:")


# ---- the copy, and the map from funground paths to site paths

def site_path(source: str) -> str:
    """Where a funground file lands on the site: a folder's README.md becomes its index.md."""
    return Path(source).with_name("index.md").as_posix() if Path(source).name == "README.md" else source


def plan_copies(funground: Path) -> dict[str, str]:
    """Every file to copy, as {path in funground (relative, with /): path on the site}."""
    copies = {}
    for source_folder, site_folder in FOLDERS:
        for file in sorted((funground / source_folder).rglob("*")):
            if file.suffix in (".md", ".png"):
                relative = file.relative_to(funground / source_folder).as_posix()
                copies[f"{source_folder}/{relative}"] = site_path(f"{site_folder}/{relative}")
    for source, page in FILES:
        copies[source] = page
    return copies


def keeps_preview(env) -> bool:
    """Whether this build may hold the preview pages: the test site's, a pull request's check, or one that asks for them."""
    return (env.get("FUNGROUND_PREVIEW") == "1" or env.get("GITHUB_EVENT_NAME") == "pull_request"
            or env.get("GITHUB_REPOSITORY", "").startswith(TEST_SITE_OWNER + "/"))


def edit_sources(funground: Path, copies: dict[str, str]) -> dict[str, list[str]]:
    """{page on the site: [repository, path in it]} for every page that has a file to edit (S-391): the site's own pages
    (site_src/), the pages copied from funground, and each gallery page's example .py, whose docstring is its text."""
    sources = {page.relative_to(SITE_SRC).as_posix(): ["site", f"site_src/{page.relative_to(SITE_SRC).as_posix()}"]
               for page in SITE_SRC.rglob("*.md") if page.relative_to(SITE_SRC).parts[0] != PREVIEW}
    for source, page in copies.items():
        if source.endswith(".md") and not source.startswith(GENERATED_SOURCES):
            sources[page] = ["funground", source]
    for source, page in example_pages(funground).items():
        if re.match(r"\d\d_", Path(source).name):            # a numbered example; a helper such as puppet.py has no page
            sources[page] = ["funground", source]
    return dict(sorted(sources.items()))


def copy_pages(funground: Path, docs: Path, copies: dict[str, str], link_map: dict[str, str],
               playable: dict[str, str] | None = None, lesson_ids: dict[str, str] | None = None) -> None:
    """Copy the files; ``link_map`` says where every funground path a link may name lands on the site.

    ``playable`` is {sketch path in funground: its id on the Play page}: a link to such a sketch gets an "Open in Play" link.
    ``lesson_ids`` is {lesson page in funground: its lesson id}: the page holds Play in a frame, in place of its steps (S-402).
    """
    for source, page in copies.items():
        target = docs / page
        target.parent.mkdir(parents=True, exist_ok=True)
        if source.endswith(".md"):
            text = (funground / source).read_text(encoding="utf-8")
            if source in (lesson_ids or {}):
                text = embed_play(text, page, lesson_ids[source])
            text = fix_markdown(text, source, page, link_map, funground, playable or {})
            if source in (lesson_ids or {}):
                text = lesson_trail(text, page)
            target.write_text(text, encoding="utf-8", newline="\n")
        else:
            shutil.copyfile(funground / source, target)


def copy_completions(funground: Path, docs: Path) -> bool:
    """Copy funground's list of names for the Play editor's suggestions (S-196) to ``play/completions.json``.

    An older funground has no such file: say so and carry on, the editor then works without suggestions.
    """
    source = funground / "funground" / "completions.json"
    if not source.is_file():
        print(f"note: {source} not found (an older funground): the Play editor will have no suggestions")
        return False
    (docs / "play").mkdir(parents=True, exist_ok=True)
    shutil.copyfile(source, docs / "play" / "completions.json")
    return True


def write_next_blocks(funground: Path, docs: Path) -> int:
    """Write ``play/next_blocks.json``: which block follows which in the gallery's sketches (S-314, D-182).

    blockly-fun's own code makes it (the vendored ``blockly_fun.next_blocks``), so the table and the editor that reads it
    come from the same commit. Gives the number of sketches counted.
    """
    sys.path.insert(0, str(SITE_SRC / "play" / "vendor" / "blockly-fun"))
    try:
        from blockly_fun.next_blocks import build_table
        from blockly_fun.to_blocks import convert
    finally:
        sys.path.pop(0)
    workspaces = []
    for path in sorted((funground / "examples" / "gallery").glob("*/[0-9][0-9]_*.py")):
        answer = convert(path.read_text(encoding="utf-8"))
        if answer["ok"]:
            workspaces.append(answer["workspace"])
        else:
            print(f"note: {path.relative_to(funground).as_posix()} has no blocks, so it is not counted for the add list")
    (docs / "play").mkdir(parents=True, exist_ok=True)
    table = json.dumps(build_table(workspaces), separators=(",", ":"), ensure_ascii=False)
    (docs / "play" / "next_blocks.json").write_text(table, encoding="utf-8", newline="\n")
    return len(workspaces)


# ---- what search engines and link previews read (S-442)

SITE_NAME = "funground"
# Pages a search should not list: the editor, the camera check, the sketchbook page (the maintainer's call).
# Set here, not in the pages, so the pages themselves stay as they are. The 404 page is marked in overrides/404.html.
NOINDEX_PAGES = ("play/index.md", "play/camera-check/index.md", "play/sketchbook.md")
PAGE_DESCRIPTIONS = {          # pages whose own words are in tags (the editor, the camera check), so no paragraph to read
    "play/index.md": "Write a Python sketch in your browser, press Run and see it. Nothing to install. Pick an example or start with a blank sketch.",
    "play/camera-check/index.md": "Find out what your camera gives funground on this device, and whether the hand model can find a hand.",
}
DESCRIPTION_LOW, DESCRIPTION_HIGH = 70, 160       # a search snippet shows about this much
TITLE_HIGH = 60                                    # and a tab or result about this much of a title
SENTENCE_END = re.compile(r"(?<=[.!?])\s+(?=[A-Z0-9\"(\u2018\u201c])")


def split_front_matter(text: str) -> tuple[str, str]:
    """(the lines between the --- marks, the rest of the page); the first is empty when the page has no front matter."""
    if text.startswith("---\n"):
        end = text.find("\n---\n", 3)
        if end != -1:
            return text[4:end + 1], text[end + 5:]
    return "", text


def with_meta(text: str, **fields: str) -> str:
    """The page with ``key: "value"`` lines added to its front matter (made if it has none). A key it already has stays."""
    front, body = split_front_matter(text)
    have = {line.split(":", 1)[0] for line in front.splitlines() if re.match(r"\w+:", line)}
    added = "".join(f"{key}: {json.dumps(attr_safe(value), ensure_ascii=False)}\n" for key, value in fields.items()
                    if key not in have and value)
    return f"---\n{front}{added}---\n{body}" if (front or added) else text


def meta_value(text: str, key: str) -> str | None:
    """A front matter line ``key: value`` of a page (a plain or quoted value on one line), or None."""
    front, _ = split_front_matter(text)
    found = re.search(rf"^{key}:[ \t]*(.*)$", front, re.M)
    if not found:
        return None
    value = found.group(1).strip()
    return json.loads(value) if value.startswith('"') else value


def words_only(markdown: str) -> str:
    """Markdown as plain words: links keep their text, pictures, code marks, emphasis, tags and {: attributes} go."""
    markdown = re.sub(r"!\[[^\]]*\]\([^)]*\)", "", markdown)
    markdown = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", markdown)
    markdown = re.sub(r"<[^>]+>|\{:?[^}]*\}", "", markdown)
    markdown = re.sub(r"[`*]|\\(?=[\\`*_\[\]<>])", "", markdown)
    return re.sub(r"\s+", " ", markdown).strip()


def shorten(text: str, high: int = DESCRIPTION_HIGH) -> str:
    """``text``, or its first words and an ellipsis if it is longer than ``high`` characters."""
    if len(text) <= high:
        return text
    return text[:high - 1].rsplit(" ", 1)[0].rstrip(",;:- ") + "\u2026"


def attr_safe(text: str) -> str:
    """Text for a front matter value that a template puts, as it is, inside ``content="..."``: no straight double quotes
    (they become curly ones, in pairs), and ``&``, ``<`` and ``>`` as HTML writes them."""
    text = re.sub(r'"([^"]*)"', "\u201c\\1\u201d", text).replace('"', "\u201d")
    return text.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def describe(text: str, low: int = DESCRIPTION_LOW, high: int = DESCRIPTION_HIGH) -> str:
    """Whole sentences of ``text``: the first, and more while it is shorter than ``low`` and they fit in ``high``
    characters. A first sentence longer than ``high`` is cut at a word."""
    sentences = SENTENCE_END.split(text.strip())
    out = sentences[0] if sentences else ""
    for sentence in sentences[1:]:
        if len(out) >= low or len(out) + 1 + len(sentence) > high:
            break
        out += " " + sentence
    return shorten(out, high)


def first_paragraph(body: str, low: int = DESCRIPTION_LOW) -> str:
    """The first paragraph of prose of a page, as plain words: not a heading, trail, list, table, code or tag line.
    A paragraph that leads into code ("... the same shape:") is passed over. One shorter than ``low`` characters is
    followed by the next, so a one-line opening still makes a description."""
    paragraph: list[str] = []
    done = ""
    in_code = False
    for line in body.splitlines():
        stripped = line.strip()
        if stripped.startswith("```"):
            in_code = not in_code
            continue
        skip = (in_code or not stripped or stripped.startswith(("#", "<", "!", "|", "-", "{", ">", "[", "\u2190"))
                or re.fullmatch(r"\*[^*]+\*", stripped) or re.match(r"\d+\.\s", stripped))
        if skip:
            if paragraph and not in_code:
                paragraph, done = [], done + _finished(paragraph)
                if len(done) >= low:
                    break
            continue
        paragraph.append(stripped)
    return words_only(done + _finished(paragraph)).strip()


def _finished(paragraph: list[str]) -> str:
    """A paragraph's lines as one string with a space after it, or nothing if it only leads into code (ends with a colon)."""
    text = " ".join(paragraph)
    return "" if text.rstrip().endswith(":") else text + " "


def lesson_description(body: str) -> str:
    """A lesson's: its heading, its first sentence ("You will make ..."), and its time when the line says it ("10 minutes")."""
    heading = re.search(r"^# (.+)$", body, re.M)
    sentence = describe(first_paragraph(body), low=0)
    time = re.search(r"^\*[^*\n]*?(\d+ minutes)[^*\n]*\*$", body, re.M)
    text = f"{words_only(heading.group(1))}. {sentence}" if heading else sentence
    if time and len(text) + len(f" About {time.group(1)}.") <= DESCRIPTION_HIGH:
        text += f" About {time.group(1)}."
    return shorten(text)


def api_page_meta(file: str, name: str, body: str) -> dict[str, str]:
    """Title and description of a page of the API reference. A class page ("class Area") says what the class is, in its
    own first sentence. A page for a group of names ("Colour") lists the names it holds, from its headings."""
    if file.startswith("class_"):
        sentence = describe(first_paragraph(re.sub(r"^Part of the \[API reference\].*$", "", body, flags=re.M)), low=0)
        return {"title": f"class {name}: API reference",
                "description": shorten(f"funground class {name}. {sentence}" if sentence else
                                       f"The {name} class of funground: its signature and its methods.")}
    names = [words_only(h) for h in re.findall(r"^## (`f\.[^`]+`)", body, re.M)]
    text = f"{name} in the funground API reference:"
    shown = []
    for each in names:
        if len(text) + len(", ".join(shown + [each])) + 16 > DESCRIPTION_HIGH:
            break
        shown.append(each)
    description = f"{text} {', '.join(shown)}{' and more' if len(shown) < len(names) else ''}." if shown else \
        f"{name} in the funground API reference."
    return {"title": f"{name}: API reference", "description": description}


def add_search_meta(docs: Path) -> None:
    """Give each page a description of its own, and mark the pages a search should not list. Run last, over every page.

    A page that already has a ``description`` or ``title`` in its front matter keeps it (the gallery pages, written with
    theirs). The lessons get their heading, first sentence and time; the API reference's pages a title that tells them
    apart ("Play" is a page of the reference and the Play page); any other page, its first paragraph.
    """
    noindex = {(docs / page).resolve() for page in NOINDEX_PAGES}
    for path in sorted(docs.rglob("*.md")):
        text = path.read_text(encoding="utf-8")
        page = path.relative_to(docs).as_posix()
        _, body = split_front_matter(text)
        fields: dict[str, str] = {}
        heading = re.search(r"^# (.+)$", body, re.M)
        name = words_only(heading.group(1)) if heading else ""
        if page.startswith("lessons/") and path.name != "index.md":
            fields["description"] = lesson_description(body)
            fields["title"] = name          # "Lesson 1: Your first sketch", not the menu's "1. Your first sketch"
        elif page.startswith("reference/api/") and path.name != "index.md" and name:
            fields.update(api_page_meta(path.name, name, body))
        else:
            fields["description"] = PAGE_DESCRIPTIONS.get(page) or describe(first_paragraph(body))
        if path.resolve() in noindex:
            fields["robots"] = "noindex"
        updated = with_meta(text, **fields)
        if updated != text:
            path.write_text(updated, encoding="utf-8", newline="\n")


# ---- fixing one page

def fix_markdown(text: str, source: str, page: str, copies: dict[str, str], funground: Path,
                 playable: dict[str, str] | None = None) -> str:
    """Rewrite the links of one page, let MkDocs read markdown inside <details>, and add "Open in Play" links."""
    lines = []
    in_code = False
    for line in text.splitlines():
        if line.lstrip().startswith("```"):
            in_code = not in_code
        elif not in_code:
            line = LINK.sub(lambda m: m.group(1) + fix_link(m.group(2), source, page, copies, funground) + m.group(3)
                            + play_link(m.group(2), source, page, playable or {}), line)
            if line.strip() == "<details>":
                line = line.replace("<details>", '<details markdown="1">')
        lines.append(line)
    return "\n".join(lines) + "\n"


def play_link(target: str, source: str, page: str, playable: dict[str, str]) -> str:
    """" (Open in Play)" to follow a link to a sketch in ``playable`` (a course experiment, S-216, or a box sketch, S-409), else nothing.

    Plain HTML, as on the gallery pages: a markdown link to ``play/?example=`` would be checked as a file. The page
    is shown at its own folder's address (``course/01_x/``), so the Play page is found from there.
    """
    if HAS_SCHEME.match(target) or target.startswith("#"):
        return ""
    sketch = posixpath.normpath(posixpath.join(posixpath.dirname(source), target.partition("#")[0]))
    if sketch not in playable:
        return ""
    return f' (<a class="fg-course-play" href="{play_address(page)}/?example={playable[sketch]}">Open in Play</a>)'


def play_address(page: str) -> str:
    """The Play page's address (without its end) from a page: the page is shown at its own folder's address."""
    shown_at = posixpath.dirname(page) if posixpath.basename(page) == "index.md" else posixpath.splitext(page)[0]
    return posixpath.relpath("play", shown_at)


def embed_play(text: str, page: str, lesson_id: str) -> str:
    """A lesson page with Play in it (S-402): the "Open it" line goes, and the numbered steps under "## Change it" give way
    to a frame that holds Play with the lesson (play/?lesson=<id>&embed=1). Play shows the steps beside the code.

    The heading and the sentence under it stay. A browser without frames shows a link to the full Play page instead of the frame.
    """
    heading = re.search(r"^# Lesson (\d+): (.+?)\s*$", text, re.M)
    title = f"Play: Lesson {heading.group(1)}, {heading.group(2)}" if heading else "Play"
    play = f"{play_address(page)}/?lesson={lesson_id}"
    frame = (f'<iframe class="fg-lesson-play" src="{play}&amp;embed=1" title="{title}" loading="lazy" '
             f'allow="autoplay; microphone; camera">This lesson needs a frame. <a href="{play}">Open it in Play</a>.</iframe>')
    text = re.sub(rf"^{re.escape(OPEN_IT)}.*\n+", "", text, flags=re.M)
    run_it = RUN_IT.search(text)
    if run_it:
        # A lesson that starts with "## Run it" (maintainer, 2 Dec): Play goes under that section's words, in place of its
        # step comment, and the "## Change it" section goes: Play's panel shows its changes one at a time.
        words = re.sub(r"^[ \t]*<!-- step .*-->[ \t]*\n", "", run_it.group(1), flags=re.M).rstrip()
        text = text[:run_it.start(1)] + words + "\n\n" + frame + "\n\n" + text[run_it.end(1):]
        return re.sub(r"^## Change it\s*$.*?(?=^## |\Z)", "", text, flags=re.M | re.S)
    section = re.search(r"^## Change it\s*$.*?(?=^\d+\. )(.*?)(?=^## |\Z)", text, re.M | re.S)
    if section is None:
        raise SystemExit(f"{page}: no numbered steps under '## Change it' to put Play in")
    return text[:section.start(1)] + frame + "\n\n" + text[section.end(1):]


def lesson_trail(text: str, page: str) -> str:
    """A lesson page without the site's menu and contents list, so Play has the width, and with a trail above its title
    that keeps its place in the menu (maintainer, 2 Dec). The trail's links are the site's pages, relative to ``page``."""
    up = "../" * page.count("/")
    trail = f"[Learn]({up}learn/index.md) › [Learn to code]({up}learn/code.md) › [Lessons]({up}lessons/index.md)\n{{: .fg-trail }}\n\n"
    text = SITE_LINK.sub(lambda m: f"]({up}{site_page(m.group(1))}{m.group(2) or ''})" if site_page(m.group(1))
                         else m.group(0), text)
    # The last lesson has no "## Next": it says the course ends there, so the footer drops its Next link and keeps
    # Previous (overrides/main.html; maintainer, 3 Dec).
    last = "" if "\n## Next\n" in text else "last_of_path: true\n"
    return f"---\nhide: [navigation, toc]\n{last}---\n\n" + trail + text


SITE_LINK = re.compile(r"\]\(https://funground-hq\.github\.io/([^)#\s]*)(#[^)\s]*)?\)")


def site_page(address: str) -> str | None:
    """The site's own page (from site_src/) at an address such as ``learn/creative/``, or None. A lesson in funground can link
    a page that lives only on the site by its full address; on the site that becomes a link MkDocs checks and that works locally."""
    stem = address.strip("/")
    for candidate in (f"{stem}.md", f"{stem}/index.md" if stem else "index.md"):
        if (SITE_SRC / candidate).is_file():
            return candidate
    return None


def fix_link(target: str, source: str, page: str, copies: dict[str, str], funground: Path) -> str:
    """One link target, as written in the funground file ``source`` and now living in ``page``."""
    if HAS_SCHEME.match(target) or target.startswith("#"):
        return target                                    # an outside address or a place on this page
    path, hash_, anchor = target.partition("#")
    fragment = hash_ + anchor
    destination = posixpath.normpath(posixpath.join(posixpath.dirname(source), path))
    if destination.startswith(".."):
        return target                                    # outside the checkout: leave it, the checker will say
    if f"{destination}{fragment}" in copies:              # a heading that became a page of its own: no anchor
        return posixpath.relpath(copies[f"{destination}{fragment}"], posixpath.dirname(page))
    if destination in copies:
        return posixpath.relpath(copies[destination], posixpath.dirname(page)) + fragment
    kind = "tree" if (funground / destination).is_dir() else "blob"
    return f"{GITHUB}/{kind}/{BRANCH}/{destination}{fragment}"


# ---- the gallery (S-141)

@dataclass
class Example:
    path: Path            # the .py file
    area: str             # folder name, e.g. "basics"
    name: str             # file stem, e.g. "01_first_sketch"
    title: str
    description: str
    how: list[str]
    make: list[str]
    time_dependent: bool

    @property
    def id(self) -> str:
        return f"{self.area}-{self.name}"


def read_areas(funground: Path) -> dict[str, str]:
    """The gallery's area names, in display order, read from funground/gallery.py without importing it.

    Importing it would import the whole drawing library. The names are one plain dict literal
    called AREAS, so we read just that.
    """
    tree = ast.parse((funground / "funground" / "gallery.py").read_text(encoding="utf-8"))
    for node in tree.body:
        if isinstance(node, ast.Assign) and any(getattr(t, "id", "") == "AREAS" for t in node.targets):
            return ast.literal_eval(node.value)
    raise SystemExit("funground/gallery.py has no AREAS dict: the gallery cannot be ordered")


def read_example(path: Path) -> Example:
    """Split the docstring: a title line, a paragraph, then 'How it works:' and 'Make it yours:' bullets.

    This is the format funground's own gallery tool reads (funground/gallery.py, explanation()).
    """
    source = path.read_text(encoding="utf-8")
    doc = source.split('"""')[1] if source.lstrip().startswith('"""') else ""
    lines = [line.strip() for line in doc.strip().splitlines()]
    title = lines[0] if lines else path.stem
    description: list[str] = []
    lists = {"How it works:": [], "Make it yours:": []}
    section = None
    for line in lines[1:]:
        if line in lists:
            section = line
        elif section is None:
            if line:
                description.append(line)
        elif line.startswith("- "):
            lists[section].append(line[2:].strip())
        elif line and lists[section]:
            lists[section][-1] += " " + line                 # a bullet may go on to the next line
    return Example(path, path.parent.name, path.stem, title, " ".join(description),
                   lists["How it works:"], lists["Make it yours:"], "# gallery: time-dependent" in source)


def read_examples(funground: Path, areas: dict[str, str]) -> list[Example]:
    def order(path: Path):
        area = path.parent.name
        rank = list(areas).index(area) if area in areas else len(areas)
        return rank, area, path.name
    # The numbered files, as funground's gallery lists them: an unnumbered file beside them (models/puppet.py) is a
    # helper some of them import, not an example of its own (S-321).
    paths = sorted((funground / "examples" / "gallery").glob("*/[0-9][0-9]_*.py"), key=order)
    return [read_example(path) for path in paths]


def github_url(example: Example, funground: Path) -> str:
    return f"{GITHUB}/blob/{BRANCH}/{example.path.relative_to(funground).as_posix()}"


def heading_slug(text: str) -> str:
    """The anchor MkDocs gives a heading: the same steps as the toc extension's default slugify (S-206).

    The guide already links to these anchors, so the area headings keep their automatic ids.
    """
    text = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode("ascii")
    text = re.sub(r"[^\w\s-]", "", text).strip().lower()
    return re.sub(r"[-\s]+", "-", text)


# ---- where the guide uses the gallery (S-215)

@dataclass(frozen=True)
class Place:
    """One place in the guide: a chapter, and the section of it that mentions an example."""
    page: str                 # the chapter's page on the site, e.g. "guide/09_paths_and_clipping.md"
    chapter: str              # the chapter's title, without its number
    heading: str | None       # the nearest ## or ### heading, or None before the first one
    anchor: str | None        # that heading's id on the page


GUIDE_ANCHOR = re.compile(r"gallery/README\.md#([\w-]+)")
GUIDE_SCRIPT = re.compile(r"examples/gallery/(\w+)/(\w+)\.py")
GUIDE_HEADING = re.compile(r"^(#{1,3})\s+(.+?)\s*#*$")


def plain_heading(text: str) -> str:
    """A heading as the reader sees it: links, code marks and emphasis taken off."""
    text = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", text)
    return re.sub(r"[`*]", "", text).strip()


def title_mentioned(title: str, paragraph: str) -> bool:
    """Does the paragraph name the example by its title ("a mirror of dots")? Needs two words, so "Text" never matches."""
    words = re.sub(r"^(a|an|the)\s+", "", title.strip().lower())
    return len(words.split()) >= 2 and re.search(rf"(?<!\w){re.escape(words)}(?!\w)", paragraph.lower()) is not None


def read_guide_page(text: str, page: str, examples: list[Example], areas: dict[str, str]):
    """The places one guide page uses the gallery: ({example id: [Place]}, {area: [Place]}, {area: [Place]}).

    An example is used where the guide shows its picture, links to its heading in the gallery README, names its
    .py file, or (in a paragraph that says "gallery") names it by its title. The second dictionary holds the places
    that link to an area's heading on purpose (a chapter's "See also"); the third, the places that use one of an
    area's examples.
    """
    by_slug = {heading_slug(e.title): e for e in examples}
    by_area = {heading_slug(name): area for area, name in areas.items()}
    by_script = {(e.area, e.name): e for e in examples}
    used: dict[str, list[Place]] = {}
    linked_areas: dict[str, list[Place]] = {}
    example_areas: dict[str, list[Place]] = {}
    chapter, heading, anchor, seen = "", None, None, {}
    paragraph: list[str] = []

    def add(found: dict[str, list[Place]], key: str) -> None:
        here = Place(page, chapter, heading, anchor)
        if here not in found.setdefault(key, []):
            found[key].append(here)

    def flush() -> None:
        words = " ".join(paragraph)
        paragraph.clear()
        found = [e for e in examples if f"gallery/images/{e.id}.png" in words]
        found += [by_slug[m] for m in GUIDE_ANCHOR.findall(words) if m in by_slug]
        found += [by_script[m] for m in GUIDE_SCRIPT.findall(words) if m in by_script]
        if "gallery" in words.lower():
            found += [e for e in examples if title_mentioned(e.title, words)]
        for e in found:
            add(used, e.id)
            add(example_areas, e.area)
        for m in GUIDE_ANCHOR.findall(words):
            if m in by_area:
                add(linked_areas, by_area[m])

    in_code = False
    for line in text.splitlines():
        if line.lstrip().startswith("```"):
            flush()
            in_code = not in_code
            continue
        match = None if in_code else GUIDE_HEADING.match(line)
        if match:
            flush()
            title = plain_heading(match.group(2))
            if len(match.group(1)) == 1:
                chapter, heading, anchor = re.sub(r"^\d+\.\s*", "", title), None, None
            else:
                slug = heading_slug(title)
                seen[slug] = seen.get(slug, -1) + 1             # a repeated heading gets _1, _2 ... from MkDocs
                heading, anchor = title, slug if not seen[slug] else f"{slug}_{seen[slug]}"
        elif in_code or not line.strip():
            flush()
        else:
            paragraph.append(line)
    flush()
    return used, linked_areas, example_areas


def read_guide_use(funground: Path, examples: list[Example], areas: dict[str, str]):
    """Where the guide uses each example and each gallery area, found by reading the guide itself.

    Returns ({example id: [Place]}, {area: [Place]}), in the guide's order. The guide's own contents page is skipped.
    An area is credited to the chapters that link to its heading; only an area that no chapter links to falls back to
    the chapters that use its examples. That keeps out chapters that borrow many pictures without teaching the area
    (the "Coming from" chapters).
    """
    used: dict[str, list[Place]] = {}
    linked: dict[str, list[Place]] = {}
    by_example: dict[str, list[Place]] = {}
    for file in sorted((funground / "docs" / "guide").rglob("*.md")):
        if file.name == "README.md":
            continue
        page = "guide/" + file.relative_to(funground / "docs" / "guide").as_posix()
        found = read_guide_page(file.read_text(encoding="utf-8"), page, examples, areas)
        for here, total in zip(found, (used, linked, by_example)):
            for key, places in here.items():
                total.setdefault(key, []).extend(places)
    return used, {area: linked.get(area) or by_example.get(area, []) for area in areas}


def guide_link(place: Place, from_page: str, section: bool = True) -> str:
    """A link to a place in the guide, written for a gallery page at ``from_page`` (e.g. "gallery/index.md")."""
    target = posixpath.relpath(place.page, posixpath.dirname(from_page))
    chapter = f"[{md_text(place.chapter)}]({target})"
    if not (section and place.heading):
        return chapter
    return f"{chapter} › [{md_text(place.heading)}]({target}#{place.anchor})"


def guide_line(places: list[Place], from_page: str, section: bool = True) -> str:
    """"In the guide: ..." with a link for each place, or nothing at all when the guide does not use it."""
    if not places:
        return ""
    unique = dict.fromkeys(guide_link(p, from_page, section) for p in places)
    return "In the guide: " + "; ".join(unique)


def chapters_only(places: list[Place]) -> list[Place]:
    """The chapters of some places, once each (an area is taught by a whole chapter)."""
    return list(dict.fromkeys(Place(p.page, p.chapter, None, None) for p in places))


def md_text(text: str) -> str:
    """Plain text made safe to put inside a Markdown link or sentence."""
    return re.sub(r"([\\`*_\[\]<>])", r"\\\1", text)


def example_link(example: Example) -> str:
    """The .md address of an example, from another example's page (gallery/<area>/<name>.md)."""
    return f"../{example.area}/{example.name}.md"


def walk_links(previous: Example | None, following: Example | None, bottom: bool) -> str:
    """Previous / Next as plain links in a row that wraps (S-206). At the bottom, 'Back to the gallery' sits between."""
    parts = []
    if previous:
        parts.append(f"[‹ Previous: {md_text(previous.title)}]({example_link(previous)}){{ rel=prev }}")
    if bottom:
        parts.append("[Back to the gallery](../index.md)")
    if following:
        parts.append(f"[Next: {md_text(following.title)} ›]({example_link(following)}){{ rel=next }}")
    return " ".join(parts)


def gallery_title(example: Example) -> str:
    """The page's title, which says what the page is: "Bounce: example sketch in Python" (the site name follows it)."""
    for title in (f"{example.title}: example sketch in Python", f"{example.title}: Python sketch", example.title):
        if len(title) + len(SITE_NAME) + 3 <= TITLE_HIGH:
            return title
    return example.title


def gallery_description(example: Example) -> str:
    """The example's own first sentences; with the title before them when they are too short to stand alone."""
    text = describe(example.description)
    if len(text) < DESCRIPTION_LOW:
        text = describe(f"{example.title}. {text}".rstrip(". ") + "." if text else example.title)
    return text


def picture_alt(example: Example) -> str:
    """What the picture shows, for a reader who cannot see it: the example's title and the first sentence about it."""
    first = describe(example.description, low=0, high=110) if example.description else ""
    return f"{example.title}. {first}" if first else example.title


def example_page(example: Example, funground: Path, runnable: bool = False, area_name: str | None = None,
                 previous: Example | None = None, following: Example | None = None,
                 guide_places: list[Place] | None = None) -> str:
    """One example's page. ``previous`` and ``following`` are its neighbours in the gallery's order (S-206).

    ``guide_places`` are the guide sections that use the example (S-215); with none, the page has no such line.
    """
    area_name = area_name or example.area.title()
    lines = [
        # No left column: an example page is not in the navigation, so the column stood empty (maintainer, 15 Oct).
        # The breadcrumb and Previous/Next are the way around the gallery instead.
        "---",
        "hide:",
        "  - navigation",
        f"title: {json.dumps(attr_safe(gallery_title(example)), ensure_ascii=False)}",
        f"description: {json.dumps(attr_safe(gallery_description(example)), ensure_ascii=False)}",
        f"image: gallery/images/{example.id}.png",          # the link preview's picture (overrides/main.html)
        "---",
        "",
        '<nav class="fg-walk fg-walk--crumb" aria-label="Breadcrumb" markdown>',
        "",
        f"[Gallery](../index.md) › [{md_text(area_name)}](../index.md#{heading_slug(area_name)}) › {md_text(example.title)}",
        "",
        "</nav>",
        "",
    ]
    if previous or following:
        lines += ['<nav class="fg-walk fg-walk--steps" aria-label="Previous and next example" markdown>', "",
                  walk_links(previous, following, bottom=False), "", "</nav>", ""]
    lines += [
        f"# {example.title}",
        "",
        f"![{md_text(picture_alt(example))}](../images/{example.id}.png)",
        "",
    ]
    # Plain HTML: a markdown link to play/?example= would be checked as a file. The page's address is
    # gallery/<area>/<name>/, so the Play page is three folders up.
    play = f'<a href="../../../play/?example={example.id}">Play with it online</a>'
    if runnable:
        lines += [f'<a class="md-button md-button--primary" href="../../../play/?example={example.id}">'
                  "Play with it online</a>", ""]
    lines += [
        example.description + (" *(This one uses real time, so the picture changes from run to run.)*"
                               if example.time_dependent else ""),
        "",
    ]
    in_guide = guide_line(guide_places or [], f"gallery/{example.area}/{example.name}.md")
    if in_guide:
        lines += [in_guide, ""]
    if example.how:
        lines += ["## How it works", ""] + [f"- {point}" for point in example.how] + [""]
    if example.make:
        lines += ["## Make it yours", ""] + [f"- {idea}" for idea in example.make] + [""]
    code = example.path.read_text(encoding="utf-8").rstrip()
    lines += [
        "## The code",
        "",
        "Copy it into a file and run it.",
        "",
        "```python",
        code,
        "```",
        "",
        (f"{play} · " if runnable else "This one needs funground on a computer: it does not run in the browser. ")
        + f"[View on GitHub]({github_url(example, funground)})",
        "",
        '<nav class="fg-walk fg-walk--steps" aria-label="Previous and next example" markdown>',
        "",
        walk_links(previous, following, bottom=True),
        "",
        "</nav>",
        "",
    ]
    return "\n".join(lines)


def gallery_index(examples: list[Example], areas: dict[str, str],
                  area_places: dict[str, list[Place]] | None = None) -> str:
    """The tiles page. Under each area's heading: the guide chapters that teach it (S-215)."""
    # A playground page: pictures across the whole width, no sidebar (the maintainer, 13 Oct).
    lines = [
        "---",
        "hide:",
        "  - navigation",
        "  - toc",
        "---",
        "",
        "# Gallery",
        "",
        "Every picture is made by running the example beside it. Click a picture to see how it works",
        "and to read the whole code. Each example is a complete sketch: copy it into a file and run it.",
        "",
    ]
    current = None
    for example in examples:
        if example.area != current:
            if current is not None:
                lines += ["</div>", ""]
            current = example.area
            lines += [f"## {areas.get(current, current.title())}", ""]
            in_guide = guide_line(chapters_only((area_places or {}).get(current, [])), "gallery/index.md", section=False)
            if in_guide:
                lines += [in_guide, ""]
            lines += ['<div class="gallery-grid" markdown>', ""]
        link = f"{example.area}/{example.name}.md"
        lines += [f"[![{example.title}](images/{example.id}.png){{ loading=lazy }}]({link})",
                  f"[{example.title}]({link})", ""]
    lines += ["</div>", ""]
    return "\n".join(lines)


def write_gallery(funground: Path, docs: Path, runnable: frozenset[str] = frozenset()) -> int:
    """The gallery index and pages; an example whose id is in ``runnable`` gets a "Play with it online" button and link."""
    areas = read_areas(funground)
    examples = read_examples(funground, areas)
    used, used_areas = read_guide_use(funground, examples, areas)
    (docs / "gallery" / "index.md").write_text(gallery_index(examples, areas, used_areas), encoding="utf-8", newline="\n")
    for number, example in enumerate(examples):
        page = docs / "gallery" / example.area / f"{example.name}.md"
        page.parent.mkdir(parents=True, exist_ok=True)
        previous = examples[number - 1] if number > 0 else None
        following = examples[number + 1] if number + 1 < len(examples) else None
        text = example_page(example, funground, example.id in runnable,
                            areas.get(example.area, example.area.title()), previous, following,
                            used.get(example.id))
        page.write_text(text, encoding="utf-8", newline="\n")
    return len(examples)


# ---- the lessons (S-402)

def lesson_steps(text: str, source: str) -> list[dict]:
    """The steps of a lesson page: one hidden comment follows each numbered item under "## Change it".

    A step is {kind, text, and the comment's attributes}: ``text`` is the item as plain words (code marks, bold and
    links taken off), ``nth`` is a number. Stops, naming the page, if a comment is missing, malformed or unknown.
    """
    section = re.search(r"^## Change it\s*$(.*?)(?=^## |\Z)", text, re.M | re.S)
    if section is None:
        raise SystemExit(f"{source}: no '## Change it' section")
    steps = []
    run_it = RUN_IT.search(text)
    if run_it:
        found = STEP.search(run_it.group(1))
        if found is None or found.group(1) != "run":
            raise SystemExit(f'{source}: the "Run it" section needs one comment like <!-- step run praise="..." -->')
        values = {key: double or single for key, double, single in STEP_PAIR.findall(found.group(2))}
        first = run_it.group(1).strip().split("\n\n")[0]             # the panel shows the first paragraph: what to do
        words = " ".join(line.strip() for line in first.splitlines() if line.strip() and "<!-- step" not in line)
        steps.append({"kind": "run", "text": plain_text(words), **values})
    for number, item in enumerate(re.split(r"^(?=\d+\. )", section.group(1), flags=re.M)[1:], 1):
        comments = [line.strip() for line in item.splitlines() if "<!-- step" in line]
        words = [line.strip() for line in item.splitlines() if line.strip() and "<!-- step" not in line]
        found = STEP.fullmatch(comments[0]) if len(comments) == 1 else None
        if found is None:
            raise SystemExit(f"{source}: item {number} of 'Change it' needs one comment like "
                             f'<!-- step change anchor="f.rect(" old="40" praise="..." -->, found {comments or "none"}')
        kind, pairs = found.groups()
        values = {key: double or single for key, double, single in STEP_PAIR.findall(pairs)}
        if kind not in STEP_KINDS:
            raise SystemExit(f"{source}: item {number}: unknown step kind '{kind}' (use {', '.join(STEP_KINDS)})")
        needed = STEP_KINDS[kind]
        if not needed <= set(values) <= needed | {"nth", "praise"}:
            raise SystemExit(f"{source}: item {number}: a '{kind}' step has {sorted(values)}, it needs {sorted(needed)}"
                             " (and may have nth)")
        if "nth" in values and not (values["nth"].isdigit() and int(values["nth"]) >= 1):
            raise SystemExit(f"{source}: item {number}: nth must be a whole number from 1, not '{values['nth']}'")
        words_of_item = plain_text(re.sub(r"^\d+\.\s*", "", " ".join(words)))
        steps.append({"kind": kind, "text": words_of_item, **values, **({"nth": int(values["nth"])} if "nth" in values else {})})
    return steps


def plain_text(markdown: str) -> str:
    """A line of markdown as the plain words Play shows: links, bold and code marks taken off (as guides.js writes them)."""
    markdown = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", markdown)
    return markdown.replace("**", "").replace("`", "")


def lesson_sketch(text: str, source: str, ids: set[str]) -> str | None:
    """The runtime id of the sketch a lesson's "Open it" line links, or None for Play's starter sketch.

    Stops if the line links a sketch the runtime does not hold.
    """
    line = next((line for line in text.splitlines() if line.startswith(OPEN_IT)), None)
    if line is None:
        raise SystemExit(f"{source}: no 'Open it' line")
    link = re.search(r"\]\(([^)\s]+\.py)\)", line)
    if link is None:
        return None
    path = Path(posixpath.normpath(posixpath.join(posixpath.dirname(source), link.group(1))))
    sketch = f"{path.parent.name}-{path.stem}"
    if sketch not in ids:
        raise SystemExit(f"{source}: its sketch {path.as_posix()} is not in the runtime (id {sketch}): "
                         "build funground-web's runtime from the same funground checkout")
    return sketch


def read_lessons(funground: Path, entries: list[dict]) -> list[dict]:
    """The lessons, in order, for ``play/lessons.json``: {id, where, back, done, sketch, steps}.

    ``back`` is the lesson page's address from /play/; ``where`` is the head of the lesson panel.
    """
    ids = {entry["id"] for entry in entries}
    lessons = []
    for path in sorted((funground / LESSON_PAGES).glob("[0-9][0-9]_*.md")):
        source = path.relative_to(funground).as_posix()
        text = path.read_text(encoding="utf-8")
        heading = re.search(r"^# (Lesson \d+: .+?)\s*$", text, re.M)
        if heading is None:
            raise SystemExit(f"{source}: no '# Lesson N: Title' heading")
        lessons.append({"id": f"{path.parent.name}/{path.stem}", "where": f"Learn to code · {heading.group(1)}",
                        "back": f"../lessons/{path.parent.name}/{path.stem}/", "done": LESSON_DONE, "done_embed": LESSON_DONE_EMBED,
                        "sketch": lesson_sketch(text, source, ids), "steps": lesson_steps(text, source)})
    return lessons


# ---- the Play page (S-151 part 1)

def read_runner(runner: Path) -> list[dict]:
    """The examples the runner's runtime holds (runtime/examples/index.json), checking the runner is complete."""
    missing = [name for name in RUNNER_FILES if not (runner / name).is_file()]
    for name in ("runtime/manifest.json", "runtime/examples/index.json"):
        if not (runner / name).is_file():
            missing.append(name)
    if missing:
        raise SystemExit(f"{runner} is not a built funground-web runner (missing {', '.join(missing)}): "
                         "run funground-web's tools/build_runtime.py first")
    return json.loads((runner / "runtime" / "examples" / "index.json").read_text(encoding="utf-8"))


def readable_title(title: str) -> str:
    """An example with no docstring is titled by its file name ("06_animation"): show it as "6. Animation"."""
    number, underscore, words = title.partition("_")
    if not (underscore and number.isdigit() and words):
        return title
    return f"{int(number)}. {words.replace('_', ' ').capitalize()}"


def read_course_play(funground: Path) -> dict | None:
    """funground's list of the course experiments for Play (S-216), or None for a checkout that has none."""
    path = funground / COURSE_PLAY
    return json.loads(path.read_text(encoding="utf-8")) if path.is_file() else None


def course_playable(course: dict | None, entries: list[dict]) -> dict[str, str]:
    """{sketch path in funground: id on the Play page} for the experiments the runtime can run."""
    ids = {entry["id"] for entry in entries}
    found = {}
    for experiment in (course or {}).get("experiments", []):
        sketch_id = f"{COURSE_AREA}-{Path(experiment['sketch']).stem}"
        if sketch_id in ids:
            found[f"examples/{COURSE_AREA}/{experiment['sketch']}"] = sketch_id
    return found


def linked_playable(entries: list[dict]) -> dict[str, str]:
    """{sketch path in funground: id on the Play page} for the runtime's sketches in PLAY_LINKED_AREAS (S-409)."""
    return {f"examples/{entry['source']}": entry["id"] for entry in entries
            if entry["source"].split("/")[0] in PLAY_LINKED_AREAS}


def lesson_section_anchor(funground: Path, page: str, section: str) -> str:
    """The anchor MkDocs gives the ``##`` heading ``section`` of a lesson page; stops if the lesson has no such heading."""
    seen: dict[str, int] = {}
    for line in (funground / "docs" / COURSE_AREA / page).read_text(encoding="utf-8").splitlines():
        match = GUIDE_HEADING.match(line)
        if match and len(match.group(1)) == 2:
            title = plain_heading(match.group(2))
            slug = heading_slug(title)
            seen[slug] = seen.get(slug, -1) + 1             # a repeated heading gets _1, _2 ... from MkDocs
            if title == section:
                return slug if not seen[slug] else f"{slug}_{seen[slug]}"
    raise SystemExit(f"{COURSE_PLAY}: {page} has no heading '## {section}'")


def course_examples(course: dict, entries: list[dict], funground: Path) -> list[dict]:
    """The course's experiments for the Play page, in play.json's order, each under its lesson's heading.

    Each has a ``lesson`` object: its number, title and section, the words to predict and compare with, the note to
    keep, and ``back``, the link to that section of the lesson (from /play/).

    An entry with ``"stage": "extend"`` (S-226, D-113 b) is the same experiment written with funground's studio tools.
    Its ``lesson`` has ``stage: "extend"`` and a ``lead`` line, and the experiment it comes ``after`` gets
    ``extend: {id, offer}``, so its panel can offer the Extend sketch once the learner has run it. An Extend sketch the
    runtime does not have is left out, and its experiment offers nothing.
    """
    by_id = {entry["id"]: entry for entry in entries}
    sketch_id = lambda name: f"{COURSE_AREA}-{Path(name).stem}"
    offers = {e["after"]: {"id": sketch_id(e["sketch"]), "offer": e["offer"]}
              for e in course["experiments"] if e.get("stage") == "extend" and sketch_id(e["sketch"]) in by_id}
    listed = []
    for experiment in course["experiments"]:
        entry = by_id.get(sketch_id(experiment["sketch"]))
        if entry is None:
            continue                                        # a runtime older than play.json: leave it out
        number = experiment["lesson"]
        lesson = course["lessons"][number]
        anchor = lesson_section_anchor(funground, lesson["page"], experiment["section"])
        listed.append({**entry, "title": experiment["title"], "area": f"{COURSE_AREA}-{number}",
                       "heading": f"Course, lesson {number}: {lesson['title']}", "page": None,
                       "lesson": {"number": number, "title": lesson["title"], "section": experiment["section"],
                                  "predict": experiment["predict"], "compare": experiment["compare"],
                                  "keep": lesson["keep"],
                                  "back": f"../{COURSE_AREA}/{Path(lesson['page']).stem}/#{anchor}",
                                  **({"stage": "extend", "lead": experiment["lead"]} if experiment.get("stage") == "extend" else {}),
                                  **({"extend": offers[experiment["sketch"]]} if experiment["sketch"] in offers else {})}})
    return listed


def play_examples(entries: list[dict], areas: dict[str, str], funground: Path) -> list[dict]:
    """The Play page's list: the runtime's examples in gallery order, each with its heading and gallery page.

    ``entries`` come from the runtime, built from the funground branch the runner runs; the headings and
    the gallery pages come from the funground checkout the site is built from. An example only the runtime
    has is listed without a gallery page, and one with no gallery picture has no ``picture``.
    The course's experiments come after the gallery: only the sketches in play.json, not every course sketch (S-216).
    """
    gallery = {f"{p.parent.name}-{p.stem}" for p in (funground / "examples" / "gallery").glob("*/*.py")}
    headings = {**OTHER_AREAS, **areas}
    order = list(headings)
    listed = []
    for entry in entries:
        parts = entry["source"].split("/")                      # gallery/<area>/<name>.py or session1/<name>.py
        if parts[0] == COURSE_AREA:
            continue                                            # listed below, from play.json
        area = parts[1] if parts[0] == "gallery" else parts[0]
        page = f"../gallery/{area}/{Path(parts[-1]).stem}/" if entry["id"] in gallery else None
        item = {**entry, "title": readable_title(entry["title"]), "area": area,
                "heading": headings.get(area, area.title()), "page": page}
        if (funground / "docs" / "gallery" / "images" / f"{entry['id']}.png").is_file():
            item["picture"] = f"../gallery/images/{entry['id']}.png"      # shown while Python loads (S-209); from /play/
        listed.append(item)
    rank = {area: i for i, area in enumerate(order)}
    listed.sort(key=lambda e: (rank.get(e["area"], len(order)), e["area"], e["source"]))
    course = read_course_play(funground)
    return listed + (course_examples(course, entries, funground) if course else [])


def write_stdlib_names(docs: Path) -> None:
    """Python's module names, for Play (S-242): a file of a sketch may not be called by one, or `import` would find
    Python's module first. They are read from the Python that assembles the site, never typed here."""
    names = sorted(sys.stdlib_module_names)
    (docs / "play" / "stdlib_modules.json").write_text(json.dumps(names), encoding="utf-8", newline="\n")


def write_play(runner: Path, docs: Path, entries: list[dict], funground: Path, lessons: list[dict]) -> int:
    """Copy the runner and its runtime to play/runner/ and write play/examples.json, play/lessons.json (S-402) and
    play/stdlib_modules.json."""
    target = docs / "play" / "runner"
    target.mkdir(parents=True, exist_ok=True)
    for name in RUNNER_FILES:
        shutil.copyfile(runner / name, target / name)
    shutil.copytree(runner / "runtime", target / "runtime")
    examples = play_examples(entries, read_areas(funground), funground)
    (docs / "play" / "examples.json").write_text(json.dumps(examples, indent=1), encoding="utf-8", newline="\n")
    (docs / "play" / "lessons.json").write_text(json.dumps(lessons, indent=1, ensure_ascii=False), encoding="utf-8", newline="\n")
    write_stdlib_names(docs)
    return len(examples)


def example_pages(funground: Path) -> dict[str, str]:
    """Links to an example's .py file become links to its gallery page."""
    paths = (funground / "examples" / "gallery").glob("*/*.py")
    return {p.relative_to(funground).as_posix(): f"gallery/{p.parent.name}/{p.stem}.md" for p in paths}


def example_anchors(funground: Path) -> dict[str, str]:
    """Links to an example's heading in funground's gallery README become links to its gallery page.

    The guide links to examples as ``gallery/README.md#<title>``; on the site the index shows tiles, not headings,
    so the anchor would not exist there.
    """
    examples = read_examples(funground, read_areas(funground))
    return {f"docs/gallery/README.md#{heading_slug(e.title)}": f"gallery/{e.area}/{e.name}.md" for e in examples}


# ---- main

def main(argv: list[str]) -> int:
    parser = argparse.ArgumentParser(description="Assemble the MkDocs input for the funground website.")
    parser.add_argument("funground", type=Path, help="a funground checkout (the guide, reference and gallery)")
    parser.add_argument("docs", type=Path, help="the output docs directory (deleted and rebuilt)")
    parser.add_argument("--runner", type=Path,
                        help="funground-web's runner/ folder with its runtime/ built: the Play page runs examples")
    args = parser.parse_args(argv)
    funground, docs = args.funground.resolve(), args.docs.resolve()
    runner = args.runner.resolve() if args.runner else None
    if not (funground / "docs" / "guide").is_dir():
        raise SystemExit(f"{funground} does not look like a funground checkout (no docs/guide)")
    if docs == funground or docs in funground.parents or funground in docs.parents:
        raise SystemExit("the output directory and the funground checkout must be separate folders")

    if docs.exists():
        shutil.rmtree(docs)                              # always build from nothing
    shutil.copytree(SITE_SRC, docs)
    preview = keeps_preview(os.environ)
    if not preview and (docs / PREVIEW).exists():
        shutil.rmtree(docs / PREVIEW)                    # drafts for the test site: never in a build of the real site

    copies = plan_copies(funground)
    link_map = dict(copies)
    link_map["docs/gallery/README.md"] = "gallery/index.md"       # the old gallery page: now the generated index
    link_map.update(example_pages(funground))                     # a link to an example's .py: its gallery page
    link_map.update(example_anchors(funground))                   # a link to an example's heading: its gallery page
    entries = read_runner(runner) if runner else []
    lessons = read_lessons(funground, entries) if runner else []
    lesson_ids = {f"{LESSON_PAGES}/{lesson['id'].split('/')[1]}.md": lesson["id"] for lesson in lessons}
    playable_sketches = course_playable(read_course_play(funground), entries) | linked_playable(entries)
    copy_pages(funground, docs, copies, link_map, playable_sketches, lesson_ids)
    copy_completions(funground, docs)
    counted = write_next_blocks(funground, docs)
    count = write_gallery(funground, docs, frozenset(entry["id"] for entry in entries))
    EDIT_SOURCES.parent.mkdir(parents=True, exist_ok=True)
    EDIT_SOURCES.write_text(json.dumps(edit_sources(funground, copies), indent=1), encoding="utf-8", newline="\n")
    playable = write_play(runner, docs, entries, funground, lessons) if runner else 0
    add_search_meta(docs)

    print(f"copied {len(copies)} files, wrote {count} gallery pages, {playable} examples on the Play page, "
          f"{counted} sketches counted for the add list, preview pages {'kept' if preview else 'left out'} -> {docs}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
