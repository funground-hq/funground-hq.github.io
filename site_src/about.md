# About

funground is a place to learn creative coding by tinkering. Creative coding means writing a few lines of Python that
draw, move or make sound. Tinkering means you start with something small that works, change one thing, and see
what happens. The lesson comes after that, as the answer to "why did that happen?"

Creative coding is in the middle. From a sketch you can go on to learning Python properly, to machine learning
and AI, to things you print or cut from card, and to small boards. The same four moves run through all of it: run
it, change it, see it, ask why. Only the thing you change is different.

| You change | You see | You learn |
|---|---|---|
| a number, a colour or a block in a sketch | the picture or the sound change | Python, and designing with code |
| the examples you show a camera, then the knobs of a small learning machine you build | the machine's guesses change | how machines learn, and the maths behind it |
| a slider on a box | its panels change size, ready to cut from card | measuring and making |
| an angle sent to a small board | a servo turns | electronics (the newest part; most of it is still being built) |

## Why it exists

Learning to code can look hard, and learning how AI works can look harder. Too much arrives at once: a
programming language, the maths, the setup, the hardware. funground gives you one small thing at a time. Most of
it runs in your browser, with nothing to install. The steps come in order, each with a level and a time, so
tinkering here has a guide beside it.

Along the way you practise what teachers call computational thinking: breaking a problem into small steps,
noticing patterns, and testing a guess.

## What it is made of

- **A small Python library** for drawing, animation and sound, in the spirit of Processing, p5.js and DrawBot.
- **[Play](play/index.md)**, an editor in the browser. It shows a sketch as code or as blocks.
- **[Four learning paths](learn/index.md)**: Learn to code, Creative coding, Machine learning and AI, Make it physical.
- **[The guide](guide/index.md), [a course](course/index.md) and [the gallery](gallery/index.md)**. The examples are
  yours to copy and change.
- **[Safety and responsibility](safety.md)**: how to tinker safely, and fairly to other people.

## Who makes it

funground is made by Samir Joshi. AI assistants (Anthropic's Claude) wrote much of the code and the text, and
the maintainer set the goals and reviewed the work. How the AI was used is written down in
[AI-USAGE.md](https://github.com/funground-hq/funground/blob/main/AI-USAGE.md).

## Licence

- The funground library is free software under the GNU Lesser General Public Licence, version 2.1
  only (LGPL-2.1-only). You may use it in any project. If you change funground itself, share those
  changes under the same licence. The full text is in the
  [LICENSE](https://github.com/funground-hq/funground/blob/main/LICENSE) file.
- The example code (the gallery's examples, and the code in the guide, the lessons, the Quick Reference and the steps
  of [Machine learning and AI](learn/ml/lemon-or-orange/index.md)) is under the Mozilla Public License 2.0
  (MPL-2.0). Use it in any work, under any licence. If you share a copy of one of its files, changed or not, keep
  that file under the MPL with its notice; files you write yourself are yours. The text is in
  [examples/LICENSE](https://github.com/funground-hq/funground/blob/main/examples/LICENSE).
- The text and pictures of this website, the guide, the lessons and the course are under Creative Commons
  Attribution 4.0 (CC BY 4.0). Share or change them as you like; credit them to funground. The text is in
  [docs/LICENSE](https://github.com/funground-hq/funground/blob/main/docs/LICENSE).
- The card game on the [Games](games/index.md) page, its drawings and the pictures of its cards are under Creative
  Commons Attribution-NonCommercial 4.0 (CC BY-NC 4.0): credit them, and do not use them for money.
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
  is built from funground's documentation and examples.

See what has changed in the [changelog](changelog.md). This site sets no cookies and has no analytics. It does count how often the learning paths are opened: see [What this site counts](#what-this-site-counts).

## What this site counts

This site has no cookies, no trackers and no analytics.

It makes one count. When someone opens one of the five learning path pages, the page sends the path's name, such as
`learn/ml`. Nothing else is sent. The count is kept as the day, the path and a number.

Nothing about the person is sent or kept. The Worker's code never reads the visitor's internet (IP) address, and
keeps no logs. Cloudflare, which runs the server, handles that address in passing, as every web server does. The count
is not sent at all when the browser asks not to be tracked (Global Privacy Control or Do Not Track).

The code is public: [workers/count](https://github.com/funground-hq/funground-hq.github.io/tree/main/workers/count).
