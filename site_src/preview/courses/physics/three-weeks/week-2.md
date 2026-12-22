---
robots: noindex
search:
  exclude: true
title: "Physics · 3 weeks · a chain-reaction machine that does a job you choose"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../../index.md).
>
> **For the reviewer:** as week 1. A gate (`sensor=True`, `on_sense`) and a label (`data`) are calls that no sketch opened in Play has used.

# Physics · 3 weeks · a chain-reaction machine that does a job you choose

## Week 2 · A seesaw, a switch and a hammer

**This week you will make:** three new stages in the middle band of your plan: a seesaw that throws a ball, a door that a motor opens, and a hammer on a rope. At the end, your machine times every stage by itself.

**You need:** your "week 1" link, your plan, a computer with a keyboard. Three sittings of 60 to 65 minutes.

**If your machine is lost, or will not work:** start from [a plain machine][week1]. It is dull on purpose. Change its places, sizes and job until it is yours.

Every stage needs something to set it off, and gives something to the next. Plan with this table.

| Stage | Needs | Gives |
|---|---|---|
| Slope | a click | a rolling ball |
| Dominoes | a firm knock near the top | a slow push at the far end |
| Seesaw | something heavy that falls on one end | a small ball thrown upwards |
| Gate and door | anything that passes the gate | a heavy ball, rolling |
| Hammer | a firm push from something heavy | a hard knock sideways |

**To turn a stage round**, so that it works the other way: in its recipe, swap `+` and `-` after every `x`, and change the sign of every angle, limit and motor speed (also the `-200` of step 22). Limits stay smallest first: `(0, 25)` becomes `(-25, 0)`.

---

## Sitting 4 · A seesaw · 65 minutes

### Step 15 · Make room · 10 minutes

**You will make:** space for the middle band, with the job moved to the end of your path.

**Open it:** your "week 1" link, and your plan.

**Guess first:** the ball that fell on the goal will now fall further. Where will it land?

**Change it:**

1. In `build()`, change the two numbers of `job(...)` to the end of your whole path. In the plain version:

```py
    job(755, 522)
```

2. Run. Point the mouse where the falling ball lands, and write the numbers on your plan.
3. On paper, draw this week's three stages into the middle band. Use the table above: what each stage gives must be what the next one needs.

**Look and choose:** the job will not be done again until the chain reaches it. That may take all week. Decide the order of your three stages now.

**What you just did:** you changed the plan because the machine grew.

### Step 16 · Balance · 15 minutes

**You will make:** a rule that says which end of a seesaw goes down.

**Open it:** [two crates on a plank][balance]. The plank turns about a hinge at its middle. In `build()`:

```py
    world.box(300 - 120, 230, 30, 30, density=1, friction=0.9)     # crate A: 120 to the left of the pivot
    world.box(300 + 120, 230, 30, 30, density=1, friction=0.9)     # crate B: 120 to the right of the pivot
```

![A level plank on a pin at its middle, with a square crate near each end](images/tryout-balance.png)

**Guess first:** make crate B twice as heavy: `density=2`. Which end goes down? Then: where must crate B sit, for the plank to balance again?

**Change it**, and click to start again each time:

1. `density=2`, still at `300 + 120`.
2. Move the heavy crate: `300 + 70`, then `300 + 50`, then `300 + 60`.
3. `density=3`. Work out the place before you try it.

**Ask why:** the plank balances when weight times distance is the same on both sides. 1 × 120 = 2 × 60 = 3 × 40. A light thing far from the pivot can balance a heavy thing near it.

**What you just did:** you found the law of the lever. A seesaw is a lever, and the hinge is its **pivot**.

### Step 17 · A seesaw in your machine · 15 minutes

**You will make:** stage 4: a seesaw. A ball falls on one end, and a small ball on the other end is thrown up.

**Open it:** your machine. Above `f.run()`:

```py
def seesaw(x, y):                  # a plank that turns about its middle, at (x, y)
    plank = world.box(x, y, 200, 10, friction=0.8)
    world.hinge(plank, None, x, y, limits=(0, 25))
    world.ball(x - 88, y - 16, 22, density=0.5, bounce=0.3)
```

At the end of `build()`, with your own place:

```py
    seesaw(670, 370)
```

Put the pivot so that your falling ball lands on the right-hand end of the plank, well away from the middle. In the plain version the ball comes down at about 750 across, so the pivot is at 670: 80 to the left. The hinge and its `limits` are those of [Tinkerer, steps 10 and 15](../tinkerer-3-hours.md). Here the limits let the right end go down, and stop the left end from sinking under the small ball.

