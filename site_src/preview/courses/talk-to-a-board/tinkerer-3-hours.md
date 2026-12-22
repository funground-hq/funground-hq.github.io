---
robots: noindex
search:
  exclude: true
title: "Talk to a board · Tinkerer · 3 hours"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../index.md).
>
> Steps 1, 4, 5, 8 and 9 are the live lessons 2, 3 and 4. The path page says they were run on a real Arduino Uno on 5 December 2026. The guesses and choices added to them are NEW. So is leaving the button wired while you add the knob, in step 8. Step 2 is four live pages that need no board. Steps 3, 6, 7, 10, 11 and 12 hold NEW text and sketches. **The NEW parts are not tried on a board.** Their sketches were run on a computer with no board, where the mouse stands in for the board. The Play links were made and decoded again, and **not opened in a browser**.

# Talk to a board · Tinkerer · 3 hours

**You will make:** a doorbell light, a press counter, a knob you draw with a pencil, and a picture of your own that the knob steers.

You have done [Curious · 30 minutes](curious-30-minutes.md), so your board has `line_link` on it and it answers your sketch. If not, do that first. It takes 30 minutes, with an adult.

The 3 hours are 12 steps in four parts. Stop after any part and come back another day. The board remembers its program. Step 2 is 50 minutes of Python pages with no board. If you skip it, the rest is about 2 hours 15 minutes.

This rung is for learners of 12 and over. If you are younger, do it with an adult.

**How to open a sketch.** Each step gives a Play link. It holds the sketch and its helper file, `board.py`. Use that link. A lesson's own "Open it" link shows the code on GitHub, a site where code is kept, and does not open Play.

## What you need

- The Arduino Uno, its USB cable, and a computer with Chrome or Edge
- 5 jumper wires, a push button and a small breadboard
- A soft pencil marked 6B, 7B or 8B, paper, and a pen
- A 1 kΩ resistor. Its stripes are brown, black and red
- Sticky tape, or two paper clips
- An adult in the room. No account, and nothing new to install

## Stay safe

