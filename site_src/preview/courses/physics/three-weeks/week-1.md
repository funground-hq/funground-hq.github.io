---
robots: noindex
search:
  exclude: true
title: "Physics · 3 weeks · a chain-reaction machine that does a job you choose"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../../index.md).
>
> **For the reviewer:** Physics is on the test site only; everything here is 2D. The Play links go to the test site and were not opened in a browser. The plain machine ran on a desktop build. What is said about Play is read from the live site's Play page and code.

# Physics · 3 weeks · a chain-reaction machine that does a job you choose

## Week 1 · Three stages and a job

**In three weeks you will make:** a machine that runs by itself. One click starts it. A ball rolls, dominoes fall, a seesaw throws, a door opens, a hammer swings, and at the end the machine does one small job that you choose. Each part sets off the next. That is a chain reaction.

**The brief.** Your machine must:

1. start with one click, and need no other help;
2. have at least seven stages, each set off by the one before;
3. use a joint, a motor and a switch (week 2);
4. do its job at least 9 times in 10, when the start is a little different each time;
5. have a time for every stage, measured by you;
6. have a name and a look of its own;
7. be something you can explain: for each stage, one sentence of physics.

**What is fixed:** the picture, 800 wide and 600 high, and the click that starts it. **What is yours:** the job, the path, every place, size and material, which stages you use, and the look. This page has no finished machine to copy. Its recipes' numbers are examples; together they make a plain, dull machine. Do not build that one: put every stage where your own plan says.

**This week you will make:** a machine of three stages that does its job.

**You need:** a computer with a keyboard and a browser; squared paper and a pencil. Do [Maker · 3 days](../maker-3-days.md) first. No install, no account. For learners of 12 and over; younger with an adult.

**Keeping your work:** as in Maker. At the end of every sitting press **Share** in Play, and paste the link somewhere safe with the sitting's number. Next time, open that link and press Run. Anyone with the link sees the code, so keep your name and your school out of it.

**Time:** nine sittings of 60 to 75 minutes, three in each week. Nobody has timed them.

**How to work:** look, predict, make, compare, choose, extend. In physics, "compare" means measure. So in every step you guess, run, measure, and say why. Say the guess before you type: Play may run your sketch again by itself a moment after you stop typing. An error while a change is half typed is normal: finish the change.

---

## Sitting 1 · Plan it, and make the start · 60 minutes

### Step 1 · Choose the job · 10 minutes

**You will make:** a choice: what your machine is for.

**Open it:** no computer yet. Think of a row of dominoes, or your marble run from [Tinkerer, step 7](../tinkerer-3-hours.md). A chain-reaction machine does a tiny job in a long and silly way: twenty things happen, and at the end a bell rings.

**Guess first:** which will be harder: making the machine long, or making it work every time?

**Change it:** write down three jobs. Ring the school bell. Knock over the stumps. Light a diya. Score a goal. Wake a sleeping cat. Launch a rocket. An invented job is fine.

**Look and choose:** choose one. Give the machine a name.

**What you just did:** you chose a purpose. Every stage you build will lead to it.

### Step 2 · Plan it on paper · 10 minutes

**You will make:** a plan: a path from the start to the job.

**Open it:** squared paper. Draw a box 40 squares wide and 30 high. Each square is 20, so the box is your picture.

![Squared paper with three bands, and a line that zigzags from the top left to a star at the bottom right, with a cross where it leaves the top band](images/paper-plan.png)

**Guess first:** things in your machine fall. Where should the start be: at the top, or at the bottom?

**Change it:**

1. Split the box into three bands. Week 1 builds in the top band, week 2 in the middle, week 3 at the bottom.
2. Draw the path as one line from the start. It may zigzag. The line in the picture is only one way.
3. Put a star at the end of the path, for the job. Put a cross where this week's path ends: the job waits there for now.

**Look and choose:** will your path run left to right, or right to left? Choose, and number the bands.

**What you just did:** you planned before you built. You will change the plan. That is what it is for.

