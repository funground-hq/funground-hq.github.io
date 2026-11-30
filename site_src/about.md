# About

funground is creative coding for learners: a small Python library for drawing, animation and sound.
It is made by Samir Joshi. AI assistants (Anthropic's Claude) wrote much of the code and the text, and
the maintainer set the goals and reviewed the work. How the AI was used is written down in
[AI-USAGE.md](https://github.com/funground-hq/funground/blob/main/AI-USAGE.md).

## Licence

- The funground library is free software under the GNU Lesser General Public Licence, version 2.1
  only (LGPL-2.1-only). You may use it in any project. If you change funground itself, share those
  changes under the same licence. The full text is in the
  [LICENSE](https://github.com/funground-hq/funground/blob/main/LICENSE) file.
- The gallery examples and the guide's example code are CC0: public domain. Copy them, change
  them, use them for anything.
- "Lemon or orange?", the steps of [How machines learn](learn/ml/lemon-or-orange/index.html): their code is
  CC0, and their text is under Creative Commons Attribution 4.0 (CC BY 4.0). Share or change the text as you like;
  credit it to funground.
- funground's dependencies and fonts keep their own licences. They are listed in
  [THIRD_PARTY_LICENSES.md](https://github.com/funground-hq/funground/blob/main/THIRD_PARTY_LICENSES.md).
- This website and Play are built with other free software and fonts: CodeMirror, Blockly, Pyodide,
  ONNX Runtime Web and three open fonts. Their licences and copyright lines are on the
  [third-party notices](notices.md) page.

## Credits

[CREDITS.md](https://github.com/funground-hq/funground/blob/main/CREDITS.md) is the one page that says
where things came from: what funground is built on, the sources for the sound methods, the raga and tala
facts, the fonts and the ideas the examples build on.

## The code

- [funground](https://github.com/funground-hq/funground): the library, its guide and its examples.
- [funground-web](https://github.com/funground-hq/funground-web): funground in the browser.
- [funground-hq.github.io](https://github.com/funground-hq/funground-hq.github.io): this website. It
  is rebuilt every day from funground's documentation.

See what has changed in the [changelog](changelog.md). This site sets no cookies and has no analytics. It does count how often the learning paths are opened: see [What this site counts](#what-this-site-counts).

## What this site counts

This site has no cookies, no trackers and no analytics.

It makes one count. When someone opens one of the five learning path pages, the page sends the path's name, such as
`learn/ml`. Nothing else is sent. The count is kept as the day, the path and a number.

Nothing about the person is sent or kept. The Worker's code never reads the visitor's internet (IP) address, and
keeps no logs. Cloudflare, which runs the server, handles that address in passing, as every web server does. The count
is not sent at all when the browser asks not to be tracked (Global Privacy Control or Do Not Track).

The code is public: [workers/count](https://github.com/funground-hq/funground-hq.github.io/tree/main/workers/count).
