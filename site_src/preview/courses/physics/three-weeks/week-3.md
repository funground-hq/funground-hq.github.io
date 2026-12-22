---
robots: noindex
search:
  exclude: true
title: "Physics · 3 weeks · a chain-reaction machine that does a job you choose"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../../index.md).
>
> **For the reviewer:** as weeks 1 and 2. How long twenty test runs take in Play is not known: on a desktop build they take about two minutes at `SPEED = 4`.

# Physics · 3 weeks · a chain-reaction machine that does a job you choose

## Week 3 · Make it work every time, make it yours, show it

**This week you will make:** a machine that tests itself and passes, with a stage that you invent, a finale and a look of its own. In the last sitting you show it, and explain every stage.

**You need:** your "week 2" link, your plan and your tables; a computer with a keyboard. In sitting 9, a person to watch. Three sittings of 60 to 75 minutes.

**If your machine is lost, or will not work:** start from [a plain machine][week2] and make it yours.

![A machine in three bands: a slope and dominoes at the top; a seesaw, a short floor and a door in the middle; a hammer on a rope and a ledge at the bottom](images/plain-machine-week-2.png)

The picture shows the plain machine, to give the words a shape. Yours should not look like it.

---

## Sitting 7 · Find the weak place · 60 minutes

### Step 28 · The machine tests itself · 20 minutes

**You will make:** a tester. The machine runs twenty times by itself and counts how often it does its job.

**Open it:** your "week 2" link. This step changes three places.

At the top, under the `finish` line:

```py
TEST = 0                           # how many runs the machine tests by itself; 0 is none
LIMIT = 40                         # a run that takes longer than this has failed
runs = 0
wins = 0
```

In `draw()`, a new first line, and five lines under `world.update()`:

```py
    global runs, wins
```

```py
    if runs < TEST and (finish > 0 or world.time > LIMIT):
        runs = runs + 1
        if finish > 0:
            wins = wins + 1
        start()
```

Also in `draw()`, under the line that writes the mouse's place:

```py
    f.text("worked " + str(wins) + " of " + str(runs), 280, 44)
```

Read the five lines aloud. While there are test runs left: if the job is done, or time is up, count the run, count a win if the job was done, and start again. It is the counting you did for `balls_left` in Maker.

**Guess first:** with `WOBBLE = 20`, how many of twenty runs will work?

**Change it:**

1. Set `LIMIT` to a few seconds more than your machine's usual finish time.
2. Set `TEST = 20`, `SPEED = 4` and `WOBBLE = 20`. Run, and wait: twenty runs take a few minutes. Four times real speed is quick to watch, and the physics is the same.
3. Write down the score.

**What you just did:** you made the machine do the tally of step 13 for you, twenty runs at a time.

### Step 29 · How much wobble can it take? · 15 minutes

**You will make:** one number that says how sure your machine is.

**Open it:** your machine, with `TEST = 20` and `SPEED = 4`.

**Guess first:** at which wobble will your machine first score under 18 of 20?

| `WOBBLE` | Guess | Worked, of 20 |
|---|---|---|
| 20 | | |
| 40 | | |
| 80 | | |
| 160 | | |

**Run it and measure**, one row at a time.

**Ask why:** the plain machine scores 20, 20, about 17 and about 14. A machine that works only when everything is exactly right works by luck. An engineer leaves room to spare, and then measures how much.

**Look and choose:** the biggest wobble at which you still score 18 or more is your machine's number. Write it on your plan.

The wobble shakes only the first ball. If every row scores 20, shake a later stage: in `build()`, move it 5 to the left and test, then 5 to the right. A stage that fails is your weak place.

**What you just did:** you measured how far a machine is from failing, which is more useful than knowing that it works.

### Step 30 · Mend one thing, and save · 25 minutes

**You will make:** a better number.

**Open it:** your machine. Set `TEST = 0` and `SPEED = 1`, and keep the wobble at the first row where your score fell, or keep the move that made it fail.

**Guess first:** at which stage do your failed runs stop?

**Run it and measure.** Click until a run fails. Read the timeline: the last gate that spoke tells you how far the chain got. Do this for three failed runs.

**Change it:** mend that one stage. Change one thing only. Some ways to leave room to spare:

