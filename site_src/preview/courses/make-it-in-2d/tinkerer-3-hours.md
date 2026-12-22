---
robots: noindex
search:
  exclude: true
title: "Make it in 2D · Tinkerer · 3 hours"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../index.md).

# Make it in 2D · Tinkerer · 3 hours

**You will make:** two real things from sketches you changed. First a bookmark, printed and then measured with a ruler to check that it is its true size. Then a paper model of a small box, with a hole where you chose to put it.

**You need:**

- a computer with a browser. Nothing to install, no account.
- for steps 12, 16 and 17: a printer with A4 paper, a ruler marked in millimetres, scissors and sticky tape. If you have no printer, read "No printer?" under step 12.
- no knife. Nothing in this rung is cut with a knife or a laser.
- an adult beside you, if you are younger than 12 (the course is written for learners of 12 and over).

**Before this:** [Curious · 30 minutes](curious-30-minutes.md) helps, but you can start here.

## How this page works

This page is your route through pages that are already on the site. For each step it gives you the page to read, the sketch to open in Play, a guess to make first, a change to make, and something to look at afterwards. Read the step here, then open the links.

There are 17 steps of 5 to 15 minutes, in four parts. Stop after any part and come back another day.

Every step follows the same loop: **look, predict, make, compare, choose, extend.** The guess matters most. A wrong guess is where you learn something, so say your guess out loud before you look.

Play runs one of the site's own examples by itself when you open it, and runs any sketch again a moment after you stop typing. So guess **before** you open a link or type a change. Some links on this page hold the code itself; those wait for you to press **Run**. While a line is half typed, Play may show a message that something is wrong. Finish the line and it goes away.

---

## Part 1 · Just enough Python · 45 minutes

