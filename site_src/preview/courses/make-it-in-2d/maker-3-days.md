---
robots: noindex
search:
  exclude: true
title: "Make it in 2D · Maker · 3 days: a box for one thing you own"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../index.md).

# Make it in 2D · Maker · 3 days: a box for one thing you own

**You will make:** a small box that you design for one thing of yours. You measure the thing. You choose how the box opens, what is cut into it and what is drawn on it. Then you cut it from card and build it.

**Three sittings** of 75, 75 and 90 minutes, one on each day.

## Read this first

- **The box library is new.** The site marks its page "under testing". FunGround had one box cut by a laser from it. It was too tight, and none of the sides went in, because one number was wrong for that machine: the kerf, the thin line a laser burns away. A test piece was added after that. FunGround's own notes say that no box has been cut on a laser since.
- **Nobody has made this card box from this page yet.** Nothing was printed or cut while this page was written.
- So this project is built for things going wrong. You check on paper before you touch card. You test one joint before you cut six faces. You will probably print three times. That is how makers work.

## You need

| For | You need |
|---|---|
| All three days | A computer with a browser. No install, no account |
| Days 1 and 2 | A printer with A4 paper, a ruler marked in millimetres, a pencil, scissors, sticky tape |
| Day 3 | Card (day 2 helps you choose it), a glue stick, white glue or tape |
| Day 3, if you cut with a knife | A craft knife, a cutting mat, a metal ruler, and **an adult** (see day 3, step 1) |

No printer, no knife, or no adult free to watch the cutting? There is a way for each. Read "Other ways to make it" near the end before you start.

