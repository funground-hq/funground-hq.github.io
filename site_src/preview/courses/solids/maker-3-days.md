---
robots: noindex
search:
  exclude: true
title: "Solids · Maker · 3 days"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../index.md).

# Solids · Maker · 3 days

**You will make:** a tag that is your own design, with a word or a sign on it. It can be for a bag, for keys, for a pencil case, for a door, for a plant pot or for a present. You finish with a file made for a 3D printer, and a picture. Nobody has printed from this page yet, so printing is a last step to do with an adult, not a promise.

**The brief.** Design a tag that is yours. It must:

1. be for a real place or a real person that you choose;
2. carry a word or a sign that you choose;
3. have sizes that come from your own measurements;
4. pass the print check, or have a problem that you can explain;
5. be finished: saved as a file, and as a picture.

The shape, the size, the word, raised or pressed letters, a hole or no hole, and one decoration are all your choice.

**You need:** a computer with a browser, a ruler marked in millimetres, paper and a pencil, and the thing your tag is for. Do [Tinkerer · 3 hours](tinkerer-3-hours.md) first. You do **not** need a 3D printer. If you want to print your tag, you need an adult on day 3.

**Who it is for:** learners of 12 and over. If you are younger, do it with an adult.

**Keeping your work:** on day 1 you keep your sketch in Play with **File**, **Keep as my sketch**, and name it "my tag". Play keeps it in this one browser, under "My sketches", and saves your changes as you type. On days 2 and 3, open [Play on the test site](https://funground-hq-test.github.io/play/) in the same browser and choose "my tag". On a computer you share, also choose **File**, **Download .py** at the end of each day; **File**, **Open file** brings it back.

**Time:** three sittings on three days, about 70, 80 and 60 minutes.

> Solids are on the test site only. They are not on the real site yet. The "Open it" link goes to Play on the test site and was opened and run in the test site's Play on 22 December 2026, on a computer, by an automated browser (see [the link check](https://github.com/funground-hq/funground-product/blob/main/ux/courses/play-link-check-2026-12-22.md)). What is said about Play's File menu, Output and saved files was read in Play's code, not tried. Nothing in this project has been printed yet.

Each day is one turn of the same loop: **look, predict, make, compare, choose, extend.**

![Three example tags: an orange tag with round ends and raised letters, a blue label with a pointed end, and a green disc with a star pressed in](images/maker-three-tags.png)

Three tags that the writers of this page made from this brief. They show how different yours can be. They are not for copying.

## Day 1 · Plan it and make the plate · about 70 minutes

**Look · 10 minutes.** Find three real tags or labels near you: a key ring, a luggage label, a name plate. For each one, see how big it is, how thick it is, where its hole is, and what is written on it.

**Predict · 15 minutes.** Decide two things and write them down.

- What is your tag for, and where will it hang or stand?
- What does it say? Keep it short. A nickname, initials or a made-up word are all fine. If you will share your code, do not put a full name in it.

Measure the place it goes. Measure how thick the ring or string is that will go through its hole: the hole must be a little wider than that. Then draw two different plans on paper at full size, with every size in millimetres.

**Make, part 1: your sizes · 10 minutes.** Open [the starting plate, in Play](https://funground-hq-test.github.io/play/#code=XZLBjtowEIbvfopR9pKoJpsEWCGknHZXYtVK7WGlHhBamcQmFiZGttNAq757xzZooT7Zv__xfDMeeThq40AM_c7ooW-BWRBEGH240WQ0Wa1kS8jPt5f3FdQwLwDXAxwOS-j0CKNsObiOw1Exx0Fa8vL6Izir6t7Zcn4E6dBCIaYyunfgNGxZsyfvq7fnrxg2hfsw18lmH-PI6vu3V88A_3kEM8Aao60NKJ1WgYREpjrWkG_1KQ1lUAiMFELOjAT_1dWclexbbtII9AUqCj5vljvDeutfTJ8uL8Cjv52UGXFshy_EfJMAQMgDTHAFIjMojojYVX8aMYEel6A4-xWaZzlgUm79P-DxDMzwEExi4G0FZUFhSqHMcqPHdE7hVFfFLRzeTxYUioxY-dvXhWy53xLScgGWu-GYZkviWyjCRfpUYNBsjiHB0ho2fjr878SRSJOxk44nWbiJSMG7xhQ0FrlBOv9aVSLabIY7N5i-FvlBD5Z_nPAslaunBXb2Kp6xjwtK4H41WmlTr5OWmb3G6nY8oZBsFeIkm-wCJ6RS6UW8ao6f3Eeoq1zcaqlI_nh5XWyWeSH-4viE8aUQ5fJT9rN6lSuUyyiHWUSKyrermmO7RG6GPs3IPw), or copy this code. Press **Run**. Then change the four numbers at the top to the sizes in your plan, one at a time. Under the picture, Play writes the real size of your tag.

```python
import funground as f
from funground import solid

WIDTH = 50    # mm: how wide the plate is
DEPTH = 22    # mm: how deep it is, from front to back
THICK = 3     # mm: how thick it is
HOLE = 5      # mm: how far across the hole is

plate = solid.box(WIDTH, DEPTH, THICK)
hole = solid.cylinder(THICK + 2, HOLE).translate(6, DEPTH / 2, -1)
tag = plate - hole

# ---- the ruler and the window: leave these lines as they are ----
ruler = solid.box(10, 3, 1).row(5, x=20).translate(0, -8, 0)
size = tag.size

def setup():
    f.size(600, 450)

def draw():
    f.background("white")
    solid.draw([tag, ruler], 300, 215, 440, turn=f.mouse_x, tilt=30 + f.mouse_y / 8,
               color=["darkorange", "black"])
    f.fill("black")
    f.text_size(18)
    f.text(f"{size[0]:.0f} mm wide, {size[1]:.0f} mm deep, {size[2]:.1f} mm thick", 20, 425)

f.run()
```

The middle of the hole is 6 millimetres from the left end and half-way across: `DEPTH / 2` means DEPTH divided by 2. If your hole is wider than 8, change the `6` to a bigger number, so that plastic is left all round the hole. Now choose **File**, **Keep as my sketch**, and **Rename** it "my tag".

**Make, part 2: its shape · 15 minutes.** Keep the box, or change the `plate` line to one of these. A line that starts with `#` is a note; Python skips it.

```py
# round ends
plate = (solid.box(WIDTH, DEPTH, THICK) + solid.cylinder(THICK, DEPTH).translate(0, DEPTH / 2, 0)
         + solid.cylinder(THICK, DEPTH).translate(WIDTH, DEPTH / 2, 0))

# a disc, DEPTH across
plate = solid.cylinder(THICK, DEPTH).translate(DEPTH / 2, DEPTH / 2, 0)

# your own outline
plate = solid.extrude([(0, 0), (50, 0), (62, 11), (50, 22), (0, 22)], THICK)
```

The last one is new. `solid.extrude` lifts a flat outline straight up, as a biscuit cutter does to dough. Draw your outline on squared paper. Go round its edge and write down each corner in turn as (x, y) in millimetres. Put them in the list. The example is a label with a point at one end.

**Compare · 10 minutes.** Choose **File**, **Duplicate**. Play opens a copy. In the copy, make a second plate that differs in one big way: its shape, or its size. Hold the real thing next to the screen. Count the ruler's stripes: each stripe and each gap is 10 millimetres.

**Choose · 5 minutes.** Keep one plate. Write one line that says why. If you keep the copy, **Rename** the first one "old tag", and then the copy "my tag".

**Extend · 5 minutes.** Move the hole. Or take it away: a sign that stands on a desk needs no hole, so its last line is `tag = plate`.

**Day 1 is done when** you have a plate with your own sizes and shape, kept in Play as "my tag".

## Day 2 · Put your word on it · about 80 minutes

**Look · 5 minutes.** Look at the writing on real tags. Is it raised, pressed in, or printed flat?

**Predict · 10 minutes.** Your word will be in thick letters. You choose how tall a capital letter is. Will your word fit on your plate with capitals 8 millimetres tall? Write down yes or no.

**Make, part 1: the word · 15 minutes.** Open "my tag" in Play. Add these lines above the dashed line (the line that starts `# ----`), with your own word between the quote marks:

```py
WORD = "Asha"
LETTERS = 8      # mm: how tall a capital letter is

word = solid.text_shape(WORD, LETTERS, style="bold")
tag = tag.stamp(word, 1.5, "raised", at=(4, 0))
```

Run. Move the mouse down over the picture to look from above: that is where you can read your word.

`solid.text_shape` turns your word into a flat shape. Its capital letters are `LETTERS` millimetres tall. `stamp` puts a flat shape on the top of a solid, in the middle. Here it is raised by 1.5 millimetres.

**Make, part 2: make it fit · 15 minutes.** Was your guess right? `at=(4, 0)` slides the word 4 millimetres along x, away from the hole. The second number slides it along y. Change `LETTERS` and the two numbers of `at` until the word sits where you want it.

If Play warns that part of the drawing is "past its edge", your word is too long for your plate. Make `LETTERS` smaller, make the word shorter, or make the plate wider.

English letters work. In a test on a computer, Hindi letters came out right, and Gujarati letters came out as empty boxes. If your word shows boxes, use other letters for now, or a sign from the Extend part.

**Compare · 15 minutes.** Make a second version with the letters pressed in: change `1.5, "raised"` to `1, "pressed"`. Then ask what a printer would make of each version. Add this as the last line above the dashed line:

```py
print(solid.check(tag))
```

`print` writes words into Play's **Output**. Run, and open Output. The check is written for people who run printers, so you will not know every word. Look at the start of each line: `ok`, `PROBLEM` or `not checked`. A problem line says what is wrong and gives a number. One you may meet is "walls thinner than 0.8 mm": somewhere in or between the letters, a piece of plastic is too thin to print well.

In tests on a computer, pressed small letters gave this problem at every height from 5 to 12 millimetres. Pressed CAPITAL letters passed. Raised letters passed from 8 millimetres tall. Change one thing, and run the check again.

**Choose · 5 minutes.** Raised or pressed? Keep one, and write one line that says why.

**Extend · 15 minutes.** Add one decoration. Here are three to start from. Each needs its own empty space: if it touches your letters, move it or make it smaller. Run the check again afterwards.

```py
# a raised frame round the edge of a box-shaped plate
frame = solid.box(WIDTH, DEPTH, 1) - solid.box(WIDTH - 4, DEPTH - 4, 3).translate(2, 2, -1)
tag = tag + frame.translate(0, 0, THICK)

# a row of bumps
bump = solid.sphere(3).translate(14, 3, THICK)
tag = tag + bump.row(5, x=8)

# a sign of your own, pressed in: here, a star 12 mm across (at= moves it)
star = [(0, 6), (2, 2), (6, 2), (3, -1), (4, -5), (0, -3), (-4, -5), (-3, -1), (-6, 2), (-2, 2)]
tag = tag.stamp(star, 1, "pressed", at=(18, 0))
```

**Day 2 is done when** your tag carries your word or your sign, and the check shows no problem that you cannot explain.

## Day 3 · Check it, save it, show it · about 60 minutes

**Look · 10 minutes.** Turn your tag and look at it from every side. Is anything floating? Does anything stick out over empty space?

**Predict · 5 minutes.** A printer builds a thing in thin layers, from the bed up. Which face of your tag should lie on the bed? What would go wrong if the tag stood on its edge?

**Make · 20 minutes.** Open "my tag" in Play. Take out the line `print(solid.check(tag))` from day 2. Then add these lines above the dashed line, after everything else:

```py
flat = tag.lay_flat()
print(solid.check(flat))
flat.save("my_tag.3mf", color="darkorange", name="my tag")
solid.render(flat, 600, 400, tilt=50, color="darkorange", background="white").save("my_tag.png")
```

- `lay_flat` turns the tag onto the side that prints best.
- `check` reads the tag as a printer would.
- `save` writes `my_tag.3mf`. A 3MF file is what 3D printing programs open. It says that its sizes are millimetres, so your tag arrives at its real size.
- `render` makes a finished picture, with light and a shadow, and saves it as `my_tag.png`.

Saving also prints two lines that begin `my_tag.3mf, not checked:`. They say what nobody has checked yet.

Open **Output**. When a sketch saves a file, Play adds a line that begins "Saved", with a **Download** link beside it. Download both files. For this draft, nobody checked that these two files show up there. If they do not, **Save picture** in Play still gives you a picture of your tag, and your sketch can make the file again on another day.

**Compare · 10 minutes.** Stand the tag on its edge and check it: change the line `print(solid.check(flat))` to `print(solid.check(tag.rotate(x=90)))`. Read the problem line. It says that some faces lean out over empty space. A printer cannot lay plastic on air, so it would need supports: extra plastic that holds a part up and is broken off afterwards. Then change the line back. Was your prediction right?

**Choose · your ending.** Both endings are real ones.

- **Print it, with an adult.** A 3D printer has parts that are hot enough to burn, and parts that move. As a beginner, do not run one yourself. Your sketch makes the file. Let a person who runs a printer print it: at school, at a makerspace or at a print shop. Read [Making things on the Safety page](https://funground-hq.github.io/safety/#making-things) with your adult first. Hand over `my_tag.3mf` and say its size, so they can see that it arrives right. Tell them what FunGround's page on printing suggests, in words they will know: PLA plastic, layers of 0.2 millimetres, 2 or 3 walls, 15% infill, and supports off. Ask to see the preview before it prints. Let the adult take the tag off the printer when it has cooled. A first print often goes wrong. Write down what happened, change one number, and try again.
- **Keep it.** Your picture, your file and your sketch "my tag" are a finished result. The file stays ready for the day you can reach a printer.

**Extend · 15 minutes.** Make a tag for someone else by changing only the word and the numbers. Then show your tag to someone and tell them three things: what it is for, which numbers set its size, and one thing you changed because of the check.

## Where each line goes

This is one whole sketch in the right order, with example choices. Yours has your own.

```python
import funground as f
from funground import solid

WIDTH = 50    # mm: how wide the plate is
DEPTH = 22    # mm: how deep it is, from front to back
THICK = 3     # mm: how thick it is
HOLE = 5      # mm: how far across the hole is
WORD = "Asha"
LETTERS = 8      # mm: how tall a capital letter is

plate = (solid.box(WIDTH, DEPTH, THICK) + solid.cylinder(THICK, DEPTH).translate(0, DEPTH / 2, 0)
         + solid.cylinder(THICK, DEPTH).translate(WIDTH, DEPTH / 2, 0))
hole = solid.cylinder(THICK + 2, HOLE).translate(6, DEPTH / 2, -1)
tag = plate - hole

word = solid.text_shape(WORD, LETTERS, style="bold")
tag = tag.stamp(word, 1.5, "raised", at=(4, 0))

flat = tag.lay_flat()
print(solid.check(flat))
flat.save("my_tag.3mf", color="darkorange", name="my tag")
solid.render(flat, 600, 400, tilt=50, color="darkorange", background="white").save("my_tag.png")

# ---- the ruler and the window: leave these lines as they are ----
ruler = solid.box(10, 3, 1).row(5, x=20).translate(0, -8, 0)
size = tag.size

def setup():
    f.size(600, 450)

def draw():
    f.background("white")
    solid.draw([tag, ruler], 300, 215, 440, turn=f.mouse_x, tilt=30 + f.mouse_y / 8,
               color=["darkorange", "black"])
    f.fill("black")
    f.text_size(18)
    f.text(f"{size[0]:.0f} mm wide, {size[1]:.0f} mm deep, {size[2]:.1f} mm thick", 20, 425)

f.run()
```

---

**You made:** a tag of your own design, as a file and a picture, and perhaps as a print.

**You can now:** plan an object from measurements, build it, put a word on it, read a print check, and save a file for a printer. You can say how your code makes your tag.

**Next:** [3 weeks · a box with a lid, made to fit something of yours](three-weeks/week-1.md). You design a tray for one thing you own and a lid that fits the tray, over nine sittings. It is a draft, like this page.

**More to try:** these pages are also on the test site only. Where a page asks you to install something, use its "Open in Play" link: the install does not work yet. To design a cup and test it, see [the ladder: one cup, three rungs](https://funground-hq-test.github.io/new/solids/ladder/). To make parts that fit together, see [a phone stand in parts that fit](https://funground-hq-test.github.io/new/solids/shape_to_print/3_days/).
