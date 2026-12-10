# Run on your computer

You do not need this page to begin: every path [starts in your browser](get-started.md). Install funground
when you want to work without the internet, save files to your own folders, or print.

You need three things: Python 3.11 or newer, a terminal, and a few minutes. A terminal is the window where you
type commands: Terminal on a Mac or on Linux, PowerShell on Windows.

## 1. Install

In a terminal, in the folder where you keep your sketches:

```
python -m venv .venv
.venv\Scripts\activate        # Windows;  on macOS or Linux:  source .venv/bin/activate
python -m pip install funground
```

This installs funground 0.1.0, the latest release. A few pages of the guide and the gallery are marked
**Since 0.2**: those things work in Play now, and come to your computer with funground 0.2. Its release
candidate is on PyPI now; to try it, name the version:

```
python -m pip install funground==0.2.0rc2
```

The models (a body, a hand, the person in your camera, the words you say and the sounds you make) are a second
install, `python -m pip install funground-ml`, and need funground 0.2.

On Linux, install the Cairo library first. On Debian or Ubuntu that is
`sudo apt install libcairo2-dev pkg-config python3-dev`.

## 2. Run a sketch

Save this as `first.py` and run it with `python first.py`:

```python
import funground as f


def setup():
    f.size(640, 400)


def draw():
    f.background("white")
    f.fill("tomato")
    f.circle(f.mouse_x, f.mouse_y, 80)


f.run()
```

A window opens. The circle follows your mouse. Press **Escape** to stop.

`setup()` runs once. `draw()` runs again and again, about sixty times a second. That is all a
moving picture is: the same drawing, repeated, a little different each time.

## 3. Keep going

- Read the [guide](guide/index.md) in order. Each chapter ends with a few small exercises.
- Open the [gallery](gallery/index.md), pick a picture you like, and read how it works. Copy its code
  and change it.
- When you are stuck, see [When something goes wrong](guide/errors.md) and the
  [glossary](guide/glossary.md).
- Coming from p5.js or Processing? Read [chapter 14](guide/14_coming_from_p5_processing.md).
  Coming from DrawBot? Read [chapter 15](guide/15_coming_from_drawbot.md).
