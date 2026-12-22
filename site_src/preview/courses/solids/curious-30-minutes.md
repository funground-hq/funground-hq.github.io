---
robots: noindex
search:
  exclude: true
title: "Solids · Curious · 30 minutes"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../index.md).

# Solids · Curious · 30 minutes

**You will make:** a cup of your own shape, and you will know how much it holds.

**You need:** a computer with a browser, and a pencil and paper. Nothing to install, no account, no printer. You do not need to know any Python. A phone may work too, but nobody has tried these sketches on one yet.

**Who it is for:** learners of 12 and over. If you are younger, do it with an adult.

> Solids are on the test site only, not on the real site. The two "Open it" links go to Play on the test site and hold the code shown here. They were opened and run in the test site's Play on 22 December 2026, on a computer, by an automated browser (see [the link check](https://github.com/funground-hq/funground-product/blob/main/ux/courses/play-link-check-2026-12-22.md)).

You will go round one loop four times: **run it, change it, see it, ask why.**

Play is the page where your code runs. The first time, it takes a while to get ready: wait until the message "Getting Play ready" has gone. After your first Run, Play runs your sketch again by itself a moment after you stop typing. So say your guess *before* you type.

### Step 1 · A block you can turn · 5 minutes

**You will make:** an orange block that turns when you move the mouse.