**Guess first:** which way will the small ball go: straight up, to the left, or to the right?

**Run it and measure.** Use `SPEED = 0.3`. Point the mouse at the highest place the small ball reaches, and write down its "down" number. A smaller number is higher.

**Look and choose:** would your plan be better with the seesaw the other way round? Turn it round with the rule at the top of this page.

**What you just did:** you built a lever into the machine. The falling ball pushes one end down, and the other end comes up fast.

### Step 18 · How high? · 10 minutes

**You will make:** a table: the weight of the falling ball against the height of the throw.

**Open it:** your machine. You do not want to wait for the dominoes each time, so test the seesaw by itself:

1. In `build()`, put `#` in front of the `slope(...)` line. Now nothing starts the chain.
2. At the end of `build()`, add a test ball above the right-hand end of your plank:

```py
    world.ball(720, 176, 36, density=1)
```

**Guess first:** with `density=0.5`, 1 and 1.5, how high will the small ball go? Write three guesses.

**Run it and measure**, as in step 17.

**Ask why:** in the plain version the small ball starts at 354 down. It rises to about 303, 268 and 230. With density 2 it hits the floor above. A heavier ball pushes its end down harder, so the other end throws harder.

**Change it:** take the test ball out, and take the `#` away. Then give your real waiting ball a weight that throws the small ball hard: a roof comes next. In the plain version:

```py
    world.ball(600, 176, 36, friction=0.2, density=3)
```

**What you just did:** you tested one stage by itself, with a stand-in for the stage before. You will do this often.

### Step 19 · A roof and a floor · 15 minutes

**You will make:** a way to send the small ball sideways, and a floor for it to land on.

**Open it:** your machine. The small ball goes up, leaning a little towards the pivot, and comes down on the plank again. Add a sloping roof above it. In `seesaw`, as the last line:

```py
    world.box(x - 80, y - 130, 100, 10, fixed=True, angle=45, bounce=0.4)
```

At the end of `build()`, add a floor for the middle band, with a stop at its far end:

```py
    world.box(430, 405, 260, 10, fixed=True)           # floor 2
    world.box(305, 385, 10, 40, fixed=True)            # a stop at its end
```

If you turned your seesaw round, turn the roof round too.

**Guess first:** the ball will hit the roof. Which way will it bounce, and where will it land?

**Change it:** try `angle=20` and `angle=60`. Try `bounce=0` and `bounce=0.8` on the roof. Move your floor so that the ball lands on it every time.

**Look and choose:** run it five times with `WOBBLE = 20`. Does the ball land on the floor each time? Mend it if not. Share, and keep the link as "sitting 4".

**Today you made:** a seesaw that throws a ball onto the next floor.

---

## Sitting 5 · A switch and a motor · 60 minutes

### Step 20 · A gate · 15 minutes

**You will make:** a gate that notices the ball going through, and writes down the time.

**Open it:** your "sitting 4" link. Above `f.run()`:

```py
def gate(x, y, name):              # a gate notices what passes through it, and pushes nothing
    g = world.box(x, y, 12, 60, fixed=True, sensor=True)
    g.data = name


def sensed(sensor, visitor):       # the world calls this when something enters a gate
    note(sensor.data)
    sensor.remove()
```

In `start()`, under the `world.on_touch` line:

```py
    world.on_sense = sensed
```

At the end of `build()`, put a gate where the small ball passes:

```py
    gate(330, 362, "gate")
```

Three things are new:

- `sensor=True` makes a body that notices what enters it and pushes nothing away. It is drawn with a dashed line.
- `g.data = name` sticks a label on the gate.
- `world.on_sense = sensed` asks the world to run `sensed` when something enters a gate. It writes the gate's label with the time, and takes the gate away, so each gate speaks once.

**Guess first:** what will the picture say, and when?

**Change it:** move the gate down until it touches the floor. Run. It says "gate at 0.0".

**Ask why:** a gate notices everything, and a floor is a thing. Keep a gap under every gate. If a gate speaks at 0.0, it is touching something.

**What you just did:** you made a measuring tool. A real physics lab uses a light gate in the same way.

### Step 21 · A door with a motor · 15 minutes

**You will make:** a heavy ball on a slope, held back by a door.

**Open it:** your machine. Above `f.run()`:

```py
def door(x, y):                    # a heavy ball on a slope, held back by a door with a motor
    global flap
    world.box(x + 70, y + 20, 150, 10, fixed=True, angle=10)
    world.ball(x + 20, y - 15, 40, density=3)
    bar = world.box(x + 130, y - 5, 10, 50)
    flap = world.hinge(bar, None, x + 130, y - 30, limits=(-90, 0), motor_speed=100, strength=100)
```

At the end of `build()`, with your own place:

```py
    door(30, 290)
```

The door is the flipper of [Tinkerer, steps 13 to 15](../tinkerer-3-hours.md), hanging from its top end. Its motor turns it against a limit, so it stays shut.

**Guess first:** the heavy ball rolls into the door. Will the door hold?

**Change it:** try `strength=5`, then `strength=1`. Guess before each.

**Ask why:** a motor pushes only as hard as its `strength`. In the plain version, 100 holds the ball. At 5 the ball pushes the door part of the way open and is still held. At 1 the ball gets out.

**What you just did:** you used a motor to hold something still.

### Step 22 · The gate opens the door · 10 minutes

**You will make:** stage 5: a switch. The small ball goes through the gate, and the door opens.

**Open it:** your machine. In `build()`, change the gate's label:

```py
    gate(330, 362, "door")
```

In `sensed`, add two lines under the `note` line:

```py
    if sensor.data == "door":
        flap.motor_speed = -200
```

**Guess first:** how long after the gate speaks will the heavy ball leave its slope?

**Run it and measure.** In the plain version it is a little over a second.

**Ask why:** the small ball is about twenty times lighter than the heavy one. It could never push it. It does not have to. It only tells the motor to let go. A light switch works like that: your finger does not light the lamp.

**What you just did:** you made a **switch**: a small thing that sets a big thing going.

### Step 23 · Join it up, and save · 20 minutes

**You will make:** a chain of five stages that runs from one click.

**Open it:** your machine.

**Guess first:** where will the heavy ball go when it leaves its slope? Where will it stop?

**Change it:**

1. Place the door so that the heavy ball can roll on towards your next stage. It may need a gap to fall through, or its own floor.
2. Run the whole machine. Watch where each thing ends up.
3. Something will be in the wrong place. Mend one thing at a time. Test a stage by itself when you can (step 18).

**Look and choose:** do five runs with `WOBBLE = 20`. Which stage is the least sure? Write its name on your plan. Share, and keep the link as "sitting 5".

**Today you made:** a switch and a motor, set off by a seesaw.

---

## Sitting 6 · A hammer · 65 minutes

### Step 24 · Three swings · 15 minutes

**You will make:** a rule for how long a swing takes.

**Open it:** [three swings][swings]. Two balls hang on short ropes, and the black one is eight times as heavy as the red. A third hangs on a rope four times as long. The world stops after 20 seconds, so that you can count.

![Three balls held out to the left on ropes: two short ropes and one long](images/tryout-swings.png)

**Guess first**, twice. Which of the two short swings is quicker: heavy or light? How many times will each ball go there and back in 20 seconds?

**Run it and measure.** Count each ball: there and back is one. Click to start again.

**Ask why:** the heavy ball and the light ball keep together, as the two balls did in [Tinkerer, step 6](../tinkerer-3-hours.md). Gravity speeds up heavy and light things alike. The length of the rope decides. When the world stops, the short ropes are finishing swing 8 and the long one swing 4: four times the length, twice the time.

**Change it:** in `build()`, the second number of `swing(350, 300, 1)` is the length of the rope. Find the length that gives exactly 5 swings in 20 seconds.

**What you just did:** you found what a clock-maker knows: a swing's time depends on its length, and not on its weight.

### Step 25 · A hammer in your machine · 20 minutes

**You will make:** stage 6: a heavy ball on a rope. A push sends it off the end of a floor. It swings down and knocks the next thing.

**Open it:** your "sitting 5" link. Above `f.run()`:

```py
def hammer(x, y):                  # a heavy ball on a rope, resting on the end of a floor at (x, y)
    head = world.ball(x - 20, y - 18, 36, density=4)
    world.rope(head, None, x - 20, y - 18, x + 100, y - 70)
```

At the end of `build()`, add a floor for the heavy ball to roll along, the hammer at its end, and a ledge with a ball for the hammer to hit. These are the plain version's numbers:

```py
    world.box(210, 485, 380, 10, fixed=True)           # floor 3
    hammer(400, 480)
    world.box(680, 547, 200, 10, fixed=True)           # a ledge
    world.ball(600, 527, 30)
```