### Step 3 · The empty machine · 15 minutes

**You will make:** a machine with nothing in it, which starts again at a click.

**Open it:** [the empty machine][empty], and press **Run**. The first time in a visit, Play needs 10 to 20 seconds before Run works.

```python
import funground as f
from funground_physics import World

world = World(gravity=9.8)
SPEED = 1                          # 1 is real time; 0.3 is slow motion
notes = []                         # what the machine writes on the picture


def build():                       # the whole machine: one line for each stage
    world.walls(f.width, f.height)


def note(words):                   # write some words on the picture, with the time
    if len(notes) < 12:
        notes.append(words + " at " + str(round(world.time, 1)))


def start():                       # a new world, so that every run starts the same
    global world
    world.close()
    world = World(gravity=9.8)
    world.speed = SPEED
    notes.clear()
    build()


def setup():
    f.size(800, 600)
    start()


def draw():
    f.background("ivory")
    world.update()
    world.draw()
    f.fill("black")
    f.text_size(16)
    f.text("time " + str(round(world.time, 1)), 30, 44)
    f.text("mouse " + str(round(f.mouse_x)) + ", " + str(round(f.mouse_y)), 130, 44)
    for i in range(len(notes)):
        f.text(notes[i], 620, 44 + 20 * i)


def mouse_pressed():               # a click starts the machine again
    start()


f.run()
```

You know most of this from Tinkerer and Maker. Three things are new:

- `build()` will hold your whole machine, one line for each stage.
- `start()` throws the old world away, makes a new one, and builds the machine in it. A click on the picture calls `start()`.
- The picture shows two measuring tools. `time` is the world's own clock, `world.time`, in seconds; `round(..., 1)` keeps one figure after the point. `mouse` is where the pointer is: across, then down.

Leave `note()`, `notes` and the last two lines of `draw()` alone until step 11.

**Guess first:** you will add a ball 400 across and 100 down. Where will its middle be when it lies still? Write two numbers.

**Change it:**

1. At the end of `build()`, add this line, with four spaces in front. Run.

```py
    world.ball(400, 100, 30)
```

2. Point the mouse at the middle of the ball and read the two numbers. They should be near 400 and 565.
3. Click the picture. The ball falls again, and the clock starts from 0.
4. Take the ball line out.

**What you just did:** you met the machine's frame. It starts the same way at every click, and it can tell you when and where.

### Step 4 · Stage 1: a slope and a ball · 15 minutes

**You will make:** the first stage: a ball that rolls down a slope.

**Open it:** your machine. Type this above the `f.run()` line, starting at the left edge, as you did with `make_flipper` in Maker:

```py
def slope(x, y):                   # stage 1: a ball rolls down a slope that starts at (x, y)
    world.box(x + 110, y + 15, 220, 12, fixed=True, angle=8)
    world.ball(x + 20, y - 25, 30)
```

Then add one line at the end of `build()`:

```py
    slope(40, 95)
```

