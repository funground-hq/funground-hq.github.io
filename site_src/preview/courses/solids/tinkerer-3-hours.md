---
robots: noindex
search:
  exclude: true
title: "Solids · Tinkerer · 3 hours"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../index.md).

# Solids · Tinkerer · 3 hours

**You will make:** a small figure built from shapes, and then a desk tidy with holes that fit your own pencils.

**You need:** a computer with a browser, a ruler marked in millimetres, a pencil and paper, and a few small things from your desk. Nothing to install, no account, no printer. Do [Curious · 30 minutes](curious-30-minutes.md) first.

**Who it is for:** learners of 12 and over. If you are younger, do it with an adult.

**Keeping your work:** a sketch you opened from a link is not kept for long. To keep one, open **File** in Play and choose **Keep as my sketch**. Play keeps it in this browser, under "My sketches", and calls it "Shared sketch". Choose **File**, **Rename** to give it a name. **File**, **Duplicate** makes a copy and opens the copy, so you can change the copy and still have the first one. On a computer you share, also choose **File**, **Download .py**.

> Solids are on the test site only. They are not on the real site yet. The "Open it" links go to Play on the test site and hold the code shown here. They were opened and run in the test site's Play on 22 December 2026, on a computer, by an automated browser (see [the link check](https://github.com/funground-hq/funground-product/blob/main/ux/courses/play-link-check-2026-12-22.md)). What is said about Play's File menu was read in Play's code, not tried.

There are 16 steps in five parts. Take a break between parts. Every step follows the same loop: **look, predict, make, compare, choose, extend.** In a step, "Guess first" is where you predict, and "Look and choose" is where you compare and choose.

| Part | Steps | You find out | Time |
|---|---|---|---|
| 1 | 1 to 3 | where things are | 25 minutes |
| 2 | 4 and 5 | how big things are | 20 minutes |
| 3 | 6 to 8 | how to build from shapes | 40 minutes |
| 4 | 9 to 11 | how to turn and copy | 30 minutes |
| 5 | 12 to 16 | how to cut and join | 65 minutes |

Each sketch has two halves. You change the top half. The bottom half, under the dashed line, draws three rulers and opens the window. It is the same every time, and you can leave it alone. The dashed line is the line that starts `# ----`.

Play runs your sketch again a moment after you stop typing. So say your guess *before* you type.

## Part 1 · Where things are

### Step 1 · Slide along the red ruler · 8 minutes

**You will make:** a cube that slides along a ruler.