In `hammer(400, 480)`, 400 is the end of the floor and 480 is its top. The head rests 20 back from the end. The rope of [Tinkerer, step 11](../tinkerer-3-hours.md) goes from the head to a point 120 across and 52 up. That point may be in the air: the rope is tied to the world, not to a body.

**Guess first:** where in its swing will the hammer be moving fastest?

**Change it:**

1. Run it in slow motion. The head drops, the rope pulls tight, and it swings. It is fastest at the lowest place of its swing. Put the ball it must hit near that place.
2. Make the head heavier: `density=10`. Guess first: will the swing take longer? Will the knock be harder?
3. Move the far end of the rope: change `x + 100` to `x + 60`.

**Look and choose:** a hammer that falls further hits harder. Choose how far yours falls.

**What you just did:** you stored a push as height. The head sat still, high up, until something let it go.

### Step 26 · Time every stage · 15 minutes

**You will make:** a timeline that the machine writes for itself.

**Open it:** your machine. Add a gate after each stage, each with its own label and a gap under it. In the plain version:

```py
    gate(740, 290, "drop")
    gate(240, 440, "big ball")
    gate(625, 508, "hit")
```

**Guess first:** which of your stages takes the longest?

**Run it and measure.** The times appear at the top right. Copy them into a table. Each stage takes the time from its gate to the next: from "door at 15.4" to "big ball at 17.4" is 17.4 − 15.4 = 2.0 seconds.

| Gate | At | This stage takes |
|---|---|---|
| | | |

**Ask why:** the plain machine says drop at 11.7, door at 15.4, big ball at 17.4, hit at 21.6, DING! at 22.9. Its slowest stage is the last push of week 1: the slippery ball takes about six seconds to squeeze out and roll to the end of its floor.

**Look and choose:** is slow bad? In a chain reaction a wait can be the best part. Choose one stage to make quicker, or slower, on purpose. Guess the new finish time, change one thing, and measure.

**What you just did:** you measured every part of a long event with one run.

### Step 27 · Show week 2 · 15 minutes

Do ten runs with `WOBBLE = 20` and tally them. Mend the weakest stage if you score under 8. Press Share and keep the link as "week 2".

Show someone. Before you click, ask: "Which stage do you think takes longest?" Then show them the timeline.

**You have done it when** your machine runs through six stages to its job, and your table has a time for each.

---

**You made:** a machine with a lever, a switch, a motor and a swinging hammer, which times itself.

**You can now:** predict a balance, test a stage by itself, switch a motor with a gate, and say why a swing takes the time it does.

**Next:** [week 3](week-3.md). You make the machine work every time, add a stage of your own invention, and show it.

