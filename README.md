# funground-hq.github.io

The website for [funground](https://github.com/funground-hq/funground), at
<https://funground-hq.github.io>. It has a home page, the user guide, an examples gallery, the
reference and an About page. The Play page is a browser editor: write a sketch, run it, share it by link.

## How it is built

The site is assembled, not written here. Almost everything on it comes from
[funground](https://github.com/funground-hq/funground):

- `site_src/` holds the pages written for this site: home, get started, play, about, the learning paths
  (`learn/`) and the page for teachers (`teach/`).
- `tools/assemble.py` copies those, plus funground's guide, reference, showcase and changelog, into one
  folder. It points links that leave the site at GitHub, and it writes the gallery: an index and one page
  for each example, with its picture, how it works and its full code.
- [MkDocs](https://www.mkdocs.org) with the [Material](https://squidfunk.github.io/mkdocs-material/)
  theme turns that folder into the site (`mkdocs.yml`).
- `.github/workflows/deploy.yml` does all this and publishes the result to GitHub Pages, but only for a release (next
  section). On a pull request it builds the site as a check and publishes nothing.

To change the guide, the reference or an example's explanation, change it in funground, not here.

## Releases

`live.json` says what the live site is made of: a release name and the exact commit of funground, funground-web (`web`), this
repository (`site`) and [the sketch runner](https://github.com/funground-run/funground-run.github.io) (`run`). **Live changes only
when `live.json` changes on `main`.** Merging anything else, here or in the other repositories, changes only the
[test site](https://funground-hq-test.github.io/), which follows `main` unless its `versions.json` says otherwise.
<https://funground-hq.github.io/version.json> says which release is live.

To make a release:

1. Look at the test site. Its strip says which commits it shows. Its check must have passed: the set is then the last line of
   `passed.jsonl`, on the branch `passed` of
   [its repository](https://github.com/funground-hq-test/funground-hq-test.github.io/tree/passed).
2. Here, on a new branch, with that file downloaded: `python tools/live_release.py propose live-2026-12-20 --passed passed.jsonl`.
3. If `run` changed, put the same release name and `run` in the runner's own `live.json` and merge that first.
4. Open a pull request with `live.json`. Its check refuses a set that has not passed on the test site, or a runner that is
   not released yet. Merging it publishes the release.

To go back, do the same with the older four commits (`git log -p live.json`), under a new release name.

A mistake in the steps of `deploy.yml` itself cannot break live: a build that fails publishes nothing. Those steps come from `main`
and build the files at `site`, so a change to both reaches live with the next release. The test site has its own copy of the steps.

## The learning paths

`site_src/learn/` holds one page for each path: Learn to code, Creative coding, How machines learn and Make it
physical. A path page is a list of steps in order. It links to guide chapters, gallery examples and course lessons;
it does not copy them.

- **A step** is a link with a name: `[Shapes](../guide/03_shapes.md){ data-step="creative/guide-03" }`. The name
  must be unique on the site. `site_src/javascripts/progress.js` puts a tick box in front of every such link and keeps
  the ticks in the browser's storage under one key, `funground-progress`. Nothing is sent anywhere.
- **A step that is not written yet** goes under "Coming", in a `<span class="fg-soon">`, with no link.
- **The doors** on the home page and on `learn/` are in `overrides/home.html` and `site_src/learn/index.md`; their
  styles are in `site_src/stylesheets/learn.css`.
- **"Lemon or orange?"**, the nine steps of the machine-learning path, are single HTML files in
  `site_src/learn/ml/lemon-or-orange/`. They were written outside this repository and imported once; this repository
  is now their source, so edit them here. Each page carries its own styles and script. Step 5's Python runs in Play:
  its *Run in Play* button opens Play with the program in the link (D-188 b). Their code is MPL-2.0 and their text CC BY
  4.0, credited to funground (D-206).

## Drafts that only the test site shows

`site_src/preview/` holds pages for review that must not reach learners. Today it has one set: the course drafts of the
eight learning paths, at <https://funground-hq-test.github.io/preview/courses/>.

- **They never reach the real site.** `tools/assemble.py` removes `preview/` from every build except three: the test
  site's (its workflow runs in the organisation `funground-hq-test`), a pull request's check, which publishes nothing, and
  a build on your own computer that asks for them with `FUNGROUND_PREVIEW=1`. A release builds here on a push, so it
  never has them. `tools/test_preview.py` checks this rule.
- **They are copies.** The course drafts are written in the private repository funground-product, in `ux/courses/`. Its
  `ux/courses/tools/make_preview.py <this checkout>` writes `site_src/preview/courses/` again from nothing. Do not edit
  the copies here. They have no Edit button and no place in the menu, and they ask search engines not to list them.
- **To take them away,** delete `site_src/preview/courses/`.

## Preview

Open the **Actions** tab, pick a run of "Deploy site", and download the `github-pages` artifact: it is
the built site. Or visit the site itself once it is deployed.

To build on your own computer you need Python 3.11 or newer and MkDocs:

```
pip install -r requirements.txt
python tools/assemble.py <path to a funground checkout> docs
python tools/check_links.py docs mkdocs.yml <path to a funground checkout>
mkdocs serve
```

`assemble.py` and `check_links.py` use only the standard library, so they run without MkDocs.

## The Play page (the editor)

The Play page is a code editor (CodeMirror 6) and a preview. It never runs Python itself: the sketch runs in an
iframe from [funground-run.github.io](https://github.com/funground-hq/funground-run.github.io), a separate site,
which the editor talks to by `postMessage` (the messages are in that repository's README). The page uses the runner
from [funground-web](https://github.com/funground-hq/funground-web). To include it, build the runner's runtime
there (`tools/build_runtime.py --funground <funground checkout>`) and add
`--runner <path to funground-web>/runner` to the `assemble.py` line. Without it, the Play page says the runner is
not part of the build.

The editor is bundled once, in `site_src/play/vendor/codemirror.js`; `tools/codemirror/README.md` says how to
rebuild it.

The messages (the same table is in the preview repository's README):

| Direction | Message | Meaning |
|---|---|---|
| editor to preview | `{type: "run", source, filename, files}` | Run this sketch. `files` maps a path to a `Uint8Array` (`{"data/photo.png": bytes}`). A run that arrives while one is starting replaces it |
| editor to preview | `{type: "stop"}` | End the sketch now |
| editor to preview | `{type: "guides", coords, grid}` | Show (`true`) or hide (`false`) the guides over the canvas: `coords` is a label by the pointer with its x and y in the sketch's own pixels, `grid` is lines every 50 pixels with the numbers on the top and left edges (S-202). Sent when the Guides button changes, when the preview is ready, and after each `started`. The overlay takes no mouse. A preview that does not know this message ignores it; an editor that never sends it leaves the page as it was |
| editor to preview | `{type: "snapshot"}` | Save the canvas as it is now as a PNG (`canvas.toBlob`) and send it back as a `file` named `<sketch name>-frame.png` (the last run's file name without `.py`; `picture.png` if the name is empty), with `snapshot: true` (S-212). A preview that does not know this message ignores it |
| editor to preview | `{type: "keep", note}` | Run `f.keep(note)` for the sketch that is running (S-226): it saves the picture, a copy of the code and a record as `studio/001.png`, `studio/001.py` and `studio/001.json` (the next free number) in the sketch's folder, and each one is sent as a `file` message first (without `snapshot`). Then the preview answers `kept`. It keeps the frame on the screen at once, so a script that has finished, or a sketch that called `f.no_loop()`, can be kept; a run that was stopped or has ended with an error cannot. A preview that does not know this message ignores it |
| preview to editor | `{type: "kept", ok, files, base, reason}` | The reply to `keep`. `ok: true`: `files` are the names it wrote (`["studio/001.json", "studio/001.png", "studio/001.py"]`), already sent as `file` messages just before this one, and `base` is the folder path in the preview's Python, for information. `ok: false`: `reason` is a plain sentence ("The sketch is not running, ..."); no file was written. Before the sketch's first frame `files` can be empty (they arrive with the first frame). An editor that never sends `keep` never gets this |
| preview to editor | `{type: "ready", info}` | Python has loaded; `info` is the runner's load report |
| preview to editor | `{type: "output", text, stream}` | `print()` output (`stream` is `"stdout"`) or other messages (`"stderr"`) |
| preview to editor | `{type: "error", text}` | A Python traceback (it is not sent again as `output`) |
| preview to editor | `{type: "started", width, height}` | `setup()` has run: the sketch's size in pixels, so the editor can size the iframe |
| preview to editor | `{type: "finished", reason}` | `"ended"`, `"stopped"` or `"error"`. Sent after `started` |
| preview to editor | `{type: "file", name, bytes, mime}` | The sketch saved a file (`f.save("poster.png")`; also PDF, SVG and GIF; an MP4 needs ffmpeg, which a browser does not have, so funground's own error says so). `name` is the path in the sketch's folder, `bytes` an `ArrayBuffer` with the whole file (transferred), `mime` its type. A file saved again is sent again. A reply to `snapshot` has `snapshot: true` as well. The preview never starts a download itself: the editor decides (S-212). An older editor ignores this message |
| preview to editor | `{type: "model", task, word, state, done, total, reason}` | A model is getting ready (S-307). `word` is the learner's word for it (`"hand"`). `state` is `"downloading"` (`done` of `total` bytes, up to four times a second), `"starting"` (the files are here, the model is being made: seconds), `"ready"` or `"failed"` (`reason` is a plain sentence). The editor can show it in its status line. An editor that does not know this message can ignore it |
| preview to editor | `{type: "restarting"}` | The last sketch did not stop within a second, so a new Python is loading; the next run waits for it (seconds). An editor that does not know this message can ignore it |
| editor to preview | `{type: "forget"}` | Remove what the preview keeps in this browser: delete the caches whose names start with `funground-` and unregister the service worker (S-210). The sketches are not touched (this site stores none). Answered with `forgotten`. The next visit downloads the runtime again. A preview that does not know this message ignores it |
| preview to editor | `{type: "forgotten"}` | The reply to `forget`: the caches are gone and the service worker is unregistered |
| preview to editor | `{type: "update-ready"}` | A new funground finished downloading in the background (S-210). It starts the next time Python loads (the next visit, or after a restart), not in the run in progress. The editor can say so: "A new funground is ready: it starts the next time you open Play". An editor that does not know this message can ignore it |

The iframe is sandboxed with `allow-scripts allow-same-origin`: without `allow-same-origin` Chrome does not start the
runner's worker. The preview is on another origin from this site either way.

To test it, you need Node 22 and a built runner:

```
cd tools/codemirror && npm install      # once (playwright-core)
node tools/test_editor.mjs
```

It assembles the site into a temporary folder, serves the editor and the preview on two local origins, and checks
Run, Auto-run, errors, Share, drafts, Stop and the origin check in headless Chrome. Drafts are kept in the browser
(`localStorage`), and a shared link holds the code in its `#code=` part. It also checks the guides (a grid and the mouse's sketch
position, at 1:1 and at Fit), the starter sketch of a first visit, and the caption after an early error. The embed mode (checks 75 to 82) is checked for what it shows and hides, the address of Open in Play, that nothing is stored, and its two layouts.

## Embed Play in a page

Any page can hold one example, with its code and its picture, in a frame (S-240):

```html
<iframe src="https://funground-hq.github.io/play/?example=basics-01_first_sketch&embed=1"
        title="Play: first sketch" width="100%" height="480" loading="lazy"
        style="border: 0"></iframe>
```

- **The address** is the Play page with `embed=1` and the `example` (an id from the gallery). A shared link works the
  same way: `play/?embed=1#code=...` opens that code.
- **Shown:** the code (the reader can change it), the picture, Run, Stop, Auto-run, the status line, the messages, and
  a link, **Open in Play**, that opens the full page in a new tab with the same example and any change to the code.
- **Hidden:** the site's header and tabs, the page title, the help, the sketch list, My sketches, My files, the lesson
  and Keep, Share, Reset and Guides. Ctrl+Enter runs and Esc stops; Ctrl+S does nothing.
- **Nothing is remembered.** An embed never writes to or reads from the browser's storage, so a copy on another site
  does not change the reader's own Play.
- **The layout is fixed:** the code on the left and the picture on the right when the frame is 720 pixels wide or
  more, and the code above the picture when it is narrower. Give the frame a height of about 480 pixels.
- An example that is not in Play gives an empty editor and the line "This example is not in Play."

## Licence

See [LICENSE](LICENSE). funground's own licence is on the [About page](https://funground-hq.github.io/about/).