- a stop, so that a ball cannot go the wrong way;
- a floor that slopes a little, so that a ball cannot come to rest half-way;
- a heavier ball, a lighter domino, a smaller gap;
- a wider target: a longer plank, a taller gate, a bigger goal.

In the plain machine every failed run stops before the first gate, with the ball off the back of the slope. One line in `slope` mends it:

```py
    world.box(x - 8, y - 20, 10, 40, fixed=True)
```

**Look and choose:** set `TEST = 20` and `SPEED = 4` again, and measure. Write the two scores side by side. In the plain machine the score at a wobble of 160 goes from about 14 of 20 to 20 of 20. Keep the change only if your number is better. Share, and keep the link as "sitting 7".

**Today you made:** a machine that you have measured, mended and measured again.

---

## Sitting 8 · A stage of your own, a finale and a look · 75 minutes

### Step 31 · Invent a stage · 30 minutes

**You will make:** stage 7: one that is not on this page.

**Open it:** your "sitting 7" link, with `TEST = 0` and `SPEED = 1`. Choose a starter, or invent from nothing:

| Starter | What it is | Look back at |
|---|---|---|
| Growing dominoes | Each domino is bigger than the one before, so a small knock ends as a big one | the recipe below |
| A zigzag | Three slopes that send a ball left, right, left | Tinkerer, step 7 |
| A second switch | A gate that starts a spinning bat, which sweeps a ball along | Tinkerer, step 13; step 22 here |
| A spring | A crate on a spring that bounces when something lands on it | Tinkerer, step 11 |
| A balloon | A ball that falls upwards, held under a ledge until it is knocked free | below |

Growing dominoes, above `f.run()`:

```py
def growing(x, y):                 # dominoes that grow: each is 1.2 times as big as the one before
    tall = 24
    for i in range(4):
        world.box(x, y - tall / 2, tall / 5, tall)
        x = x + tall * 0.8
        tall = tall * 1.2
```

The loop changes `x` and `tall` each time round, so every domino is further along and taller. In `build()` the plain machine has:

```py
    growing(640, 542)
```

A balloon is one new line on a ball: `ball.gravity_scale = -0.3`. This is not real physics. A real balloon rises because the air round it is heavier than it is. Here we tell one body to fall upwards.

**Guess first:** what does your stage need to set it off, and what does it give? Write both down, as in the table of week 2.

**Change it:**

1. Write the stage as a function with a place, `(x, y)`.
2. Test it by itself, with a test ball (step 18).
3. Join it to the chain. Move the job to its end.

**Look and choose:** set `TEST = 20` and measure your number again. A new stage may make the machine less sure. Mend it, or make the stage simpler.

**What you just did:** you designed a stage from parts you know, tested it by itself, and joined it in.

### Step 32 · A finale · 20 minutes

**You will make:** something that happens when the job is done.

**Open it:** your machine. Choose one, or invent your own.

**A party.** Above `f.run()`:

```py
def party(x, y):                   # the finale: thirty small balls fly up from (x, y)
    for i in range(30):
        bit = world.ball(x, y, 8, bounce=0.6)
        bit.fill = "crimson"
        bit.push(f.random(-200, 200), f.random(-400, -100))
```

In `touched`, under the `note` line, with eight spaces in front:

```py
        party(400, 300)
```

**A new sky.** In `draw()`, under the `f.background` line:

```py
    if finish > 0:
        f.background("gold")
```

**A flag.** Use the `door` recipe without its slope and its ball: a bar on a hinge with limits and a motor. In `touched`, give the motor a new speed, as `sensed` does for the door.

**Guess first:** the tester starts a new run as soon as the job is done. What will you see of your finale while `TEST = 20`?

**Change it:** make the finale fit your job: the colours, the number of bits, the place.

**What you just did:** you used the end of one event to start another.

### Step 33 · The look, and save · 25 minutes

**You will make:** a machine that looks like what it is about.

**Open it:** your machine.

**Guess first:** show someone the machine with no words. Could they say what its job is?

**Change it:**

1. Colours. Give every stage its own: `fill` on a body, as you did for the dominoes in step 9.
2. The background, and the name of your machine: add an `f.text` line at the end of `draw()`.

```py
    f.text("THE PLAIN MACHINE", 30, 572)
```

3. Draw the goal your own way, with `look`, as on day 3 of [Maker](../maker-3-days.md). Above `f.run()`:

```py
def draw_goal(body):               # drawn around (0, 0): the world has already moved there
    f.fill(goal.fill)
    f.circle(0, 0, 50)
    f.fill("black")
    f.circle(-9, -6, 6)
    f.circle(9, -6, 6)
```

In `job`, as the last line:

```py
    goal.look = draw_goal
```

**Look and choose:** make two colour schemes. Which one says what your machine is about? Keep it. Share, and keep the link as "sitting 8".

**Today you made:** your seventh stage, a finale and a look.

---

## Sitting 9 · Show and explain · 60 minutes

### Step 34 · Somebody guesses · 15 minutes

**You will make:** one change, because of what a watcher did.

**Open it:** your "sitting 8" link, with `TEST = 0`, `SPEED = 1` and `WOBBLE = 20`. Ask someone to watch. Explain nothing.

**Guess first:** which stage will surprise them?

**Change it:**

1. Before you click, ask: "What do you think this machine does?"
2. Run it once. Then ask: "What will happen if I make this ball lighter?" Point at one. Let them guess, and then try it.
3. Ask which part they would change.

**Look and choose:** change one thing because of what you saw or heard.

**What you just did:** you tested the machine on a person. A machine made to be watched is finished when somebody enjoys watching it.

### Step 35 · The machine's card · 20 minutes

**You will make:** one page that explains your machine.

**Open it:** paper, and your tables from steps 8, 18, 26 and 29.

**Guess first:** which stage will be the hardest to explain?

**Change it:** make a table with a row for each stage.

| Stage | What sets it off | Why it works: one sentence | Takes |
|---|---|---|---|
| | | | |

Start the sentences like these, and finish them in your own words:

- "The dominoes fall one after another because ..."
- "The seesaw throws the small ball because ..."
- "The door stays shut because ..., and opens when ..."
- "The hammer hits hardest at ... because ..."

Under the table, write three numbers: the time of a whole run, your score out of 20, and the biggest wobble your machine can take.

**Look and choose:** read one sentence to somebody. If they ask "why?", the sentence is not finished.

**What you just did:** you explained a machine with physics and with numbers that you measured.

### Step 36 · The last test · 10 minutes

**You will make:** the final score.

**Open it:** your machine.

**Guess first:** your last score, out of 20.

**Change it:**

1. Set `TEST = 20` and `SPEED = 4`. Write the score on your card.
2. Set `TEST = 0` and `SPEED = 1`. Leave `WOBBLE` at 20, so that no two runs are quite the same.
3. Check that every line in `build()` has a `#` note that says which stage it is.

**What you just did:** you finished with a measurement.

### Step 37 · Show it · 15 minutes