**Open it:** [the block, in Play](https://funground-hq-test.github.io/play/#code=TY_RbsIwDEXf8xVW95JqoSsFpgmpX4LQlFKHRoQGOckK-_q5jdDwQ-RcX10f2-vNUwSTxjP5NPagAxhhyF9fNJtNwTvbC9E5f7pAm79V5-9yVytoGgWbUog3WHGBQ_2DEAcEZ0cM0KHz0xzO0gM04T53YWB5tuVUPRMAJYe05Ijcvi5b87KtgnVZkZ_kTsG9beqyiqTH4HREyfPVmmlqpunRQMCYbrLcC-AyVbC_KD_rOaV-WnrS07-j06dLvlwW02AjFuUyyQyL97Dgqkx65MvnvGYJbfiJicbWVFefAn7fYcVzFq2L7aaGd3hOHvABX2rJfqmTd57aQ9Fruni-6oyFgqJzTFUcGdhUlEZZij8). Press **Run**. If the link does not open, open [Play on the test site](https://funground-hq-test.github.io/play/), take out the code that is there, and copy this code in:

```python
import funground as f
from funground import solid

block = solid.box(50, 22, 3)

# ---- leave the lines below as they are: they show the block and a ruler ----
ruler = solid.box(10, 4, 1).row(5, x=20).translate(0, -12, 0)

def setup():
    f.size(600, 400)

def draw():
    f.background("white")
    solid.draw([block, ruler], 300, 200, 420, turn=f.mouse_x - 30, tilt=30 + f.mouse_y / 8,
               color=["darkorange", "black"])

f.run()
```

Move the mouse across the picture to turn the block. Move it down to look from above.

You do not have to understand every line. One line makes the block: `solid.box(50, 22, 3)`. A box is a block with flat sides, like a brick.

**Guess first:** which of the three numbers says how thick the block is?

**Change it:** change `3` to `12`. Press Run.

**Look and choose:** were you right? Try `1`, then `30`. Keep the one you like.

**What you just did:** you changed a solid with one number. A solid is a shape with an inside, like a thing you can hold.

### Step 2 · Three numbers, three sizes · 7 minutes

**You will make:** a block the size of something small near you.

**Open it:** carry on with your sketch.

**Guess first:** the black bar is a ruler. Each black stripe is 10 millimetres long, and so is each gap. 10 millimetres make 1 centimetre. The block is 50 wide. Where on the ruler does it end?

**Change it:**

1. Change `50` to `90`. Run. Which way did the block grow?
2. Change `22` to `60`. Run. Which way this time?
3. Pick a small thing: an eraser, a matchbox, a biscuit. Guess its three sizes in millimetres and type them in.

**Look and choose:** does the block look like your thing? If a side looks wrong, ask why, and change its number.

**What you just did:** you gave sizes in millimetres. The three numbers are how wide, how deep and how tall the block is.

### Step 3 · A cup from five numbers · 8 minutes

**You will make:** a cup, with a reading of how much it holds.

**Open it:** [the cup, in Play](https://funground-hq-test.github.io/play/#code=fVPbTttAEH3frxiZl7VwXCcQhKL6IVKhIEWiorR9iBDaxGu8Yu2N9kJCq_57Z3ftcCmtn-Zy5syZGa9oN0pbqF13r5XrKmAGalJr1b6IiQgySoqKkIuzy88XN1DCaQHhO4C2nUGjtmCZlGAbDmu3AWHI9fzT5bevCD16BQ30HtaKqpIcrAqectaIimfAbPBXylrVkvPF_PoMOU4A3vZr3bqBLdboUGCV74om614S_JgvFlg_yad_EdhGrB8C1nf2ks8XV1fXiD6G_4AjsYeTAxjhB5KzRx5yUnTcwIpLrGBeDH8CpvksWi174PsNMdyt8czCBhbiByih39ohhMmJqHFPHfVTZBDkZQNkBDHq6wa7P88oQlP4WEIxI34SzYTh8J1Jx8-0VpomNw3HSC1QeufaFdcGKgWdslEn8ypz-OIsrFg_umTG9mB4Ug7WuOx7XuVJSvxIZfxLcs0flXzkdEmLDIo0Axol9w4KHpT27hv9zxX7RJwH48Vg36bEbNiav991j_8Xz_tdi72D9NpJnHOgX6kdHWP-OINxmmu1pdMMduWkSHOrWWcks5yOpogYRe7x1M9LSMVrMNy6DU3jKerciJ-cnhSebTpAKs22zwi_8vgAabJthOW4Yp-JWgJ2iSvPIIi8zfCRIdskCPSWdbor67xVzvC7Hao58kEhbYmv8RCGzBN8gNOMwOtvraTS5TKpmH5Q2p84ySBZSdSU3Ka9wlpISfvgELN8Z-_CcLiWFzFaJ42SlYFf4WQ5Hsq1HHuPi6KY5UX9G1qJPSZe_mSKG6lz7Tqakj8). Or copy this code:

```python
import funground as f
from funground import solid

HEIGHT = 80      # mm: how tall the cup is
RADIUS = 30      # mm: from the middle to the outside, at the bottom
FLARE = 6        # mm: how much wider the top is than the bottom
WALL = 2.5       # mm: how thick the side is
FLOOR = 4        # mm: how thick the bottom is

# ---- leave the lines below as they are: they make the cup and show it ----
top = RADIUS + FLARE
if min(WALL, FLOOR, RADIUS - WALL, top - WALL, HEIGHT - FLOOR) <= 0:
    raise ValueError("These five numbers do not make a cup. Put back the last number you changed.")
cup = solid.revolve([(0, 0), (RADIUS, 0), (top, HEIGHT), (top - WALL, HEIGHT), (RADIUS - WALL, FLOOR), (0, FLOOR)])
space = solid.revolve([(0, FLOOR), (RADIUS - WALL, FLOOR), (top - WALL, HEIGHT), (0, HEIGHT)])
ruler = solid.box(10, 4, 1).row(5, x=20).translate(-50, -top - 15, 0)

def setup():
    f.size(600, 450)

def draw():
    f.background("white")
    solid.draw([cup, ruler], 300, 210, 400, turn=f.mouse_x - 30, tilt=30 + f.mouse_y / 8,
               color=["darkorange", "black"])
    f.fill("black")
    f.text_size(20)
    f.text(f"holds {space.volume / 1000:.0f} ml", 20, 425)

f.run()
```

Press **Run**. Five numbers at the top make the cup. Each has a name in capital letters. The words after each `#` are notes for you: Python skips them.

**Guess first:** under the cup you read `holds 222 ml`. That is 222 millilitres, a little less than a quarter of a litre. `WALL` is how thick the cup's side is. If you change it to `6`, will the cup hold more, or less?

**Change it:** make `WALL = 6`. Run. Read the number under the cup.

**Look and choose:** look into the cup from above. Why did the number change, when the outside did not? Now choose a wall for your own cup, between `2` and `6`: thin and light, or thick and strong.

**What you just did:** you changed one named number and measured what it did. A thicker wall takes up room inside, so the cup holds less.

### Step 4 · Your cup, two versions · 10 minutes

**You will make:** two cups of your own, and choose one.

**Open it:** carry on with the cup.

**Guess first:** before every Run, say "more" or "less" out loud.

**Change it:** change one number at a time. Some ideas: a small tea glass, a tall tumbler, a wide bowl, a cup that holds 300 ml. When you like a cup, write down its five numbers and what it holds on paper: version 1. Then make a different cup: version 2.

If Play says "These five numbers do not make a cup", one number is too big or too small for the others. Put it back and try a smaller change.

![Two cups made from the same sketch: a tall one that holds 222 ml and a wide bowl that holds 300 ml](images/curious-two-cups.png)

**Look and choose:** which one would you rather drink from? Say what you changed between the two, and what each change did.

**What you just did:** you designed a thing with numbers. Each number has one job.

---

**You made:** two cups of your own, and you chose one.

**You can now:** change a solid with one number, read its size in millimetres, and say what a change did.

**Next:** [Tinkerer · 3 hours](tinkerer-3-hours.md). You build a small figure from shapes, and a desk tidy that fits your own pencils.