If you have never opened Play, do the [three changes in Play](https://funground-hq.github.io/play/?guide=first-five) first. They take 5 minutes.

### Step 1 · A sketch that draws again and again · 10 minutes

**You will make:** a dot that crosses the picture at the speed you choose.

**Read:** [The sketch: setup, draw and run](https://funground-hq.github.io/guide/02_the_sketch/), from the top down to the heading "Scripts". Look at the code and the picture. The table under them is for looking things up; you do not need it yet.

**Open it:** [the page's first sketch, in Play](https://funground-hq.github.io/play/#code=XZDBboMwDIbveQqLXcKGWLQhVCF1r1KliQMRIWGJs6l7-gUVKm0--GD__vzbdllDJDDZjzFkr0EmMIwxjQYSUl55PcAjniCsZIOXboCYfYLgFbKtY9pkf5D3nWigEyWRJYfnarlBmpHUVDVg1nTuRb3TdZTff-CFHvEz24h6p-MXxhuYKJdjyVWq-W6UV4vV3o4TXV3Gqt4FxjrHqzE4_Sj5cEkUw4z8qCgblUPeCXjZRjb-RRUowTOcis92wg0Mr_DWwLu4j1nzT_sBvRADO9yXD1Ao7yrnmbbY5zX7BQ). The page itself has no Play button, so this link holds its code.

**Guess first:** find `f.frame_count * 8`. The dot moves 8 steps each time `draw()` runs. If you change 8 to 2, will the dot cross faster or more slowly?

**Change it:**

1. Change 8 to 2. Run.
2. Change the 30 at the end of the `f.circle` line to 90. Run.

**Look:** the sketch stops by itself after a while. Find the line that does that.

**What you just did:** you met the two parts of a sketch. `setup()` runs once. `draw()` runs again and again, and draws the whole picture each time.

### Step 2 · A sketch that draws once · 10 minutes

**You will make:** a small picture, saved as a file.

**Read:** the same page, the part headed [Scripts: drawing without draw()](https://funground-hq.github.io/guide/02_the_sketch/#scripts-drawing-without-draw). Read only as far as its picture.

**Open it:** [the script, in Play](https://funground-hq.github.io/play/#code=bZDRagMhEEXf9yuG7YsLJUhSaEue8x3FuLOurJkRx42kX1_dFPKygoLM4Xiv_hY5ZZhWcolXGsEITF03HcT_ovrQ-h1OWg-ws97gZhYUyDOCNXQ3cgZiKJ5GLsARSeCBubquxi5PveqDd3OW5XENK_ZDHRL_SE68oGq3yYegesdh3IbWJxtQnVqO77o_9QsSNC4h0gYmtFlV4Hisxxb7a0PF3LGiFgkPkVw_7NRoBaoSwQuU5HNGgtRi1jqlOWYuavcLXo5nXfPf_gw2sFRhBk4QE4rARayJCJnrW-Rl7v4A)

**Guess first:** `f.circle(300, 90, 70)` is the sun. If you change 300 to 100, where will the sun be?

**Change it:** move the sun. Then change 70 to make it bigger or smaller.

**Look:** Play says it saved `scene.png`, with a **Download** link beside it. The line `f.save("scene.png")` made that file.

**What you just did:** you ran a **script**: a sketch with no `draw()`. Its lines run once, from the top to the bottom. The bookmark you print in part 3 is a script.

### Step 3 · Where each shape sits · 15 minutes

**You will make:** five shapes, moved to where you want them.

**Read:** [Shapes](https://funground-hq.github.io/guide/03_shapes/): for now, only the code at the top and its picture.

**Open it:** [the page's first sketch, in Play](https://funground-hq.github.io/play/#code=bdFdboMwDADgd05h0ZcgsQkoQ9UuM6XggNWQoGAG7PQLPy3r1EiJIsd8JDa1nXUMajC1s4OpQPaggiCoUEGPPHQi-gzAD_Xe0w-KIk9iyJMk2nMqJ8cj5SrL2-aIcGyIMYz2E0Vai7C_zVc9HFGHJYtFLPxM18XT8GecgG33plExTDHMMYxUcRNDg1Q3_ISzbSXbh12SKzWKc7ao6Qva2yUadrjLFckWGd0TWltdPUjUmroexcdhLne-HO4_8tVle3b2hiI08nt-yFvwa80X-T2qyeBanqxYa-SXc_70iBMoZ1sQU-r_l0a-WH6f-X32Uk7vYetgAjLgpKl9U-96keyt3L7tLBkW_inZeW24b9hgRBT8Ag)

**Guess first:** the rectangle is at `(40, 60)`. Change the circle's first two numbers to 40 and 60 as well. Will the circle sit exactly on top of the rectangle?

**Change it:**

1. Do it: `f.circle(40, 60, 100)`. Run.
2. Change the circle's 100 to 200. Which way did it grow?
3. Change the rectangle's 160 to 320. Which way did it grow?

**Look and choose:** put the circle where you think it looks best beside the rectangle. Say what you changed to get it there. Now read the table under the picture on the Shapes page, down to the heading "More shapes". Does it agree with what you found?

**What you just did:** you found that shapes sit by different points. A rectangle sits by its top-left corner. A circle sits by its middle. The line that starts with `for` draws the row of dots; you meet `for` again in step 9.

### Step 4 · Break it on purpose · 10 minutes

**You will make:** two errors, and then mend them.

**Read:** [When something goes wrong](https://funground-hq.github.io/guide/errors/): only the first part, "How to read one".

**Open it:** stay in the sketch from step 3.

**Guess first:** you will spell `f.circle` wrongly, as `f.circl`. What will Play say?

**Change it:**

1. Change `f.circle` to `f.circl`. Play shows the **last line** of Python's message in the bar at the top. Read it. Mend the word.
2. In the `f.rect` line, delete the `)` after the last number. Read the message. Mend the line.

**Look:** the first message even suggests the right word. Beside each message is a button, **Go to line**. Which line did each one name? **Details** shows the whole message.

**What you just did:** you read an error from its last line. An error is not a telling-off. It says what to change.

---

## Part 2 · Move the paper · 40 minutes

A hole in a box has to land in the right place. A pattern has to turn round a point. Both use one idea, and this part builds it. The five steps follow the first four steps of [Project 11: Moving the paper](https://funground-hq.github.io/guide/projects/11_moving_the_paper/). The page gives no times; the times here are estimates.

Each sketch draws two arrows and a white dot. The dot is the paper's (0, 0).

Two things before you start:

- On the page, each step begins with the word **Predict**. Stop there and guess. The picture under it shows the answer.
- In Play, each sketch begins with a long part that starts `def axes`. It draws the arrows. Leave it alone and scroll down: the lines you change are the last ones, after `f.size(600, 400)`.

### Step 5 · Where is (0, 0)? · 10 minutes

**Read:** [Step 1: where is (0, 0)?](https://funground-hq.github.io/guide/projects/11_moving_the_paper/#step-1-where-is-0-0)

**Open it:** [step 1 in Play](https://funground-hq.github.io/play/?example=paper-01_where_is_zero)

**Guess first:** the page's own question. The picture is 600 wide and 400 high. Two petals, one at (0, 0) and one at (300, 200). How much of each will you see?

**Change it:** move the first petal to (60, 60): change its first two numbers. Then draw a third petal: add the line `f.ellipse(600, 400, 24, 120)` under the second one.

**Look:** which way does a bigger second number move a petal: up or down?

**What you just did:** you found the start of every measurement. (0, 0) is the top-left corner, and the second number counts **down**.

### Step 6 · Slide the paper · 10 minutes

**Read:** [Step 2: translate slides the paper](https://funground-hq.github.io/guide/projects/11_moving_the_paper/#step-2-translate-slides-the-paper)

**Open it:** [step 2 in Play](https://funground-hq.github.io/play/?example=paper-02_translate_slides_the_paper)

**Guess first:** the petal is drawn at (0, 0) again, but after `translate(300, 200)`. Where will it be?

**Change it:**

1. Change `translate(300, 200)` to `translate(100, 300)`.
2. Add a second line under it: `f.translate(100, 0)`. Do the two moves add up?

**Look:** compare the faded arrows with the bright ones. The gap between the two white dots is the move you asked for.

**What you just did:** you moved the paper, not the shape. This is called **translate**. Everything drawn after it is measured from the new (0, 0).

### Step 7 · Turn the paper · 10 minutes

**Read:** [Step 3: rotate turns the paper around its (0, 0)](https://funground-hq.github.io/guide/projects/11_moving_the_paper/#step-3-rotate-turns-the-paper-around-its-0-0)

**Open it:** [step 3 in Play](https://funground-hq.github.io/play/?example=paper-03_rotate_turns_the_paper)

**Guess first:** `rotate(30)` turns the paper by 30 degrees. Which way: the way a clock's hands go, or the other way?

**Change it:**

1. Change 30 to 90. Then to -30.
2. Remove the `translate` line. Where did the petal go?

**Look:** the petal swings round the white dot, like the hand of a clock. Without the `translate` line, where is the dot?

**What you just did:** you turned the paper. This is called **rotate**. It always turns round the paper's (0, 0), so you slide to the place first and turn second.

### Step 8 · Turns add up · 5 minutes

**Read:** [Step 4: turns add up](https://funground-hq.github.io/guide/projects/11_moving_the_paper/#step-4-turns-add-up)

**Open it:** [step 4 in Play](https://funground-hq.github.io/play/?example=paper-04_turns_add_up)

**Guess first:** a petal, a turn of 30, a petal, a turn of 30, a petal, a turn of 30, a petal. How many petals? How far has the paper turned at the end?

**Change it:** change the three 30s to 15. How far has the paper turned now?

**Look:** the arrows are drawn last. They show where the paper is after all three turns.

**What you just did:** you found that turns add up. Each turn starts from where the last one ended. Nothing goes back by itself.

### Step 9 · Say it once: a loop · 5 minutes

**You will make:** a whole flower from three lines.

**Open it:** stay in the sketch from step 8.

**Guess first:** the seven lines from the first `f.ellipse` to the last say the same two things again and again: a petal, a turn. How many petals, 30 degrees apart, make a full circle?

**Change it:**

1. Delete those seven lines, and write these three in their place. Keep the four spaces at the start of the second and third lines.

```py
for i in range(4):
    f.ellipse(0, -60, 24, 120)
    f.rotate(30)
```

2. Run. You should see the same four petals as before.
3. Change `range(4)` to `range(12)`.

**Look:** was your guess right? Try another pair of numbers that makes a full flower, such as 8 petals and a turn of 45.

**What you just did:** you used a **loop**. `for i in range(4):` means "do the lines below, the ones that start with spaces, 4 times". 12 turns of 30 make 360 degrees, a full circle.

**The idea behind part 2:** you never move the shape. You move the paper. The project has four more steps and ten exercises for another day.

---

## Part 3 · True size · 40 minutes

On a screen, a size is only a number. On paper it is real: 40 millimetres is 40 millimetres on anyone's ruler. In this part a sketch leaves the screen for the first time.

### Step 10 · Millimetres · 10 minutes

**You will make:** a line that is exactly 100 mm long, in a file you can print.

**Read:** [Preparing a file for print](https://funground-hq.github.io/guide/13_saving_your_work/#preparing-a-file-for-print): only the second point in the list, the one that begins "Bleed". You need one thing from it: `f.mm(3)` gives 3 millimetres. The rest of that part is for the day you send a poster to a print shop.

**Open it:** [this sketch in Play](https://funground-hq.github.io/play/#code=jZBNbsMgEIX3PsWIbkCqLEOjVln2Dt1bJAaDwo8F47rq6Qs4qdxd2czMA733DdYvMSHoNcwprmECmUF3ne6z_VaUvJ8Ig_-eJ5CwyFmB4AN4D5udFMjiKc5vdTZ2NsX5Iq-3PYySzVhUhNU8TPFWEi-uXB-UsbigoaIqzgZFde89FQN7hta9_Hb8j8geTDpFD6IByWuKOQNG4EehOIc43gFqjrbOHUlQfeHYPoSfHjMlH8ZmqEhQKh-aoYth7smd4sDzyli3JBtwxy-vWVtRfpaVMa2q2ffLpPfVTdwo634A), or copy this sketch into Play:

```python
import funground as f

f.size("A4")                                         # a page 210 mm wide and 297 mm high
f.background("white")
f.stroke("black")
f.stroke_width(2)
f.line(f.mm(20), f.mm(30), f.mm(120), f.mm(30))      # from 20 mm across to 120 mm across
f.no_stroke()
f.fill("black")
f.text_size(14)
f.text("This line is 100 mm long.", f.mm(20), f.mm(36))
print(f.mm(100))
f.save("true_size.pdf")
f.show()
```

**Guess first:** two guesses.

1. `print(f.mm(100))` makes Play show a number. Will it be bigger or smaller than 100?
2. Hold your ruler against the screen. Will the line be 100 mm long there?

**Change it:** make the line 150 mm long. Which number do you change? Change the words under the line to match.

**Look:** Play says it saved `true_size.pdf`. A PDF is a file that remembers real sizes. Your screen does not: zoom in, and the line on the screen grows.

**What you just did:** you drew in millimetres. funground counts in **points**, and 72 points make one inch. `f.mm(100)` turns 100 millimetres into points, which is why it printed about 283.

### Step 11 · Your bookmark · 15 minutes

**You will make:** a bookmark with your word, a fan of petals, and a mark every 10 mm down one edge.

![A tall narrow outline with short marks down its left edge, a fan of seven pink petals near the top and the word Tara near the bottom](images/tinkerer-bookmark.png)

**Open it:** [this sketch in Play](https://funground-hq.github.io/play/#code=hVRRb9MwEH7PrzilLwlKQ1q6gSbxMIkKkMaEoIjHyU0uiVXHjmx3ofx6znaydusq_OQ4d_d9991n865X2kK9l41We1kBM1BH0f3ttzV8hHjDNIshrBkc1F6D5OVOsg4zUBqYPMCgdOV-geA7jH5__bT5QqmrAp7WDFo1wMArBNsibJXadUzvgJsMuISui-7W95992uKqeJ4llGyA25PY7-vN7d1Pin3_EqFzdHq0TJho8-vHPcW8O6FxGlVhoxGpV606UBJDGljlGUr8Y6Oozg3_i0l8u4pT-tiychdESuKh5Rb9qdVMGsEsJnXedcmySDOYdim8umZgxKRFz3rUsCyoMWClVsaQptV4UKlBOhpSPdRciMThGavVjkhtBdHxDDSWNikyKEZgP4GJRRD2JZOZx8aqQT-4gYpDubfAnNqESJM9OLWptwaTBVUOdTJYFOnNpa4oxYALpuKSWhg3NII8z-EGGPip4yPqA8W5WbrEOhdcYjLRP0zUV-nTSTqqMDbvuvaCnKhgaWQPfl4-5_qS-M8YC7QWNUm-VdT9tdOcXCCmckzwRiZxiZKi4gym3YSXuGtyqjq8heVz5WEOzgjRuVPOElbnhpmcwhrG5U0wjLc3kBGHYN4WNToXKOtKz73v30Ay3pI5LFIP8mr_dq8lOF9DzbWxGZjg_5pJ0obo-i9Dt50urW1hYAfzpH2rbM-lV5_8wo9-CdCXfHJErwKYHRQ4BxjYoqCulCyJAZVEVrah39EnKATvzdEq8w-TdlfTZnEy-Bk5LlzrhR-tM3cGveLScnpU9n0Q0HGolB0xRh2djP930KQhOaiqqKB_M9iju57jG5f3Ve39YujpSdLoHw), or copy this sketch into Play:

```python
import funground as f

NAME = "Tara"       # your nickname, or any word you like
WIDTH = 40          # how wide the bookmark is, in mm
LENGTH = 150        # how long it is, in mm
PETALS = 7          # how many petals
TURN = 30           # how many degrees from one petal to the next

f.size("A4")
f.background("white")
f.translate(f.mm(20), f.mm(20))                      # slide the paper 20 mm across and 20 mm down

f.no_fill()
f.stroke("black")
f.rect(0, 0, f.mm(WIDTH), f.mm(LENGTH))              # the edge you will cut along

for y in range(10, LENGTH, 10):                      # y is 10, then 20, then 30 ... : a mark every 10 mm
    f.line(0, f.mm(y), f.mm(4), f.mm(y))

f.no_stroke()
f.fill("black")
f.text_size(f.mm(6))                                 # letters about 6 mm tall
f.text_align("center", "center")
f.text(NAME, f.mm(WIDTH / 2), f.mm(LENGTH - 20))

f.translate(f.mm(WIDTH / 2), f.mm(40))               # slide again: the petals grow from here
f.rotate(-TURN * (PETALS - 1) / 2)                   # turn back first, so the fan leans the same both ways
f.fill("hotpink")
for i in range(PETALS):                              # do the two lines below once for each petal
    f.ellipse(0, f.mm(-8), f.mm(5), f.mm(16))        # a petal 16 mm long, pointing up from the dot
    f.rotate(TURN)                                   # turns add up

f.save("bookmark.pdf")
f.show()
```

You know every move in it: slide, turn, loop, millimetres. One thing is new. A word in capital letters, such as `WIDTH`, is a name for a value. Wherever the sketch says `WIDTH` lower down, it uses the number you gave at the top. The five lines at the top are yours to change.

**Guess first:** 7 petals, 30 degrees apart, make half a circle. What will 7 petals at 10 degrees apart look like?

**Change it:** one at a time, with a Run after each.

1. `NAME`: a nickname or any word. No full name.
2. `TURN` and `PETALS`: find a fan you like.
3. `WIDTH` and `LENGTH`: measure a book you are reading. What size suits it? Use whole numbers. To fit on the page, keep `WIDTH` under 170 and `LENGTH` under 250.

**Look and choose:** do the word and the fan stay inside the edge? If not, change a number until they do. Make two versions you like. Keep one, and say why.

**What you just did:** you designed a thing in real sizes. The numbers at the top are its measurements.

### Step 12 · Print it and measure it · 15 minutes

**You will make:** the bookmark, in your hand.

**Read:** [Print it on paper first](https://funground-hq.github.io/guide/projects/12_print_a_box/#print-it-on-paper-first), points 1 and 2. They are written for a box, and they are true for anything you print.

**Guess first:** your printer may offer "Fit to page". If you choose it, will your 40 mm bookmark come out 40 mm wide?

**Make it:**

1. Run your sketch. Press **Download** beside `bookmark.pdf`.
2. Open the file and print it. In the print window choose **Actual size** or **100 %**. Do not choose "Fit to page".
3. Lay your ruler across the bookmark. Is it as wide as your `WIDTH`? Lay the ruler along the edge. Do the marks meet the centimetres?
4. If it is too small, the printer shrank it. Look for the 100 % setting and print again.
5. Cut along the outline with scissors.

**Look:** you now have a small ruler that you made. Measure something with it.

**What you just did:** you took a sketch off the screen at its true size, and you checked it. Makers check a paper print before they cut anything that costs money.

**No printer?** A screen cannot show true size, so this check needs paper. Keep the PDF. Ask at school, at a library or at a print shop to print one page at "actual size", and do the check there. You can go on with part 4 today and print later.

---

## Part 4 · A box on paper · 55 minutes

Now the box library. A **library** is code that someone else wrote for you to use. You say how big a box is and how thick its sheet is. The library works out six faces with fingers that fit. The five steps follow [Project 12: Print and cut a box](https://funground-hq.github.io/guide/projects/12_print_a_box/). That page is marked "under testing". In this rung you only print on paper, so nothing can go wrong that costs more than a sheet of paper.

### Step 13 · Six faces with letters · 10 minutes

**Read:** [The faces have letters](https://funground-hq.github.io/guide/projects/12_print_a_box/#the-faces-have-letters)

**Open it:** [My first box, in Play](https://funground-hq.github.io/play/?example=box-first_box). If you did Curious, this is the same box without sliders. Its sizes are numbers in the code.

**Guess first:** look at the table of letters on the page before you open the sketch. Which face is the same size as A, the front? Which is the same size as E, the bottom?

**Change it:** find `box.size(100, 80, 60)`. The numbers are width, depth and height. Change 60 to 20. Which faces changed?

**Look:** Play prints a parts list: each face, its size, and which faces it joins.

**What you just did:** you read a box as six flat faces, each seen from outside. Opposite faces are the same size.

### Step 14 · Say what the box is · 10 minutes

**Read:** [setup(): say what the box is](https://funground-hq.github.io/guide/projects/12_print_a_box/#setup-say-what-the-box-is): the first code block and the three points on size, thickness and kerf. **Kerf** is the thin line a laser burns away. You will not need it for paper.

**Guess first:** the sheet in this sketch is A3, twice the size of the A4 paper in a home printer. Will the six faces fit on A4, half the sheet?

**Change it:**

1. Put the size back to `box.size(100, 80, 60)`. Add this line under `box.material(...)`, with four spaces before it:

```py
    box.sheet("A4")
```

2. Read the message. It names two things you can do.
3. Do the second: change the size to `box.size(80, 60, 40)`.

**Look:** the six faces now fit on an A4 sheet, with room to spare.

**What you just did:** you made the design fit the paper you can print on. The library told you what was wrong and how to mend it.

### Step 15 · Cut and engrave · 15 minutes

**You will make:** a front with your word on it and a hole where you choose.

**Read:** [draw(): mark the faces](https://funground-hq.github.io/guide/projects/12_print_a_box/#draw-mark-the-faces), down to the table of three modes.

**Guess first:** you will add a hole 8 mm wide to the front. On the sheet, will it be red or blue?

**Change it:**

1. Change `NAME` to your word.
2. In `face_A()`, add two lines under `face = box.face("A")`:

```py
    face.cut()
    face.circle(40, 9, 8)
```

3. Look at the sheet. Then change 8 to 12.
4. Decide what the hole is for: a string to hang the box by, a pencil, a place to look in? Move it and size it for that. If the library stops you, read why.

**Look and choose:** make two versions with the hole in different places. Keep one. Say why that place is better for what the hole is for.

![Six box faces on a sheet; the front has the word Tara and a small round hole above it](images/tinkerer-box-a4.png)

**What you just did:** you used two **modes**. After `face.cut()`, a shape is cut out and shows red. After `face.engrave()`, it is drawn on the surface and shows blue. Places on a face are in millimetres from its top-left corner, as in step 5.

### Step 16 · Print the sheet and check it · 10 minutes

**Read:** [What you get](https://funground-hq.github.io/guide/projects/12_print_a_box/#what-you-get): the table of files.

**Guess first:** face A should be 80 mm wide. If your print is right, how wide is face C?

**Make it:**

1. Run. Play lists four files. Press **Download** beside `first_box.pdf`. The sheet's colour and the brown letter A are only on the screen. They are not in the file.
2. Print it at **Actual size** or **100 %**, as in step 12. The page is wider than it is tall.
3. Measure face A with your ruler. Is it 80 mm wide and 40 mm high? Is your hole the size you asked for?

**Look:** check your guess for face C against the parts list in Play.

**What you just did:** you checked a design on paper before anything is cut from card or wood.

### Step 17 · A paper model · 10 minutes

**Read:** [Print it on paper first](https://funground-hq.github.io/guide/projects/12_print_a_box/#print-it-on-paper-first), point 4.

**Guess first:** when the box is folded up, will your hole be the right way up?

**Make it:**

1. Cut out the six faces with scissors. Cutting every finger takes a long time in paper. For a model you can cut along the outside of each face, straight across the tips of the fingers.
2. The small blue words say where each side goes. The side marked "to C" meets face C. Download `first_box_assembly.pdf` and look at it on the screen: it shows the faces laid out round the front.
3. Tape the faces together into a box.

**Look:** is the hole on the face you meant, and the right way up? Is the box the size you pictured when you typed 80, 60 and 40?

**What you just did:** you built your design. A paper model shows mistakes that a screen hides.

---

## The times

Part 1 is 45 minutes, part 2 is 40, part 3 is 40 and part 4 is 55. That is 180 minutes. The times in part 1 come from the path page. The others are estimates.

## You made

A bookmark at its true size, and a paper model of a box with your own word and your own hole.

## You can now

- place and turn a mark by moving the paper,
- draw in millimetres and print at true size, and check it with a ruler,
- say what a box is in three numbers, and mark its faces,
- explain one choice you made: why your hole is where it is.

## Next

[Maker · 3 days](maker-3-days.md): a box of your own design for one thing you own, cut from card.