Press Share and keep the link as "my machine". Put your first plan, your "week 1" link and the finished machine side by side. Say what changed, and why. If you send the link to someone, read [Sharing your work](https://funground-hq.github.io/safety/#sharing-your-work) first.

**You have done it when** you have a machine of seven stages that does its job from one click, a card that explains each stage, and a number for how sure it is.

---

**You made:** a chain-reaction machine of your own, with a timeline, a tester and a card that explains it.

**You can now:** plan a long piece and keep it in order with functions; predict, measure and explain what bodies, joints and motors do; test fairly; and make a design more sure by leaving room to spare.

**Next:** make a second machine for a friend's job, or a game: chapter 4 of the physics guide, [Making games](https://funground-hq-test.github.io/new/physics/04_making_games/), has a platform game and a slingshot. Its sketches have no Play link yet: read it for ideas. Chapters 5 and 6, 3D and agents that learn, need Python and FunGround's physics installed on a computer, and that install is not ready yet.

[week2]: https://funground-hq-test.github.io/play/#code=jVfbjuM2DH33V7DeF7v1BI6d20ybl0UXRYFiW6AF9mGxGCixbKvjWIbkTJJ-fUlJju3c2gEmdiSRIg_JQ0bsGqlayPd1oeS-zoBpyL1cyV2_9tqUJy22GoQ9_EWqKvO8Az1gbb8GhWLvoj2tnyer0Pvzj0-ffsatKdz9-4CbQoPirIJW7PiPEE9SWtGVPMBOtkLW3pffP3787RMqih_oKen8fltCW3LQLUMLd-wEmchzrsC4ovY1tJIeXi1brlHj128PVB5K1hp1O7YtRc3hoASJydqsNmLb7hX3clELXf6HeSRADqJSbsX_lhs4IM6ZrMlt2HFWa0DD4MRbz_MynsNmLxDU8OWh2kMpq7ONL2gdh4qszaUCjquERsE9EjDBmhxYVekgnxxE1pYR5JOSi6JsQ8-cQeQbHsziCJ7n4UBqI49BusDlJMaPxQo_pglKiyPP1n-pPQ-HhjHIKymVkc_kTtSS6yBNSeh5NlKLxgQLUjldLiJI8T9XiCwGfh1P8IKM15pSKrVSCFuwnM8jmCeJXdGca3YIFkvUkS7jS5tndOksRomErJ_Gd2xGo43JkFw6TbLpam5lZ3fljde6lQ1g2ohWA68zo6pgLbe-pwt0yM_wFj900EgV0E7yfGV4Yq5bmcv_l-GpUVCy3Y4rDKCRvtJqAjefLV0cH2llUPFslDl9sOYJakidduPgcmbdIAeVbPzBVkJbM_rwN6IA0jLcXiQUzniF26VoccfkPpVogNdm-mb-f7DVCFpSUdGxi7qM4CDa8lx45jqRo0t1YKo_hJ8wgV-8TqFZnLCmwbDZe-EH8CmWPr7oVgWGBgOLBKlE9MIwdKVqKOdRqTKo-cHiGKHVaBiq5u9cnQwxGXlt2Ys5c4tKIladjOWZQTS2ldQ8GAT4Ng33ArrhnA4ZYh6sy_q1lcSdazBPno03NZYgx03ztHs96Xk9eNuKM-UMctTVocPbfYPoWNmJFv_wYGV4JHY55PBz5zOFFX0-vmHbN9uEAl-8S3Xyh17tm4yyaLhkxZ10LjBp_U2FSvxureXH9tVYMV0M1wLfkPTDiFPeUzqP5XZyry8F84lZfT2GIeVSdGf7RDqnI6VYzQJEDYrVBQ_6nA37fHUXm_Wv4htCmRgNeEUSw_cgOiztJY3iGoN3naGUmdtKbN-GKdh1PFYwUd-Ij20SxwhOd4rT9ByYvqByKndQEnsO0t2hJpIkaVsA7k58s9ou2OqI3kyJo070QhyeXPWdCBCkiq9dqpvr1kPCOhpISMcTENV0tEWbk2avS4wEAo1tKniys0YE9olxic8p2XWx2153LifkssJhpHOvtszkGiJ1a8wT6hLCuH26FfDlIM5jMARGlnok-ZI6_l6cbaTmeDco3byAh8jGFgNcWCvfannQdjIRLdmFNDwkoEKyyn7Hlwts8TYi71EXcdY4LglYBJsbFrnpxRDXlkYSMsmZ0R4kbGQmcNra8EKYuc2oG5o1IEQk9o6RaA5D0CFg9G4sRnA33ZdhBXUc1hf4eY-OGubAbb-QVeaPGkXg__zr51--83t-MzPIPeypxpqK1W8Wb2xPOOqxjdzbQWEnsqyiPB5VgRVYDxPAgN337X5OGtE8BZYHRjyCzzgPRmAlK7HD69YBNep5eDWFHTGnViubW9MF1Vo_fcUTLBw0uN5yfE-v6xRFXYlNbV5eDRddnc6GmmYdgmYSsGbW2P8uUSQE6QihL7Zc2-G8YchplDdIqEWJWEYm9FTT3MzSBIVNmRtAEo0sLkykFieVS2MjOMHugqlkrDpHm_pgYM9G8C4QIqnOJj9KbBpXbOXxuuVKO7fOTdQpNZeGXWoP1iiN7QA5yOOKNdhK0ITXrsM_YZK44diIKr6T77xvrzR23icKArvk7P1kyVSeOTvCZXSK-jFsTriaGUqjOYuBsWBUn2jXDT5fOjo3TD6_mybT-EaC9kROzYAmyoufBxumxpGmvpE6GTfCz51msu982BYNip9LZihJz656nmjGjbE1DCBfm3zH1s7roi3pWwe1G8cfMcMl1Mogjf26pTxxUy1OpSDzcxsZUwVqyC573lMP1cr-ruqgGv3-ossCku_9HksaHGK3sDR-Ybvc10Ho_Qs