**Open it:** [the cube and three rulers, in Play](https://funground-hq-test.github.io/play/#code=jZLdbsIwDIXv8xQWu2m10jF-pgmpT4LQFFoXItIEOckKPP2cdAPGuFiUqIp98vnUieoOljy0wWzJBtOAdNCKlmx3E1ODyFmtGiHqsEGohl25scdsOilgWLnwO2W2nI2i0pM0TkuPGWfjzIWr0cTTqywpCxg1kvaWhVsc5WshnmDMA_wOeREiUNBIDiT7iMFemcb2S9AoP6MEHYJWBl10ztsTSMLEuNQavs9c8-r5NfrlmZdk-2xewLFi-78dj-fRMlusSXXOmlFeCLgfN0zmJeyFebpjJuA306Hc8u_9B5q4F-j5AfTilOxJ6o0OQy8bbMGhD4csX6YibenUGbO3CbuYL_g6kqQh2V8VG1nvh3vPRv1OeUalzGApaVf8RiyBK6AGZYb-rguYRex0umB2fA4-kKnasrPB4ccRxpznoNK-mk34Nn4yJ3iB9z89qK22VK3qB4XYdVtSMFkuvgA). Press **Run**. Or copy this code into Play:

```python
import funground as f
from funground import solid

cube = solid.box(20, 20, 20)
thing = cube.translate(0, 0, 0)
scene = [(thing, "darkorange")]

# ---- the three rulers and the window: leave these lines as they are ----
scene = scene + [(solid.box(10, 2, 2).row(4, x=20).translate(0, -4, 0), "crimson"),
                 (solid.box(2, 10, 2).row(4, y=20).translate(-4, 0, 0), "seagreen"),
                 (solid.box(2, 2, 10).row(4, z=20).translate(-4, -4, 0), "royalblue")]

def setup():
    f.size(600, 450)

def draw():
    f.background("white")
    solid.draw([s for s, c in scene], 300, 225, 420, turn=f.mouse_x - 30, tilt=30 + f.mouse_y / 8,
               color=[c for s, c in scene])

f.run()
```

Move the mouse across the picture to turn it. Move the mouse down to look from above. The three striped rulers meet at one corner. On each ruler, a stripe is 10 millimetres long, and so is a gap.

**Guess first:** in `translate(0, 0, 0)` you will change the first `0` to `40`. Along which ruler will the cube slide: red, green or blue?

**Change it:**

1. Make it `translate(40, 0, 0)`. Run.
2. Try `60`. Count the stripes and gaps from the corner to the cube.

**Look and choose:** turn the picture. The rulers turn with the cube, so the cube is still beside the red ruler. Then put the cube where you like along the red ruler, with a number of your own.

**What you just did:** you moved a solid. `translate` slides a thing without changing its size. The first number slides it along the red ruler. That direction is called **x**.

### Step 2 · Away and up · 10 minutes

**You will make:** a cube that floats in the air.

**Open it:** carry on with your sketch.

**Guess first:** the second number belongs to one of the other rulers, and the third number to the last one. Which is which?

**Change it:**

1. `translate(0, 40, 0)`. Run.
2. `translate(0, 0, 40)`. Run.
3. `translate(40, 40, 40)`. Run, then turn the picture until you can see that the cube touches nothing.

**Look and choose:** from which side is it easiest to see how high the cube is? Keep that view in mind: you will use it again.

**What you just did:** you used all three directions. The green ruler is **y**: it goes away from you. The blue ruler is **z**: it goes up. Three numbers, (x, y, z), are the address of a place in space. The corner where the rulers meet is (0, 0, 0). It is called the **origin**.

![A cube beside the red ruler, with the three rulers marked x, y and z](images/tinkerer-rulers.png)

### Step 3 · The other side of zero · 7 minutes

**You will make:** a cube on the far side of the rulers.

**Open it:** carry on.

**Guess first:** where will `translate(-30, 0, 0)` put the cube?

**Change it:**

1. `translate(-30, 0, 0)`. Run.
2. `translate(0, 0, -10)`. Run. The cube sinks below the rulers.
3. Put the cube anywhere you like, with one number below zero.

**Look and choose:** a 3D printer is a machine that builds a real object out of melted plastic, one thin layer on top of another. It builds upward from a flat plate called the **bed**. The bed is at z = 0. Which of your cubes could a printer start on the bed?

**What you just did:** you used negative numbers. A number below zero is a place on the other side of the origin.

## Part 2 · How big things are

### Step 4 · Measure something real · 10 minutes

**You will make:** a block the size of your own eraser.

**Open it:** carry on. Change the two lines that make `cube` and `thing` into this one line:

```py
thing = solid.box(50, 22, 3)
```

**Guess first:** find a small box-shaped thing: an eraser, a matchbox, a sharpener. Before you measure it, guess its three sizes in millimetres. Write them down.

**Change it:**

1. Run the sketch as it is. The block is 50 along the red ruler, 22 along the green one and 3 up.
2. Measure your thing with a real ruler: how wide, how deep, how tall.
3. Type your three numbers into `solid.box`. Run.

**Look and choose:** hold your thing next to the screen and turn the picture to match. If one side looks wrong, measure that side again. How close were your guesses?

**What you just did:** you described a real thing with three measurements. `solid.box(width, depth, height)` takes them in millimetres: width along x, depth along y, height along z. A box starts with one corner on the origin.

### Step 5 · Across a circle · 10 minutes

**You will make:** a coin and a stick, from the same shape.

**Open it:** carry on. Change the `thing` line to:

```py
thing = solid.cylinder(2, 25)
```

A cylinder is a round shape with two flat ends, like a tin or a coin.

**Guess first:** is `solid.cylinder(2, 25)` a flat coin or a thin stick?

**Change it:**

1. Run it and see.
2. Swap the numbers: `solid.cylinder(25, 2)`. Run.
3. Measure a real coin, or your pencil: how far across, and how tall or thick. Make it.

**Look and choose:** look from above. Where is the origin: at the edge of the cylinder, or in its middle?

**What you just did:** you made a round solid. The first number is its height. The second is its **diameter**: the distance across the circle, through the middle. A cylinder starts with the middle of its bottom on the origin, not a corner.

## Part 3 · Building from shapes

### Step 6 · One shape on another · 10 minutes

**You will make:** a body with a head that sits on it.

**Open it:** [the body and the head, in Play](https://funground-hq-test.github.io/play/#code=jZLdTsMwDIXv-xRWuUlFV8o2EELqk0wIpY27RWQJclK68vQ4KewPLogUVbFPvxzH1vt3RwH6wW7JDVaB9NBnPbn9WUzPIu-MVlnWOjVBM5-q1h3Eqi5hyXtdF9kOpbpIxsT9YxQUVSBpvZEBxQMHSmC979Ai_7AREVtCriS9OdZtMS9KEJHH0a0zKi9esuwGFrwg7JA3IQINBsmDZJsxOGqr3PgMBuVHlKBHMNqij4XxcQJJmBjHq-fvLVs4ub6vk8FlUZEbxbqEQ3NZAOcX61gBm-tI772z7DeD63XGZF7CHpnTFTMBv5ke5ZbL-w80cY_Qzz-gR6fkJmlaM2B6S4U9eAzDuyie0yV95fUnisc6NvOBu5MkiuR4UrSye5vHQuTjTgdGpcxsKWk3PEKOwJfQgbbz-76UsIrY5ZJbv45DEQayTV_t3eDx9QALiGMUtAnNquZu_GQmuIOnX2_QOeOo2XR_XMSu-4oGK4rsCw). Or copy this code:

```python
import funground as f
from funground import solid

body = solid.box(30, 20, 40)
head = solid.box(20, 16, 20).translate(5, 2, 0)
scene = [(body, "darkorange"), (head, "gold")]

# ---- the three rulers and the window: leave these lines as they are ----
scene = scene + [(solid.box(10, 2, 2).row(4, x=20).translate(0, -4, 0), "crimson"),
                 (solid.box(2, 10, 2).row(4, y=20).translate(-4, 0, 0), "seagreen"),
                 (solid.box(2, 2, 10).row(4, z=20).translate(-4, -4, 0), "royalblue")]

def setup():
    f.size(600, 450)

def draw():
    f.background("white")
    solid.draw([s for s, c in scene], 300, 225, 420, turn=f.mouse_x - 30, tilt=30 + f.mouse_y / 8,
               color=[c for s, c in scene])

f.run()
```

`scene` is the list of things to show. Each one is a pair in round brackets: a solid, then its colour.

**Guess first:** the head is hidden inside the body. Which number, in place of the last `0`, will make the head sit on top of the body?

**Change it:** change only the last number of `translate(5, 2, 0)`.

1. Try `60`.
2. Try `30`.
3. Try your guess. Is there a gap under the head? Is any of it sunk in? If so, look at the body's height: `solid.box(30, 20, 40)` is 40 tall.

**Look and choose:** you have seen a head that floats, a head that is half sunk in, and a head that sits. Which could be printed in one piece? Keep that one.

**What you just did:** you stacked two shapes. To stand one shape on another, lift it by the height of the one below.

### Step 7 · A ball and a cone · 10 minutes

**You will make:** a round head with a pointed hat.

**Open it:** carry on. Change the `head` line to:

```py
head = solid.sphere(24).translate(15, 10, 40)
```

A sphere is a ball. Its one number is how far across it is.

**Guess first:** the ball is 24 across and you lifted it by 40, the height of the body. Will it sit on top, or sink in?

**Change it:**

1. Run it and see. Half of the ball is inside the body. Half of 24 is 12, so change `40` to `52`. Now the ball touches the body at one point.
2. Add a hat: a cone. A cylinder whose top is 0 across comes to a point. Put this line under the `head` line:

    ```py
    hat = solid.cylinder(14, 18, top_diameter=0).translate(15, 10, 60)
    ```

3. Add the hat to the scene, so it is shown: `scene = [(body, "darkorange"), (head, "gold"), (hat, "crimson")]`. Run.

**Look and choose:** try `50` in place of `52` for the head. Now the ball is sunk 2 millimetres into the body. Which would hold together better as a real object: a ball that touches at one point, or one that is sunk in a little? Keep that one.

**What you just did:** you found that each shape has its own starting point. A box starts at a corner. A cylinder starts at the middle of its bottom. A ball starts at its very middle, so half of it is below where you put it.

### Step 8 · Make: your desk buddy · 20 minutes

**You will make:** a small figure of your own: a robot, an animal, a monster, anything.

**Open it:** [a starting figure, in Play](https://funground-hq-test.github.io/play/#code=jVLRbqMwEHznK1bpi1EJRxxaRZX4kqiqHFiIVYOjNRyhX39rkyMo7UMtLORldjw7jG4vlnqoh64hO3QVKAd1VJNtVzU9g5w1uoqik60mKOZTerJXsc8SkLz3WZz2pDpnVI-CC_zssjg6o6qWBnc5I6GQ-Rq7e_HIBF4YbbD52C3wcjK6q5DETiZwWPcc5pZbh_xFh5RLiyuxQ245Cj9NAptK0adlZIObOAHhJXO1saYK5yDKw3TbkJqWmlzX3qPoCba8oD8jb0IEGgySA8Uu-uLI0uz4BgbVXw9Bh8By0Xnf-TiBIgwci8T5_cxS7477KfhqGadkR5EncC3ko_nb3E_K-krSrbMda47gca04b-bcOacHzkB443SoGh7vN6SBdyH9-oF0UUp2UuZkBgxeVliDw364iPgtXFKnTn-heM1YRe6jEiAVqfGOOKnyc06t2Ixn3TNV-DJLCtgjJ9wSuARK0N3s77tPr59echJzH-Z-oK6o09YODj-usAWf8l6bvthn_Df-f5ngDxy-eVBaY6k4lj9cxKrrlIZOxNE_). Or copy this code:

```python
import funground as f
from funground import solid

body = solid.box(30, 20, 30).translate(0, 0, 10)
head = solid.sphere(24).translate(15, 10, 50)
leg_1 = solid.cylinder(12, 8).translate(8, 10, 0)
leg_2 = solid.cylinder(12, 8).translate(22, 10, 0)
scene = [(body, "darkorange"), (head, "gold"), (leg_1, "dimgray"), (leg_2, "dimgray")]

# ---- the three rulers and the window: leave these lines as they are ----
scene = scene + [(solid.box(10, 2, 2).row(4, x=20).translate(0, -4, 0), "crimson"),
                 (solid.box(2, 10, 2).row(4, y=20).translate(-4, 0, 0), "seagreen"),
                 (solid.box(2, 2, 10).row(4, z=20).translate(-4, -4, 0), "royalblue")]

def setup():
    f.size(600, 450)

def draw():
    f.background("white")
    solid.draw([s for s, c in scene], 300, 225, 420, turn=f.mouse_x - 30, tilt=30 + f.mouse_y / 8,
               color=[c for s, c in scene])

f.run()
```

Your figure must follow three rules:

- It has at least five shapes.
- Every shape touches another one, or is sunk in a little. Nothing floats.
- It is no taller than the blue ruler: 70 millimetres.

**Guess first:** before you add a part, say its address out loud: how far along x, how far along y, how high.

**Change it:** change the sizes first. Then add one part at a time: a new line that makes it, and a new pair in `scene`. Run after each part. Here is one arm. The body goes from 0 to 30 along x. This arm starts at 29, so it is sunk 1 millimetre into the body's side:

```py
arm_1 = solid.box(6, 8, 20).translate(29, 6, 15)
```

Put that line under the `leg_2` line. Then add `, (arm_1, "gold")` inside the square brackets of `scene`, after the last pair. If Play shows an error, look at the line you added last: a bracket or a comma is often missing.

**Look and choose:** choose **File**, **Keep as my sketch**, and **Rename** it "buddy 1". Then choose **File**, **Duplicate**, change three things in the copy, and compare. Which figure do you like better? Tell someone why.

**What you just did:** you built an object from simple shapes, each with a size and a place. Most things made in 3D programs start this way.

![An example figure: an orange body, a yellow ball for a head with two black eyes, a red cone for a hat, two grey legs and two yellow arms](images/tinkerer-desk-buddy.png)

One example. Yours should look different.

## Part 4 · Turning and copying

### Step 9 · Turn it · 10 minutes

**You will make:** a post that falls over the way you choose.

**Open it:** [the post, in Play](https://funground-hq-test.github.io/play/#code=jZJhT4MwEIa_91dc5pc2MkScxizhlyyL6eDYmpV2uRYZ_nqPotPMfbCBQO9989zLFdOdPEVoe7cn37sGdIBWtOS7XzUzm4K3phHi5EOEat7l9WiNa5DkqsjgVYl4MG7P6mTKyUcdUY5VoUSo0SELG5ksGSwaTUdP2u1xobZC3MGSF8QD8k2IQL1FCqA5wFQcuI8f1mBRv08WDAjcG8MUmbcjaMLEuPSan_fccw6782f5yDlLvhSnG-Qqg3NVFiqPHCTYKS3rSy4XiiPWZLrg3UJlAq7XLybzEvbCHK-YCfjFDKj3_Hn_gSbuBfpxA3pJSn7Udmf7eZYNthAw9iep1qlJmwfzgfKl4BSrZz6OZGlIDz-Ona6P84HLxXAwkVFJmSMl74Z_Dk8QMqjBuHm-2wyeJmxZPjO75LfYk6vavPN9wLczLFnnorGxeir4NL6VER7g9c8Mam89VZv6RiNO3ebUO6nEJw). Or copy this code:

```python
import funground as f
from funground import solid

post = solid.cylinder(40, 8)
thing = post.rotate(y=0)
scene = [(thing, "darkorange")]

# ---- the three rulers and the window: leave these lines as they are ----
scene = scene + [(solid.box(10, 2, 2).row(4, x=20).translate(0, -4, 0), "crimson"),
                 (solid.box(2, 10, 2).row(4, y=20).translate(-4, 0, 0), "seagreen"),
                 (solid.box(2, 2, 10).row(4, z=20).translate(-4, -4, 0), "royalblue")]

def setup():
    f.size(600, 450)

def draw():
    f.background("white")
    solid.draw([s for s, c in scene], 300, 225, 420, turn=f.mouse_x - 30, tilt=30 + f.mouse_y / 8,
               color=[c for s, c in scene])

f.run()
```

**Guess first:** `rotate(y=90)` gives the post a quarter turn round the green ruler. Along which ruler will it lie down?

**Change it:**

1. `rotate(y=90)`. Run.
2. `rotate(x=90)`. Run. Which ruler did it turn round this time? Then try `x=-90`.
3. `rotate(z=90)`. Run. Nothing seems to happen. Why not?

**Look and choose:** change the post into a plank, `solid.box(40, 10, 4)`, and try `rotate(z=45)`. Choose an angle you like.

**What you just did:** you turned a solid. `rotate` turns it round one of the three rulers, by an angle in degrees. 90 degrees is a quarter turn. A round post turned round its own middle looks the same.

### Step 10 · Turn first, then move · 10 minutes

**You will make:** two planks. Each gets the same two commands, in a different order.

**Open it:** carry on. Change the three lines above the dashed line to:

```py
plank = solid.box(40, 6, 20)
first = plank.translate(30, 0, 0).rotate(z=90)
second = plank.rotate(z=90).translate(30, 0, 0)
scene = [(first, "darkorange"), (second, "gold")]
```

**Guess first:** the orange plank is moved, then turned. The yellow plank is turned, then moved. Will they end in the same place?

**Change it:**

1. Run it. Look from above.
2. Change both `90`s to `45`. Run.
3. Change both `30`s to `0`. Run. Now where are the two planks?

**Look and choose:** which order is easier to predict? Use that one from now on.

**What you just did:** you found that a turn always goes round the ruler at the origin, like a door round its hinge. A thing that has moved away from the origin swings in a wide circle. So turn first, then move.

### Step 11 · Copies in a ring · 10 minutes

**You will make:** a flower, a sun or a gear, from one shape copied in a circle.

**Open it:** carry on. Change the lines above the dashed line to:

```py
petal = solid.cylinder(4, 16).translate(18, 0, 0)
middle = solid.cylinder(6, 20)
scene = [(petal.ring(6), "hotpink"), (middle, "gold")]
```

**Guess first:** `ring(6)` makes copies of the petal. How many will you see, and where is the middle of the circle they stand on?

**Change it:**

1. Run it. Then change `6` to `12`.
2. Change `18` to `30`. What happens to the circle?
3. Change the petal into a box: `petal = solid.box(10, 4, 4).translate(18, 0, 0)`. Run again.

**Look and choose:** make the one you like best: a flower, a sun, a gear, a crown. To put copies in a line, use `petal.row(5, x=12)` in place of `petal.ring(6)`: 5 copies, each one 12 millimetres further along x than the one before.

**What you just did:** you repeated a shape. `ring` turns copies round the blue ruler: the hinge again. That is why the petal is moved away from the origin first. `row` puts copies in a line.

## Part 5 · Cutting and joining

### Step 12 · Take a shape away · 10 minutes

**You will make:** a block with a hole in it.

**Open it:** [the block and the cutter, in Play](https://funground-hq-test.github.io/play/#code=jVLbjtsgEH33V4zcF6w6ruNNqlUkf0kUrQgeZ1Gwibis4636Vf2DflkHSDbZy0MRCDEzHM4ZjhxO2jjo_Xgw2o8dcAt91hs93MVkKrJayS7L9kqLI7TpWO31ma3qEh5oLddFJrxzaN7SYlZy7NCwZk35uqic4aNV3CFr4o0SFnTLChyRLm1ZRC8h77g5aqo9YF6UwBIsxY2eudorT-Fdln2DBQ1wz0jLIILxCo0FTqxDcKLH9bQBhfwllKBFIEJog046zsANRozspLh1UhCJKJpFStt6R7N60coPeKOZ9u9E99aEJclpaBaV0RNblXBum3d6Kb-gcE1ycmHkYPVI0jL4OO4wm9Cze8z5A2YEvGBa5Adqwf-ANukvLqCvX4C-MX3f7w57sOj8iRWb-EhfWfmK7GdNLFbrukglneHTrWLPxTE5ieXTs3QEFTOJUqzdkuu0AVuCADmm_u6CqYL6YJ1VcIvzZmz7atDe4tMZFtF0TirXPtT0G9fMDD_g8VMPhFbatFvxxUPFhWgvlWL5XhHf_BpzeHZPUePy8T7G-vzqGMIJXktuhRM3bgO_LsnfMAx__-SkIjSoIatnfWX8yIrsHw). Or copy this code:

```python
import funground as f
from funground import solid

block = solid.box(40, 30, 15)
cutter = solid.cylinder(25, 10).translate(20, 15, -5)
scene = [(block, "darkorange"), (cutter, "royalblue")]

# ---- the three rulers and the window: leave these lines as they are ----
plastic = round(scene[0][0].volume)
scene = scene + [(solid.box(10, 2, 2).row(4, x=20).translate(0, -4, 0), "crimson"),
                 (solid.box(2, 10, 2).row(4, y=20).translate(-4, 0, 0), "seagreen"),
                 (solid.box(2, 2, 10).row(4, z=20).translate(-4, -4, 0), "royalblue")]

def setup():
    f.size(600, 450)

def draw():
    f.background("white")
    solid.draw([s for s, c in scene], 300, 225, 420, turn=f.mouse_x - 30, tilt=30 + f.mouse_y / 8,
               color=[c for s, c in scene])
    f.fill("black")
    f.text_size(18)
    f.text(f"plastic in the orange part: {plastic} mm³", 20, 425)

f.run()
```

A blue rod goes through the block. Under the picture is a new reading: how much plastic the orange part would take, in mm³. One mm³ is a tiny cube, 1 millimetre on each side.

**Guess first:** you will change the last line above the dashed line to `scene = [(block - cutter, "darkorange")]`. What will you see? Will the reading go up or down?

**Change it:**

1. Make that change. Run. Look from above.
2. In the `cutter` line, change `10` to `20`. Run.
3. Move the cutter to a corner: `translate(0, 0, -5)`. Run.

**Look and choose:** put the hole where you like it, at the size you like.

**What you just did:** you cut a hole. In 3D, `block - cutter` means the block with the cutter's space taken away. A hole is a shape you take away.

### Step 13 · A hole or a pocket · 10 minutes

**You will make:** a pocket with a floor, and a hole that goes right through.

**Open it:** carry on. Put the cutter back in the middle: `solid.cylinder(25, 20).translate(20, 15, -5)`.

**Guess first:** the cutter starts at z = -5, below the block. If it starts at z = 5, will you still see through the block from above?

**Change it:**

1. Change `-5` to `5`. Run. Look from above.
2. Change `5` to `12`. Run. How deep is the pocket now? The block is 15 tall.
3. Go back to `-5`.

**Look and choose:** which would hold a marble: the hole or the pocket? Keep the one you want.

**What you just did:** you chose how deep a cut goes. A cutter that starts below the block and ends above it makes a hole. A cutter that starts part of the way up makes a pocket. For a hole, let the cutter stick out at both ends. FunGround's page on the name tag warns that a cutter which ends exactly at a face can leave a skin as thin as paper over the hole.

### Step 14 · Join two into one · 10 minutes

**You will make:** a block with a peg, joined into one piece.

**Open it:** carry on. Change the `cutter` line and the `scene` line to:

```py
peg = solid.cylinder(20, 10).translate(20, 15, 10)
scene = [(block + peg, "darkorange")]
```

**Guess first:** the block alone is 18000 mm³. The peg alone is 1568 mm³. Together that makes 19568. Will the reading say 19568?

**Change it:**

1. Run it and read the number.
2. Change the peg's last number from `10` to `15`. Run. Read it again.
3. Change it to `25`. Run. Turn the picture and look under the peg.

**Look and choose:** you have a peg sunk 5 millimetres into the block, a peg that only touches it, and a peg in the air. Which would stay on if you printed it and pulled? Keep that one.

**What you just did:** you joined two solids with `+`. Where they overlap, the plastic is counted once, so the reading was less than 19568. Sink one part a little into the other, and they become one strong piece.

### Step 15 · A hole that fits · 10 minutes

**You will make:** a pocket that your own pencil fits in.

**Open it:** carry on. Measure how far across your pencil is, in millimetres. Change the `peg` line and the `scene` line to these lines, with your own number for `PENCIL`:

```py
PENCIL = 7
ROOM = 1
pocket = solid.cylinder(20, PENCIL + ROOM).translate(20, 15, 3)
pencil = solid.cylinder(30, PENCIL).translate(20, 15, 3)
scene = [(block - pocket, "darkorange"), (pencil, "gold")]
```

The yellow rod stands in for a piece of your pencil.

**Guess first:** `ROOM` makes the pocket wider than the pencil. With `ROOM = 1`, the gap round the pencil is half a millimetre on each side. Will you be able to see it?

**Change it:**

1. Run it with `ROOM = 1`. Look from above. The gap is there, but it is hard to see on the screen.
2. Try `ROOM = 4`. Now you can see it.
3. Try `ROOM = 0`.

**Look and choose:** which pocket would you want for a real pencil: one with no room at all, one it drops into, or one it rattles in? A gap too small to see on the screen still matters in your hand. Keep your choice.

**What you just did:** you designed a fit. A thing that goes into a hole needs a little room. FunGround's page on the phone stand says why: a printer lays its plastic a little wider than the line it is told to draw, so a hole comes out a little tight. How much room your printer needs is something only a test print can tell you.

### Step 16 · Make: a desk tidy of your own · 25 minutes

**You will make:** a desk tidy that holds at least two real things of yours.

**Open it:** [a starting tidy, in Play](https://funground-hq-test.github.io/play/#code=jZPPjtowEMbvfopRerG1IU34s6VInKoeKrXdqleEViaZsBZOjGxnIVv1qfoGfbKOHWDpdg-NEhFmxr-Z-fhQzd5YD3XXbq3p2gqkg5rV1jRXMTUUOaNVxdi3j18_fPoMS3jHvt_dfaGXgrGNNuWOXmNNtjFHfpunMKFnnAu2pyT6S7rstWortHw8S-GEu4EAE5m3snVaeuTzFArKTwRz2vi_2GPiFmNiz64PTG5TeJ_CXDCvqp4ODEONYGifWXPgkxSOyyIXFA1U5kpskUpXPJxJIamk3RlCbjERa8bewIgu8A9Ij0UE22m0DiTJEoIHWsQcFqBRPoYSdAi0HLogJH3tQVqMDLbX0nlVUrOoKo-tV_ma7uzR6K5BcRln-LyhsZ6XLoKYdIu4yDQsQtpe7U_5EYVzQWuUVjXOtIlIGby8rpjEi9gLs3_BjMAT06HckgT_A43cC_TpFehlUmt6qTe6G_SusAaHvttzsYhN6sypJyQ30RTTGXkpllRWHp4rNrLcDVblyeFBeULFzDBSrF2RrY0Fl0IJqh30XQeDhu2DDafBU76z7bLOGtM5vD-SR4KBvdJ-Ocnp1zhnengL8380KI02drkqX2kkToPWSmuebDTNm5xjHo_-Pu5YzK9jvE7OjiFO8NpgS9hL6xfw45T8CU3z-1cS_mdhiRkJVGe2a7lgfwA). Or copy this code:

```python
import funground as f
from funground import solid

PENCIL = 7
ROOM = 1

block = solid.box(60, 30, 20)
pocket = solid.cylinder(25, PENCIL + ROOM).translate(8, 15, 3)
slot = solid.box(20, 12, 25).translate(36, 9, 8)
tidy = block - pocket.row(3, x=10) - slot
scene = [(tidy, "darkorange")]

# ---- the three rulers and the window: leave these lines as they are ----
plastic = round(scene[0][0].volume)
scene = scene + [(solid.box(10, 2, 2).row(4, x=20).translate(0, -4, 0), "crimson"),
                 (solid.box(2, 10, 2).row(4, y=20).translate(-4, 0, 0), "seagreen"),
                 (solid.box(2, 2, 10).row(4, z=20).translate(-4, -4, 0), "royalblue")]

def setup():
    f.size(600, 450)

def draw():
    f.background("white")
    solid.draw([s for s, c in scene], 300, 225, 420, turn=f.mouse_x - 30, tilt=30 + f.mouse_y / 8,
               color=[c for s, c in scene])
    f.fill("black")
    f.text_size(18)
    f.text(f"plastic in the orange part: {plastic} mm³", 20, 425)

f.run()
```

It has three pockets for pencils and one slot for an eraser. Make it yours:

- Choose the things it will hold. Measure each one.
- Make every pocket fit its thing, with room.
- Keep at least 2 millimetres of plastic between two holes, and under every pocket. In `pocket.row(3, x=10)`, `3` is how many pockets there are, and `10` is how far it is from the middle of one pocket to the middle of the next. Wider pockets need a bigger number than `10`.
- Add one thing nobody asked for: a pocket for a coin, a peg, a ring of bumps, your desk buddy on one end.

**Guess first:** draw your tidy from above on paper, with its measurements, before you change the code. Then say how many holes you will see after each Run.

**Change it:** one change at a time. Run after each one.

**Look and choose:** choose **File**, **Keep as my sketch**, and **Rename** it "tidy 1". Then choose **File**, **Duplicate**, and make the copy different in one big way: taller, with more pockets, or with another shape. Which would work better on your desk? Why?

**What you just did:** you designed a useful object from your own measurements, with cuts and joins.

![An example desk tidy: an orange block that holds two yellow pencils and a blue eraser, with one pocket empty](images/tinkerer-desk-tidy.png)

One example. Yours should fit your own things.

---

**You made:** a desk buddy and a desk tidy, both designed by you.

**You can now:** say where a thing is with x, y and z; measure in millimetres; build from boxes, cylinders and balls; move, turn and copy shapes; cut holes and join parts. You can explain one choice you made, such as why a pocket is as wide as it is.

**Next:** [Maker · 3 days](maker-3-days.md). You design a tag that is your own, check that a printer could make it, and finish with a file and a picture.
