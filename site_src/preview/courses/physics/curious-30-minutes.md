---
robots: noindex
search:
  exclude: true
title: "Physics · Curious · 30 minutes: a planet of your own"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../index.md).
>
> **For the reviewer:** Physics is on the test site only. This rung uses one sketch, the falling ball, which the test site's Play is known to run. The link holds example 01 of funground-physics unchanged. It was opened and run in the test site's Play on 22 December 2026, on a computer, by an automated browser (see [the link check](https://github.com/funground-hq/funground-product/blob/main/ux/courses/play-link-check-2026-12-22.md)): the ball fell, and each click added a ball. Nothing was checked on a phone. The names of Play's controls (Run, Edit, Done, More, Share) are read from the live site's Play page, not from the test site's.

# Physics · Curious · 30 minutes: a planet of your own

**You will make:** a planet of your own, where a ball falls and bounces the way you decide.

**You need:** a computer with a browser. A phone should work too, but these steps have not been tried on one yet. Nothing to install, no account, and no coding before now.

**Who it is for:** learners of 12 and over. If you are younger, do it with an adult.

**Good to know:** the physics part of FunGround is still being built, so something may break. If it does, load the page again.

**How to work:** run it, change it, see it, ask why. Change one thing at a time. Before you press Run, say what you think will happen. A wrong guess is useful.

**On a phone:** tap **Edit** before you change the code, and **Done** when you have changed it.

![A red ball in the air above the floor of a pale box](images/curious-falling-ball.png)

## Step 1 · Run it · 5 minutes

**You will make:** a ball that falls and bounces.

**Open it:** [the falling ball in Play][ball]. Play is where you write and run sketches on FunGround. It shows the code and the picture the code makes.

**Guess first:** how many times will the ball bounce before it lies still? Say a number.

**Run it:** press **Run** and count. You should see about four bounces, each much lower than the one before.

**Change it:** click or tap anywhere in the picture. Each click drops another ball.

**What you just did:** you ran a physics sketch. The code says what is there: walls and a ball. The computer works out how they move.

## Step 2 · How bouncy? · 8 minutes

**You will make:** a ball that keeps on bouncing, and then one that lands like a lump of clay.

**Find this line**, about half-way down the code:

```py
    world.ball(250, 60, 50, bounce=0.6)
```

It makes the ball. In Play the line goes on with some words after a `#`. Leave those alone.

**Guess first:** you will change `0.6` to `0.9`. Will the first bounce come back a little higher, or a lot higher?

**Change it**, one at a time, and press Run after each:

1. `bounce=0.9`. Count the bounces now.
2. `bounce=0`. Guess first: what will the ball do when it lands?
3. `bounce=1`. Guess first: when will it stop?

**Look and choose:** set it to `0.9`, run it, and click to drop a second ball beside the first. Clicked balls still use 0.6, because a different line further down makes them. Watch the two together. Which would you want in a game?

**What you just did:** you changed a **value**, a number in the code. Bounce says how much of its speed the ball keeps when it hits something: 0 keeps none, 1 keeps all of it. With 0.6 the ball came back to about a third of the height it fell from. With 0.9, about four fifths.

## Step 3 · Change the planet · 7 minutes

**You will make:** the same ball, dropped on the Moon and then on Jupiter.

**Find this line** near the top:

```py
world = World(gravity=9.8)
```

Gravity is the pull towards the ground. On the Earth it is 9.8. Put the bounce back to `0.6` before you go on, so that only one thing changes.

| Place | gravity |
|---|---|
| The Moon | 1.6 |
| Mars | 3.7 |
| The Earth | 9.8 |
| Jupiter | 24.8 |

**Guess first:** on the Moon, will the ball fall more slowly? Will it bounce back higher? Decide on both before you run it.

**Change it:** `gravity=1.6`, then Run. Then `gravity=24.8`.

**Look:** on the Moon the ball takes almost three seconds to reach the floor. On the Earth it takes about one. Now look at how high the first bounce comes back. Hold a finger beside the picture at that height, not on the picture: a tap on the picture drops another ball. Change the gravity and run it again.

**Ask why:** the bounce comes back to the same height on every planet. Gravity decides how fast things happen. Bounce decides how much comes back. They are two separate things.

**What you just did:** you changed a setting of the whole world, not of one ball.

## Step 4 · Make it your planet · 7 minutes

**You will make:** a planet nobody else has. You choose:

| What | Where in the code | Try |
|---|---|---|
| The pull | `World(gravity=9.8)` | anything from 1 to 30 |
| How bouncy the ball is | `bounce=0.6` | 0 to 1 |
| How big the ball is | the `50` in `world.ball(250, 60, 50, ...)` | 20 to 120 |
| Where it starts | the `250` (across) and the `60` (down) | `60` to `300` for down |
| The colour of the sky | `f.background("ivory")` | `"midnightblue"`, `"lightpink"`, `"black"` |

Give your planet a name that you invent. Add a first line to the code that starts with `#`, like this:

```py
# Planet Zog: a weak pull and a very bouncy ball
```

A line that starts with `#` is a note for people. The computer skips it.

**Guess first**, before every change. One change, then Run.

**Look and choose:** make two different planets. Keep the one you like more, and say why. To keep a version, press **Share** in Play. On a phone it is in the **More (⋯)** menu. Share copies a link that holds your code: paste it somewhere safe. Anyone who opens the link sees the code, so keep your own name and your school's name out of it.

**If Play shows an error** in the bar at the top: undo your last change. Check that every bracket and comma is still there.

## Step 5 · Show two versions · 3 minutes

Open [the falling ball][ball] again for the sketch you started from, and your own link for your planet. Show someone both. Say which values you changed and what each did.

**You have done it when** you can show two versions and say what you changed.

---

**You made:** a planet of your own, with its own pull and its own ball.

**You can now:** run a physics sketch, change one value at a time, guess before you run, and say what gravity and bounce do.

**Next:** [Tinkerer · 3 hours](tinkerer-3-hours.md). You build worlds from an empty one: shelves, ice and rubber, things that swing and turn.

[ball]: https://funground-hq-test.github.io/play/#code=hVPBbpwwEL37K0bhUJAQolETtSvtoaryB5V6jLx4vFgLDPWY3aU_1nu_rGNDEhpFKRKyjWfmvZn3yKD-CH9-w1ewuuvccISDrDsILQL3skUOMLYzu4aBTxiatlKZyiThQr4z0FJnGA5kHHIFD7ppwXrdY7ncV9NodMC8gJ7OyKnukkgDHOZ0TvEf5M7FND2YNdV4fZHEuLAg4hn9HJHmCr63OoBjEIKgX_GDAdEIl2-da04QSArQKGVJsHxqr1LK9SP5AHYajp4mgdQMVllP_cu3x6e6a_CPyEqphf5-OeZHr88uzPsv1ecCnp8M5Aw9Bi89jwLL2JCg8M9JezTLfB-0D630PU5dp5QyaCUsTGNe7FQsYit2vzC_q-sSPtV1kT4uo7lIF5zb6uJMaEuJbNEd27BhsNLQYDsiX0K4ELAzQicOWEPnTAlMEMcSZUdu9Ii8wYiTym_vBPxe3rgeZCoN7uvqvthAXEuYSzBORAzod0kTN8Dortjx2tci5VNbB92clhHnN-5Mfr7Z9vbsmHefLBnqDT-JK7aG2hRe_QT_KxzjNm6DPE0bRDg4epRek5OkPPU6ULG22NPE-DiK4IxGen0f48V4TSqeeJNMFyx5wPgbNdG_r_Ww1YJzjaIv2zluvahKfX6b1Cr-kUr4yf005IX6Cw
