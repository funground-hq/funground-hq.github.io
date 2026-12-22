---
robots: noindex
search:
  exclude: true
title: "Physics · Tinkerer · 3 hours: worlds that fall, slide, swing and turn"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../index.md).
>
> **For the reviewer:** Physics is on the test site only. Step 12 opens the bridge, which the test site's Play is known to run. All 13 Play links on this page were opened and run in the test site's Play on 22 December 2026, on a computer, by an automated browser (see [the link check](https://github.com/funground-hq/funground-product/blob/main/ux/courses/play-link-check-2026-12-22.md)). All ran with no error. Not seen there: the flipper rising in step 14 (the pictures were taken after the key was let go), and the slider in step 12 being moved. The names of Play's controls (Run, Share) and "click the picture to give it the keys" are read from the live site's Play page, not from the test site's.

# Physics · Tinkerer · 3 hours: worlds that fall, slide, swing and turn

**You will make:** a marble run of your own half-way through, and at the end a small physics toy that you design.

**You need:** a computer with a keyboard and a browser, and paper and a pencil. Most steps use only clicks and drags. Step 12 uses the **w** key, and steps 14 and 15 use the left arrow key. No account.

**Where it runs:** every step has a link that opens its sketch in Play on FunGround's test site. The physics part of FunGround is still being built. If a link does not run, load the page again.

**Before you start:** do [Curious · 30 minutes](curious-30-minutes.md). You should know how to change a value and press Run. Every new code word is explained where it first appears.

**How to work:** look, predict, make, compare, choose, extend. In every step you guess, then run, then compare. Keep paper and a pencil beside you. Write each guess down before you press Run. A guess made after you have seen the answer teaches you nothing.

| Part | Steps | Minutes |
|---|---|---|
| A. Things in a world | 1 to 7 | 78 |
| B. Reaching in | 8 and 9 | 15 |
| C. Joints | 10 to 15 | 59 |
| D. Your own toy | 16 to 18 | 40 |

That is 192 minutes: three hours and a little. Stop for a break after each part.

## Part A · Things in a world

### Step 1 · An empty world · 10 minutes

**You will make:** the smallest world there is: a box with one ball in it.

**Open it:** [the empty world][t01_empty_world]. This is all of it:

```python
import funground as f
from funground_physics import World

world = World(gravity=9.8)


def setup():
    f.size(600, 400)
    world.walls(f.width, f.height)
    world.ball(300, 80, 40)


def draw():
    f.background("ivory")
    world.update()
    world.draw()


f.run()
```

Read it from the top with a finger on each line.

- The first two lines fetch FunGround and its physics part. The last line, `f.run()`, starts the sketch. Every sketch here has them.
- `World(gravity=9.8)` makes a world with nothing in it, and the Earth's pull.
- `def setup():` starts a set of lines with a name. The lines that belong to it start with four spaces.
- `setup()` runs once, at the start. It makes the picture 600 wide and 400 high, puts walls round the edge, and adds one ball: 300 across, 80 down, 40 wide.
- `draw()` runs again and again, about 60 times a second. Each time it paints the background, moves the world on a little, and draws everything in it.

**Guess first:** you will put a `#` in front of `world.update()`. The computer skips a line that starts with `#`. What will you see?

**Change it:**

1. Put `#` in front of `world.update()`. Run.
2. Take that `#` away. Put one in front of `world.draw()`. Run.
3. Take it away again. Under the ball line, add a second ball. Start the line with four spaces, like the line above it:

```py
    world.ball(310, 20, 30)
```

**Compare:** without `update()` the ball hangs in the air. The world is there, but time does not move. Without `draw()` the world moves and you cannot see it.

**What you just did:** you met the three parts of every physics sketch. A **world** holds things, `update()` moves time on, and `draw()` shows you.

Many steps start again from this sketch. They call it "the empty world".

### Step 2 · Gravity · 8 minutes

**You will make:** a world where things fall up, fall sideways, or do not fall at all.

**Open it:** [the empty world][t01_empty_world].

**Guess first:** you will change `gravity=9.8` to `gravity=0`. What will the ball do?

**Change it:**

1. `gravity=0`. Run. Was your guess right? Nothing pulls the ball, and nothing has pushed it, so it stays where it is.
2. `gravity=-9.8`.
3. `gravity=(3, 9.8)`. Two numbers in brackets mean a pull sideways and a pull down. This one is a steady wind.

**Look and choose:** choose a gravity for "a windy day on the Moon". Which two numbers did you pick, and why?

**What you just did:** you set the world's **gravity**. It has a size and a direction, and every body in the world feels it. Put it back to `9.8` before you go on.

### Step 3 · A shelf · 10 minutes

**You will make:** a sloping shelf for the ball to land on.

**Open it:** [the empty world][t01_empty_world]. In `setup()`, under the ball line, add:

```py
    world.box(300, 250, 300, 16, fixed=True, angle=10)
```

The numbers are: 300 across and 250 down for the middle of the box, then 300 wide and 16 high. `angle=10` tilts it 10 degrees, the way a clock's hands turn.

**Guess first:** which way will the ball roll, left or right?

**Change it:**

1. Run it and see.
2. Change `angle=10` to `angle=-10`.
3. Guess, then take out `fixed=True,` and run it.

**Compare:** with `angle=10` the right end is lower, so the ball rolls to the right. Without `fixed=True` the shelf is one more thing that falls. It drops to the floor with the ball on top.

**What you just did:** you made a **fixed** body, one that never moves whatever hits it. Floors, walls and shelves are fixed. Every other **body** falls and can be knocked about.

### Step 4 · Bounce · 10 minutes

**You will make:** five balls, from a lump of clay to a perfect bouncer.

**Open it:** [five balls][t04_bounce]. Or, in the empty world, put these five lines where the ball line was:

```py
    world.ball(100, 60, 40, bounce=0)
    world.ball(200, 60, 40, bounce=0.25)
    world.ball(300, 60, 40, bounce=0.5)
    world.ball(400, 60, 40, bounce=0.75)
    world.ball(500, 60, 40, bounce=1)
```

**Guess first:** the middle ball keeps half of its speed each time it hits the floor. How high will its first bounce come back: half-way up? Put a finger on the screen where you think.

**Run it and compare.** The middle ball comes back about a quarter of the way, not half. The ball with 0.75 comes back a little more than half-way.

**Ask why:** half the speed gives a quarter of the height, because the height goes with the speed times itself: 0.5 × 0.5 = 0.25. Try it for 0.75.

**Change it:** the floor has a bounce too, and so far it has been 0. Guess what the clay ball will do, then change the walls line to:

```py
    world.walls(f.width, f.height, bounce=1)
```

All five balls now come right back up. When two things touch, the bouncier of the two decides.

<details><summary>After you have run it: what five balls look like</summary>

![Five red balls at five heights, the lowest on the left](images/tinkerer-04-bounce.png)

</details>

**What you just did:** you gave bodies a **material**. Bounce is the first part of it.

### Step 5 · Friction · 10 minutes

**You will make:** three ramps: ice, wood and rubber.

**Open it:** [three ramps][t05_friction]. The part that matters is in `setup()`:

```py
    world.box(300, 135, 360, 10, fixed=True, angle=20, friction=0)
    world.box(159, 60, 34, 34, angle=20, friction=0)         # ice on ice
    world.box(300, 225, 360, 10, fixed=True, angle=20, friction=0.3)
    world.box(159, 150, 34, 34, angle=20, friction=0.3)      # wood on wood
    world.box(300, 315, 360, 10, fixed=True, angle=20, friction=1)
    world.box(159, 240, 34, 34, angle=20, friction=1)        # rubber on rubber
```

![Three sloping ramps, each with a square block at its top end](images/tinkerer-05-friction.png)

**Guess first:** which blocks will slide? Which reaches the end of its ramp first?

**Run it and compare.** Count the seconds for each block. The ice block reaches the end in about two seconds, and the wood block in about five. The rubber block does not move.

**Change it:** put the rubber block on an ice ramp. In the fifth line, change `friction=1` to `friction=0`, and leave the block's own line alone. Guess first: will rubber slide on ice?

It slides as fast as the ice block. Both surfaces count. If one of them is ice, nothing grips.

**What you just did:** you set **friction**, the second part of a material. It says how much two surfaces grip each other: 0 is ice and 1 is rubber.

### Step 6 · Heavy and light · 10 minutes

**You will make:** a race between a light ball and a heavy ball, with a crate between them.

**Open it:** [heavy and light][t06_heavy_light].

```python
import funground as f
from funground_physics import World

world = World(gravity=9.8)


def setup():
    f.size(600, 400)
    world.walls(f.width, f.height)
    world.box(110, 318, 200, 10, fixed=True, angle=25)       # a slope on the left
    world.box(490, 318, 200, 10, fixed=True, angle=-25)      # the same slope on the right
    world.box(300, 360, 40, 40)                              # a crate in the middle
    world.ball(45, 220, 40, density=1)                       # the light ball
    world.ball(555, 220, 40, density=8).fill = "black"       # the heavy ball


def draw():
    f.background("ivory")
    world.update()
    world.draw()


f.run()
```

![A red ball on a slope at the left, a black ball on a slope at the right, and a crate on the floor between them](images/tinkerer-06-heavy-light.png)

`density=8` makes the black ball eight times as heavy as the red one. They are the same size.

**Guess first**, twice. Which ball reaches the crate first? Which way does the crate go?

**Run it and compare.** Then change it:

1. Make both balls `density=1`.
2. Make the black ball `density=20`.

**Ask why:** the two balls arrive together every time. Gravity speeds up a heavy thing and a light thing in the same way. Being heavy matters when things hit each other: the crate is pushed towards the light ball.

**What you just did:** you set **density**, the third part of a material. It says how heavy a body is for its size.

### Step 7 · Make a marble run · 20 minutes

**You will make:** a marble run of your own. A marble dropped in the top left corner must end in the bucket at the bottom right.

**Open it:** [the start of a marble run][t07_marble_run].

```python
import funground as f
from funground_physics import World

world = World(gravity=9.8)


def setup():
    f.size(600, 400)
    world.walls(f.width, f.height)
    world.box(200, 120, 260, 12, fixed=True, angle=12)       # shelf 1
    world.box(440, 350, 10, 60, fixed=True)                  # the bucket: two posts
    world.box(550, 350, 10, 60, fixed=True)


def draw():
    f.background("ivory")
    world.update()
    world.draw()


def mouse_pressed():                                         # funground calls this once for each click
    world.ball(f.mouse_x, f.mouse_y, 24, bounce=0.3, friction=0.2)


f.run()
```

There is one new thing. `def mouse_pressed():` starts a set of lines with a name, as `def setup():` does. funground runs `mouse_pressed()` once for every click. Here it drops a marble where you clicked.

**Your brief:**

- Add at least three shelves of your own. Copy the line for shelf 1 and change its numbers.
- The marble must touch every shelf on its way down.
- Choose the marble's `bounce` and `friction` to suit your run.

**Work in tiny steps.** Add one shelf. Run. Drop a marble and watch where it leaves the shelf. Put the next shelf under that spot.

**Guess first**, every time: where will the marble leave this shelf?

**Look and choose:** try a bouncy marble (`bounce=0.8`) and a clay one (`bounce=0`). Drop each five times. Which lands in the bucket more often? Keep that one.

**If it goes wrong:** a shelf needs `fixed=True`, or it falls. The picture is 600 wide and 400 high, so a shelf at 700 across is outside it.

**What you just did:** you designed with physics. You chose where things go and what they are made of, and you tested each choice.

**Half-way. You made** a marble run that is yours. Press **Share** in Play: it copies a link that holds your code. Paste the link somewhere safe.

## Part B · Reaching in

### Step 8 · A push · 8 minutes

**You will make:** a ball that jumps when you click.

**Open it:** [a ball you can kick][t08_push].

```python
import funground as f
from funground_physics import World

world = World(gravity=9.8)


def setup():
    global ball
    f.size(600, 400)
    world.walls(f.width, f.height)
    ball = world.ball(300, 80, 40, bounce=0.3)


def draw():
    f.background("ivory")
    world.update()
    world.draw()


def mouse_pressed():
    ball.push(0, -400)


f.run()
```

Two new things:

- `global ball` tells Python that the name `ball` belongs to the whole sketch. Without it, `mouse_pressed()` could not find the ball that `setup()` made.
- `ball.push(0, -400)` has two numbers: sideways, then down. On the screen, down is the positive way, so `-400` is a kick upwards.

**Guess first:** click again while the ball is still in the air. Will it jump a second time?

**Change it:**

1. `ball.push(0, -800)`.
2. `ball.push(300, 0)`.
3. A kick towards the mouse. The further away you click, the harder the kick:

```py
    ball.push(f.mouse_x - ball.x, f.mouse_y - ball.y)
```

**Look and choose:** which kick feels best to play with? Keep it.

**What you just did:** you gave a body a **push**, a sudden change of speed. It works at any moment, in the air too.

### Step 9 · Pick things up · 7 minutes

**You will make:** a tower you can knock down by throwing a ball at it.

**Open it:** [a tower and a ball][t09_drag]. It is the empty world with three crates, a ball, and one new line at the top of `draw()`:

```py
    world.drag(f.mouse_x, f.mouse_y, f.is_mouse_pressed)
```

**Guess first:** can you pull the bottom crate out and leave the other two standing? Can you pick up a wall?

**Try it.** Hold the mouse button down on a body, move, and let go to throw.

**Change it:** to watch a hit slowly, add this line at the end of `setup()`. Press Run to build the tower again.

```py
    world.speed = 0.3
```

**What you just did:** you reached into the world. `drag` ties a body to the mouse with a spring that you cannot see. Fixed bodies cannot be picked up.

## Part C · Joints

### Step 10 · A hinge · 10 minutes

**You will make:** a stick that swings.

**Open it:** [a stick on a pin][t10_hinge]. Or, in the empty world, put these two lines where the ball line was:

```py
    stick = world.box(370, 100, 140, 12)
    world.hinge(stick, None, 300, 100)
```

The stick is 140 long with its middle at 370, so its left end is at 300. The hinge pins the stick to the world at that end. `None` means "to the world itself, not to another body".

**Guess first:** where will the stick be after ten seconds?

**Run it and compare.** It swings, and it goes on swinging. Nothing in this world slows it down: there is no air, and the pin does not rub.

**Change it:**

1. Add some air. Under the hinge line, add `stick.drag = 1` (with four spaces in front). Now it settles, hanging straight down. This `drag` is not the mouse drag of step 9: on a body, the word means air that slows it.
2. Guess, then move the pin to the middle of the stick: change `300, 100` in the hinge line to `370, 100`.

**Compare:** pinned in the middle, the stick is balanced. It does not move until something hits it.

**What you just did:** you made a **joint**, a rule that ties two things together. A **hinge** pins a body at one point, so the body can only turn about that point.

### Step 11 · Rod, rope, spring · 12 minutes

**You will make:** three balls hanging from a beam, each by a different joint.

**Open it:** [three hanging balls][t11_rod_rope_spring].

```python
import funground as f
from funground_physics import World

world = World(gravity=9.8)


def setup():
    f.size(600, 400)
    world.walls(f.width, f.height)
    world.box(300, 40, 520, 12, fixed=True)                  # the beam
    a = world.ball(150, 200, 40)
    world.rod(a, None, 150, 200, 150, 46)
    b = world.ball(300, 200, 40)
    world.rope(b, None, 300, 200, 300, 46)
    c = world.ball(450, 200, 40)
    world.spring(c, None, 450, 200, 450, 46, stiffness=1.5, damping=0.05)


def draw():
    f.background("ivory")
    world.drag(f.mouse_x, f.mouse_y, f.is_mouse_pressed)
    world.update()
    world.draw()


f.run()
```

![Three balls hanging from a beam: the first on a thick line, the second on a dashed line, the third on a zigzag](images/tinkerer-11-rod-rope-spring.png)

The left ball hangs on a rod, the middle one on a rope, and the right one on a spring. In each joint line, the first pair of numbers is the point on the ball and the second pair is the point on the beam.

**Guess first:** you will drag each ball straight up to the beam, and then straight down to the floor. Which balls can be lifted? Which can be pulled lower? Write six answers.

**Try it and compare.**

**Change it:** in the spring line, change `stiffness=1.5` to `stiffness=4`. Then change `damping=0.05` to `damping=1`. Guess before each one.

**Look and choose:** which joint would you use for a swing in a park? For a bungee jump? For a lamp on a chain?

**What you just did:** you met three more joints. A **rod** keeps two points the same distance apart. A **rope** stops them going further apart, but it can go slack. A **spring** pulls them back to its length, and bounces. `stiffness` is how many times a second it bounces, and `damping` is how quickly the bouncing dies away.

### Step 12 · A bridge · 12 minutes

**You will make:** a rope bridge break, at the place you predict.

**Open it:** [the bridge][05_bridge]. Play on the test site is known to run this sketch.

It is longer than anything you have seen so far. You do not need to read all of it. Find these lines:

```py
    for i in range(n):
        plank = world.box(left + width * (i + 0.5), 190, width - 2, 10, friction=0.9)
        plank.fill = "burlywood"
        links.append(world.hinge(plank, previous, left + width * i, 190))
        previous = plank
```

`for` repeats the lines under it, here 20 times. Each time it makes one plank and hinges it to the plank before.

**Try it:** click to drop crates on the bridge. The first click also gives the keys to the picture. Press **w** to drop a heavy weight where the mouse is.

**Guess first:** you will slide "breaking force" down to about 300, and then drop a heavy weight on the middle. Where will the bridge break: under the weight, or at an end?

**Run it and compare.** Read the words at the top of the picture: they show the strongest pull on any joint. If nothing breaks, slide a little lower and drop another weight.

**Ask why:** each end joint holds up everything between it and the middle. The joints in the middle only hold their neighbours.

**Change it:** find `left, right, n = 120, 640, 20` and change `20` to `8`. Fewer, longer planks: will the strongest pull be bigger or smaller? Put the slider back up first.

**What you just did:** you saw that many joints make a structure, and that every joint can say how hard it is being pulled.

### Step 13 · A motor · 10 minutes

**You will make:** a bat that spins by itself and hits marbles.

**Open it:** [a spinning bat][t13_motor]. In `setup()` it has:

```py
    bat = world.box(300, 250, 200, 14)
    world.hinge(bat, None, 300, 250, motor_speed=180, strength=50)
```

The bat is pinned at its middle. `motor_speed=180` asks for 180 degrees a second, which is half a turn. `strength` is how hard the motor can push to keep that speed. Click to drop marbles.

**Guess first:** which way will it turn, like a clock's hands or the other way?

**Change it:**

1. `motor_speed=-180`.
2. `motor_speed=720`.
3. Guess, then set `strength=2` and drop three marbles on the bat.

**Compare:** a speed above zero turns the bat the way a clock's hands go. A weak motor cannot keep its speed: it is slow to get going, and a marble on the end of the bat slows it down.

**What you just did:** you added a **motor** to a hinge. A motor has a speed it aims for and a limit on its strength.

### Step 14 · A key works the motor · 8 minutes

**You will make:** a bat that swings up while you hold the left arrow key.

**Open it:** [a flipper][t14_flipper].

```python
import funground as f
from funground_physics import World

world = World(gravity=9.8)


def setup():
    global flipper
    f.size(600, 400)
    world.walls(f.width, f.height)
    bat = world.box(260, 300, 120, 14)
    flipper = world.hinge(bat, None, 200, 300, limits=(-45, 20), motor_speed=300, strength=300)


def draw():
    f.background("ivory")
    if f.key_down("left"):
        flipper.motor_speed = -900                           # swing up, fast
    else:
        flipper.motor_speed = 300                            # fall back
    world.update()
    world.draw()


def mouse_pressed():
    world.ball(f.mouse_x, f.mouse_y, 24, bounce=0.4, bullet=True)


f.run()
```

Two new things, both in `draw()`:

- `f.key_down("left")` is true for as long as you hold the left arrow key.
- `if` and `else` choose between two things. While the key is down, the motor swings the bat up fast. Otherwise it lets the bat fall back.

**Try it:** click above the bat to drop a marble. The click also gives the keys to the picture. Hit the marble with the bat. Can you reach the ceiling?

**Guess first:** you will swap the two speeds, so that `300` is under `if` and `-900` is under `else`. Where will the bat rest when you are not touching the key?

**Change it:**

1. Swap the two speeds and run it. Now the bat rests up, and the key lets it down. Swap them back.
2. Make the swing slower: `-200` in place of `-900`. Try five marbles. Then try `-2000`.

**Look and choose:** which speed feels best under your finger? Keep it.

**What you just did:** you changed a motor while the sketch was running. A key now works a machine.

### Step 15 · Limits · 7 minutes

**You will make:** a flipper like the ones in a pinball machine: a bat that stops where you say.

**Open it:** stay in the sketch of step 14, or open [a flipper][t14_flipper] again. Find this line in `setup()`:

```py
    flipper = world.hinge(bat, None, 200, 300, limits=(-45, 20), motor_speed=300, strength=300)
```

`limits=(-45, 20)` stops the hinge. The bat may turn 45 degrees up and 20 degrees down from where it started, and no further.

**Guess first:** what will the bat do with no limits? Take out `limits=(-45, 20),` and run it. Then hold the key.

**Compare:** the bat drops to the floor, and the key swings it right over to the other side. Put the limits back.

**Change it:** try `limits=(-90, 0)`. Which limits make the best flipper? Keep them.

One more word in this sketch is `bullet=True`, in the line that makes a marble. It is for small, fast bodies. The world checks their whole path, so that they cannot pass through a thin bat between two moments.

**What you just did:** you gave a hinge **limits**. A hinge with limits, a motor and a key is a flipper.

## Part D · Your own toy

### Step 16 · When things touch · 10 minutes

**You will make:** a bumper that kicks a marble away and counts points.

**Open it:** [a bumper][t16_touch].

```python
import funground as f
from funground_physics import World

world = World(gravity=9.8)
score = 0


def setup():
    global bumper
    f.size(600, 400)
    world.walls(f.width, f.height)
    bumper = world.ball(300, 300, 70, fixed=True, bounce=1.2)
    bumper.fill = "deepskyblue"
    world.on_touch = touched


def touched(a, b):                                           # the world calls this when two bodies begin to touch
    global score
    if a == bumper or b == bumper:
        score = score + 10


def draw():
    f.background("ivory")
    world.update()
    world.draw()
    f.fill("black")
    f.text_size(18)
    f.text("score " + str(score), 30, 50)


def mouse_pressed():
    world.ball(f.mouse_x, f.mouse_y, 24, bounce=0.4)


f.run()
```

Two new things:

- `world.on_touch = touched` asks the world to run your `touched(a, b)` every time two bodies begin to touch. `a` and `b` are the two bodies.
- `bounce=1.2` is more than 1, so the bumper sends a marble away faster than it arrived. No real material does that. A pinball bumper has a kicker inside it.

**Guess first:** drop a marble from the top of the picture, straight above the bumper. Will it come back up as high as it started?

**Run it and compare.** It comes back higher than it started, and hits the ceiling.

**Change it:**

1. Change `score + 10` to a number of your own.
2. `bounce=2`. Is that more fun, or too wild?

**What you just did:** you used an **event**. The world tells your code when something happens, and your code decides what it means.

### Step 17 · Make your own toy · 25 minutes

**You will make:** a small physics toy of your own, one that somebody else can play with.

**Choose a brief**, or invent your own:

| Brief | What it is | Start from |
|---|---|---|
| A. Knock-down | A tower, and something to knock it over: a heavy ball on a rope, or a ball you throw | the tower of step 9 |
| B. Bat and bumper | A spinning bat, a bumper and a score. Who scores most with ten marbles? | the bumper of step 16; add the two bat lines of step 13 |
| C. Marble run, part two | Your marble run from step 7, with one part that moves by itself | your marble run link; add the two bat lines of step 13 |

**Three rules:**

1. Use at least one joint.
2. Choose at least one material on purpose: a bounce, a friction or a density.
3. Someone else must be able to play with it.

**How to go about it:**

1. Draw it on paper first, in a box 600 wide and 400 high. Two minutes is enough.
2. Start from the sketch in the table, or from the empty world. Change every number you copy: the place, the size, the speed.
3. Add one thing at a time. Guess, run, compare.

You have met every line you need. For brief A, a heavy ball on a rope looks like this in `setup()`:

```py
    world.box(300, 26, 520, 12, fixed=True)                  # a beam to hang things from
    ball = world.ball(80, 200, 50, density=8)                # a heavy ball, held out to the left
    world.rope(ball, None, 80, 200, 300, 32)                 # on a rope from the beam
```

| You want | Look back at |
|---|---|
| A shelf or a wall | step 3 |
| A marble on every click | step 7 |
| To pick things up and throw them | step 9 |
| Something that swings | steps 10 and 11 |
| Something that turns by itself | step 13 |
| Something a key controls | steps 14 and 15 |
| A score | step 16 |

**Look and choose:** when it works, make one change and compare it with the version before. Keep the better one. Write down one choice and your reason. For example: "I gave the ball density 8, because with density 1 it bounced off the tower."

### Step 18 · Show it · 5 minutes

Press **Share** and keep the link. Anyone who opens the link sees your code, so keep your own name out of it. Let someone play with your toy. Tell them one choice you made, and why.

**You have done it when** you can explain one choice you made.

---

**You made:** a marble run and a physics toy, both your own.

**You can now:** build a world from nothing, give bodies a material, push them, join them with hinges, rods, ropes and springs, drive a hinge with a motor, and count what touches what.

**Next:** [Maker · 3 days](maker-3-days.md). You design and build your own pinball table.

## Words you met

| Word | Means |
|---|---|
| **world** | the place that holds every body and moves time on |
| **body** | a thing in the world that can move, turn and hit other things |
| **fixed** | a body that never moves: a floor, a wall, a shelf |
| **gravity** | the pull that every body feels |
| **bounce** | how much speed a body keeps after a hit: 0 is none, 1 is all |
| **friction** | how much two surfaces grip: 0 is ice, 1 is rubber |
| **density** | how heavy a body is for its size |
| **push** | a sudden change of a body's speed |
| **joint** | a rule that ties two bodies together |
| **hinge** | a joint that pins a body at one point, so that it can only turn |
| **motor** | a hinge that turns by itself, up to its strength |
| **limits** | the angles a hinge may not turn past |
| **event** | something the world tells your code about, such as two bodies touching |

[05_bridge]: https://funground-hq-test.github.io/play/#code=fVXBjts2EL3rKwbaQ6lUUR1nd7O7hQoURYue9hQgh6IwaHFkM6ZJgaRWVoN8V-_9sg5JWda6RQRYlobDN_PeDEc3sLqDf_6Gn8GaDmFrpdjhExy5HuGzkdo7ej4gcHDe9o3vLVbZTXYDHwfUfoROcX1wJSBv9rCXeocCvAG_R9B48iXsud7BFv2AqMEPBhol29ZV8OsL2ikGSAfOtPSvQ6AjVwoGPpZkDEgULeUFju8c9FqghQHlbu9ByZicRa7AaKzgFyWbQ0hBECFoLPfofoTOonMwzHYOe-Qv4xmFCdROEp2HJwqWbF4e0UU3SeFaY0GSGE7-hUUFvwemDhquKTXkh6dEpCK3BsGjUrTVDMTeiqQNJRdobpF2QtcrhaKkWFwLmLWe7HEXxfSkXVTSKUnv3znIY7CAEAPlAdHi0bygqLJMHjtjPbS93lnTB2AHbdZac7zYNt1-dLJxMDl_MlaJLBvCH9Tple0skfZj_Vg9FJmSVGBa-uPPLMsEtuDQ9x0rnjKga6fMlqQ_5xVtbRVUYh_uVyXcrldFNM6Z17Te0IvHTeLF1ityfL8K93d34a74FlV9RRbYc5EnrJhtNVCbONZWgxR-XxLqPhZu6bI1J3afwAl7Tbd1uLXyhKL-aHss4D_XTZT80qlXcB9W38SL3gpb6nwbsilBE-Poen8b_FcJL-RMCyw6wdu4pYAfQMdlatcXafog-zM1TlI1dGA4IZZOFDI9FSC6h0NIvpcsAxx8P4V5A0zSy6q6KyjrR8oi2d_Cmt5D_lY2Xhpdr6rH4jVq1Uo6jDV1Xm_VOBgj8tkhdkbFuw61YCl2nAAs7ixnFiVcpSNjGsUi1IVv3Jt9G37GDeLMQl8gg1SnIBVb34VqPdCNGmuhWBgCmzgc2IkqQz2aeltYPpxbu622vDmkY8NyFYI0I9everDvRMC4hJ3mmabsnWeRwiKsbF_NiZ_mU1G9cNUjW7iGK_mmA86KV0tJnGkp-i3TijTS-K5_48pNfdnGarJ8q4hYfrZps6HZbg4zjcrT5N7EM_zu_dLG2nz6JuyNEpT2E3xRqCeaX4NjQAqjMc0y0GYgnyM_MfZ5Ih1VSgqFXSWQ7rxXvqb6VKv2Kzzn5ZLq-pamyKJAy8KNk2DR8OoAhMWwL_0WDf5QXHZEOcrpOWkQWr1D2-cl5I4LoXBrzaDzKfyR2g438WuC4lyuRU5tlTxOYR6lx_Gc-gHH653UD21Fdqgp7JBfqj99l2ZGNOr-F5vo3QcF49erfiiuAObTK-SRhvoYaLSV7TUrsn8B
[t01_empty_world]: https://funground-hq-test.github.io/play/#code=TY7BCsMgEETvfoX0pBBEaClpId_RYzFRozSJYdVI-vU1kZLsZdnhzczacXYQsI5TDy5OEguPNdLgxkN7z2b1tvPYFvjlYJAIpW3hppykB7HYsDYPVlOEkFQaexXiTOgT4TyaeftV5M55hW-c013cI1gSw-CJZsnKYKpMGmV7E85ImxFy3bz17v9XSBDpaGhF9ykvk4tdHKyXc0acpQiKnKViz1maQZwIRT8
[t04_bounce]: https://funground-hq-test.github.io/play/#code=bdBdC4MgFAbge3_FYVcGIW6r9gH9jl0OSy1ZZfixaL9-rhgF5Y14eN6DvKrttXEgfVcZ7TsOzIJE0uh2mT37erSqtKBm_NCm4QgNvwvy-Ykrw97KjfmNXCOEEBcSrHC-x9EdQTiSWPUROKM0hoTSaBpOK8jAmsZiSQbFXR0HWQtV1W5NikDw8ZfNpnwMRfhZKXK6Uac9RU7pBp534dYlu-6yhekOPP7L4IYNSxcFK19zufig3tqMh_U233PmBF6P5njYJYnxHY7QFw
[t05_friction]: https://funground-hq-test.github.io/play/#code=lZLbasMwDIbv_RSivXEghBza0g7yFoNdDieWE9PUDrLTtHv6xc1KOwgbNQjJv3X4MNKn3pIHNZiG7GAkCAeKKbKnh_bZt1enawd6Tv6w1EnGxuCgnK-8IXHW_loekn3EGJOowKEfeh69MZiOSpz-Qr5L0xg2aRrdxFuLZBRd57hKRi19G0-ZLeqm9XPKGnxLiEDi1LsYUNQteN15lJCnILGZHid91L4FAVVn6yMYFATaO_C2BzTyaVZlL7wIDFmxjaHYhWgypS8oy3caMAZhmg7LPKika6-tKX_hhhbZ9hBDKC42sy0Wwf2sQdcI1gS3BJPnr8AkxSJOtv2HZ6q744zWysAT_BJQkb0AlC3i5Ju_cbLo8Ts0VBVSAJqjnwWSJMbH_lSiPs4LyVf6bOm6ep479FJ45M_SXD71UgkNhkfsGw
[t06_heavy_light]: https://funground-hq-test.github.io/play/#code=jZLdasMwDIXv_RQivXEgC0n_aAd5i8Euh1vLiZkTB9tpmj397Hhb07LBBMZISB9HPpZtr40DMXS10UPHgVkQRBjd3mpvfTNZebYgY_OrNooTMoYLqpjS2rCLdFN1zA8pIYSjAItu6Gn6TMCHyK38QLovigy2RZHOxRmRj0wpS0U-Su6azHc2KOvGLVtO-krL0o9uykMG6wAJmZBX5NWLGTAD1tUKq_UuhRgrYGCV7hF0B65BUCjcA3J7_Afy6Ye5mjmWtXhPNkHuA3oTgJv9vG0437L-iKD2bJhDkJHZSs4VLqH-leh256Wuv6AcOxuevEz_hM57B3UQxh9pu91vuEOaC6mUdzY5KXZ-T-5oDbLLFGnRZW7YeDP55Afir6GJvGgzJUsbh577FemyFMc9S-Rm6GhKPgE
[t07_marble_run]: https://funground-hq-test.github.io/play/#code=jZHbasMwDIbv_RSivXEghDRNx1bIWwx2WRxbTkzTOPjQNHv62XVHQy_GBD7Jvz5bkrpM2jiQfuyM9qMAZkESafTl6TtN_WIVt6CS-EubQRAyxwWadKSdYVflluajeM8IIQIlWHR-otmRQDBZWPWN9K0sc6jLMrs774hiZsNgqSxmJVyfB2WPquvdWtLqG61i6K4KU_V23wWpuqFoPo3HHNjYDdjsqgySbcH2OEjYvWDqOgTvD5EQRiQ9Kb-xK9uC6xFaz8_ojuBmDZO2zr5AD4c_oI9yCMPmZzVaxs-pvHSjrtosm3W-fhLMIV27UviDddHe4mkyaC2KAIX_2nbVah7rHtJTFvTIEaQ2gIz3wAfFz-sMgzD0Jz16ix1K2yW0os6hDTSOTVnsw5VR3Ck9hlMVPysL40eakR8
[t08_push]: https://funground-hq-test.github.io/play/#code=TU9di8MgEHz3Vyx9MpAToUfpHeR39LHYqFEuieJqQ-7Xnx8XWmGRGWZnZu3iXYig0zoFl1YJAkETHdzy4u7e7GhHBNvENxdmSchWPhgapFMQTxv34YtdO0KIVBpQxeRp900gv2l2DzFDnrlizdD-KnrhvIdPzrtKVku2ZQ1SzTYro-mz0ig7mdgkxSCHNmUB9FwsrtWmh0cuPKqBs_PRQgaxHSV03hh_2lX0ZJ8u7Kf35OSliIq-U23932txCdXdB4Wo5GFaSjCf0NCc_1FvIUSzkFbakT8
[t09_drag]: https://funground-hq-test.github.io/play/#code=fVDbboMwDH3PV1jdS5BQxEpbtZP4jj2iQByIBgTlUsq-foFoAk1ofkh8OT62j-pHbRxIPzRG-0EAtyCJNLrfcuXYzlbVFlQEf2rTCUKm5YMihrQx_KncXDzYPSGECJRg0fmRJh8Egklm1TfSW5alcMmyZE2uFGziXWepZJMSrk0DskXVtG4PqfSLXq6hNb-F57pyJPCvvQEHpyc0oCW41iBCbbhDe0h73miP6uf7cT1sTt-X3jzelUIVFKuxyFj-K4MwfNpUqHj9FWWlJ_XUZj7tCQO2CUr02lssX4sW0Z0XV9kyRqNBa1HsG_0owm30D1eYG5aQzPiBJuQH
[t10_hinge]: https://funground-hq-test.github.io/play/#code=bZBNbsMgEIX3nGKUbrBkWaSJ-iflCt12WREzmFEcsGCI656-tokULzoL0Dy9-YYHXYcQGWz2XQzZG9AJrLAxXB_a9-CmRG0CKuavEHsjxLhccCqt7KK-EU-n9-atEkIYtJCQ8yCrDwFz2SbRL8oXpWo4KlWt4opoRt33SdpmJMOunp0OqXNcLImpvcxbivUcfuThdUbsF87-uBzPW5Yj36Fch2r4DB5rOKjir-D_eoKBPLDD-y4Oa1PiaQbiBD1aBvTmnsxEPT6CnXV7KT8ld3QLcdptX5QHoxnlVirjM8s2MXtZiT8
[t11_rod_rope_spring]: https://funground-hq-test.github.io/play/#code=dZHLbsMgEEX3fMUo3WDJQk4aR20l_0JXlbqMsAEbNTaIRxz36zsxSeP0wQIGdOfci0b31rgAKg6tM3EQwD0oopzpb297201eNx50Er8bdxCEjOcDqnSlreNHHabqmT1lhBAhFXgZoqXZCwFcinn9KemuKHLYFkU2P84INvLDwVPFRi1Cl6Oyk7rtwlJSmxN9TK05lBvc1htU6pMU1ZuLMoNf6wFCJ6GWvJ85HJNeWGhH1yUyNom4NHJGUJ7DqxkkenyL5mq7S8r6HjXn-hNlJa2vrJsq_ePCau5Z239ieev00NLmSlvoUrIcfNBKDdL7as3KHATvLbZUBSvK60CE4-NtHjVvPtKA6UofjZtWS0fUtjiT3kQv96fzVFI5nUvt9-lmHRpKsWyMVvAg6Q8W-mIIxVwcaEa-AA
[t13_motor]: https://funground-hq-test.github.io/play/#code=TVDLbsMgELzzFSgnLFkWaeMqreRf6LVHC5vFoNqAeMRxv74QEtkcYHc0OzuDWqxxAYuoJ2ei5ph5LJBwZtmx3srNq9FjVcg_xs0coTU_uCstmRy7qbB1n821QghxENhDiJZUXwinIxqv_oB8UFrjC6XVA3xINCubZ09EsyoeZJ2YEtQkQ6EMLKQdhTiYO3nPAm9tvnJ1vhyVpNITkDRS42-jocY7ezHBuN5bAN6drwnwwYGeguxa-jLMHVt3vwMbf8sHkJO6Gbedjqui5SwAOUJl_Km1mOihtw68B_4SfcZIeVPcwrjnwKXcst8aD2nlCB1t2qwlGhc1qdA_
[t14_flipper]: https://funground-hq-test.github.io/play/#code=hVHLboMwELzzFSt6MRJBNE2jphK_0FOlHiMTr8GKwZYfIfTra2PS5tLWBz_Ws7M7s2LQyjjgfuyM8iMDaoFn3KjhJ3bU_WzFyYJI4A9lJMuyKR7QpCfpDL0INzeH6qXIsowhB4vOa1K8ZhBWJ1VLJXAptEazhHhlxSeSfV2XsKvrYgkurNVEpbSEV5Ngri8DskfR9S5BWupC2QRs1ZVs94HgKbI8buO2S7C11De0F2OHJCSX8KZGLGFb3_KkGISzDdnsnmO4KGFQTpmj1YisWSDWGRw718fXTSAzdLrp41VLT-dkGMnFRZk5T30IHj7POB-ZmkaSS-QuX5Pu2qzuKoaWN4e6ht_XA9gpyAGvgznUuoUNpcX_eJ_-pA28PDgPUcrdNLxm1CG5H1CSvvowKG_xqA1ai-xmyDqfQBfmmBDXOMl0nYPPuxLaYNcJm7qKdy8luubdeIzEvDJ-JEX2BQ
[t16_touch]: https://funground-hq-test.github.io/play/#code=jVLLbqQwELz7K1rkYhRkMdlJNhuJv4i0xxHgNljxYORHGPbrt7GHhGMsQdNFd7ldZX2drQug4jQ4GycJrQfFlLPXb-wyj6vXvQedi_9aZyRjyxagySkfXPupw9r8Ea8l8711SL9qxphEBR5DnHn5xoDWYGzXGujidUaXECW8_of8pa4rONd1mcBEL5bWGM-VWLQMY0WVI-phDLkkU9A-uZZYDf-1kaTXb3qUvqFs3l3ECjo6S4_NSTwdu4XSxhBFIRFn_7F2JmJxGMBOl2BjP1JJiijvZ7pnvCXm8g1-vh4gjJjZod-OR7n2sIw4QVgszSk1euhw0ATYvNFRuaRuArSCFppmF8I66L7TrPa2djtyfITT7ot07bLboki__iM7zgv9ad1aHJ2Is2wD8iOU2-_dm4686AyRFDsW8BYuydvT6xHjRR6loGF8cDxl5eZbBc_kf57uaqPHy-zQe9L5PubBaiVyxW27F_lzreDp_GV1Lc4blxIuTrxk_wE
