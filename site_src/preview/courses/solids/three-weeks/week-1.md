---
robots: noindex
search:
  exclude: true
title: "Solids · 3 weeks · a box with a lid, made to fit something of yours"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../../index.md).

# Solids · 3 weeks · a box with a lid, made to fit something of yours

## Week 1 · A tray that fits your thing

**In three weeks you will make:** a small box in two parts, designed by you for one thing that you own: a tray that your thing lies in, and a lid that fits the tray. You finish with a file made for a 3D printer, pictures, and a paper model at true size. Nobody has printed from these pages yet, so printing is a last step with an adult, not a promise.

**The brief.** Make a home for something of yours. It must:

1. fit a real thing that you choose and measure;
2. have a lid that fits the tray, with a gap that you set on purpose and can explain;
3. show, in numbers, that the thing, the tray and the lid do not clash;
4. carry something of yours on its lid: a word, a sign or a knob;
5. be finished: a file, pictures, and a page of your numbers.

**What is fixed:** a tray and a flat lid that rests on a shelf inside the rim. **What is yours:** the thing, the room round it, the walls, the corners, how the lid is lifted, and what is on top. The only example is the stand-in: a grey block in an orange box. It is dull on purpose, and only shows where lines go.

**This week you will make:** an open tray that fits your thing, as a file, a picture and a paper tray.

**You need:** a computer with a browser; a ruler marked in millimetres; paper, a pencil, scissors and tape; your thing. Do [Maker · 3 days](../maker-3-days.md) first. No install, no account, no 3D printer. For learners of 12 and over; younger with an adult.

**Keeping your work:** as in Maker, Play keeps your sketch in this one browser. Three weeks is long for one browser to hold your only copy: end every sitting with **File**, **Download .py**. **File**, **Open file** brings it back. Type in one Play tab only.

**Time:** nine sittings, three in each week, of about 60 minutes. Nobody has timed them: allow up to 90. In every step, say your guess before you type: Play runs your sketch again a moment after you stop typing.

> Solids are on the test site only. The links that open a sketch go to Play there; they are new and have not been opened in a browser. The quick picture in Play can show small ragged edges where parts meet. What is said about Play's File menu, Output and saved files was read in Play's code, not tried. Nothing in this project has been printed.

Every sitting goes round the same loop: **look, predict, make, compare, choose, extend.**

---

## Sitting 1 · Choose, measure and plan · 60 minutes

### Step 1 · Choose your thing · 10 minutes

**You will make:** a choice: the thing your box is for.

**Open it:** no computer yet. Find three boxes with lids at home: a tiffin, a compass box, a matchbox, a box that sweets came in.

**Guess first:** for each one, what stops the lid from sliding off?

**Change it:** open and shut each lid to see if you were right. Then look for your thing. It should be small, hard and yours: earphones in their case, an eraser and a sharpener, a pen drive, dice, marbles, coins, hair clips, a carrom striker. A few small things lying side by side count as one. Keep it under 90 millimetres wide, 60 deep and 35 tall, so that the box stays a small print. Not tiny either: the lid needs room for a word or a knob.

**Look and choose:** find two things you could make a box for. Which box would you use every week? Choose that thing.

**What you just did:** you chose a purpose. A design starts with what it is for.

### Step 2 · Measure it · 10 minutes

**You will make:** a table of three sizes.

**Open it:** paper, your thing and a ruler.

**Guess first:** guess how wide, how deep and how tall your thing is, in millimetres. Write the three guesses in a table.

**Change it:**

1. Lay your thing down as it will lie in the box. Wide is left to right, deep is front to back, tall is up from the table.
2. Measure each size at its biggest place. For a round or lumpy thing, stand a book against each side and measure between the books.
3. Write each measurement beside its guess.

**Look and choose:** which guess was furthest out? If a size falls between two marks on the ruler, take the bigger one.

**What you just did:** you measured the smallest block that your thing fits inside. A box only has to fit that block.

### Step 3 · A stand-in for your thing · 15 minutes

**You will make:** your thing as a grey block on the screen, at its real size.

