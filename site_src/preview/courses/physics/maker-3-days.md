---
robots: noindex
search:
  exclude: true
title: "Physics · Maker · 3 days: your own pinball table"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../index.md).
>
> **For the reviewer:** Physics is on the test site only. This project is 2D. It is built from the calls in the pinball sketch, which the test site's Play is known to run. The pinball table and the empty table were opened and run in the test site's Play on 22 December 2026, on a computer, by an automated browser (see [the link check](https://github.com/funground-hq/funground-product/blob/main/ux/courses/play-link-check-2026-12-22.md)); both ran. The recipes ran together on a desktop build and were not run in Play. Four recipes use a call that no Play-tested sketch uses: the kicker wall, the lucky lane, the moving target, and a part drawn your own way. In that run, a ball that came to rest between the two flippers of the pinball table stayed there until a flipper was pressed: the gap is narrower than the ball. So a learner may not see a ball lost on that table (step 1). The names of Play's controls (Run, Share) and "click the picture to give it the keys" are read from the live site's Play page, not from the test site's.

# Physics · Maker · 3 days: your own pinball table

**You will make:** a pinball table that is yours: your subject, your shape, your things to hit, your rules. On the last day somebody else plays it.

**You need:**

- a computer with a keyboard and a browser
- paper and a pencil; squared paper is best
- three sittings of about 75 minutes, on three days
- on day 3, a person to play your table

**Before you start:** do [Tinkerer · 3 hours](tinkerer-3-hours.md). You will use the motor, the flipper, the bumper and the score from its steps 13 to 16.

**How to work:** look, predict, make, compare, choose, extend. Add one thing, guess, run, compare. Then choose.

**Keep your work.** At the end of each day, press **Share** in Play. It copies a link that holds all of your code. Paste the link somewhere safe, with the day beside it. Anyone who opens the link sees the code, so keep your own name and your school's name out of it.

## The brief

Make a pinball table about something you choose. A person who has never seen it should be able to say what it is about, and should want another go.

Your table must have:

1. a shape of your own, with a drain at the bottom where the ball can be lost
2. two flippers, worked by keys
3. at least three things to hit that score points
4. one special part, chosen or invented by you
5. a name, and colours that fit your subject
6. an end: three balls, then the game is over

Everything else is up to you. This page has no finished table to copy. You start from an empty box.

**Stuck for a subject?** A cricket ground. Space. A street in the monsoon. A kitchen. Under the sea. A festival. A game you like. An invented place is fine.

## Day 1 · The table and the ball · 75 minutes

### 1 · Play one, and look · 10 minutes

Open [a pinball table][08_pinball]. Play on the test site is known to run this sketch. Press Run, then click the picture once: the click gives it the keys. The arrow keys work the flippers, and the space bar sends a new ball. Play five balls.

**Look:** write down three things. What shape is the table? What happens to a ball that comes to rest between the flippers? What gives points?

This is somebody else's table. Close it. Yours will be different.

### 2 · Decide what yours is about · 10 minutes

On paper, write:

- its name
- what the ball is: a cricket ball, a comet, a raindrop
- what the ball hits
- what happens when a ball is lost

### 3 · Draw it on paper · 15 minutes

The picture is 420 wide and 620 high. On squared paper, draw a box 21 squares wide and 31 high, so that each square is 20.

Draw the outline of your table with straight lines and 6 to 12 corners.

- Stay between 20 and 400 across. Start at 20 down.
- Somewhere, the outline must go right down to 620, the bottom of the picture. That pocket is the **drain**: a ball that falls into it is taken away. Make it 100 to 140 wide.
- Let the sides slope down towards the drain, so that no ball can come to rest.

Write the two numbers beside every corner: across, then down.

The plainest table there could be has eight corners. It is here only to show what a drain is. Yours must not look like it: add corners, make the two sides different, move the drain.

```text
(20, 20) ---------------- (400, 20)
   |                          |
(20, 430)                 (400, 430)
      \                    /
    (140, 560)        (280, 560)     the top of the drain
        |     drain      |
    (140, 620) ------ (280, 620)     the bottom of the picture
```

### 4 · Type your outline · 15 minutes

**Open it:** [the empty table][m00_blank_table].

```python
import funground as f
from funground_physics import World

world = World(gravity=6)       # a table only slopes a little, so the pull is weak
score = 0
DRAIN_Y = 600                  # a ball lower than this has left the table

# The corners of the table, going round in order. This plain box is only a start: make it yours.
OUTLINE = [(20, 20), (400, 20), (400, 580), (20, 580)]


def setup():
    f.size(420, 620)
    world.ground(OUTLINE, loop=True, friction=0.2, bounce=0.3)
    launch()


def launch():
    ball = world.ball(210, 60, 20, bounce=0.4, friction=0.2, bullet=True)
    ball.fill = "silver"
    ball.push(f.random(-150, 150), 0)       # a small kick to one side, different every time


def draw():
    f.background("midnightblue")
    world.update()
    for body in world.bodies:
        if body.y > DRAIN_Y:
            body.remove()
    world.draw(joints=False)
    f.fill("white")
    f.text_size(18)
    f.text("score " + str(score), 30, 50)


def key_pressed():
    if f.key == " ":                        # the space bar sends a new ball
        launch()


f.run()
```

![A dark blue box with a small silver ball near the top and the word score](images/maker-blank-table.png)

Three things are new:

- `OUTLINE = [...]` is a **list**: many things under one name, inside square brackets. Here it is a list of corners. Each corner is two numbers in round brackets.
- `world.ground(OUTLINE, loop=True, ...)` makes a fixed wall through the corners. `loop=True` joins the last corner to the first and keeps the ball inside.
- `launch()` is a set of lines with a name of our own. It makes one ball and gives it a small kick. `setup()` uses it once, and the space bar uses it again.

In `draw()`, the `for` lines look at every body in the world. A body that is lower than `DRAIN_Y` is taken away.

Replace the four corners in `OUTLINE` with your own, in order, going round the table. Put a comma between corners.

**Guess first:** where will the ball go? Will it reach the drain?

**If the wall looks wrong:** two corners are in the wrong order, or a number is missing its comma.

### 5 · Tune the ball · 15 minutes

Change one thing at a time. Guess before each run.

| What | Where | Try |
|---|---|---|
| The slope of the table | `World(gravity=6)` | 2 to 12 |
| How bouncy the ball is | `bounce=0.4` in `launch()` | 0.2 to 0.8 |
| The size of the ball | the `20` in `world.ball(210, 60, 20, ...)` | 14 to 30 |
| Where it starts | the `210` and the `60` | a place inside your outline |

**Test:** send ten balls. Does every one reach the drain? If a ball stops somewhere, change that part of the outline.

**Look and choose:** a slow, floating ball, or a fast one? Choose the one that fits your subject, and write down why.

### 6 · Save day 1 · 10 minutes

Change the background colour to suit your subject. Press Share and keep the link as "day 1". Write one line: what you will do tomorrow.

**Today you made:** a table with your own shape, and a ball that falls through it to the drain.

## Day 2 · Flippers, things to hit, a score · 75 minutes

A **recipe** is a few lines for one part. Each one says where it goes. The numbers in a recipe are examples: use your own.

### 1 · Flippers · 20 minutes

You will write a set of lines of your own that makes one flipper, and use it twice. Add this above the `f.run()` line. It must start at the left edge, not inside another `def`.

```py
def make_flipper(x, y, length, side):       # side: 1 for a left flipper, -1 for a right one
    bat = world.box(x + side * length / 2, y, length, 12, friction=0.4)
    bat.fill = "crimson"
    if side == 1:
        return world.hinge(bat, None, x, y, limits=(-30, 25), motor_speed=600, strength=300)
    return world.hinge(bat, None, x, y, limits=(-25, 30), motor_speed=-600, strength=300)
```

The four names in the brackets are blanks. Each time you use `make_flipper`, you fill them with your own numbers. `return` hands the new hinge back, so that a name can hold it.

In `setup()`, add `global left, right` as the first line. Then, after the `world.ground` line:

```py
    left = make_flipper(142, 566, 60, 1)
    right = make_flipper(278, 566, 60, -1)
```

The first two numbers are where the flipper is pinned. Use the two corners at the top of your drain. Add 6 to each "down" number, and move each pin 2 towards the middle. The third number is the length: a little less than half the width of the drain.

In `draw()`, before `world.update()`:

```py
    if f.key_down("left"):
        left.motor_speed = -1200
    else:
        left.motor_speed = 600
    if f.key_down("right"):
        right.motor_speed = 1200
    else:
        right.motor_speed = -600
```

**Guess first:** with both flippers down, can the ball fall between them? Should it?

**Look and choose:** try a longer and a shorter flipper. Keep the length that makes the game hard, but not impossible.

### 2 · Things to hit · 15 minutes

Mark them on your paper plan first. Then, near the top, under `score = 0`:

```py
bumpers = []
```

`[]` is an empty list, with nothing in it yet. Above `f.run()`:

```py
def add_bumper(x, y, size):
    bumper = world.ball(x, y, size, fixed=True, bounce=1.4)
    bumper.fill = "deepskyblue"
    bumpers.append(bumper)
```

In `setup()`, one line for each bumper, in your own places:

```py
    add_bumper(130, 170, 50)
```

A kicker wall is a thin line that throws the ball back:

```py
    world.line(20, 330, 90, 400, bounce=0.9)
```

Start a kicker wall on the edge of the table, or leave a gap wider than the ball. If you do not, the ball gets stuck behind it.

**Guess first:** where on your table will the ball spend most of its time?

### 3 · A score · 15 minutes

Above `f.run()`:

```py
def touched(a, b):
    global score
    if a in bumpers or b in bumpers:
        score = score + 10
```

`a in bumpers` asks whether body `a` is in your list. At the end of `setup()`:

```py
    world.on_touch = touched
```

**Choose:** how many points is a bumper worth? Should a small bumper be worth more than a big one?

### 4 · Three balls · 10 minutes

Near the top, add `balls_left = 3`. In `draw()`, add `global balls_left` as the first line. Then change three places.

Where a ball is taken away, count it:

```py
        if body.y > DRAIN_Y:
            body.remove()
            balls_left = balls_left - 1
```

After the line that writes the score:

```py
    f.text("balls " + str(balls_left), 320, 50)
    if balls_left <= 0:
        f.text("GAME OVER", 150, 300)
```

`<=` means "less than, or equal to". In `key_pressed()`, change the `if` line, so that a ball is sent only while some are left:

```py
    if f.key == " " and balls_left > 0:
```

**Guess first:** press the space bar twice, quickly. How many balls are on the table? What happens to the count? Decide whether two balls at once is a mistake or a part of your game.

### 5 · Test, and save day 2 · 15 minutes

Play five games and write down the scores.

**Look and choose:** is it too easy, or too hard? Change one thing: the gap between the flippers, a bumper's place, or the slope. Play five more games and compare. Keep the better table, and save it as "day 2".

**Today you made:** a table you can play and lose.

## Day 3 · Make it yours, and show it · 75 minutes

### 1 · Your special part · 20 minutes

Choose one, or invent your own. When a recipe uses a new name outside `setup()`, such as `lane` or `target`, add that name to the `global` line in `setup()`.

**A spinner** turns by itself and bats the ball away (Tinkerer, step 13). In `setup()`:

```py
    bar = world.box(330, 300, 80, 10)
    world.hinge(bar, None, 330, 300, motor_speed=240, strength=20)
```

**A lucky lane** gives points when the ball passes through it. `sensor=True` makes a shape that notices what enters it and pushes nothing away. In `setup()`:

```py
    lane = world.box(210, 90, 120, 30, fixed=True, sensor=True)
    world.on_sense = sensed
```

Above `f.run()`:

```py
def sensed(sensor, visitor):
    global score
    if sensor == lane:
        score = score + 50
```

**A moving target** slides from side to side. `scripted=True` makes a body that moves only as your code says. In `setup()`:

```py
    target = world.box(210, 400, 50, 14, scripted=True)
    target.velocity = (80, 0)
```

In `draw()`, before `world.update()`:

```py
    if target.x > 300:
        target.velocity = (-80, 0)
    if target.x < 120:
        target.velocity = (80, 0)
```

In `touched()`:

```py
    if a == target or b == target:
        score = score + 25
```

**Guess first:** how will your special part change the game? Play five games with it and five without it. To play without it, put `#` in front of its lines. Compare the scores.

### 2 · The look · 15 minutes

- Give each part a colour. Change `"deepskyblue"` in `add_bumper` and `"crimson"` in `make_flipper`.
- Change the background.
- Write the name of your table: `f.text("COMET CUP", 150, 600)`, after the line that writes the score.
- Draw a part your own way. Above `f.run()`:

```py
def draw_planet(body):                      # drawn around (0, 0): the world has already moved there
    f.fill("orange")
    f.circle(0, 0, 50)
    f.fill("white")
    f.circle(-10, -8, 14)
```

At the end of `setup()`, give it to your first bumper. Counting in a list starts at 0:

```py
    bumpers[0].look = draw_planet
```

**Look and choose:** make two colour schemes. Which one says what your table is about?

### 3 · Somebody else plays · 15 minutes

Ask someone to play. Do not explain anything. Watch.

- What did they try first?
- Where did they get stuck, or bored?
- Ask: "What is this table about?"

Change one thing because of what you saw.

### 4 · Say how it works · 10 minutes

Write three sentences, and finish them in your own words:

- "The flippers are ..."
- "A bumper throws the ball back faster because ..."
- "The table knows when to add points because ..."

### 5 · Show it · 15 minutes

Press Share and keep the link as "day 3". Show your paper plan, your day 1 table and your finished table side by side. Say what changed, and why.

**You have done it when** you have your table, as a link that somebody else can open and play, and you can say how it works.

---

**You made:** a pinball table of your own design, from an empty box.

**You can now:** plan a physics project on paper, build it in small tested steps, tune it by comparing versions, and explain the hinges, motors, materials and events inside it.

**Next:** [3 weeks · a chain-reaction machine that does a job you choose](three-weeks/week-1.md). One thing sets off the next, stage after stage, until your machine does its job. It is a draft, like this page.

**More to try:** build a different game from the same parts: chapter 4 of the physics guide has a platform game and a slingshot. If you have done the Solids path and can use a 3D printer, with an adult, the cup project is another three days: you design a cup, test in a physics world how it tips, and print it. Both need Python and FunGround's physics installed on a computer, and that install is not ready yet.

[08_pinball]: https://funground-hq-test.github.io/play/#code=lVZNb-M2EL37VwycQ6WuosiO46Yu3FuLHoqiQBfoIQgC2qIs1rIoiNQq3sX-rt77y_qGpGzZmwVaHxJ-DOfN5xvdUPZI__xNv6t6I6pqRQdtdWsS2uiu3h5p0x0a2RoSdU5mq1tV79LJzeSGiL6lolKNv20lHrxKQ7qmEjJY9cqWQduKbCn9-TeGKnVQ1pCxuuHzQ-JunSSZHkLGHVPXUCGMdVhEfakqSYL28kjKUCmr3BmVt7oJDzZiu4ecrElZlqmkpZ0Otg6OlOKD9M5B20ZjM0vIaNZwhInWGcOhINGLo7NAtjgUTqtoW_VB5hTVmlopKjoIXCssci1NHLBOKmCEoOmmq2DKdEXbUm73eL1FvAocHkl-kO0RoZAN2wCAmk-oEcZI9qrV3a6EDovgDeEOILp-sbrblgyyBRj0CjzpNbzLFV5v5A6PLFxjsRVChiwBgtPolMshKCOzrdggzIoTKWkHeIS40i5TwiL4sjEj92qjctb5A0TFB2Vdanop9gnbIoI2XcNTU-lG8lmlrK0kIH-Vhb1r1a50YdW9oQgV8NFl9S6mXrd7BzVUWUp_NAJZqwSSVzpdteydJelkog6Nbi3nozxtiq4OLsCaYlK0-nA-e2nKo1FbQ0H4T91W-WTS8z9a-20U3Fov44kLGy6yCTzA_0-fJ5NJLgsy0nZNFK8mXKa7SsMglF5hX1zBJ-RcHDZDxFm2SI36KKPFPEtoOc9id-jwU29i9BTxHa4SihbZ5XLxnVvPv8P6YXleL73M7OFqPciEp8-Jg7v4caLX79sOdhat2lql63WWzgMZSKzvvZFDM63p6dm7gsy9JnRMKEdVUBTNFsCZLRnXwz5e7WfsjbPRm8j7-3v-s-D9_XgfYntGBrCPEyc_CsAwWr3KPDgQTJ6li_jqcVoo1O6apjlX8_64qTo5vZIxqUDNIQN-61Xc0E8C_Rbq0Tf3RrSe2FBjIB3wmu6YMPAWmZfG4o6sqiwEct1zP_aizX0THVSeVzJ1yitZ72yZOFkYt5xzeNwNeAaoa4q8CN3RHM3KhZ5utYncohW5ErWJ-HWM-H0palT9lmgcwAt7jql-RcXM6Z1HfsqekbSHxWk_e05O1s5gpqh3lVyzuouyCXH3DT7WPV8-0u3_0n37NeVs95BOB3TK7bZVB6PraUjcL5wirw1sidKwtK30dt8rA4JhXugdPTpq0zlTsmiRMz-5XHiGtLeKqVnUVp01RLXcCYvJECcBkJ9515lIR5KNNspJpvSeVY-GocvzRtpeYoQNtRNlsWPEVuA5Bs9DRrnctRLTJj3FwLPLKcpuF_FFQr8BH7F8mLtAJwFwHd1y73HrucH7YhqJ1lkysRjbugys77NslMM3MdzNAILEXoEM7T7GuP0KiFd7mmprP7Zk7p10nB_FgXKHrecFN4suGKFAlde5PkQzpjuGYJ5h-hxx2eILlnNz2vFHfFJ8qiijKozm6fkCLui9dESiDhgUx9Fd05nybMWtI-CZC0U2-BDciwSAL4eHmzQnWg2Mx6w6EuWfKkaXgbdWF6zuZ9a7Nc2yi3NMsCf_4Bn2P14MgRs2o3fQjwiQOEgTLM5b0Q8xL1L-2gpjagoiq7kSHJX62HXNS2CVIsU32wuTXzTlo2lM0D0-_Xh-M9DF-NqdffnqbhpfNUA6qjPouEX2M47SYIus0IEov0t3h95dXTZ1Mv748F1_3QxXeCM474bD43ofFXjX5PhkjOJzfplukMCBIPnb7TLHEEiP9CM9fJ-t6D__bqiQqFyMoxOnjL-mLurBQbTygM_hsWVfL66rSYqPcyunbCwqK91JG-YmlzsMz3wk3h64l7X4xvtbmo3i54rwL61q8MvPAmqDvc6WKFgynFn5al_cR9bscXwWFVPfGp_cv89TJgnHVaHUucoaUDAod6h4OOeqj9ZwmKbnWIy4CR3f1VE8-Rc
[m00_blank_table]: https://funground-hq-test.github.io/play/#code=dVNRa9swEH7XrzjcF4Vlxk3bUAoeDLZBYXQwOsYYIyjWKdYiS0aSm3q_fifZaTLK9GDfnaTv7vvupLve-QhqsDvvBitBBFBMededYpu-HYNuAujp8HfnjWTskH5QTy7fefGk41ivFzCtCxAQxdYgOGtGCMb1GChmdIwGlxAcxBahH4wBHeCAYs9C4zwSZMU-fH1__7D5Qfa6quDVSuBbQTeNO6AnIGHpQzAt1W9QxYyd0zN2AY_kELRFH8Cp094Sdk7bHUzUtQXnJfqSzhNUbwRFtu45lZc5CAhR-HgHndgj6AijG3wo2Zdvj5_vHz5SsT_5qlrCqlosgV9X_5o3t9lezeYvxphEBQHj0PPFHUu8VBn0H-TX6dCa7uZgFrqcesHnXEti7vr60Q9EQnndRO1sXZWrJVU82AbJvpquG0F-yxdzvqM7Jcwi1nOK5PDVZcqdSz_Dun6VhfqGMReweEEqlc5wRdDmCX1x2uiH0HJVemGl6_jbyxsCpw8JUp0PTOhSPXvd7CE6Eh0haEkMpVYKPdoISLgjRN3hzEd6cTjJtxXNflaq6LS0etfGrRmwOJdy6KWIyKeQcp5oyjG1f5bBSY1hQkxLq3ygHOEdzHN52swM067Hzj0dQSegXNpvmrAY6k_ChFkplWXixaHV8ViYKiM-x03u_uXteYwX06so4A2Nn-fZI92u0hxVx67ucdz0HkNAeRSDylYlxaGmhkBxB_9ZF_k9hF40SL3yNJBWpodq8ZB790L1bJCok4PlC_YX