This project is written for learners of 12 and over. If you are younger, do the whole project with an adult. At any age, read [Making things](https://funground-hq.github.io/safety/#making-things) on the Safety page with an adult before you start. It says who may use a craft knife.

**Before this:** [Tinkerer · 3 hours](tinkerer-3-hours.md), at least parts 3 and 4.

Each day follows the same loop: **look, predict, make, compare, choose, extend.**

---

## Day 1 · Decide, measure, and build it in paper · 75 minutes

### Step 1 · Choose your thing · 10 minutes

Pick one small thing that you own and would like to keep together or keep safe. Some ideas: dice, a pack of cards, erasers, earphones, coins, hair clips, memory cards, game pieces, the pencils that are too short to sharpen.

Printer paper sets a limit, because all the faces must fit on one A4 sheet. As a guide: a thing up to about 75 mm each way fits in a box with a lid. A flat thing up to about 110 mm by 80 mm, and 30 mm tall, fits in an open tray. A long thin thing, such as a pencil, can fit too. You find out in step 3: Play tells you if the faces do not fit.

Write one line on paper: "My box is for ..."

### Step 2 · Measure it · 10 minutes

Measure your thing in millimetres: from left to right (the **width**), from front to back (the **depth**), and from bottom to top (the **height**). Add 3 to 5 mm to each number, so that the thing goes in and comes out again.

Draw the box in pencil, roughly, and write the three numbers on it.

**Guess first:** your card will be about 2 mm thick. How much wider will the outside of the box be than the room inside?

### Step 3 · Put your numbers in · 15 minutes

**Open it:** [the starting sketch in Play](https://funground-hq.github.io/play/#code=lVRNj9owEL3nV4zCJZEiivZTQuLAFrpwqaoWtUdkyIRYOHZkO83SX98ZJwS6l6U-JPZ4_GbmzbNlVRvroWj0wZpG5yAcFFFhTXVlk53TzrxF0Wa1_voKM4hzuccYwhhBWwoPvkT2AUkQxk5pTbPW2BwOBh0YHTwIW_vo13qxWRHM0wSGMQr71lBsqZ3MMYOQiMKCwA1YeSh9RntQVdFi-S0APNwAEEIywk7sj2eA1XL9utoQwv3kQ4Cd8Z5-hOBNfQb4PP--oON3ANcZlKblwvdHOJnGwl5Q-dKdz_yY_1zSmS9CObyc2ZdCH5DhN7ZBIhM1n4ZW6I7VQioikPZrK4m8KMqxAIe-qZN0GjFIMXbyDybPj08ZPN4_psFIzejMge0MAmcZdJVnfYkzjplel3Bln4bwvrSIwEgOhMX3JA2xKuHRSqGSmMveGfrEWceGRudmzFgGR7TFbJJ2sQQctSxIN43VDrQhZ30A0YpTBs6ESOzPmppcaioRfRLPH-IUbhpdX2tRo6WIpamwY5KWXhzRDcjKGIdJ_EJpx0bfAD-CF84tsGTqKaEHCFAyJyNdCif9IP1WKOX6dmmzJU_qX9_N3Ip2aCbrNbnqIYmqX8oCWEOd37AvflPS1WlLiw9zHl0UlQHfWpYc9zZAIgnzAh5ISjiERX4CkjS9jWhLRSvpzlLtC5rC_4wRzM_Udm9GoEbskS4Qp8RTEkGcDhtjpBeLubgyeXzzW6HkQZMqkVvOve1n7_26O5Telp1CTxgOnulik4yU-hcsCS9l1hlamfsSPsFdvy6R3zI2cP-LsW10kkZ_AQ), or copy this sketch into Play:

```python
import funground as f
from funground import box

THING = "dice"      # what the box is for: this word goes on the front
WIDTH = 60          # the room inside, from left to right, in mm
DEPTH = 40          # the room inside, from front to back, in mm
HEIGHT = 30         # the room inside, from bottom to top, in mm
CARD = 2            # how thick your card is, in mm
SAVE = False        # change to True when you want the files to print


def setup():
    f.size(756, 535)
    box.size(WIDTH, DEPTH, HEIGHT, inside=True)          # inside=True: the three sizes are the room inside
    box.material("cardboard", thickness=CARD, kerf=0)    # a knife burns nothing away, so the kerf is 0
    box.sheet("A4")                                      # the paper a home printer takes
    box.loose("B", "on")                                 # B is the top: a loose lid that sits on the walls
    f.no_loop()


def draw():
    front()
    box.show()
    if SAVE:
        box.save("my_box")                               # the files, at true size
    else:
        print(box.report())                              # the parts list


def front():                                             # A is the front
    face = box.face("A")
    face.engrave()
    face.text_align("center", "center")
    face.text_size(7)                                    # letters 7 mm tall
    face.text(THING, face.width / 2, face.height / 2)


f.run()
```

**Change it:** put your own word in `THING` and your three numbers in `WIDTH`, `DEPTH` and `HEIGHT`. Run.

**Look:** the first line of the parts list gives the outside size. Was your guess in step 2 right? Does your word fit on the front? If it runs off the edge, use a shorter word, or make the 7 in `face.text_size(7)` smaller.

If Play says the faces "do not fit on a 297 x 210 mm sheet", the box is too big for printer paper. Try these, one at a time:

1. Turn the thing round. Swap your numbers so that the biggest one is `WIDTH`.
2. Make it a tray (step 4). A tray has one face fewer.
3. Choose a smaller thing.

A very small box, under about 20 mm each way, will run, but its fingers are tiny and hard to cut. Choose flat edges for it on day 2.

### Step 4 · Choose how it opens · 10 minutes

Try all three. Change only the line that starts `box.loose`.

| How it opens | The line |
|---|---|
| A loose lid that sits on the walls | `box.loose("B", "on")` (the start) |
| An open tray, with no top | `box.leave_out("B")` |
| Closed on all six sides, for a money box with a slot | delete the line |

A tray comes out one card thickness deeper inside than you asked. That does no harm.

**Look and choose:** think about how you will take your thing out. Keep one, and say why.

### Step 5 · Print it at true size and check it · 15 minutes

1. Change `SAVE = False` to `SAVE = True`. Run. Press **Download** beside `my_box.pdf`.
2. Print it at **Actual size** or **100 %**, not "Fit to page".
3. Measure one face with your ruler. Does it match the parts list?
4. Lay your thing on face E, the bottom. It must sit inside the fingers, with a little room all round.

### Step 6 · Build it in paper · 15 minutes

Cut the faces out with scissors. Cut straight across the tips of the fingers: a model does not need them. Tape the faces into a box. Hold your thing against it.

**End of day 1.** Write down what to change. Is it too tight? Too loose? Too deep to get your fingers in? You have a paper model and a list.

**Keep your sketch.** In Play, open **File** and press **Keep as my sketch**. Play keeps it in this browser, on this computer only. Press **Download .py** as well, so that you have a copy in a file. Do this at the end of day 2 too.

---

## Day 2 · Make it yours · 75 minutes

### Step 1 · Mend the size · 10 minutes

Open Play and choose your sketch from Play's list of sketches: it is under **My sketches**. If it is not there, use **File**, then **Open file**, and pick the file you downloaded. Change your numbers from yesterday's list. Run.

### Step 2 · Choose your card and measure it · 10 minutes

| Card | About how thick | Cut it with |
|---|---|---|
| Card from a cereal box | 0.5 mm | scissors |
| Mount board or grey board, from an art shop | 1.5 to 2 mm | a craft knife |
| Corrugated card, from a delivery box (it has a wavy layer inside) | 3 mm or more | a craft knife; its edges crush easily |

These are usual sizes. Measure yours: stack ten pieces, measure the stack, and divide by ten. Put the answer in `CARD`.

**Guess first:** when `CARD` goes from 2 to 0.5, what happens to the fingers? Try it.

### Step 3 · Choose your joints · 10 minutes

The sides can meet in two ways.

- **Fingers** (the start). They hold the box square while the glue dries. They are slow to cut: every finger is three short cuts, and a box the size of the example has about 130 cuts. They need card about 1.5 mm thick or more, and a knife.
- **Flat edges.** Every face is a plain rectangle with four cuts, quick to make, even with scissors. Only glue and tape hold it. Add this line above `f.no_loop()`, with four spaces before it:

```py
    box.join("EA EC ED EF AC AD FC FD", "butt")
```

`"EA"` means the side where the bottom, E, meets the front, A. `"butt"` is the library's word for a flat joint. The line makes eight sides flat. If your box is closed on all six sides, add a second line for the top: `box.join("BA BC BD BF", "butt")`.

With flat edges, some faces are drawn one card thickness smaller than the parts list says. That is right: they sit between their neighbours.

**Look and choose:** try it both ways. Which suits your card, your tools and your time? Keep one, and say why.

### Step 4 · One cut that does a job · 15 minutes

Choose a cut that helps someone use the box. Here are three; you may invent another.

**A notch for a finger**, to lift the lid or reach into a tray. A notch is a bite out of an edge. In `front()`, add under `face = box.face("A")`:

```py
    face.cut()
    face.circle(face.width / 2, 0, 16)
```

The circle is half off the top edge, so it cuts a notch. The 16 is how wide it is: make it smaller for a small box.

**A window or a slot in the lid**, for a box with a top. (For a tray, write `"F"` in place of `"B"`: the window goes in the back wall.) This needs a new **function**: a group of lines with a name, which starts with `def`, as `front()` does. Add the function below above `f.run()`. Then add the line `lid()` under `front()` inside `draw()`, with four spaces before it:

```py
def lid():                                               # B is the top
    face = box.face("B")
    face.cut()
    face.rect(12, 12, face.width - 24, face.height - 24)
```

For a coin slot, use `face.rect(face.width / 2 - 15, face.height / 2 - 2, 30, 4)` instead.

**Guess first:** a notch bites into the top edge of the front. On a box that is closed on all six sides, the top joins that edge. What will the library say? If your box is closed, try the notch and read the last line of the message. Then take the notch out and choose the slot.

**Look and choose:** change the numbers until the cut fits its job. Is the notch wide enough for your finger? Measure your finger.

Look at the sheet on the screen before you go on. Is the whole cut inside its face, with card left all round it? The library stops you if a cut reaches the fingers. It does not check a loose lid, so there you must look for yourself.

### Step 5 · One mark that is yours · 20 minutes

Blue marks are not cut. On card they are printed, and you can go over them in pen. Your word is already on the front. Now add a pattern. This one turns the paper, as in Moving the paper:

```py
def lid():                                               # B is the top
    face = box.face("B")
    face.engrave()
    face.translate(face.width / 2, face.height / 2)      # slide to the middle of the lid
    for i in range(8):
        face.ellipse(0, -9, 5, 14)                       # one petal
        face.rotate(45)                                  # 8 turns of 45 make a full circle
```

No `lid()` yet? Add this function above `f.run()`, and the line `lid()` under `front()` in `draw()`, with four spaces before it. A tray has no top: write `"F"` in place of `"B"`, and the pattern goes on the back.

Already have a `lid()` with a window or a slot? The pattern would land on the hole. Give it a face of its own: name this function `back()`, write `"F"` in place of `"B"`, and add the line `back()` under `lid()` in `draw()`.

**Change it:** the number of petals and the turn (they must multiply to 360), the petal's size, or the shape. Or draw something else: it is your box.

**Look and choose:** make two patterns. Does each one stay inside its face? Keep the one that suits what is inside.

![Six faces of a small box on a sheet: a front with a notch and the word dice, a lid with a ring of eight petals, and four more faces with fingers](images/maker-example.png)

*One box, as an example of the parts. Yours will be different.*

### Step 6 · Print again and check · 10 minutes

Print at 100 %. Check the size against your thing, and each cut against its job. Mend and print once more if you need to.

**End of day 2.** You have a checked print of your own design, and you know which card you will use.

---

## Day 3 · Cut it, build it, show it · 90 minutes

### Step 1 · Get ready with your adult · 10 minutes

Read [Making things](https://funground-hq.github.io/safety/#making-things) on the Safety page again, together. Who cuts depends on your age:

| Your age | The craft knife |
|---|---|
| Under 10 | You do not use one. An adult cuts, and you plan and fold |
| 10 to 13 | Only with an adult beside you, watching |
| 14 and over | You use it very carefully, with an adult nearby |

Whoever cuts uses a cutting mat and a metal ruler, cuts away from their body, keeps the hand that holds the card behind the blade, and puts the cover back on after each cut.

### Step 2 · Put the print on the card · 10 minutes

Most home printers cannot print on thick card. Print on paper. Rub a glue stick over the whole back of the paper and press it onto the card. Give it a few minutes to dry. The paper stays on.

### Step 3 · Test one joint first · 15 minutes

The person who cuts is the one that step 1 names for your age. Cut out two faces that meet: A and C. Push them together at a right angle.

- Do the fingers stick out, or fall short? Then `CARD` is not the real thickness. Measure again, change it and print again.
- Too tight to go in? Trim a little off the sides of the fingers.

With flat edges there are no fingers to test. Hold A and C together on the bottom, E, and see that the corners meet.

FunGround had one box cut by a laser, and it was too tight: none of the sides went in. A small test piece would have shown that first. Now you have cut one.

### Step 4 · Cut the rest · 25 minutes

Cut the long straight lines first, along the metal ruler. Use several light strokes, not one hard one. Then cut the short lines at the fingers. Leave round cuts to the end, and go slowly: a curve is the hardest cut to make with a knife.

The 25 minutes are a guess for flat edges. Fingers can take much longer. Nobody has timed it. Stop when your hand is tired, put the cover on the blade, and finish in another sitting.

### Step 5 · Build it · 15 minutes

1. Open `my_box_assembly.pdf` on the screen. It shows the faces laid out round the front.
2. Faces that carry small letters go with the letters inside. "To C" meets face C. Faces with your own marks go marks out.
3. Push the box together with no glue first. This is a **dry fit**.
4. Then glue: a thin line of white glue along each joint. Hold the box with tape or rubber bands until it is dry.
5. A loose lid only rests on the walls. A strip of tape along its back edge turns it into a lid on a hinge.

### Step 6 · Show it, and say how it works · 15 minutes

Put your thing in the box. Show it to someone, and tell them:

- the three numbers you measured, and how much room you added,
- why a finger is as long as the card is thick,
- one choice you made, and why,
- one thing you would change next time.

To share the sketch, use **Share** in Play. The link holds your code, so keep full names and other personal details out of it.

---

## Other ways to make it

**No printer.** Choose flat edges on day 2, so that every face is a rectangle. Add these lines at the end of `draw()`, with four spaces before the first:

```py
    for letter in box.faces():
        x, y, w, h = box.outline(letter).bounds()
        print(letter, round(w, 1), "x", round(h, 1), "mm")
```

They print the size to cut for each face. Draw the rectangles on your card with a ruler and a pencil, and draw your marks by hand. Or ask a school, a library or a print shop to print your PDF at actual size.

**No knife, or no adult free to watch the cutting.** Use thin card, flat edges and scissors. Scissors cannot cut a window: choose a notch, or none. The Safety page has no rule for scissors, so ask an adult at home before you cut alone.

**A laser cutter.** This is an extra, for after your card box works, and you do it with an adult. A beginner does not run the machine. You send the files to someone who does: a laser-cutting service, a makerspace, a school workshop. Tell them the material and its thickness. Use only plywood, MDF, card or acrylic. Never PVC or vinyl: burning them gives off a poisonous gas. In `box.material`, put their material, its measured thickness and their kerf. In `box.sheet`, put their sheet size. Read [Send it to a laser cutter](https://funground-hq.github.io/guide/projects/12_print_a_box/#send-it-to-a-laser-cutter), and have the [kerf test](https://funground-hq.github.io/play/?example=box-kerf_test) cut before the box. This is the part that is under testing. It may take two tries, and each try costs money.

## The times

Day 1 is 75 minutes, day 2 is 75 and day 3 is 90: 4 hours in all, in three sittings. All the times are estimates.

## You made

A box that fits one thing you own, designed, measured and cut by you.

## You can now

- turn a real thing into three numbers, and three numbers into a box,
- check a design on paper before you cut it,
- choose a joint and a material, and say why,
- say how your box works.

## Next

- [3 weeks · a case for a real device, with a hole for every plug](three-weeks/week-1.md): the next step on this path. You measure a device you own, and make a case that it works inside. It is a draft, like this page.
- [Talk to a board](https://funground-hq.github.io/learn/board/): the other half of Make it physical. A box is a good home for a board.
- [Creative coding](https://funground-hq.github.io/learn/creative/): patterns and letters for the next lid.