`x` and `y` are blanks, as in [lesson 12, Your own function](https://funground-hq.github.io/lessons/code/12_your_own_function/). Here they are the place where the stage starts: the top end of the slope. Every number inside is measured from that place: `x + 110` is 110 further across. So the two numbers in `build()` move the whole stage. For a path that starts at the right, turn the stage round: `x - 110`, `x - 20` and `angle=-8`.

**Guess first:** at what time will the ball leave the slope? Where will it hit the bottom of the picture?

**Run it and measure.** Read the clock as the ball leaves. Point the mouse where it lands. With these numbers it leaves at about 3 seconds.

**Change it:**

1. In `build()`, try `slope(100, 150)`. The whole stage moves. Put it where your plan starts.
2. In the function, change `angle=8` to `angle=16`. Guess the new time first. Then try `angle=4`.
3. Try `angle=24`. The ball drops straight down. Look at the slope's top end, and say why.

**Look and choose:** a gentle slope gives a slow start. Choose your angle.

**What you just did:** you made a stage: a set of lines with a name and a place. Your machine will be a list of them.

### Step 5 · A floor, and save · 10 minutes

**You will make:** a floor for the ball to land on.

**Open it:** your machine. At the end of `build()`, add a floor. These numbers are an example. Use your plan's.

```py
    world.box(360, 200, 680, 12, fixed=True)          # a floor
```

**Guess first:** where on the floor will the ball land? At what time will it roll off the far end?

**Run it and measure.** In the plain version it lands at about 330 across, and leaves the end a little after 6 seconds.

**Change it:** make the floor yours: its length and its height. Keep it level: dominoes will stand on it. Leave a gap at one end, wider than a ball, for things to fall through to the next band.

**Look and choose:** press **Share** and keep the link as "sitting 1".

**Today you made:** a machine that starts at a click, with its first stage.

---

## Sitting 2 · Dominoes · 60 minutes

### Step 6 · One domino · 10 minutes

**You will make:** one domino for the ball to knock over.

**Open it:** your "sitting 1" link. At the end of `build()`, add a tall thin box that stands on your floor:

```py
    world.box(330, 164, 10, 60)
```

The example floor's top is at 194: 200, less half of its 12. The domino's middle is half of 60 above that: 194 − 30 = 164. Do the same sum for your own floor.

**Guess first**, twice. Will the domino fall? Which way will the ball go afterwards?

**Change it:**

1. Make the domino 30 wide.
2. Make the ball heavier: add `density=2` to the ball line in `slope`. Try the wide domino again.
3. Make the domino 40 wide.

**Ask why:** to fall, a domino must be tipped past its own corner. A wide one has to be lifted further. A heavy ball brings more push ([Tinkerer, step 6](../tinkerer-3-hours.md)). In the plain version a ball of density 1 knocks over a domino 10 or 20 wide; density 2 manages 30. At 40 the ball lands on top of the domino and pushes it down, not over.

**What you just did:** you found what decides whether a thing tips: its shape, and the push.

Take the domino line out again.

### Step 7 · A row, with `for` · 15 minutes

**You will make:** stage 2: a row of dominoes from two lines of code.

**Open it:** your machine. Above `f.run()`:

```py
def dominoes(x, y):                # stage 2: a row that stands on a floor whose top is at y
    for i in range(7):
        world.box(x + i * 36, y - 30, 10, 60)
```

And at the end of `build()`, with your own numbers:

```py
    dominoes(330, 194)
```

`for i in range(7):` repeats the line under it 7 times. Each time, `i` is the next number: 0, 1, 2, up to 6. So `x + i * 36` puts each domino 36 further across than the one before. [Lesson 11, Repeat with for](https://funground-hq.github.io/lessons/code/11_repeat/) has more.

**Guess first:** how many of the seven will fall?

**Change it:**

1. Set `SPEED = 0.3` at the top, and watch the row in slow motion. Put it back to 1.
2. Change `range(7)` to `range(9)`.

**Look and choose:** how many dominoes fit on your floor? Choose.

**What you just did:** you used a **loop**: one line, repeated, with a number that counts.

### Step 8 · How far apart? · 15 minutes

**You will make:** a table that shows which rows fall, and how fast.

**Open it:** your machine. The `36` in `dominoes` is the gap from one domino to the next.

**Guess first:** fill in the first two columns before you run anything.

| Gap | Will the whole row fall? | Seconds from the first tip to the last one flat |
|---|---|---|
| 20 | | |
| 36 | | |
| 60 | | |
| 80 | | |

**Run it and measure**, one gap at a time. Read the clock when the first domino starts to tip and when the last lies flat. Slow motion helps. In the plain version at a gap of 36: 5.3 − 3.4 = 1.9 seconds. At a gap of 80, use `range(5)`, so that the row fits on the floor.

**Ask why:** in the plain version the row takes about 1.5 seconds at a gap of 20 and about 3 at 60. At 80 only the first falls: a domino 60 tall cannot reach a neighbour 80 away. With a wide gap each domino falls further before it touches the next, so the wave is slower.

**Look and choose:** a slow, wide row or a quick, tight one? Choose your gap, and write down why.

**What you just did:** you changed one thing, measured, and explained. That is an experiment.

### Step 9 · Make the row yours, and save · 20 minutes

**You will make:** a row that is your own.

**Open it:** your machine.

**Guess first:** if you make the dominoes 90 tall, what is the widest gap that will still work?

**Change it:**

1. Change the size. If the height becomes 90, the `30` must become 45: half the height.
2. Give them a colour. Change the line under `for` into two lines:

```py
        domino = world.box(x + i * 36, y - 30, 10, 60)
        domino.fill = "teal"
```

3. Try a second row after the first, with another call in `build()`.

**Look and choose:** run it five times. Does the last domino always fall? If not, change one thing and test again. Share, and keep the link as "sitting 2".

**Today you made:** two stages. The first sets off the second.

---

## Sitting 3 · The job, and a fair test · 65 minutes

### Step 10 · The last push · 15 minutes

**You will make:** stage 3: a ball that the last domino pushes off the end of the floor.

**Open it:** your "sitting 2" link. At the end of `build()`, put a ball on the floor, a little way past the last domino:

```py
    world.ball(600, 176, 36)
```

The ball is 36 wide, so its middle is 18 above the top of the floor.

**Guess first:** the last domino will land on the ball. Will the ball be pushed along, or held?

**Run it.** In the plain version the ball is held. The domino lies on it and nothing more happens.

**Change it:**

1. Make the ball slippery, and wait a few seconds:

```py
    world.ball(600, 176, 36, friction=0.2)
```

2. Move the ball nearer the domino, and further away.
3. Try a smaller ball.

**Ask why:** the domino presses the ball against the floor. With friction 0.6 both grip, and the ball is held. With 0.2 it is squeezed out, like wet soap between your fingers ([Tinkerer, step 5](../tinkerer-3-hours.md)).

**What you just did:** you mended a stage by changing a material, not a place.

### Step 11 · The job · 15 minutes

**You will make:** the thing your machine is for. It will know when it has been hit.

**Open it:** your machine. This step changes four places. Do them in order.

At the top, under the `notes` line:

```py
finish = 0                         # the time when the job was done; 0 means not yet
```

Above `f.run()`:

```py
def job(x, y):                     # the job: a thing that knows when it is hit
    global goal
    goal = world.ball(x, y, 50, fixed=True)


def touched(a, b):                 # the world calls this when two bodies begin to touch
    global finish
    if finish == 0 and (a == goal or b == goal):
        finish = world.time
        goal.fill = "gold"
        note("DING!")
```

In `start()`, change the `global` line, and add two lines under `world.speed = SPEED`:

```py
    global world, finish
```

```py
    world.on_touch = touched
    finish = 0
```

At the end of `build()`, put the job where the ball falls. Point the mouse to find the place.

```py
    job(745, 330)
```

`touched` is the event of [Tinkerer, step 16](../tinkerer-3-hours.md). The world is new at every start, so `start()` must tell it about `touched` each time. `finish == 0` makes it count only the first hit. `note("DING!")` writes the word at the top right of the picture, with the time.

**Guess first:** what will the top right corner say, and when?

**Change it:** change `"DING!"` to your job's word: `"HOWZAT!"`, `"GOAL!"`. Change `"gold"`. Make the goal a box if your job needs one.

**Look and choose:** this is what the plain machine looks like before it starts. It is dull on purpose, and yours should not look like it.

![A slope with a ball at the top left, seven dominoes on a long floor, a ball waiting near the end, and a grey ball lower down at the right](images/plain-machine-week-1.png)

**What you just did:** you gave the machine an end that it can measure for itself.

### Step 12 · A fair test · 10 minutes

**You will make:** a table of five runs.

**Open it:** your machine.

**Guess first:** click five times, and wait each time for the job. Will the five finish times be the same?

**Run it and measure.** Write down the five times.

**Ask why:** they are the same, to the last figure. Each click makes a new world with every part in the same place, and the same start gives the same run. A real machine is not like that. Nobody can put a marble down in the same place twice.

**Change it:** make your machine a little more real. At the top, under the `SPEED` line:

```py
WOBBLE = 0                         # how much the start may differ from run to run
```

In `slope`, change the ball line into two lines:

```py
    ball = world.ball(x + 20, y - 25, 30)
    ball.push(f.random(-WOBBLE, WOBBLE), 0)
```

`f.random` picks a number between the two you give, as in Maker's `launch()`. The push is a small shove to the left or the right. With `WOBBLE = 0` it does nothing.

**What you just did:** you made a fair test: the same start every time. Then you added a wobble on purpose.

### Step 13 · Ten runs with a wobble · 15 minutes

**You will make:** a score for your machine: how many runs out of ten work.

**Open it:** your machine. Set `WOBBLE = 20`.

**Guess first:** how many of ten runs will do the job? Will the times be the same?

**Run it and measure.** Click ten times. Tally the runs that work, and write down the slowest and the fastest time.

**Change it:** set `WOBBLE = 80` and do ten more. When a run fails, look for the place where the chain stopped. Use slow motion.

**Ask why:** the plain machine scores 10 of 10 at 20, and about 8 of 10 at 80. Its failed runs all stop in the same place: a hard shove to the left sends the ball off the top end of the slope.

**Look and choose:** mend one weak place in your machine. Change one thing only: a stop behind the ball, a heavier ball, a smaller gap. Do ten more runs and compare the two scores. Keep the better machine.

**What you just did:** you measured how well a machine works, and made the number better.

### Step 14 · Show week 1 · 10 minutes

Set `WOBBLE = 20`. Press Share and keep the link as "week 1". Show someone the machine and your plan. Ask them to guess where it will end before you click.

**You have done it when** your machine does its job in at least 9 runs of 10, and you can say what one stage needs to work.

---

**You made:** a chain-reaction machine of three stages, with a score.

**You can now:** build a stage as a function with a place, repeat a line with `for`, time a stage, and test a machine fairly.

**Next:** [week 2](week-2.md). Your machine gets a seesaw, a switch with a motor, and a hammer.

[empty]: https://funground-hq-test.github.io/play/#code=fVNNj5swEL3zK0bsxbQIkexqtU27t-69Ug89rFYrB8YwWmMj24RNf31tQ0oSJeECPM978-bD1PXaOBCDaoweVA3cgkiE0d2Cvfft3lJlgabgP9rIOknG8ILn6Zc1hu_I7Z-_FU9Z8vvXy8tPf7SCq8-dPyQLBrkERx1-h7K4D4iVeoROO9IqUdqh9Tqvbzd0xpY7cC1Cx6uWFMJoKNC0imhPlRsMJklSo4DtQN5strmqFihjq-V_uY0XQpBBWGgD6FGwjjeYBEJsQjFyKS0TxUi1a3MQRYvUtC6bk4YymI-s7cXEd5NjsLpDiGFn3nMYybURCa2KiUmARMVihzL4Aav1JjkIRrDgfY-qnvLCV0jBtyn1H9YZFufKJvNBModVlh3s-uqMu9UjDgrHqfTcu_bGvDTu0OzBDGri22jX8tluI_XWTzpyjhpXSW2RZQtyeZ8Wgu0RQ1DcsGQptpLIzSw0z_hQDbqh99XEI1FY-ovsqSxzeCzLKX6ud46vDR-X8C2vPqZbwFLaabNPj90Mfc3dif9ios9sQVKydCu9SHrAHH669-hi9XiMsTQM4vaEcrj3xh8eTnmdHuw5URQRff_MsjD7_MrxPmiuTkT9jhOQAsNVg2zZsWzZrzlxxF_pzbdyHRV8inUJX4AOvZyS9AatxQu3LmxSJan6OF6Zwy3mDSd1Nh9R-P1iWfIP