[week1]: https://funground-hq-test.github.io/play/#code=hVXbbuM2EH3XV0y1L1SrFeRLnEvrl8UGRYGiLdAC-7BYBLRFSWxkUiCpyOrXd4aUYjl13ACxJHJmeObM8Iw8tNo4KDtVGd2pAriFMiqNPpzWntp6sHJvQQbjL9o0RRT19IBt-GSV4S_SDdv77C6J_vzj8fEzbi3g3b8PuCktGMEbcPIgfoQ8W9GKbXQPB-2kVtGX3z99-vURA-VX4tRk3-1rcLUA6zgiPPABClmWwoBPxXQKnKZHpLQTFiN-_XYlZF9z58Md-L6WSkBvJLlp5VdbuXedEVEplbT1_8AjB0oQg4rg_rfeQY88F1pR2nAQXFlAYDAIF0VRIUrYdRJJTR6uhu1r3bxifEB0AhpCW2oDAleJjUpE5OCLlfW8aSwrs14Wrk6hzGohq9olkbdB5lvB1nkK9zfJzGunj2y1weVljj-bO_xZLNFbHkWx_ct0IpkD41A2WhvvX-iDVFpYtlqR0_36LCyCYRsKubjdpLDC_9Igs1j4bZ4tgylyxW7XN7i9ypNADVWQYYjCXqTnQygWWE2ck9mbsqXQS1e_1sUfI0tohGK-ORL4CfN7iKaAfjHjbStUEc6FHyAG7JAYX6wzzN8SFrKikJhRkiRjJX1HXqskByX6wEmKqBEYhhYvwgy-b72_Dc3NR7hVo5G9ySe04YzZfaOtYDOuL9_Sk4NthSAjf29n61o9OU1Xawv-KQq_eer76ETQvhHcjIeO3TsxIFzXIgPBN7PyH8HufCvlebAfORrtC8P7k_mO75-DDrFYvmgzxHPkXVtwd5ZrFtxH71Jik8W7BoPE05oTR_fkUSw28zUW-3t6tarYiAh8vT73O-jOvnUsM7_6dEwS6pf0ne2BYi7OguLtlSAVGK4qwU59mZx6cjzYr3-V35DKpY-ARyxz-B7kxGU4pDXCWnFBT6j79o3cP8_bbBI9XnGpLtQn6MQxheGdC-hlBxYPGJwuORiNsoNi0Ctc8d6hyccz8S1Ee6M5R8xmscC8BnpBDVgu_yM9KSBJjdiO7eyP284F5ugpoRgfYUk6kp8ss7azNVYCiUalYh_DuEkhPLEu-WtLTkJ2Oesp5SWlbHAeTempoD6jJpJgY5843dKgQ4vhUsFvZ3U-J0NiZUkmKRcvqP4OTRhJKt8tyjQy0IgwOixwFVA-K93bMJykI1y1dHORqTRvwje-vOEWT0vhJj-bBSOaUS8YT2F3AdE4wLw47WkqEaQRhus17HQhceDuRCX96Pbh5rBmoofiPSkSjWIkHRind48Yyd1NH_MbNGnY6YK_7pGpVw7cjivdFPHZMGDx519--_m7mFLF5ukUS6J_AQ
[balance]: https://funground-hq-test.github.io/play/#code=nVLLbtswELzrKxbKhUIVQUrsoAngQ_sBvfZo0OJSIkyRAklZcb--fEi1kvoUAtSD3J2Z3VkxjNo44JPqjJ4UA2qBZ9zo4XZ2HPurFa0FkYJ_ayNZls3hBYf0SzpDL8JdD6_V9yLLMoYcTpPwF8VbBn7F6GqmUlrCq1kw15fAqx5F17sihoySqrMHTKEn_U6e67qEp71_xK_Gb25E64RWh7p6LTbIvVAdkghRwi-tcMmJ2VIMwtkDeWz2HmVfFHBbD-B6hFFctCuBuvg3CMYkgubpLoBuqBZl8AjNU2B4jvrSZqhsaEPzSelC1RrqEH68hUxwOsJL5O4fVZBxh-rbV6l-fqAyodkfuZJV1lHjvFVwfz0ABYVzElWCDWi-VXhBcwUzqZRvI6ylA8YKOqlPVKacTUmt1BbJxrr7IxSulwFaNaKbxnWceGXFHyQvweJdXaf4pYolnhk638JPtD2ncSa5L9xc8-30TCPz3dqqqlL6ks2FlCQ_SQ-Sr2cO390xqmhetmckd2JAyL1p1hmSOBNmuPADWBTJwd1u1TroyeJxNGgtsv99CP1vpWjPa6OFA9pRoT6VzStvBimyvw
[swings]: https://funground-hq-test.github.io/play/#code=jZNNkpswEIX3nKKLbERCKBzbM44rzhGyzdIlQwtUAxIlCWNy-ugHMB5PqqINRm49fe91w9tOKgOsF5WSvSiBamARU7K97527etS80MBD8W-pmjKKBveAU3gllaJXbsbT9-yQRFFUIoNLz-0fyTECu3x1NtCm0YRlAy9NnQLLauRVbRJfogcuKrLZ5ym87lPYJPCwPgEFXTsAJTsE6mChccfhYmVXEvtZ4vA_EjXS6_heYusktnn-hOEkGimqf0AE50HjlkKDonJGSxTappMcFw1XDVLYX17I1NRATUVl43fhu8PbPEktnQ1Z9gaMtEVoFZnxnF7gNOXqXsgNvkKevcDn5dptDl_s1uFha6E5zVSrBjkY4tRS-CUFpv6a7DY9xxQClz_B2awEP2ET2jyTZYx7vPjS0OItnnMxVBkypfC8XC4Ch4CSgpYhFryiGkH1IpzXPgdNW_Q3Vo20F4YzKyNFIzWSlbWPJ9XzhjmdGdH03Ty1LNP8D5JXNwi7fPI9uZjqS0WHe_nFug1fDYn5VaoxXrIKXIa3CD_gW358dO48BU5tZKeBMoPKllmeQopS3-MYZQ8FFVDYW8wSelDvu5KaB9tZ4JvwXFfI1JN5z-DNnL3Nzct6j8SeNbYjpI0iwdTdhPsykjBPu90cRit7jedOodZYPjfaNbhoePE2d5IboBXl4l2uLLPdJkn0Fw