**Open it:** [the stand-in, in Play](https://funground-hq-test.github.io/play/#code=jZPLjtowFIb3PMVRZpOomZTbjCokdpVKN11V6gIhZJITYo1jU18aAuq799gODIJWqhWF5M_x5_9c4O1BaQu1k3utnKyAGahHtVbtjcZjkFGCV6PREzzTAunaHWoDvXJQNkoZDPro--rrty_bH7CE-Rj8eoK2XUCjOuh4hT5eg2243AM3Q_Rnip7eR1eIB-CWonKIhrSSFqyCHSvfhp0r2jm532mZEHHng9tO6TesQDkbmbbBNvq-RJICB6atiXJ0uozJFzt1TIcEcxi8Xx5W2ZXRNcxGEC-t0wiGbA1AU6JEAq7TgM4hqXi716xPss0V8NOhsVxJaobSgVSq9uAs6kez2gmfGaNG-deOy0p1CxDIfqFXqDGCSzS-tfTaA9NDq4459Dmc8tCYPBQ8j8WjfL3N9XhDF2VNU2DS7Oo9_n6gHN7LMhnnMKUrK7Tq0nkOx-V0nBVWM2kEs5j60-AZXunEjLIuNW-NkkmWj-B-3WAJGcgROyPGPTYy-wFrkO014v9wA_rKPf2De2NZq56JnXAYWlVhDQatO6TZIhxVF4afMH0dk9_5yziLIZVm3XuEH934r0qTruGWUOFLNBZi17HpNPUlcBlrvclh5rFTX4v5lG40VnJZF61yBrfe68yLXNir2MNHeHkoQqmE0st1-ZczssFjzYVIk50gq8lFs3i025De5NOtltZJzbWxnuKnL5AWcPYTtSgm9e9hts5-uKIQx-zs5ywKYeLSts0SSjDkN6fa1YV2Ms1GfwA), or copy this code. Press **Run**.

```python
import funground as f
from funground import solid

# ---- numbers you choose ----
THING_W = 40     # mm: how wide your thing is
THING_D = 20     # mm: how deep it is, from front to back
THING_H = 10     # mm: how tall it is

# ---- numbers worked out from them ----

# ---- the parts ----
thing = solid.box(THING_W, THING_D, THING_H)

# ---- what the picture shows ----
scene = [(thing, "dimgray")]

# ---- questions for the computer ----

# ---- the rulers and the window: leave these lines as they are ----
x, y, z, wide, deep, tall = scene[0][0].bounds()
scene = scene + [(solid.box(10, 2, 2).row(4, x=20).translate(x, y - 6, z), "crimson"),
                 (solid.box(2, 10, 2).row(3, y=20).translate(x - 6, y, z), "seagreen"),
                 (solid.box(2, 2, 10).row(3, z=20).translate(x - 6, y - 6, z), "royalblue")]

def setup():
    f.size(600, 450)

def draw():
    f.background("white")
    solid.draw([s for s, c in scene], 300, 210, 420, turn=f.mouse_x - 30, tilt=f.mouse_y / 5,
               color=[c for s, c in scene])
    f.fill("black")
    f.text_size(18)
    f.text(f"first in the scene: {wide:.1f} wide, {deep:.1f} deep, {tall:.1f} tall (mm)", 20, 424)

f.run()
```

Then choose **File**, **Keep as my sketch**, and **Rename** it "my box": your one sketch for three weeks. The lines that start `# ----` split it into parts. Each step says which part a new line goes in: put it at the end of that part.

**Guess first:** the stand-in is 40 wide, 20 deep and 10 tall. If you make `THING_W` bigger, along which ruler will it grow?

**Change it:** put your three measurements in place of `40`, `20` and `10`, one at a time. Read the line under the picture after each one.

**Look and choose:** hold your thing beside the screen and turn the picture to match. Move the mouse up to look from the side, down to look from above. On each ruler, a stripe and a gap are each 10 millimetres. If a side looks wrong, measure again.

![A grey block beside three striped rulers, its size written below](images/stand-in-thing.png)

**What you just did:** you made a stand-in: a plain model of a real thing. It will never be printed. Your box will be tested against it.

### Step 4 · Room for your thing · 10 minutes

**You will make:** the three sizes of the space inside your box.

**Open it:** "my box". Add one line to "numbers you choose", three to "numbers worked out from them", and one to "questions for the computer":

```py
ROOM = 1         # mm: spare room for your thing

IN_W = THING_W + ROOM
IN_D = THING_D + ROOM
IN_H = THING_H + ROOM

print("inside:", IN_W, IN_D, IN_H)
```

**Guess first:** `IN_W = THING_W + ROOM` makes a new number from two that you chose. Which three numbers will the `print` line write?

**Change it:**

1. Run, and open **Output**. The words in quote marks are written as they are; then come the numbers.
2. Change `ROOM` to `3`. Run.

**Look and choose:** the room is shared: half on each side of your thing. A hard thing can do with 1. A soft or lumpy one may want 2 or 3. Choose your `ROOM`.

**What you just did:** you made numbers that are worked out from other numbers. Change a measurement, and the inside follows.

### Step 5 · The plan, at true size · 15 minutes

**You will make:** a drawing of the inside of your box that your real thing can lie on.

**Open it:** paper, a ruler, and your three "inside" numbers.

**Guess first:** will you be able to see a room of 1 millimetre on paper?

**Change it:**

1. Draw a rectangle `IN_W` wide and `IN_D` deep, as exactly as you can.
2. Lay your thing in the middle of it. Look at the room on each side.
3. Beside it draw the view from the side: a rectangle `IN_W` wide and `IN_H` tall. Stand your thing against it.
4. Draw a cross through the middle of the first rectangle. Every part of your box will be lined up on this middle.

**Look and choose:** is the room right? If not, change `ROOM` in the sketch, read the new numbers and draw again.

**What you just did:** you checked your numbers against the real thing before making anything. Now choose **File**, **Download .py**.

**Sitting 1 is done when** "my box" holds your own sizes, and your thing fits your plan on paper.

## Sitting 2 · Walls and a floor · 60 minutes

### Step 6 · The outside · 10 minutes

**You will make:** a block as big as the outside of your tray.

**Open it:** "my box". Add two lines to "numbers you choose", three to "numbers worked out from them" and one to "the parts". Then change the `scene` line.

```py
WALL = 3         # mm: how thick the walls are
FLOOR = 2        # mm: how thick the floor is

OUT_W = IN_W + 2 * WALL
OUT_D = IN_D + 2 * WALL
OUT_H = IN_H + FLOOR

block = solid.box(OUT_W, OUT_D, OUT_H)

scene = [(block, "darkorange"), (thing, "dimgray")]
```

**Guess first:** `*` means "times". The stand-in's inside is 41 wide and `WALL` is 3. How wide is its outside? Why is `WALL` counted twice, and `FLOOR` once?

**Change it:**

1. Work out your own three outside sizes on paper. The stand-in's: 41 + 2 × 3 = 47 wide, 27 deep, and 11 + 2 = 13 tall.
2. Run, and read the line under the picture: the block is first in the scene now, so it is the one measured.
3. Change `WALL` to `6`. Say the new width before you run. Put your `WALL` back.

**Look and choose:** turn the picture. Your thing has gone: it is inside the block.

**What you just did:** you worked the outside out from the inside: a wall on each side, and a floor below.

### Step 7 · Cut the space · 10 minutes

**You will make:** a space cut into the block, in the wrong place.

**Open it:** add two lines to "the parts", and change the `scene` line:

```py
space = solid.box(IN_W, IN_D, OUT_H).translate(0, 0, FLOOR)
tray = block - space

scene = [(tray, "darkorange"), (thing, "dimgray")]
```

**Guess first:** a box starts with one corner on the origin ([Tinkerer](../tinkerer-3-hours.md), step 4). The block and the space both start there. Which walls will be missing?

**Change it:** run, and look from above.

**Look and choose:** two walls are twice as thick as you asked, and two are missing. The thing sits in a corner, sunk into the floor. What has to move?

**What you just did:** you cut a space with `-`, as in Tinkerer step 12. The space is taller than it needs to be, so that it cuts cleanly through the top.

### Step 8 · One middle for every part · 10 minutes

**You will make:** a tray with a wall all the way round, and your thing in the middle of it.

**Open it:** in "the parts", change three lines so that they read:

```py
thing = solid.box(THING_W, THING_D, THING_H).centered().translate(0, 0, FLOOR)
block = solid.box(OUT_W, OUT_D, OUT_H).centered()
space = solid.box(IN_W, IN_D, OUT_H).centered().translate(0, 0, FLOOR)
```

**Guess first:** `.centered()` slides a part until its middle is over the origin. Its bottom stays where it is. What will the tray look like now?

**Change it:** change the `block` line and run. Then the `space` line. Then the `thing` line, which also lifts the thing onto the floor.

**Look and choose:** look from above. Is the wall the same on all four sides? Is there room round your thing? The middle is the cross on your plan.

**What you just did:** you lined parts up by their middles. No part needed a sum to say how far in it sits.

### Step 9 · Cut it open to look · 10 minutes

**You will make:** a picture of your tray cut in half.

**Open it:** add the first line to "the parts". Add the second under your `scene` line.

```py
knife = solid.box(200, 100, 100).translate(-100, -100, -1)

scene = [(tray - knife, "darkorange"), (thing - knife, "dimgray")]
```

**Guess first:** the knife is a big block over the front half of everything. What will you see where it cuts?

**Change it:**

1. Run. Move the mouse to the top of the picture to look from the side.
2. Change `FLOOR` to `6`. Run. Put it back.
3. Change `ROOM` to `6`. Run. Put it back.

**Look and choose:** find the floor, the two walls, your thing, and the room beside and above it. Then put a `#` in front of the new `scene` line. Python skips such a line, so the first `scene` line counts again. Take the `#` away whenever you want to look inside.

![The stand-in tray cut in half: floor, two walls, and the grey thing between them](images/cut-away-tray.png)

**What you just did:** you made a cut-away view. `tray - knife` is a new solid, made for the picture. The tray itself has not changed.

### Step 10 · Ask the computer: does it fit? · 10 minutes

**You will make:** a number that says whether your thing fits.

**Open it:** add to "questions for the computer":

```py
print("thing in tray:", round((thing & tray).volume, 2))
```

**Guess first:** `thing & tray` is the part that the two solids share: the plastic that wants to be where your thing is. `.volume` measures it in mm³. `round(..., 2)` keeps two digits after the point, because the computer's sums can be out by a hair. What should a thing that fits give?

**Change it:**

1. Run, and read Output.
2. Change `ROOM` to `-2`. Run. Is the number above 0?
3. Change `ROOM` to `0`. Run. Then put your own `ROOM` back.

**Look and choose:** with a room of 0 the answer is still 0.0, because the thing and the tray only touch. Would a real thing go in? Keep the room you chose on paper.

**What you just did:** you tested a fit before anything exists. 0 means that the two solids do not want the same place. It does not say that the room is enough: your paper plan says that.

### Step 11 · Thick or thin · 10 minutes

**You will make:** your own choice of wall and floor.

**Open it:** add the print check from Maker day 2 to "questions for the computer":

```py
print(solid.check(tray))
```

**Guess first:** with `WALL = 0.5`, which line of the check will start with `PROBLEM`?

**Change it:**

1. Run with your numbers. Read the first word of each line.
2. Change `WALL` to `0.5`. Run.
3. Try `1.2`, `2` and `4`. Look at the cut-away each time.

**Look and choose:** a thin wall is light, and it bends. A thick wall is strong and takes more plastic. Choose a `WALL` of 3 or more: next week the rim has to hold a lid. Choose your `FLOOR`. Write one line that says why.

**What you just did:** you let the print check judge a choice. It stays in your sketch and reads every change from now on.

**Sitting 2 is done when** "thing in tray" reads 0.0 and the check shows no problem.

## Sitting 3 · Make it yours, and finish the tray · 60 minutes

### Step 12 · A way to get your thing out · 20 minutes

**You will make:** one cut of your own, so that fingers can reach your thing.

**Open it:** "my box". Here are two ways to start. Add one of them at the end of "the parts".

```py
# a notch in the front wall, for a fingertip
notch = solid.cylinder(WALL + 2, 14).rotate(x=90).translate(0, -IN_D / 2 + 1, OUT_H)
tray = tray - notch

# a hole in the floor, to push the thing up from below
poke = solid.cylinder(FLOOR + 2, 10).translate(0, 0, -1)
tray = tray - poke
```

**Guess first:** the notch is a rod 14 across, laid on its side: turned first, then moved, as in Tinkerer step 10. Its middle is level with the top of the wall. Will it cut a round hole, or half of one?

**Change it:**

1. Run. Change `14`, or the `10` of the hole.
2. Slide the cut: the first number of `translate` moves it along x.
3. Or invent a cut from shapes you know: two notches, a slot for a cable, a row of small holes.

**Look and choose:** after each change read "thing in tray" and the check. Keep one cut.

**What you just did:** you added a detail for the person who uses the box.

### Step 13 · A paper tray · 15 minutes

**You will make:** the inside of your tray in paper, at true size, with your thing in it.

**Open it:** paper, a ruler, scissors, tape, and your "inside" numbers. Use scissors. If you would rather use a craft knife, first read [Making things on the Safety page](https://funground-hq.github.io/safety/#making-things) with an adult: it says who may cut.

**Guess first:** will your thing drop in, or will it need a push?

**Change it:**

1. Draw the floor: `IN_W` by `IN_D`.
2. On each of its four sides draw a flap `IN_H` tall.
3. Cut round the outside. Fold the four flaps up, and tape the corners.
4. Put your thing in.

![A floor with a flap on each side, like a plus sign](images/paper-tray.png)

**Look and choose:** too tight, too loose, or right? If it is not right, change `ROOM` and make the paper tray again. Paper is cheap; a print is not.

**What you just did:** you tested a fit with a quick model at true size, before spending any plastic.

### Step 14 · A file and a picture · 15 minutes

**You will make:** `my_tray.3mf` and `my_tray.png`.

**Open it:** add to "questions for the computer", as on Maker day 3:

```py
tray.save("my_tray.3mf", color="darkorange", name="tray")
solid.render([tray, thing], 600, 400, tilt=50, color=["darkorange", "dimgray"], background="white").save("my_tray.png")
```

**Guess first:** the picture is made with `tilt=50`. Will it look into the tray, or at its side?

**Change it:**

1. Run, and open Output. For each saved file Play adds a line that begins "Saved", with a **Download** link. Download both. For this draft, nobody checked that these two files show up there. If they do not, **Save picture** still gives you a picture.
2. Change `tilt` and the first colour. Run.
3. When you have your files, put a `#` in front of both lines. They make Play slow while you type.

**Look and choose:** keep the picture that shows your notch or your hole best.

![An orange tray with the grey thing in it](images/stand-in-tray.png)

**What you just did:** you saved one part as a file that says its sizes are millimetres, and a finished picture of it.

### Step 15 · Show it · 10 minutes

**You will make:** the end of week 1.

**Open it:** your thing, your paper tray and your picture.

**Guess first:** which will a person understand fastest: the picture, the paper tray or the code?

**Change it:** show all three to someone. Tell them what the box is for, which three numbers you measured, and one number you chose and why.

**Look and choose:** ask what they would change. Write it down. You decide.

**What you just did:** you explained a design to someone who had not seen it.

Then choose **File**, **Duplicate**, and **Rename** the copy "my box week 1". Open "my box" again, and choose **File**, **Download .py**.

---

**You made:** an open tray that fits your thing: a file, a picture and a paper tray.

**You can now:** build a stand-in for a real thing, work sizes out from other sizes, line parts up by their middles, cut a model open to look, and ask the computer whether two solids clash.

**Next:** [week 2](week-2.md). You make a lid, and you make it fit.