Read [Safety and responsibility](https://funground-hq.github.io/safety/#making-things) with an adult first. Then keep to these:

- **Pull the USB cable out before you move a wire to another hole or add a part.** Push it back in when the wiring matches the picture.
- Stand the board on card, not on metal.
- Power comes from the USB cable only. Never connect anything to a mains socket.
- Keep the resistor in the 5V wire. It keeps the electricity small if two wires touch by accident.
- If a part gets hot, pull the cable out and let it cool.
- A fast flash can make some people feel ill. Keep any flashing to three flashes a second or fewer.

## Part 1 · The light

### Step 1 · Click to switch the board's light · 10 minutes

**You will make:** a real light that your click switches on and off.
**Open it:** [the lesson 2 sketch, opened in Play][play-light], with [lesson 2](https://funground-hq.github.io/lessons/board/02_light/) beside it.
**Guess first:** you will click on the canvas once. What changes: the canvas, the L light, or both?
**Change it:** do the three changes under [Change it](https://funground-hq.github.io/lessons/board/02_light/#change-it), one at a time.
**Look and choose:** after change 2 the canvas and the light disagree. Do you like them agreeing or disagreeing? Keep the one you like, and say why.
**What you just did:** your sketch cannot reach the light. It asks, with a line of text, and the board does the work.

## Part 2 · Just enough Python

### Step 2 · Read what you changed · 50 minutes

**You will make:** nothing new. You will be able to read the board sketches, and soon to change more than one word in them.
**Guess first:** in the sketch from step 1, which part runs once? Which part runs about 60 times every second?
**Open it:** the four steps under [Just enough Python](https://funground-hq.github.io/learn/board/#1-just-enough-python) on the path page. They need no board. This step is four pages, so it is much longer than the others. Rest between pages. If you have done [Learn to code](https://funground-hq.github.io/learn/code/), skip this step.

| Page | Time | Bring this back |
|---|---|---|
| [Open Play and make three changes](https://funground-hq.github.io/play/?guide=first-five) | 5 minutes | Run, change one thing, run again |
| [The sketch: setup, draw and run](https://funground-hq.github.io/guide/02_the_sketch/) | about 20 minutes | `setup()` runs once. `draw()` runs again and again |
| [Interaction](https://funground-hq.github.io/guide/10_interaction/) | about 15 minutes | `mouse_pressed()` runs once for each click. `f.is_mouse_pressed` is `True` while the button is held |
| [When something goes wrong](https://funground-hq.github.io/guide/errors/) | 10 minutes | How to read an error message |

**Change it:** open the sketch from step 1 again. Point to the line that runs once, the line that runs in every frame, and the line that runs when you click.
**Look and choose:** was your guess right?
**What you just did:** you found the three places where a sketch talks to a board: `board.connect` once, `board.listen` in every frame, and `board.send` when something happens.

### Step 3 · A doorbell · 10 minutes

**You will make:** a light that is on only while you hold the mouse button down.
**Open it:** [the doorbell sketch, in Play][play-doorbell]. It is one answer to "Your turn" in [lesson 2](https://funground-hq.github.io/lessons/board/02_light/#your-turn).

```python
# A doorbell: the board's light is on only while you hold the mouse button
import funground as f
import board


def setup():
    f.size(640, 400)
    board.connect("COM4")


def draw():
    board.listen()
    f.background("gold" if f.is_mouse_pressed else "black")


def mouse_pressed():
    board.send("LED 1")


def mouse_released():
    board.send("LED 0")


f.run()
```

**Guess first:** you hold the button down for three seconds. How many notes does the sketch send to the board: one, two, or about 180?
**Change it:**

1. Run it. Hold the button, then let go.
2. Tap a rhythm of short and long presses for someone to copy. Keep it slower than three flashes a second.
3. Change `"gold"` to a colour of yours.

**Look and choose:** in step 1 a click switched the light and it stayed. Here you hold. Which would you choose for a room light? Which for a doorbell? Say why.
**What you just did:** `mouse_released()` runs once when you let go. A note goes to the board when something changes, not in every frame.

## Part 3 · The switch

### Step 4 · Two wires make a switch · 10 minutes

**You will make:** a switch from two wire ends.
**Open it:** [the lesson 3 sketch, opened in Play][play-wire], with [lesson 3](https://funground-hq.github.io/lessons/board/03_wire/) beside it, from "What you need" to "How it works". Pull the cable out while you push the two wires in.
**Guess first:** is the circle grey or green before the ends touch? What will it do if you touch them together very lightly?
**Change it:** do the three changes under [Change it](https://funground-hq.github.io/lessons/board/03_wire/#change-it).
**Look and choose:** touch the ends firmly, then shakily. Which touch gives a steady green?
**What you just did:** you closed a gap in a **circuit**, the whole path that electricity travels. Anything that closes and opens such a gap is a **switch**.

### Step 5 · A push button · 10 minutes

**You will make:** the same switch, pressed with one finger.
**Open it:** [Wire it: a push button](https://funground-hq.github.io/lessons/board/03_wire/#wire-it-a-push-button). Cable out while you move the wires. Keep the sketch from step 4 open.
**Guess first:** the button has four legs, and your two wires reach only two of them. What do you think a press does inside the button?
**Change it:** wire it as in the lesson's picture, push the cable in, and press. Tap fast. Then hold for five seconds. If the circle is green all the time, [When nothing happens](https://funground-hq.github.io/lessons/board/03_wire/#when-nothing-happens) in the lesson says what to turn. Pull the cable out before you do.
**Look and choose:** you have now made two switches, the wire ends in step 4 and the button. Which was steadier? Which would you pick for a game? Say why.
**What you just did:** a press joins two legs inside the button, so one finger closes the circuit.

### Step 6 · Your switch, your picture · 10 minutes

**You will make:** two pictures of your own, one for "pressed" and one for "not pressed".
**Open it:** your sketch from step 5, still open in Play. If you closed it, open [the lesson 3 sketch][play-wire] again. If you took the `f.background("black")` line out, put it back. Then, in `draw()`, put these lines in place of everything from `f.fill("gray")` down to the `f.circle` line. Keep the spaces at the start of each line. Python needs them.

```py
    if board.wire:
        f.fill("gold")              # what you see while the button is down
        f.circle(320, 200, 300)
    else:
        f.fill("gray")              # what you see the rest of the time
        f.circle(320, 200, 100)
```

**Guess first:** `else` means "if not". Which lines run while your finger is off the button?
**Change it:** make the two pictures yours. Change the colours and sizes. Add a second `f.circle` line to one of them. It could be an eye that opens, a lamp, or a creature that wakes up.
**Look and choose:** make two versions. Show both to someone, keep one, and say why.
**What you just did:** `if` and `else` choose between two pictures, and your switch decides which.

### Step 7 · Count the presses · 15 minutes

**You will make:** a counter that adds 1 each time you press.
**Open it:** [the counting sketch, in Play][play-count]. It is one answer to "Your turn" in [lesson 3](https://funground-hq.github.io/lessons/board/03_wire/#your-turn).

```python
# Count the presses
import funground as f
import board

count = 0
was = False


def setup():
    f.size(640, 400)
    board.connect("COM4")


def draw():
    global count, was
    board.listen()
    if board.wire and not was:
        count = count + 1
    was = board.wire
    f.background("black")
    f.fill("white")
    f.text_size(120)
    f.text(str(count), 280, 130)


f.run()
```

**Guess first:** press five times. What number do you expect? Now a harder one: take out ` and not was`, then hold the button for one second. What will the number be?
**Change it:**

1. Run it and press five times.
2. Take out ` and not was`. Press once and hold. Then put the words back.
3. Press ten times, as fast as you can.

**Look and choose:** does the sketch count the same ten that you did? Which version counts presses, and which counts frames?
**What you just did:** `was` remembers the frame before. `board.wire and not was` is true only in the frame where a press begins. The `global` line lets `draw()` change `count` and `was`. `str(count)` turns the number into text, so that `f.text` can draw it.

Is `count = count + 1` new to you? [Lesson 10 of Learn to code](https://funground-hq.github.io/lessons/code/10_remember/) explains it.

## Part 4 · The knob

### Step 8 · Draw a knob and wire it · 15 minutes

**You will make:** a strip of pencil with a wire at each end.
**Open it:** [lesson 4](https://funground-hq.github.io/lessons/board/04_knob/), "What you need" and "Wire it". Cable out while you wire. Leave the button and its two wires where they are. The knob's GND wire goes into the GND hole in the top row, as in the lesson's picture.
**Guess first:** which end of your strip will give the bigger number, the 5V end or the GND end?
**Change it:** shade the strip, press hard, and go over it until no white shows. Then join the three wires as in the picture.
**Look and choose:** check each wire against the picture: 5V goes through the resistor to one end, GND goes to the other end, and the wire from A0 stays free in your hand.
**What you just did:** you built a path for a little electricity, with 5 volts at one end and none at the other.

### Step 9 · Slide it and change it · 15 minutes

**You will make:** a circle that grows and changes colour as you slide.
**Open it:** [the lesson 4 sketch, opened in Play][play-knob], with [Run it](https://funground-hq.github.io/lessons/board/04_knob/#run-it) in lesson 4 beside it.
**Guess first:** lift the slider off the paper. Will the number at the top stay still?
**Change it:** do the three changes under [Change it](https://funground-hq.github.io/lessons/board/04_knob/#change-it).
**Look and choose:** after change 2 the knob moves the circle and changes its size. Which job suits a slider better? Say why.
**What you just did:** a measuring pin turned the electricity that reaches it into a number from 0 to 1023. Your sketch used that number three times.

### Step 10 · Put a scale on your knob · 10 minutes

**You will make:** marks on the paper that show where your numbers are.
**Open it:** your sketch from step 9, still running.
**Guess first:** slide until the number is about 500. Before you look down: is the slider in the middle of the strip?
**Change it:**

1. With a pen, make a small mark beside the strip, not on it, where the number is about 250, 500 and 750. Mark the smallest and the biggest number you can reach too. The number jumps a little. "About" is good enough.
2. Look at the gaps between your marks. Are they the same size?
3. Shade the widest gap darker. Find the marks again. Did they move?

**Look and choose:** which do you want, even gaps or the knob as it came out? Both are fine. It is your knob.
**What you just did:** you measured your own knob. The number depends on how you shaded the strip.

### Step 11 · The knob steers a picture you choose · 15 minutes

**You will make:** a picture of your own, with one thing in it that your knob steers.
**Open it:** [the steering sketch, in Play][play-steer].

```python
# The knob steers one thing. You choose which.
import funground as f
import board


def setup():
    f.size(640, 400)
    board.connect("COM4")


def draw():
    board.listen()
    knob = board.read("A0")
    amount = knob / 1023

    f.background("midnightblue")
    f.fill("gold")
    f.circle(320, 340 - amount * 280, 90)


f.run()
```

![A gold circle on a dark blue canvas](images/knob-steers.png)

*The sketch with a pretend reading of 600, made on a computer with no board.*

**Guess first:** slide towards the 5V end. Will the gold circle rise or sink?
**Change it:**

1. Run it and slide from end to end.
2. Give `amount` another job. Use one of these lines in place of the `f.circle` line:

    | The knob steers | Line |
    |---|---|
    | The place, from left to right | `f.circle(40 + amount * 560, 200, 90)` |
    | The size | `f.circle(320, 200, 20 + amount * 300)` |

    To steer the colour, use `f.fill(f.hsb(amount * 360, 80, 95))` in place of the `f.fill` line.

3. Make it a picture of yours. Change the colours. Add a shape that stays still. Add a title with `f.text`. It could be a sun over the sea, a balloon, or a lift in a tall building.

**Look and choose:** try two jobs for the knob. Keep the one that feels right in your hand, and say why.
**What you just did:** `amount` is the knob's number turned into a number from 0 to 1. Multiply it, and the knob can steer anything that is a number.

### Step 12 · Knob and button together · 15 minutes

**You will make:** one sketch that listens to your knob and your button at the same time.
**Open it:** [the lesson 4 sketch, opened in Play again][play-knob], and [Your turn](https://funground-hq.github.io/lessons/board/04_knob/#your-turn) in lesson 4. The button is still wired to pin 2 and to GND, from step 5. Nothing needs to move.
**Guess first:** with the button up you will see only an outline. Slide the knob. What still changes?
**Change it:** in `draw()`, put these lines in place of the first `f.fill` line, and run it. `f.stroke("white")` draws a white line round each shape. `f.no_fill()` leaves the inside empty. Then swap it round, so that the button empties the circle: swap the `f.fill` line and the `f.no_fill()` line.

```py
    f.stroke("white")
    if board.wire:
        f.fill(f.hsb(knob / 4, 80, 95))
    else:
        f.no_fill()
```

**Look and choose:** which way round feels right, a press that fills or a press that empties? Keep one, and say why.
**What you just did:** one sketch read a yes or no from the switch and a number from the knob, and used both.

## You have finished Tinkerer

**You made:** a doorbell light, a press counter, a pencil knob with your own scale, and a picture that your knob steers.
**You can now:** switch a real light from a sketch, make a switch and a knob from wires and pencil, read both in one sketch, and explain one choice you made.
**Next:** [Maker · 3 days](maker-3-days.md). You design a controller of your own, and a sketch that it plays.

The times above add up to 185 minutes. Without step 2 they add up to 135.

[play-light]: https://funground-hq.github.io/play/#code=XU_NasMwDL77KYR7mAMjZBB2GOzUrqeNPcJwbDkxde1gKRT29Iudpofppk_fnw5wDN5cgBPQzbOZIEXgCWFIOtsnguDHiYW_zikzuCWOOS3RgiZwO1qpQgTP8A5nHQiFEBYdEPIyq-ZNwDquJf-L6rXvnqHvuqaCVdqaFCMaVvL4_dXL5q62Wd928cYLnhijau5-gzaXrY6SYwpWgndQWuBaAeQQ1vvD7ZoWwp85IxHa3XYMadChaOq6fRATP5Atl7BEfH6c4OVfRsG6muHavJRqfw&file=board.py%3AjVddj9NGFH33r7gyL3YxJlnKS6qAVrCtkFqogApVdBVN4knirmO7MxOyEeK_99w7449sdmkjgY1n5n6ce-65QxzHy0aZYkZuq2mrq1YbeZWvVGlrm9rS3mpyDTlV3fBT1XRpin1ZN_QH_iRFs7JPw96ncjLNo-gjzPCy2cNCVdZ6gb9uKGHz66Yq4GmpbVnA9La0tC4rneZ0GZySvdFutaVy1zbG2WEPvBccEP7V7DnYst7YWRQRfuI7XzV1rVcuiV-9--3HOOUFKmFQu32bpDNqWl1Lkiu1rHxifcYJNv5eqSMdmz2ttk3Dmfer-GisrtbpyFtVWqfrxLsJPxgpjDokaUb6izZHWhu10wBZ3WhePGyVG5ndKktWlUWGGJGcrCLbgyodkhv54uUk_vXqNU3jzqEcGWw1tRawqVmT07dudNpohdOXk3gUKx-slHVU73fLk9rvtLJ7o9kiKWrLOqMJYzWdXDyLIiVOjdb0RVV7FKN0dKN1C660vKtQDvl6v6hTzchyEbVBAf33l0DHbziU-Mrr8EIX9HeD-Au28svb1y9TLngUsOZIkz5myXOImCFk4n0q3ZZAPPmayYZdwxS2DqYQaj1DuJaWe-eQnI-LJAhOi5faSq3AUtPsQMe141hMudm6bnMAZ6drl0dvgJ7WMNwerTalqjxkq2bX7h0wTdqj2-LTkx0SbOEecVRVvzv9yTOOWQAUVcV1OuZRHMeRZz-t9_XGCIrYs44iZ44zKWxY94YifbvSraM38vHKmMbMxqx8NASINOrGdaFo9P9KGfAUUR4YvR6zyFNMDs3pLdgVRb6ec_pZVQD17PeIPpo98Nzquis1-wtdqYtIkH7w-HCem90zAsdPSBFJ-ecUIwnufzpqF5-Y-B5HosgrUchnsdW8MqdlHN8bjvQjVwcQlV84iNCgDCE8I8vDtql830WL0LYw-Pn6PnO8y3Ii0rnc-g3zxY6ihG0hQbRgrdIc3CRayKcHgfM5s-BadbT0_ury9Z--CKWPHqU2DP8idOycvn67N9-7mjBWAq2gyShKtFAQ6CJg-JAVrp6SUDilZg8mNyaTLusiO6CFgrGFcpJoFBV63fElYS7Pg5R70qMx3j0s4TnxIhcA1o2WrC2PLECTMauQAOswvi05InfgSsBbYXNuOfawqZolCC9Ez0QZMkEkI2EOHsIZPEOx8eYrhRcpE54eZrxIcmL3xNK5iftPdhXPTumeMV8zcCzrlr9-yzyjRdg7ieBfx3ffyPkHeQiyGU2nzy8mE8hkudPAYz5JqVx3La-Zab3NoC8nVq7kW9nU5976c51g-IXQOP3qwPF1visrzNMkDRyQecf9MlT-w_fHHUboHgUG3cOYzAnyvGlQbmHceY8xefwM78vflSRXbdtHEELqxn0f0CvWcrmdgOyjaS-OPdH6hUEm7k5_dIG0BWds794A7vLyXhp15BnYhjL2iDPaQ4WCAq_z0i5E5hctOsWGc_wzuCyZ2qPh9fFxqJ-_RvjXsu6g8jeiH0TbuqC44vKS27YqXbKM_6rHd4-x1LSlxsAN1BjrKXN9JlcL7mfIB2btrRO2Bm4Zvw8gi_chS-YDYuCveYEOL3SieSjaeWy0TPg4za0zJW6FAzSNKVgb-XCIe1gEorL-eTa9pjkEPhaZja8Hp4JYp9Q8yPoVXXXHT3eHWdZf1kbOKjBNTqTs7cILpwQwEf_xpzfvr-JTc6P6-q0-1Hgan2yTaB62P70GN4pyw-mf2w8K9bmLBR6Av0u6s6kUF1dNej69iM-Pj2dHR9Wh-elJrwkv6NlkMpmdT5fuYiGjuOD2ZuIEuQdF0G6jOTiDApACFweCn9fIXzjCd0ai4_YdZcsPpnQ6SXqVaJs2gWo-JuF3rmuhWtophvQLJuFcrt69bnz8XzdvERa5fMtltL-Bi7oARkyxjSrl-iCjWdX2AGO4e-qzceZh7yQC0_Y_VMJrAMnFM0F5VLswqt5ofhfRuMV_CRAY7u-F28o7h5bRqlK7ds7ApmnvY8A1CfUPDgkdfFr8_jbwgp5PJumsKzpv_ge843FDinWil4Gz6khnUoyq8CXkvDanXByBAkp4vIdhNAIjMD_faJfINhA8jf4F
[play-doorbell]: https://funground-hq.github.io/play/#code=fY5BasMwEEX3OsXgLipDMS6YLrIrbXYpPUKQrZEtOtEYjURIT19FSQrpomJWn_e_3gO8gmWOIxJtIC0II5toHwXIz0sCL8ChHJ3guHhCOHGGhclW9sBZSiOnxEH5w8oxgcthjpyDBSPgbmldVUpZdCCY8qrbjYLyXCf-G_XL0D_B0PdtDSvdTRwCTkk3b58fQ9Ne2zaa46184chLwqDb695opq-LgW7mYtqAdyX2sq-6-zWiCFpAKu7NSAX_Hb8j7n8RPA_utu_w_AePSGj-4fvKuy7ms-QP&file=board.py%3AjVddj9NGFH33r7gyL3YxJlnKS6qAVrCtkFqogApVdBVN4knirmO7MxOyEeK_99w7449sdmkjgY1n5n6ce-65QxzHy0aZYkZuq2mrq1YbeZWvVGlrm9rS3mpyDTlV3fBT1XRpin1ZN_QH_iRFs7JPw96ncjLNo-gjzPCy2cNCVdZ6gb9uKGHz66Yq4GmpbVnA9La0tC4rneZ0GZySvdFutaVy1zbG2WEPvBccEP7V7DnYst7YWRQRfuI7XzV1rVcuiV-9--3HOOUFKmFQu32bpDNqWl1Lkiu1rHxifcYJNv5eqSMdmz2ttk3Dmfer-GisrtbpyFtVWqfrxLsJPxgpjDokaUb6izZHWhu10wBZ3WhePGyVG5ndKktWlUWGGJGcrCLbgyodkhv54uUk_vXqNU3jzqEcGWw1tRawqVmT07dudNpohdOXk3gUKx-slHVU73fLk9rvtLJ7o9kiKWrLOqMJYzWdXDyLIiVOjdb0RVV7FKN0dKN1C660vKtQDvl6v6hTzchyEbVBAf33l0DHbziU-Mrr8EIX9HeD-Au28svb1y9TLngUsOZIkz5myXOImCFk4n0q3ZZAPPmayYZdwxS2DqYQaj1DuJaWe-eQnI-LJAhOi5faSq3AUtPsQMe141hMudm6bnMAZ6drl0dvgJ7WMNwerTalqjxkq2bX7h0wTdqj2-LTkx0SbOEecVRVvzv9yTOOWQAUVcV1OuZRHMeRZz-t9_XGCIrYs44iZ44zKWxY94YifbvSraM38vHKmMbMxqx8NASINOrGdaFo9P9KGfAUUR4YvR6zyFNMDs3pLdgVRb6ec_pZVQD17PeIPpo98Nzquis1-wtdqYtIkH7w-HCem90zAsdPSBFJ-ecUIwnufzpqF5-Y-B5HosgrUchnsdW8MqdlHN8bjvQjVwcQlV84iNCgDCE8I8vDtql830WL0LYw-Pn6PnO8y3Ii0rnc-g3zxY6ihG0hQbRgrdIc3CRayKcHgfM5s-BadbT0_ury9Z--CKWPHqU2DP8idOycvn67N9-7mjBWAq2gyShKtFAQ6CJg-JAVrp6SUDilZg8mNyaTLusiO6CFgrGFcpJoFBV63fElYS7Pg5R70qMx3j0s4TnxIhcA1o2WrC2PLECTMauQAOswvi05InfgSsBbYXNuOfawqZolCC9Ez0QZMkEkI2EOHsIZPEOx8eYrhRcpE54eZrxIcmL3xNK5iftPdhXPTumeMV8zcCzrlr9-yzyjRdg7ieBfx3ffyPkHeQiyGU2nzy8mE8hkudPAYz5JqVx3La-Zab3NoC8nVq7kW9nU5976c51g-IXQOP3qwPF1visrzNMkDRyQecf9MlT-w_fHHUboHgUG3cOYzAnyvGlQbmHceY8xefwM78vflSRXbdtHEELqxn0f0CvWcrmdgOyjaS-OPdH6hUEm7k5_dIG0BWds794A7vLyXhp15BnYhjL2iDPaQ4WCAq_z0i5E5hctOsWGc_wzuCyZ2qPh9fFxqJ-_RvjXsu6g8jeiH0TbuqC44vKS27YqXbKM_6rHd4-x1LSlxsAN1BjrKXN9JlcL7mfIB2btrRO2Bm4Zvw8gi_chS-YDYuCveYEOL3SieSjaeWy0TPg4za0zJW6FAzSNKVgb-XCIe1gEorL-eTa9pjkEPhaZja8Hp4JYp9Q8yPoVXXXHT3eHWdZf1kbOKjBNTqTs7cILpwQwEf_xpzfvr-JTc6P6-q0-1Hgan2yTaB62P70GN4pyw-mf2w8K9bmLBR6Av0u6s6kUF1dNej69iM-Pj2dHR9Wh-elJrwkv6NlkMpmdT5fuYiGjuOD2ZuIEuQdF0G6jOTiDApACFweCn9fIXzjCd0ai4_YdZcsPpnQ6SXqVaJs2gWo-JuF3rmuhWtophvQLJuFcrt69bnz8XzdvERa5fMtltL-Bi7oARkyxjSrl-iCjWdX2AGO4e-qzceZh7yQC0_Y_VMJrAMnFM0F5VLswqt5ofhfRuMV_CRAY7u-F28o7h5bRqlK7ds7ApmnvY8A1CfUPDgkdfFr8_jbwgp5PJumsKzpv_ge843FDinWil4Gz6khnUoyq8CXkvDanXByBAkp4vIdhNAIjMD_faJfINhA8jf4F
[play-wire]: https://funground-hq.github.io/play/#code=TY89CsMwDIV3n0K4iwMlhDR06No59AyOI6eijh1kh9Cevvkt1SDQ09PH0wlq_ULQECdK5gmWQw9pCjARYxTUD4ET2NF3HEbfgo5gD7UJmlshRIsWIqZxUNlNwFw2j_RBda2KM1RFka3i6s5N8B5NUvL-qCuZ7dct6-k43nyOYkKvsp3XaPPaEijZuHmQx8aSc0p2rN-7RHZHLB9syH-nox47RvQ_giE2DtWlnNOWxdaWYDbncUnwBQ&file=board.py%3AjVddj9NGFH33r7gyL3YxJlnKS6qAVrCtkFqogApVdBVN4knirmO7MxOyEeK_99w7449sdmkjgY1n5n6ce-65QxzHy0aZYkZuq2mrq1YbeZWvVGlrm9rS3mpyDTlV3fBT1XRpin1ZN_QH_iRFs7JPw96ncjLNo-gjzPCy2cNCVdZ6gb9uKGHz66Yq4GmpbVnA9La0tC4rneZ0GZySvdFutaVy1zbG2WEPvBccEP7V7DnYst7YWRQRfuI7XzV1rVcuiV-9--3HOOUFKmFQu32bpDNqWl1Lkiu1rHxifcYJNv5eqSMdmz2ttk3Dmfer-GisrtbpyFtVWqfrxLsJPxgpjDokaUb6izZHWhu10wBZ3WhePGyVG5ndKktWlUWGGJGcrCLbgyodkhv54uUk_vXqNU3jzqEcGWw1tRawqVmT07dudNpohdOXk3gUKx-slHVU73fLk9rvtLJ7o9kiKWrLOqMJYzWdXDyLIiVOjdb0RVV7FKN0dKN1C660vKtQDvl6v6hTzchyEbVBAf33l0DHbziU-Mrr8EIX9HeD-Au28svb1y9TLngUsOZIkz5myXOImCFk4n0q3ZZAPPmayYZdwxS2DqYQaj1DuJaWe-eQnI-LJAhOi5faSq3AUtPsQMe141hMudm6bnMAZ6drl0dvgJ7WMNwerTalqjxkq2bX7h0wTdqj2-LTkx0SbOEecVRVvzv9yTOOWQAUVcV1OuZRHMeRZz-t9_XGCIrYs44iZ44zKWxY94YifbvSraM38vHKmMbMxqx8NASINOrGdaFo9P9KGfAUUR4YvR6zyFNMDs3pLdgVRb6ec_pZVQD17PeIPpo98Nzquis1-wtdqYtIkH7w-HCem90zAsdPSBFJ-ecUIwnufzpqF5-Y-B5HosgrUchnsdW8MqdlHN8bjvQjVwcQlV84iNCgDCE8I8vDtql830WL0LYw-Pn6PnO8y3Ii0rnc-g3zxY6ihG0hQbRgrdIc3CRayKcHgfM5s-BadbT0_ury9Z--CKWPHqU2DP8idOycvn67N9-7mjBWAq2gyShKtFAQ6CJg-JAVrp6SUDilZg8mNyaTLusiO6CFgrGFcpJoFBV63fElYS7Pg5R70qMx3j0s4TnxIhcA1o2WrC2PLECTMauQAOswvi05InfgSsBbYXNuOfawqZolCC9Ez0QZMkEkI2EOHsIZPEOx8eYrhRcpE54eZrxIcmL3xNK5iftPdhXPTumeMV8zcCzrlr9-yzyjRdg7ieBfx3ffyPkHeQiyGU2nzy8mE8hkudPAYz5JqVx3La-Zab3NoC8nVq7kW9nU5976c51g-IXQOP3qwPF1visrzNMkDRyQecf9MlT-w_fHHUboHgUG3cOYzAnyvGlQbmHceY8xefwM78vflSRXbdtHEELqxn0f0CvWcrmdgOyjaS-OPdH6hUEm7k5_dIG0BWds794A7vLyXhp15BnYhjL2iDPaQ4WCAq_z0i5E5hctOsWGc_wzuCyZ2qPh9fFxqJ-_RvjXsu6g8jeiH0TbuqC44vKS27YqXbKM_6rHd4-x1LSlxsAN1BjrKXN9JlcL7mfIB2btrRO2Bm4Zvw8gi_chS-YDYuCveYEOL3SieSjaeWy0TPg4za0zJW6FAzSNKVgb-XCIe1gEorL-eTa9pjkEPhaZja8Hp4JYp9Q8yPoVXXXHT3eHWdZf1kbOKjBNTqTs7cILpwQwEf_xpzfvr-JTc6P6-q0-1Hgan2yTaB62P70GN4pyw-mf2w8K9bmLBR6Av0u6s6kUF1dNej69iM-Pj2dHR9Wh-elJrwkv6NlkMpmdT5fuYiGjuOD2ZuIEuQdF0G6jOTiDApACFweCn9fIXzjCd0ai4_YdZcsPpnQ6SXqVaJs2gWo-JuF3rmuhWtophvQLJuFcrt69bnz8XzdvERa5fMtltL-Bi7oARkyxjSrl-iCjWdX2AGO4e-qzceZh7yQC0_Y_VMJrAMnFM0F5VLswqt5ofhfRuMV_CRAY7u-F28o7h5bRqlK7ds7ApmnvY8A1CfUPDgkdfFr8_jbwgp5PJumsKzpv_ge843FDinWil4Gz6khnUoyq8CXkvDanXByBAkp4vIdhNAIjMD_faJfINhA8jf4F
[play-count]: https://funground-hq.github.io/play/#code=TVBBasMwELzrFYt7kagxcmpKKeQUyC30CUW2V4mIKhlpjUtfX1my2-xFaIbZmdknOPnZEdANYQoYI0ZmviYfCPTsriGRI6gIekd7r8LI2JBVR5BsSewRzspGZIyNqCEizRMX7wzS6CaaH-Svnayhk1JkMC9pBu8cDsSr08elq8SmHoNadvHV-l5ZyGY1JKcHtTWR0PGy0OgNXUxAUCmz87QKyp519sTlfYY2MyX9v3bL3KvhXsrzqrfpU4mN0cZaXi03Q_iHEX7TZ67ZHuQjyCMFng1FDYe3dIL2Ra5FdRPmNfsv&file=board.py%3AjVddj9NGFH33r7gyL3YxJlnKS6qAVrCtkFqogApVdBVN4knirmO7MxOyEeK_99w7449sdmkjgY1n5n6ce-65QxzHy0aZYkZuq2mrq1YbeZWvVGlrm9rS3mpyDTlV3fBT1XRpin1ZN_QH_iRFs7JPw96ncjLNo-gjzPCy2cNCVdZ6gb9uKGHz66Yq4GmpbVnA9La0tC4rneZ0GZySvdFutaVy1zbG2WEPvBccEP7V7DnYst7YWRQRfuI7XzV1rVcuiV-9--3HOOUFKmFQu32bpDNqWl1Lkiu1rHxifcYJNv5eqSMdmz2ttk3Dmfer-GisrtbpyFtVWqfrxLsJPxgpjDokaUb6izZHWhu10wBZ3WhePGyVG5ndKktWlUWGGJGcrCLbgyodkhv54uUk_vXqNU3jzqEcGWw1tRawqVmT07dudNpohdOXk3gUKx-slHVU73fLk9rvtLJ7o9kiKWrLOqMJYzWdXDyLIiVOjdb0RVV7FKN0dKN1C660vKtQDvl6v6hTzchyEbVBAf33l0DHbziU-Mrr8EIX9HeD-Au28svb1y9TLngUsOZIkz5myXOImCFk4n0q3ZZAPPmayYZdwxS2DqYQaj1DuJaWe-eQnI-LJAhOi5faSq3AUtPsQMe141hMudm6bnMAZ6drl0dvgJ7WMNwerTalqjxkq2bX7h0wTdqj2-LTkx0SbOEecVRVvzv9yTOOWQAUVcV1OuZRHMeRZz-t9_XGCIrYs44iZ44zKWxY94YifbvSraM38vHKmMbMxqx8NASINOrGdaFo9P9KGfAUUR4YvR6zyFNMDs3pLdgVRb6ec_pZVQD17PeIPpo98Nzquis1-wtdqYtIkH7w-HCem90zAsdPSBFJ-ecUIwnufzpqF5-Y-B5HosgrUchnsdW8MqdlHN8bjvQjVwcQlV84iNCgDCE8I8vDtql830WL0LYw-Pn6PnO8y3Ii0rnc-g3zxY6ihG0hQbRgrdIc3CRayKcHgfM5s-BadbT0_ury9Z--CKWPHqU2DP8idOycvn67N9-7mjBWAq2gyShKtFAQ6CJg-JAVrp6SUDilZg8mNyaTLusiO6CFgrGFcpJoFBV63fElYS7Pg5R70qMx3j0s4TnxIhcA1o2WrC2PLECTMauQAOswvi05InfgSsBbYXNuOfawqZolCC9Ez0QZMkEkI2EOHsIZPEOx8eYrhRcpE54eZrxIcmL3xNK5iftPdhXPTumeMV8zcCzrlr9-yzyjRdg7ieBfx3ffyPkHeQiyGU2nzy8mE8hkudPAYz5JqVx3La-Zab3NoC8nVq7kW9nU5976c51g-IXQOP3qwPF1visrzNMkDRyQecf9MlT-w_fHHUboHgUG3cOYzAnyvGlQbmHceY8xefwM78vflSRXbdtHEELqxn0f0CvWcrmdgOyjaS-OPdH6hUEm7k5_dIG0BWds794A7vLyXhp15BnYhjL2iDPaQ4WCAq_z0i5E5hctOsWGc_wzuCyZ2qPh9fFxqJ-_RvjXsu6g8jeiH0TbuqC44vKS27YqXbKM_6rHd4-x1LSlxsAN1BjrKXN9JlcL7mfIB2btrRO2Bm4Zvw8gi_chS-YDYuCveYEOL3SieSjaeWy0TPg4za0zJW6FAzSNKVgb-XCIe1gEorL-eTa9pjkEPhaZja8Hp4JYp9Q8yPoVXXXHT3eHWdZf1kbOKjBNTqTs7cILpwQwEf_xpzfvr-JTc6P6-q0-1Hgan2yTaB62P70GN4pyw-mf2w8K9bmLBR6Av0u6s6kUF1dNej69iM-Pj2dHR9Wh-elJrwkv6NlkMpmdT5fuYiGjuOD2ZuIEuQdF0G6jOTiDApACFweCn9fIXzjCd0ai4_YdZcsPpnQ6SXqVaJs2gWo-JuF3rmuhWtophvQLJuFcrt69bnz8XzdvERa5fMtltL-Bi7oARkyxjSrl-iCjWdX2AGO4e-qzceZh7yQC0_Y_VMJrAMnFM0F5VLswqt5ofhfRuMV_CRAY7u-F28o7h5bRqlK7ds7ApmnvY8A1CfUPDgkdfFr8_jbwgp5PJumsKzpv_ge843FDinWil4Gz6khnUoyq8CXkvDanXByBAkp4vIdhNAIjMD_faJfINhA8jf4F
[play-knob]: https://funground-hq.github.io/play/#code=VU_BasQgFLznKx7uRemShqwt28IeSs9LP6GoeXYlrgY1bOnXV02ytIKg82bmzezgLEYEAaPzEnTw1_ye0CljwRqHjblOPiTQs_sKfnYDiAh6Q6UXYWiaZkANEdM8UfbaQD66jeYH6TPv9sCPHatgZbfKO4cqUfL-ceaEreohiNsmXnjWxISOLtKa7rROAoqBkreOsHWXFGpc0lEibf7cJ9pYS3V7iZJWi0fgezjmUC9PbOMoE5RFeugz3JfAfQcPsNIP_5zI7WIS3t0TfqfPWrTnfzFKqppkm5hC3cyKbbmlsG7DXJr9Ag&file=board.py%3AjVddj9NGFH33r7gyL3YxJlnKS6qAVrCtkFqogApVdBVN4knirmO7MxOyEeK_99w7449sdmkjgY1n5n6ce-65QxzHy0aZYkZuq2mrq1YbeZWvVGlrm9rS3mpyDTlV3fBT1XRpin1ZN_QH_iRFs7JPw96ncjLNo-gjzPCy2cNCVdZ6gb9uKGHz66Yq4GmpbVnA9La0tC4rneZ0GZySvdFutaVy1zbG2WEPvBccEP7V7DnYst7YWRQRfuI7XzV1rVcuiV-9--3HOOUFKmFQu32bpDNqWl1Lkiu1rHxifcYJNv5eqSMdmz2ttk3Dmfer-GisrtbpyFtVWqfrxLsJPxgpjDokaUb6izZHWhu10wBZ3WhePGyVG5ndKktWlUWGGJGcrCLbgyodkhv54uUk_vXqNU3jzqEcGWw1tRawqVmT07dudNpohdOXk3gUKx-slHVU73fLk9rvtLJ7o9kiKWrLOqMJYzWdXDyLIiVOjdb0RVV7FKN0dKN1C660vKtQDvl6v6hTzchyEbVBAf33l0DHbziU-Mrr8EIX9HeD-Au28svb1y9TLngUsOZIkz5myXOImCFk4n0q3ZZAPPmayYZdwxS2DqYQaj1DuJaWe-eQnI-LJAhOi5faSq3AUtPsQMe141hMudm6bnMAZ6drl0dvgJ7WMNwerTalqjxkq2bX7h0wTdqj2-LTkx0SbOEecVRVvzv9yTOOWQAUVcV1OuZRHMeRZz-t9_XGCIrYs44iZ44zKWxY94YifbvSraM38vHKmMbMxqx8NASINOrGdaFo9P9KGfAUUR4YvR6zyFNMDs3pLdgVRb6ec_pZVQD17PeIPpo98Nzquis1-wtdqYtIkH7w-HCem90zAsdPSBFJ-ecUIwnufzpqF5-Y-B5HosgrUchnsdW8MqdlHN8bjvQjVwcQlV84iNCgDCE8I8vDtql830WL0LYw-Pn6PnO8y3Ii0rnc-g3zxY6ihG0hQbRgrdIc3CRayKcHgfM5s-BadbT0_ury9Z--CKWPHqU2DP8idOycvn67N9-7mjBWAq2gyShKtFAQ6CJg-JAVrp6SUDilZg8mNyaTLusiO6CFgrGFcpJoFBV63fElYS7Pg5R70qMx3j0s4TnxIhcA1o2WrC2PLECTMauQAOswvi05InfgSsBbYXNuOfawqZolCC9Ez0QZMkEkI2EOHsIZPEOx8eYrhRcpE54eZrxIcmL3xNK5iftPdhXPTumeMV8zcCzrlr9-yzyjRdg7ieBfx3ffyPkHeQiyGU2nzy8mE8hkudPAYz5JqVx3La-Zab3NoC8nVq7kW9nU5976c51g-IXQOP3qwPF1visrzNMkDRyQecf9MlT-w_fHHUboHgUG3cOYzAnyvGlQbmHceY8xefwM78vflSRXbdtHEELqxn0f0CvWcrmdgOyjaS-OPdH6hUEm7k5_dIG0BWds794A7vLyXhp15BnYhjL2iDPaQ4WCAq_z0i5E5hctOsWGc_wzuCyZ2qPh9fFxqJ-_RvjXsu6g8jeiH0TbuqC44vKS27YqXbKM_6rHd4-x1LSlxsAN1BjrKXN9JlcL7mfIB2btrRO2Bm4Zvw8gi_chS-YDYuCveYEOL3SieSjaeWy0TPg4za0zJW6FAzSNKVgb-XCIe1gEorL-eTa9pjkEPhaZja8Hp4JYp9Q8yPoVXXXHT3eHWdZf1kbOKjBNTqTs7cILpwQwEf_xpzfvr-JTc6P6-q0-1Hgan2yTaB62P70GN4pyw-mf2w8K9bmLBR6Av0u6s6kUF1dNej69iM-Pj2dHR9Wh-elJrwkv6NlkMpmdT5fuYiGjuOD2ZuIEuQdF0G6jOTiDApACFweCn9fIXzjCd0ai4_YdZcsPpnQ6SXqVaJs2gWo-JuF3rmuhWtophvQLJuFcrt69bnz8XzdvERa5fMtltL-Bi7oARkyxjSrl-iCjWdX2AGO4e-qzceZh7yQC0_Y_VMJrAMnFM0F5VLswqt5ofhfRuMV_CRAY7u-F28o7h5bRqlK7ds7ApmnvY8A1CfUPDgkdfFr8_jbwgp5PJumsKzpv_ge843FDinWil4Gz6khnUoyq8CXkvDanXByBAkp4vIdhNAIjMD_faJfINhA8jf4F
[play-steer]: https://funground-hq.github.io/play/#code=PY67TsQwEEV7f8XINA4CY5IIARIFokY0NJSOPY6tdeyVH1qJr8ebB1Oee6_m3MC3RTiFOEEuiClDDAjFujBz-IkVlI0xI1ysU5YTt5xjKmBqmFOsQYPMYA46RZk0IUSjgYylnln3SqCd4dn9InsaxR2MQnQrXNtcxRBQFUY_vj5H2u1rneTlGG8975peYNt01X3bk4RSM_ou6JbJpXmVlq6lB3gU_UB2i0mq0-bN6OJ0cLMtk6-4Tw03zntG5-j1P1IuKY9s6Jv7MAq4Pz7cQv_c2Iu4Shue6tXuDw&file=board.py%3AjVddj9NGFH33r7gyL3YxJlnKS6qAVrCtkFqogApVdBVN4knirmO7MxOyEeK_99w7449sdmkjgY1n5n6ce-65QxzHy0aZYkZuq2mrq1YbeZWvVGlrm9rS3mpyDTlV3fBT1XRpin1ZN_QH_iRFs7JPw96ncjLNo-gjzPCy2cNCVdZ6gb9uKGHz66Yq4GmpbVnA9La0tC4rneZ0GZySvdFutaVy1zbG2WEPvBccEP7V7DnYst7YWRQRfuI7XzV1rVcuiV-9--3HOOUFKmFQu32bpDNqWl1Lkiu1rHxifcYJNv5eqSMdmz2ttk3Dmfer-GisrtbpyFtVWqfrxLsJPxgpjDokaUb6izZHWhu10wBZ3WhePGyVG5ndKktWlUWGGJGcrCLbgyodkhv54uUk_vXqNU3jzqEcGWw1tRawqVmT07dudNpohdOXk3gUKx-slHVU73fLk9rvtLJ7o9kiKWrLOqMJYzWdXDyLIiVOjdb0RVV7FKN0dKN1C660vKtQDvl6v6hTzchyEbVBAf33l0DHbziU-Mrr8EIX9HeD-Au28svb1y9TLngUsOZIkz5myXOImCFk4n0q3ZZAPPmayYZdwxS2DqYQaj1DuJaWe-eQnI-LJAhOi5faSq3AUtPsQMe141hMudm6bnMAZ6drl0dvgJ7WMNwerTalqjxkq2bX7h0wTdqj2-LTkx0SbOEecVRVvzv9yTOOWQAUVcV1OuZRHMeRZz-t9_XGCIrYs44iZ44zKWxY94YifbvSraM38vHKmMbMxqx8NASINOrGdaFo9P9KGfAUUR4YvR6zyFNMDs3pLdgVRb6ec_pZVQD17PeIPpo98Nzquis1-wtdqYtIkH7w-HCem90zAsdPSBFJ-ecUIwnufzpqF5-Y-B5HosgrUchnsdW8MqdlHN8bjvQjVwcQlV84iNCgDCE8I8vDtql830WL0LYw-Pn6PnO8y3Ii0rnc-g3zxY6ihG0hQbRgrdIc3CRayKcHgfM5s-BadbT0_ury9Z--CKWPHqU2DP8idOycvn67N9-7mjBWAq2gyShKtFAQ6CJg-JAVrp6SUDilZg8mNyaTLusiO6CFgrGFcpJoFBV63fElYS7Pg5R70qMx3j0s4TnxIhcA1o2WrC2PLECTMauQAOswvi05InfgSsBbYXNuOfawqZolCC9Ez0QZMkEkI2EOHsIZPEOx8eYrhRcpE54eZrxIcmL3xNK5iftPdhXPTumeMV8zcCzrlr9-yzyjRdg7ieBfx3ffyPkHeQiyGU2nzy8mE8hkudPAYz5JqVx3La-Zab3NoC8nVq7kW9nU5976c51g-IXQOP3qwPF1visrzNMkDRyQecf9MlT-w_fHHUboHgUG3cOYzAnyvGlQbmHceY8xefwM78vflSRXbdtHEELqxn0f0CvWcrmdgOyjaS-OPdH6hUEm7k5_dIG0BWds794A7vLyXhp15BnYhjL2iDPaQ4WCAq_z0i5E5hctOsWGc_wzuCyZ2qPh9fFxqJ-_RvjXsu6g8jeiH0TbuqC44vKS27YqXbKM_6rHd4-x1LSlxsAN1BjrKXN9JlcL7mfIB2btrRO2Bm4Zvw8gi_chS-YDYuCveYEOL3SieSjaeWy0TPg4za0zJW6FAzSNKVgb-XCIe1gEorL-eTa9pjkEPhaZja8Hp4JYp9Q8yPoVXXXHT3eHWdZf1kbOKjBNTqTs7cILpwQwEf_xpzfvr-JTc6P6-q0-1Hgan2yTaB62P70GN4pyw-mf2w8K9bmLBR6Av0u6s6kUF1dNej69iM-Pj2dHR9Wh-elJrwkv6NlkMpmdT5fuYiGjuOD2ZuIEuQdF0G6jOTiDApACFweCn9fIXzjCd0ai4_YdZcsPpnQ6SXqVaJs2gWo-JuF3rmuhWtophvQLJuFcrt69bnz8XzdvERa5fMtltL-Bi7oARkyxjSrl-iCjWdX2AGO4e-qzceZh7yQC0_Y_VMJrAMnFM0F5VLswqt5ofhfRuMV_CRAY7u-F28o7h5bRqlK7ds7ApmnvY8A1CfUPDgkdfFr8_jbwgp5PJumsKzpv_ge843FDinWil4Gz6khnUoyq8CXkvDanXByBAkp4vIdhNAIjMD_faJfINhA8jf4F
