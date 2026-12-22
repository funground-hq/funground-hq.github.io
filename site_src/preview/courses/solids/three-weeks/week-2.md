---
robots: noindex
search:
  exclude: true
title: "Solids · 3 weeks · a box with a lid, made to fit something of yours"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../../index.md).

# Solids · 3 weeks · a box with a lid, made to fit something of yours

## Week 2 · A lid that fits

**This week you will make:** a lid for your tray, a gap that you chose on purpose, and corners of your own. You finish with pictures of your box open and cut in half, and a table of your numbers.

**You need:** "my box" from [week 1](week-1.md), your thing, a ruler and ten sheets of printer paper. If your sketch is lost or broken, open [the stand-in tray, in Play](https://funground-hq-test.github.io/play/#code=jVVha-NGEP2uXzEoUKRGUW3ZOYrBHwqm9UF6huPKfTAhyNLKXiztururc5xw_70zs5Iju5dSYSR7NPP2zdu3Y9kctHFQtWprdKtKyC1UQWV0M4hJn2R1LcsguIE7vEC1zUYYCyfdQrHT2gqOB1-WHz_98fQV5jAdAV030DQz2OkjHGUpKN-A20m1BWm77AVmZ9fZpRAHkA6zEvCEjFYOnIZNXuy7yiVWjq8rXV7XvjL4vFr9SSnQXz7LHnIjwGhC1WbAKfj628MDFkyuChh2J4s93gUccQELCBH8_rBafSb2_5Ve1RoXQTbX2h212YsSdOt8h5jceBU_fmIJezFvgRqh6OIcXQyiy3N02UdXf31hCEa6RYI_A_XG8YWPL67jSx8nDG7sTJi6QMmc9ez89s29I9KNfo46oknPrf-yjNNCKCeMKKM4dSZXts6diEYJ4IcXiYNNrVGpIRyTT4C5-scFUID7V4iLCmoz4aZ-kP_ewhg-IYpf_w4YNdgrWV1iZyMsGXe3IdgdB_t7fJbruMud10wWrkWnWTREp51FWgS_jmj1BMIyN3uNkFsRxglErC2FZbPFhDB-RNTLIqTKJN8pHr5-A-m5_d0K66RWlp1PJAvdHFpUyvM7GKlcFEpl8bTOQtb0rCyZI-5TukOsgDhRJk-LqCPxE4fj9Juu2wa5ZHFf6IUtdqLYczv44oaTU5t_E1HYnJ7416SpELTQtTbzYaMJqLwR89BxZ6QOAxqhSmGitZeVSTwm8IH2Zko3J2s3vx_1iOtLyLNUWEPzxY--eXjcSYfaXlE7qG0YX5wO09Z0onMclzwhpCr1cQa1wDqK4HispRKWBiz-PNH08II_J4B8XxIejwmPvcSPsLnf9_XoET_oRCRkyfydGfzzFk3xZtUx9peR2KnRx2iawPM8u7AsrYYG-YAromHCwsjGaoXmCeD6GsBmZP0z7AQxrmE95qmDtSLfGiH-Dy5Dn3Ff3sEdUDb6lNebuhXs6lJUYIVrD1E846Wq1MoXEfl9vx_FPqU0-fEt422Do36D-Y0nxrlrfz7wv6cgi7PWaI0JwWakxTQjT7VGzau00a0VT8R10hutD57gF7j_lwidBYsfrBF3HCtZ11G4qZFq2MeceHZP3N7412EsqsJKGuv4MKL7GGkGr-SoWTquvnfeeiVz-YC32Sv5zAfYcVHTxHgYMu5vitpVqWlVFAf_AA) and put your own numbers in.

**Time:** three sittings of 60, 60 and 70 minutes. Choose **File**, **Download .py** at the end of each one.

> As in week 1: test site only, links not opened in a browser, nothing printed.

---

## Sitting 4 · A lid, and a shelf for it · 60 minutes

### Step 16 · How lids stay on · 10 minutes

**You will make:** two small drawings of lids.

**Open it:** the boxes from step 1, and paper.

**Guess first:** a lid can be one flat plate. What does the box need, so that the plate cannot slide off?

**Change it:** draw two real lids from the side, cut in half like your cut-away. In each drawing, mark the part that stops the lid from sliding.

**Look and choose:** your lid will be a flat plate that drops onto a shelf inside the rim, as a manhole cover rests in its ring. Which drawing is closest to that?

**What you just did:** you looked at how one part holds another before designing your own.

### Step 17 · A plate that floats · 10 minutes

**You will make:** a lid above your tray.

**Open it:** "my box". Add two lines to "numbers you choose" and two to "the parts". Change the `scene` line that has no `#`.

```py
TOP = 2          # mm: how thick the lid is
LIFT = 15        # mm: how far the lid floats in the picture

lid = solid.box(OUT_W, OUT_D, TOP).centered()
lid_shut = lid.translate(0, 0, OUT_H)

scene = [(tray, "darkorange"), (lid_shut.translate(0, 0, LIFT), "gold"), (thing, "dimgray")]
```

**Guess first:** where will the lid be when `LIFT` is `0`?

**Change it:** run. Change `LIFT` to `0`, then to `30`, then back to `15`.

**Look and choose:** look from the side with `LIFT = 0`. The plate lies on the rim. Would it stay there in a bag?

![A gold plate floating above the orange tray](images/plate-above-tray.png)

**What you just did:** you made a second part. `lid` lies flat on the bed, as it would be printed. `lid_shut` is the same lid moved to its place on the tray. `LIFT` moves it only in the picture.

### Step 18 · A shelf inside the rim · 15 minutes

**You will make:** a step cut into the top of the walls, for the lid to rest on.

**Open it:** add one line to "numbers you choose" and two to "numbers worked out from them". In "the parts", change the line `tray = block - space` into the last two lines here.

```py
LEDGE = 1.5      # mm: how wide the shelf is

SHELF_W = IN_W + 2 * LEDGE
SHELF_D = IN_D + 2 * LEDGE

shelf = solid.box(SHELF_W, SHELF_D, TOP + 1).centered().translate(0, 0, OUT_H - TOP)
tray = block - space - shelf
```

**Guess first:** the shelf is a second space. It is wider than the first by `LEDGE` on each side, and it starts `TOP` below the rim. What will the rim look like from above?

**Change it:**

1. Run, and look from above.
2. Change `LEDGE` to `2.5`. Run, and read the check. Put `1.5` back.

**Look and choose:** the rim that is left beside the shelf is `WALL - LEDGE` thick: for the stand-in, 3 − 1.5 = 1.5. Choose a `LEDGE` that leaves at least 1.2 millimetres of rim. FunGround's page for designers says that thinner walls print weak.

**What you just did:** you cut a pocket inside a pocket (Tinkerer step 13). Both are cut from above, so no plastic hangs over empty space.

### Step 19 · The lid on its shelf · 10 minutes

**You will make:** a lid that sits in the rim.

**Open it:** change the two `lid` lines, and the `scene` line that has a `#`:

```py
lid = solid.box(SHELF_W, SHELF_D, TOP).centered()
lid_shut = lid.translate(0, 0, OUT_H - TOP)

# scene = [(tray - knife, "darkorange"), (lid_shut.translate(0, 0, LIFT) - knife, "gold"), (thing - knife, "dimgray")]
```

**Guess first:** with `LIFT = 0`, will the top of the lid be above the rim, below it, or level with it?

**Change it:**

1. Set `LIFT` to `0`. Run.
2. Take the `#` away from the cut-away `scene` line. Run, and look from the side.

**Look and choose:** look at the place where the lid meets your thing. Is there room?

![The box cut in half: the gold lid lies on a step in the walls, right on top of the grey thing](images/lid-on-shelf.png)

**What you just did:** you placed a part with a sum. `OUT_H - TOP` is the height of the shelf.

### Step 20 · The lid and your thing · 15 minutes

**You will make:** room for your thing under the lid.

**Open it:** add to "questions for the computer":

```py
print("lid in thing:", round((lid_shut & thing).volume, 2))
```

**Guess first:** what will "lid in thing" say: 0, or more?

**Change it:**

1. Run. The stand-in says 800.0: the lid sinks 1 millimetre into a thing that is 40 by 20. If your `ROOM` is 2 or more, you may read 0.0: your lid touches the thing or clears it.
2. Either way, change one line in "numbers worked out from them" so that it reads:

    ```py
    OUT_H = IN_H + FLOOR + TOP
    ```

3. Run. Read both "in" numbers.

**Look and choose:** in the cut-away, the room above your thing is `ROOM` again. Which number on the line under the picture grew, and by how much? Then put the `#` back in front of the cut-away line.

**What you just did:** you found that a new part can force an old part to change. The walls grew by the thickness of the lid, and one changed line was enough.

**Sitting 4 is done when** the lid lies on its shelf, level with the rim, and both "in" numbers read 0.0.

## Sitting 5 · The fit · 60 minutes

### Step 21 · A gap on purpose · 10 minutes

**You will make:** a lid a little smaller than its shelf.

**Open it:** add to "questions for the computer":

```py
print("lid in tray:", round((lid_shut & tray).volume, 2))
```

**Guess first:** the lid is exactly as big as the shelf. What will "lid in tray" say?

**Change it:**

1. Run. On the computer, a lid as big as its shelf fits. A printer lays plastic a little wide (Tinkerer step 15), so a real one would be too tight.
2. Add a line to "numbers you choose", and change the `lid` line:

    ```py
    GAP = 0.2        # mm: room round the lid, on each side

    lid = solid.box(SHELF_W - 2 * GAP, SHELF_D - 2 * GAP, TOP).centered()
    ```

3. Run.

**Look and choose:** why `2 * GAP`? Can you see the gap in the picture?

**What you just did:** you left a gap on purpose, so that two real parts go together.

### Step 22 · Predict a clash · 20 minutes

**You will make:** a prediction on paper, and the computer's measurement beside it.

**Open it:** paper, and a calculator if you like. Add this line to "questions for the computer", to read your shelf's sizes:

```py
print("shelf:", SHELF_W, SHELF_D)
```

**Guess first:** with `GAP = -0.2` the lid is bigger than its shelf, by 0.2 on every side. How much plastic would clash? Here is the stand-in's sum. Do yours.

- The shelf is 44 by 24: 44 × 24 = 1056 mm².
- The lid is 0.2 bigger on each side, so 0.4 bigger each way: 44.4 × 24.4 = 1083.36 mm².
- The lid is bigger by 1083.36 − 1056 = 27.36 mm². It is `TOP` thick, here 2: 27.36 × 2 = 54.72 mm³.

**Change it:**

1. Write your prediction down.
2. If you cut a notch in step 12, put a `#` in front of its two lines for now. A notch removes rim that the lid would hit: with one, the stand-in says 49.2.
3. Change `GAP` to `-0.2`. Run, and read "lid in tray".
4. Put `0.2` back, and take the two `#` away.

**Look and choose:** are the two numbers the same? The stand-in's are: 54.72. If yours differ, check your sum first.

**What you just did:** you predicted a measurement and then measured it. The method comes from FunGround's page on [a phone stand in parts that fit](https://funground-hq-test.github.io/new/solids/shape_to_print/3_days/).

### Step 23 · How small is 0.2? · 10 minutes

**You will make:** a feel for the size of your gap.

**Open it:** ten sheets of printer paper, and a ruler.

**Guess first:** how thick is one sheet?

**Change it:**

1. Measure the stack of ten, and divide by 10. In many packs, ten sheets make about 1 millimetre. Then a gap of 0.2 is about two sheets.
2. Change `GAP` to `2`. Run, and look from above. Now you can see it.
3. Put `0.2` back.

**Look and choose:** 0.2 is the gap that FunGround's phone stand page calls typical. Its page for designers gives 0.2 to 0.4 for parts that fit together. Nobody has printed this lid with either. Keep 0.2, unless the person who will print for you gives you another number.

**What you just did:** you met a gap too small to see on the screen that still decides whether a lid goes in.

### Step 24 · A way to lift the lid · 20 minutes

**You will make:** your own way to get the lid off.

**Open it:** look at the box with `LIFT = 0`. The lid is level with the rim, so there is nothing to hold. Here are two ways to start. A third is to wait: in week 3 you can add a knob.

```py
# a notch in the front of the rim: put it under the line that makes tray
notch = solid.cylinder(WALL + 2, 14).rotate(x=90).translate(0, -IN_D / 2 + 1, OUT_H)
tray = tray - notch

# a hole in the lid for a fingertip: put it above the line that makes lid_shut
lid = lid - solid.cylinder(TOP + 2, 12).translate(0, 0, -1)
```

**Guess first:** the notch reaches 7 millimetres down from the rim. Is that below the lid?

**Change it:** try one way. A notch from step 12 is still there: is it deep enough? Change one number at a time.

**Look and choose:** read the three "in" numbers and the check after each change. Keep one way. Python reads from the top, so a line that changes `lid` only counts if it comes before the line that makes `lid_shut`.

**What you just did:** you designed for fingers again.

**Sitting 5 is done when** you can say what your gap is, why it is there, and how the lid comes off.

## Sitting 6 · One recipe for every part · 70 minutes

### Step 25 · A recipe that gives back a slab · 15 minutes

**You will make:** a command of your own, called `slab`.

**Open it:** put these two lines above the line `# ---- the parts ----`, with an empty line before and after. The second line starts with four spaces.

```py
def slab(width, depth, height):
    return solid.box(width, depth, height).centered()
```

**Guess first:** Python now knows a recipe called `slab`, and no line uses it yet. Will the picture change?

**Change it:**

1. Run. Nothing changes.
2. Use the recipe. Change the `block` line to:

    ```py
    block = slab(OUT_W, OUT_D, OUT_H)
    ```

3. Run. The three values fill `width`, `depth` and `height`, in that order. Nothing should change: that is the test.
4. Take out the word `return`. Run, and read the error. `NoneType` is Python's word for "nothing came back". Put `return` back.

**Look and choose:** four of your parts are flat-sided slabs: the block, the space, the shelf and the lid. Which lines could use the recipe?

**What you just did:** you wrote a function. `def` teaches Python a new command, as `def setup():` does at the bottom of your sketch. The names in its brackets are blanks, filled in at each use. `return` hands the finished solid back. [Lesson 12, Your own function](https://funground-hq.github.io/lessons/code/12_your_own_function/) shows a recipe that draws; yours gives something back.

### Step 26 · Four parts, one recipe · 10 minutes

**You will make:** the same box, with every slab made by `slab`.

**Open it:** change three more lines in "the parts":

```py
space = slab(IN_W, IN_D, OUT_H).translate(0, 0, FLOOR)
shelf = slab(SHELF_W, SHELF_D, TOP + 1).translate(0, 0, OUT_H - TOP)
lid = slab(SHELF_W - 2 * GAP, SHELF_D - 2 * GAP, TOP)
```

**Guess first:** will any of the three "in" numbers change?

**Change it:** change one line, and run. Then the next.

**Look and choose:** to give all four parts a new shape, how many lines would you have to change now?

**What you just did:** you used one recipe four times.

### Step 27 · Cut the corners · 15 minutes

**You will make:** a new shape inside the recipe.

**Open it:** squared paper first. Draw a rectangle 20 wide and 10 deep. Cut 3 off each corner. Start at (3, 0), go to the right first, and write down the eight corners as you go round. Then change your recipe to this:

```py
def slab(width, depth, height):
    c = 3
    outline = [(c, 0), (width - c, 0), (width, c), (width, depth - c),
               (width - c, depth), (c, depth), (0, depth - c), (0, c)]
    return solid.extrude(outline, height).centered()
```

**Guess first:** put 20 for `width`, 10 for `depth` and 3 for `c`. Do the eight points match yours? Which parts of the box will change?

**Change it:** run. Look from above. Read "thing in tray". For 20, 10 and 3 the points are (3, 0), (17, 0), (20, 3), (20, 7), (17, 10), (3, 10), (0, 7) and (0, 3).

**Look and choose:** the stand-in now says 80.0. Why does the thing clash, when the room did not change? Look at the corners of the space.

**What you just did:** you gave the recipe an outline: a closed path of points, where the last point joins the first. `extrude` lifts it, as on Maker day 1. One change reached four parts. One of them, you did not want.

### Step 28 · A blank for the corner · 15 minutes

**You will make:** a recipe that lets each part choose its own corners.

**Open it:** add a line to "numbers you choose". Change the first two lines of the recipe. Then give each of the four calls a fourth value.

```py
CORNER = 3       # mm: how much is cut off each corner

def slab(width, depth, height, corner):
    c = corner

block = slab(OUT_W, OUT_D, OUT_H, CORNER)
space = slab(IN_W, IN_D, OUT_H, 0).translate(0, 0, FLOOR)
shelf = slab(SHELF_W, SHELF_D, TOP + 1, CORNER).translate(0, 0, OUT_H - TOP)
lid = slab(SHELF_W - 2 * GAP, SHELF_D - 2 * GAP, TOP, CORNER)
```

**Guess first:** the space gets `0`: square corners. What will "thing in tray" say now?

**Change it:**

1. Make the changes, and run. If a call has no fourth value, the error says `missing`.
2. Give the lid `0` in place of `CORNER`. Run. The stand-in says "lid in tray: 27.04". Why? Put `CORNER` back.
3. Try a `CORNER` of `0`, `1` and `5`.

**Look and choose:** choose your corner. Keep it no bigger than `WALL`: a bigger cut makes the wall thin at the corners, and in tests the check did not always see that.

**What you just did:** you added a blank to your function. One recipe now makes a tray with cut corners, a space with square ones, and a lid that matches its shelf.

### Step 29 · The end of week 2 · 15 minutes

**You will make:** two pictures, and a short table.

**Open it:** add to "questions for the computer":

```py
solid.render([tray, lid_shut.translate(0, 0, LIFT), thing], 600, 400, tilt=35, color=["darkorange", "gold", "dimgray"], background="white").save("my_box_open.png")
solid.render([tray - knife, lid_shut - knife, thing - knife], 600, 400, turn=-20, tilt=20, color=["darkorange", "gold", "dimgray"], background="white").save("my_box_cut.png")
```

**Guess first:** which picture will show your gap?

**Change it:**

1. Set `LIFT` to `15`. Run, and download both pictures from Output, as in step 14.
2. Put a `#` in front of both lines.
3. On paper, write a table: your thing's three sizes, the box's outside sizes, `ROOM`, `GAP`, and the three "in" numbers.

![The stand-in at the end of week 2: shut, open, and cut in half](images/stand-in-box-and-lid.png)

**Look and choose:** show the pictures to the person from step 15. Can they say how the lid stays on?

**What you just did:** you finished a box in two parts that fit, with numbers to show it.

Then **Duplicate**, **Rename** the copy "my box week 2", open "my box" again, and **Download .py**.

---

**You made:** a tray and a lid that fit each other and your thing, with pictures and a table of numbers.

**You can now:** make a second part and place it, leave a gap on purpose, predict a clash and measure it, and write a function that makes every slab of your box.

**Next:** [week 3](week-3.md). You put your own mark on the lid and make the box ready for a printer.
