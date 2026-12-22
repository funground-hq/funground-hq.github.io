---
robots: noindex
search:
  exclude: true
title: "Talk to a board · Maker · 3 days"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../index.md).
>
> This whole project is NEW. **None of it has been tried on a board.** Its sketches were run on a computer with no board, where the mouse stands in for the board. Its wiring is the wiring of lessons 3 and 4, which the path page says were run on a real Arduino Uno on 5 December 2026. The lessons do not show the button and the knob wired at the same time, or a strip taped to card. The Play links were made and decoded again, and **not opened in a browser**.

# Talk to a board · Maker · 3 days

## Your own controller

**The brief:** make a controller that is yours, and a sketch that it plays.

Your controller has three parts and no more: **a knob** you draw with a pencil, **a button**, and **the board's L light**. You decide what each one is for.

**At the end you keep:** the controller on its card, its sketch in Play, and a small card that says how it works.

**3 days** means three sittings of 60 to 90 minutes, one on each day. There are 12 steps.

## What you need

- Everything from [Tinkerer · 3 hours](tinkerer-3-hours.md): the Uno with `line_link` on it, its cable, a computer with Chrome or Edge, 5 jumper wires, the push button and breadboard, the 1 kΩ resistor, a soft pencil, paper and tape
- A piece of card bigger than this page, and a pen
- An adult in the room. No account, and nothing new to install
- You have done Tinkerer, above all steps 7, 11 and 12

This rung is for learners of 12 and over. If you are younger, do it with an adult.

## Stay safe

Read [Safety and responsibility](https://funground-hq.github.io/safety/#making-things) with an adult before day 1.

- **Pull the USB cable out before you move a wire or add a part.**
- The board stands on card, not on metal. The resistor stays in the 5V wire.
- Power comes from the USB cable only, never from a mains socket.
- If a part gets hot, pull the cable out and let it cool.
- Keep any flashing, on the screen or on the L light, to three flashes a second or fewer.
- Keep full names, addresses, school names and phone numbers out of your sketch. A shared link holds your code.

## Day 1 · Decide, and give the knob its job · about 70 minutes

### Step 1 · Decide what it is · 20 minutes

**You will make:** a plan on paper, with a name.

Answer three questions. Pick from the lists, or write your own answer.

| Question | Some answers |
|---|---|
| What does the **knob** steer? | Where a thing is · how big it is · its colour · how fast it moves |
| What does the **button** do? | Something while you hold it · something once for each press · it starts things again |
| What does the **light** tell you? | "The button is down" · "the knob is past my mark" · "it is switched on" |

Four ideas to start you thinking. Yours can be none of these.

- **A lamp.** The screen is the lamp. The knob picks its colour, the button switches it, and the L light shows that it is on.
- **A drawing machine.** A pen crosses the screen by itself. The knob lifts and lowers it, and the pen draws while you hold the button.
- **A creature.** The knob opens its eyes. The button makes it jump. The light is on while it is awake.
- **A game.** The knob moves a bat. This one needs more code than the others: [Learn to code, lessons 8 to 10](https://funground-hq.github.io/lessons/code/08_things_that_move/).

**Guess first:** which of the three parts will be hardest to get right in your piece? Write your guess on the plan. You will check it on day 3.
**Change it:** draw two boxes on paper, one for the screen and one for the controller. Write the job of the knob, the button and the light. Give your piece a name. An invented name is fine.
**Look and choose:** make a second plan with other answers. Choose the plan you would most like to show someone.
**What you just did:** you decided what your piece is before you wrote any code.

### Step 2 · Check your parts · 15 minutes

**You will make:** proof that the knob, the button and the light all work today.
**Open it:** [the test bench, in Play][play-bench]. With the cable out, wire the button and the knob as in Tinkerer steps 5 and 8.

```python
# Test bench: is every part of your controller working?
import funground as f
import board

light = False


def setup():
    f.size(640, 400)
    board.connect("COM4")


def draw():
    board.listen()
    knob = board.read("A0")
    f.background("black")
    f.text_size(24)

    f.fill("white")
    f.text("knob " + str(knob), 40, 30)
    f.fill("gold")
    f.circle(40 + knob / 1023 * 560, 110, 40)

    f.fill("limegreen" if board.wire else "gray")
    f.circle(60, 220, 60)
    f.fill("white")
    f.text("button", 120, 205)

    f.fill("gold" if light else "gray")
    f.circle(60, 320, 60)
    f.fill("white")
    f.text("light: click the canvas", 120, 305)


def mouse_pressed():
    global light
    light = not light
    board.send("LED 1" if light else "LED 0")


f.run()
```

![The test bench: a number and a gold dot for the knob, a green circle for the button, a grey circle for the light](images/test-bench.png)

*The test bench with a pretend knob at 600 and the button down, made on a computer with no board.*

**Guess first:** three things are on the canvas. Which one answers a slide, which a press, and which a click?
**Change it:** run it, connect, and wait two seconds. Slide, press, click. Does the L light on the board agree with the circle on the screen?
**Look and choose:** if a part does not answer, use "When nothing happens" in [lesson 3](https://funground-hq.github.io/lessons/board/03_wire/#when-nothing-happens) or [lesson 4](https://funground-hq.github.io/lessons/board/04_knob/#when-nothing-happens). Fix one thing, then test again.
**What you just did:** you tested each part by itself. Come back to this bench when something stops working.

### Step 3 · Give the knob its job · 25 minutes

**You will make:** the first version of your piece. Only the knob works.
**Open it:** [the frame, in Play][play-frame]. Press **Keep as my sketch**, so that Play keeps your changes in this browser. Or start from your own sketch from Tinkerer step 11.

```python
# My controller: give it a name here
import funground as f
import board

was = False       # was the button down one frame ago?
light = False     # is the board's light on?


def setup():
    f.size(640, 400)
    board.connect("COM4")


def draw():
    global was, light
    board.listen()
    knob = board.read("A0")
    amount = knob / 1023                    # 0 at one end of your strip, 1 at the other
    pressed = board.wire                    # True while the button is down
    just_pressed = pressed and not was      # True for one frame, when the press starts
    just_let_go = was and not pressed       # True for one frame, when the press ends
    was = pressed

    f.background("black")

    # The knob's job goes here. This line is only a stand-in:
    f.fill("white")
    f.circle(40 + amount * 560, 200, 40)

    # The button's job goes here.

    # The light's job goes here.


f.run()
```

Ways to use `amount`:

| The knob steers | Write |
|---|---|
| A place | `x = 40 + amount * 560`, then use `x` where a shape needs its place |
| A size | `size = 20 + amount * 300` |
| A colour | `f.fill(f.hsb(amount * 360, 80, 95))` |
| A speed | `x = x + amount * 10`, and under it `if x > 640:` with `x = 0` on the next line |

A value that has to last from one frame to the next, such as `x` in the last row, is made at the top, next to `was`: `x = 0`. Add its name to the `global` line too.

**Guess first:** before you run, say what you expect to see with the slider at the GND end, and at the 5V end.
**Change it:** take the stand-in out and write your knob's job. Then draw your picture round it, one shape at a time. Run after each shape. Every line you add inside `draw()` starts with four spaces. For shapes other than circles, see [lesson 4 of Learn to code](https://funground-hq.github.io/lessons/code/04_shapes/).
**Look and choose:** change the number that multiplies `amount`. Try a small one and a big one. Which feels better in your hand? Keep that one.
**What you just did:** you turned one number from a pencil line into something only your piece does.

### Step 4 · Keep version 1 · 10 minutes

**You will make:** a copy of today's work that cannot get lost.
**Guess first:** what would you lose if this browser forgot your sketch tonight?
**Change it:** press **Share**. It copies a link that holds your code. Paste the link into a note. Write one line under it: "Tomorrow I will …".
**Look and choose:** does version 1 do what your plan says for the knob? Change the plan or the sketch, whichever is wrong.
**What you just did:** you finished a first version and kept it.

## Day 2 · The button, the light and the card · about 75 minutes

### Step 5 · Give the button its job · 20 minutes

**You will make:** version 2. The knob and the button work.

| The button | Write, in `draw()` |
|---|---|
| Does something while you hold it | `if pressed:` and your lines under it |
| Does something once for each press | `if just_pressed:` and your lines under it |
| Switches something on, then off | `if just_pressed:` with `on = not on` under it. Make `on = False` at the top and add `on` to the `global` line |
| Leaves marks that stay | Take out the `f.background` line and draw only `if pressed:`. The canvas then remembers every frame |

**Guess first:** you will press and hold for two seconds. How many times will your button's job happen?
**Change it:** write the job. Run it. Press and hold.
**Look and choose:** try your job with `pressed`, then with `just_pressed`. Which one is right for your piece? Say why.
**What you just did:** you chose between "while it is down" and "at the moment it goes down".

### Step 6 · Give the light its job · 15 minutes

**You will make:** version 3. The board's light means something.

For "the button is down":

```py
    if just_pressed:
        board.send("LED 1")
    if just_let_go:
        board.send("LED 0")
```

For "the knob is past my mark":

```py
    if knob > 800 and not light:
        light = True
        board.send("LED 1")
    if knob < 700 and light:
        light = False
        board.send("LED 0")
```

For "it is switched on", write `board.send("LED 1" if on else "LED 0")` on the line after `on = not on`.

**Guess first:** in the second one the light goes on above 800 and off below 700. What would the light do with 800 in both lines, if you held the slider right on that mark?
**Change it:** write your light's job. If you use a mark, try `790` in place of `700`, then put it back.
**Look and choose:** which gap gives a steady light? Keep it. A light that flickers fast is a flash, and the safety rule is three a second or fewer.
**What you just did:** your sketch sent a note only when something changed. The gap between the two numbers stops a shaky pencil reading from switching the light again and again.

### Step 7 · Build the card · 30 minutes

**You will make:** the controller itself.
**Guess first:** you will take the wires off and put them back. Will your knob give the same numbers as before?
**Change it:** pull the cable out first.

1. Shade a new strip on plain paper, as in lesson 4: about 10 cm long and 1 cm wide, with no white showing. You may bend it into a curve. A thin line may not work.
2. Tape the paper to the card. Tape the resistor's leg flat on one end of the strip and the GND wire flat on the other end. The 5V wire stays on the resistor's other leg.
3. Put the breadboard with its button where your other hand can reach it. Stand the board on the card, away from the pencil strip. Pencil lets electricity through, and the board has metal points underneath.
4. Check every wire against the pictures in lessons 3 and 4. Then push the cable in and open the test bench from step 2.
5. Mark your scale beside the strip, in pen. Use your own words in place of numbers, such as "dawn", "noon" and "night".
6. Write the name of your piece on the card. Label the knob, the button and the light with their jobs.

**Look and choose:** was your guess right? If a number in your sketch, such as the 800 mark, no longer fits the new strip, change it.
**What you just did:** you made the part of your piece that a hand touches.

### Step 8 · Play it · 10 minutes

**You will make:** two notes for tomorrow.
**Guess first:** what will bother you first?
**Change it:** play with your piece for five minutes. Change nothing.
**Look and choose:** write down the best thing about it and the thing that bothers you most. Press **Share** and keep the new link.
**What you just did:** you used your piece the way someone else will.

## Day 3 · Tune it, finish it, show it · about 65 minutes

### Step 9 · Fix the thing that bothers you most · 20 minutes

**You will make:** version 4, with one fault fixed.

| What you see | Try this |
|---|---|
| The number jumps | Press the slider flat and firmly. Shade the strip darker |
| The thing moves too far, or hardly at all | Change the number that multiplies `amount` |
| The knob works the wrong way round | Use `1 - amount` in place of `amount` |
| The light flickers | Make the gap between your two marks wider |
| The button's job happens many times | Use `just_pressed` in place of `pressed` |
| Nothing answers | Open the test bench from step 2 |

**Guess first:** before each fix, say what you think it will do.
**Change it:** make one change. Run it. If it did not help, undo it and try the next.
**Look and choose:** look at your guess from step 1. Was that part the hardest?
**What you just did:** you found a fault by changing one thing at a time.

### Step 10 · Two versions, one choice · 15 minutes

**You will make:** a choice you can explain.
**Guess first:** which will a friend like more, your piece as it is, or with one thing changed?
**Change it:** press **Share** and keep the link: that is version A. Then change one thing: a number, a colour, or which way the knob goes. That is version B.
**Look and choose:** ask someone to try A and B without saying which is which. Keep one. Write down why.
**What you just did:** you compared two versions and chose with a reason.

### Step 11 · Write its card · 15 minutes

**You will make:** a small card that stands beside your controller.
**Guess first:** can you say how your piece works in three sentences?
**Change it:** write the name of your piece and what it is for. Then write three sentences that begin "The knob …", "The button …" and "The light …". Use each of these words at least once: note, switch, measuring pin.
**Look and choose:** read the card to someone who has not seen the piece. Change any sentence they did not follow.
**What you just did:** you explained what the board feels, what note travels along the cable, and what your sketch does with it.

### Step 12 · Show it · 15 minutes

**You will make:** a first audience.
**Guess first:** what will they try first, the knob or the button?
**Change it:** hand your controller to someone and say nothing. Watch what they do.
**Look and choose:** write down one thing you would change next. If you take a photo, photograph the controller. Ask before you photograph or share a picture of a person.
**What you just did:** you finished a piece and showed it.

## You have finished Maker

**You made:** a controller of your own design, with a knob you drew, a button and a light, a sketch that it plays, and a card that says how it works.
**You can now:** plan a piece, give a knob, a button and a light a job each, test and fix a circuit, and explain how your sketch and your board talk.
**Next:** [3 weeks · an instrument that can teach its own tune](three-weeks/week-1.md). Your switch and your pencil line become an instrument: a pluck plays a note, the pencil strip chooses it, and the sketch teaches a tune with the board's light. It is a draft, like this page, and it needs an adult.

**More to try:** the other half of Make it physical is [Make it in 2D](https://funground-hq.github.io/learn/make-2d/), where a sketch becomes a box you cut from card. More board steps are listed as "Coming" on the [path page](https://funground-hq.github.io/learn/board/#coming).

The three days add up to 210 minutes.

[play-bench]: https://funground-hq.github.io/play/#code=jZJNT8MwDIbv_RVWuKSARtZ1O0xCCPFxAnHhjtLU7aJlyeSkjPHrSdMVwUCIHirF8evndewTeEYfoEKrVkvQHvAVaQ9bSQFcA3vXEShnAzljkGDnaK1te5XpzdbFlKazLbnO1iA9NGO0cpLqLDO6XQW4hHtpPGZZVmMDHkO35fkyg_g1E6_fkS9KcQ6lEHkKJvEkMi2qwNnN02PJ8oO6JrkbxUOe0T6g5YN0bV0VecMNoaw5uxYsP7AqqdaDWc4qEw-fNwHfwkuyUpQRNQQbbQxnu5UO-C2Rs4RhcAY-EO8PeW__HGYi_6Ztnak_pUqTMshLEXWpwAVMRTGDU5gvonY6TW9wRDd6gy0hWga6OfS104SA8UWBtST3x4C-WFHE3-LIzW-dVF0IzrKI7xWFmB_xUwc9ehjl39TZf6mp2BKU0WoNYYWgpH2VfrQxSzbSvDeu8_iyJfQe63HwrXGVNIOlFBj3zLrwJTq8lsd-3A93tzD90UgfFWm3mgl1_RJ9AA&file=board.py%3AjVddj9NGFH33r7gyL3YxJlnKS6qAVrCtkFqogApVdBVN4knirmO7MxOyEeK_99w7449sdmkjgY1n5n6ce-65QxzHy0aZYkZuq2mrq1YbeZWvVGlrm9rS3mpyDTlV3fBT1XRpin1ZN_QH_iRFs7JPw96ncjLNo-gjzPCy2cNCVdZ6gb9uKGHz66Yq4GmpbVnA9La0tC4rneZ0GZySvdFutaVy1zbG2WEPvBccEP7V7DnYst7YWRQRfuI7XzV1rVcuiV-9--3HOOUFKmFQu32bpDNqWl1Lkiu1rHxifcYJNv5eqSMdmz2ttk3Dmfer-GisrtbpyFtVWqfrxLsJPxgpjDokaUb6izZHWhu10wBZ3WhePGyVG5ndKktWlUWGGJGcrCLbgyodkhv54uUk_vXqNU3jzqEcGWw1tRawqVmT07dudNpohdOXk3gUKx-slHVU73fLk9rvtLJ7o9kiKWrLOqMJYzWdXDyLIiVOjdb0RVV7FKN0dKN1C660vKtQDvl6v6hTzchyEbVBAf33l0DHbziU-Mrr8EIX9HeD-Au28svb1y9TLngUsOZIkz5myXOImCFk4n0q3ZZAPPmayYZdwxS2DqYQaj1DuJaWe-eQnI-LJAhOi5faSq3AUtPsQMe141hMudm6bnMAZ6drl0dvgJ7WMNwerTalqjxkq2bX7h0wTdqj2-LTkx0SbOEecVRVvzv9yTOOWQAUVcV1OuZRHMeRZz-t9_XGCIrYs44iZ44zKWxY94YifbvSraM38vHKmMbMxqx8NASINOrGdaFo9P9KGfAUUR4YvR6zyFNMDs3pLdgVRb6ec_pZVQD17PeIPpo98Nzquis1-wtdqYtIkH7w-HCem90zAsdPSBFJ-ecUIwnufzpqF5-Y-B5HosgrUchnsdW8MqdlHN8bjvQjVwcQlV84iNCgDCE8I8vDtql830WL0LYw-Pn6PnO8y3Ii0rnc-g3zxY6ihG0hQbRgrdIc3CRayKcHgfM5s-BadbT0_ury9Z--CKWPHqU2DP8idOycvn67N9-7mjBWAq2gyShKtFAQ6CJg-JAVrp6SUDilZg8mNyaTLusiO6CFgrGFcpJoFBV63fElYS7Pg5R70qMx3j0s4TnxIhcA1o2WrC2PLECTMauQAOswvi05InfgSsBbYXNuOfawqZolCC9Ez0QZMkEkI2EOHsIZPEOx8eYrhRcpE54eZrxIcmL3xNK5iftPdhXPTumeMV8zcCzrlr9-yzyjRdg7ieBfx3ffyPkHeQiyGU2nzy8mE8hkudPAYz5JqVx3La-Zab3NoC8nVq7kW9nU5976c51g-IXQOP3qwPF1visrzNMkDRyQecf9MlT-w_fHHUboHgUG3cOYzAnyvGlQbmHceY8xefwM78vflSRXbdtHEELqxn0f0CvWcrmdgOyjaS-OPdH6hUEm7k5_dIG0BWds794A7vLyXhp15BnYhjL2iDPaQ4WCAq_z0i5E5hctOsWGc_wzuCyZ2qPh9fFxqJ-_RvjXsu6g8jeiH0TbuqC44vKS27YqXbKM_6rHd4-x1LSlxsAN1BjrKXN9JlcL7mfIB2btrRO2Bm4Zvw8gi_chS-YDYuCveYEOL3SieSjaeWy0TPg4za0zJW6FAzSNKVgb-XCIe1gEorL-eTa9pjkEPhaZja8Hp4JYp9Q8yPoVXXXHT3eHWdZf1kbOKjBNTqTs7cILpwQwEf_xpzfvr-JTc6P6-q0-1Hgan2yTaB62P70GN4pyw-mf2w8K9bmLBR6Av0u6s6kUF1dNej69iM-Pj2dHR9Wh-elJrwkv6NlkMpmdT5fuYiGjuOD2ZuIEuQdF0G6jOTiDApACFweCn9fIXzjCd0ai4_YdZcsPpnQ6SXqVaJs2gWo-JuF3rmuhWtophvQLJuFcrt69bnz8XzdvERa5fMtltL-Bi7oARkyxjSrl-iCjWdX2AGO4e-qzceZh7yQC0_Y_VMJrAMnFM0F5VLswqt5ofhfRuMV_CRAY7u-F28o7h5bRqlK7ds7ApmnvY8A1CfUPDgkdfFr8_jbwgp5PJumsKzpv_ge843FDinWil4Gz6khnUoyq8CXkvDanXByBAkp4vIdhNAIjMD_faJfINhA8jf4F
[play-frame]: https://funground-hq.github.io/play/#code=lZJNb9swDIbv-hWEc5izZZ7bZT0UGIphwG7FLrsXsk05ahUxoOQF2a8fJdlLiuYyHfwhkQ-pl-8KHk_Qk49MziHfw2h_I9gIGrzeI-yQUdn9gTiCmfzINPkBdACz7HakeVDqKHtf4Yd2AaGsFaS9uEPophjJw0BHD-QRDCe0HulBOTvu4qvEFdg5K4HfBSgh5B-UUgMaCBinQ72-VynaNMH-wfpu225g27brvJkzG7mVxz7W1fefj9tqPWcPrI9L8uio0y61uSlVLrKdDRF9XYAvnjppspww6qGuvrVVOdN7kSRdIQd9gpv29jNcWStoQcd8fxQJycCJJoYQ2R42cJPO0q1JHpzBB8YQcPhX92gZr4N_8YRw3FmHl3KLjEnxzHqeQnw6A5cvLY14inlQlyxDfB7URtDoMznnScuaYzhzHcankQSbMAtyKfEfXJGlUIuXZoKa59zp_qXYr646Jz9ppDNbEEl9McuzzGAkDNm4jZzYZCApKW_y7iS-lvb98NH6xUDGOldXIl_EeaSm6S33DuttCx-WAb-HL3dists2O-1V7SL4m-qXIdleVyKUaXhKNvsL&file=board.py%3AjVddj9NGFH33r7gyL3YxJlnKS6qAVrCtkFqogApVdBVN4knirmO7MxOyEeK_99w7449sdmkjgY1n5n6ce-65QxzHy0aZYkZuq2mrq1YbeZWvVGlrm9rS3mpyDTlV3fBT1XRpin1ZN_QH_iRFs7JPw96ncjLNo-gjzPCy2cNCVdZ6gb9uKGHz66Yq4GmpbVnA9La0tC4rneZ0GZySvdFutaVy1zbG2WEPvBccEP7V7DnYst7YWRQRfuI7XzV1rVcuiV-9--3HOOUFKmFQu32bpDNqWl1Lkiu1rHxifcYJNv5eqSMdmz2ttk3Dmfer-GisrtbpyFtVWqfrxLsJPxgpjDokaUb6izZHWhu10wBZ3WhePGyVG5ndKktWlUWGGJGcrCLbgyodkhv54uUk_vXqNU3jzqEcGWw1tRawqVmT07dudNpohdOXk3gUKx-slHVU73fLk9rvtLJ7o9kiKWrLOqMJYzWdXDyLIiVOjdb0RVV7FKN0dKN1C660vKtQDvl6v6hTzchyEbVBAf33l0DHbziU-Mrr8EIX9HeD-Au28svb1y9TLngUsOZIkz5myXOImCFk4n0q3ZZAPPmayYZdwxS2DqYQaj1DuJaWe-eQnI-LJAhOi5faSq3AUtPsQMe141hMudm6bnMAZ6drl0dvgJ7WMNwerTalqjxkq2bX7h0wTdqj2-LTkx0SbOEecVRVvzv9yTOOWQAUVcV1OuZRHMeRZz-t9_XGCIrYs44iZ44zKWxY94YifbvSraM38vHKmMbMxqx8NASINOrGdaFo9P9KGfAUUR4YvR6zyFNMDs3pLdgVRb6ec_pZVQD17PeIPpo98Nzquis1-wtdqYtIkH7w-HCem90zAsdPSBFJ-ecUIwnufzpqF5-Y-B5HosgrUchnsdW8MqdlHN8bjvQjVwcQlV84iNCgDCE8I8vDtql830WL0LYw-Pn6PnO8y3Ii0rnc-g3zxY6ihG0hQbRgrdIc3CRayKcHgfM5s-BadbT0_ury9Z--CKWPHqU2DP8idOycvn67N9-7mjBWAq2gyShKtFAQ6CJg-JAVrp6SUDilZg8mNyaTLusiO6CFgrGFcpJoFBV63fElYS7Pg5R70qMx3j0s4TnxIhcA1o2WrC2PLECTMauQAOswvi05InfgSsBbYXNuOfawqZolCC9Ez0QZMkEkI2EOHsIZPEOx8eYrhRcpE54eZrxIcmL3xNK5iftPdhXPTumeMV8zcCzrlr9-yzyjRdg7ieBfx3ffyPkHeQiyGU2nzy8mE8hkudPAYz5JqVx3La-Zab3NoC8nVq7kW9nU5976c51g-IXQOP3qwPF1visrzNMkDRyQecf9MlT-w_fHHUboHgUG3cOYzAnyvGlQbmHceY8xefwM78vflSRXbdtHEELqxn0f0CvWcrmdgOyjaS-OPdH6hUEm7k5_dIG0BWds794A7vLyXhp15BnYhjL2iDPaQ4WCAq_z0i5E5hctOsWGc_wzuCyZ2qPh9fFxqJ-_RvjXsu6g8jeiH0TbuqC44vKS27YqXbKM_6rHd4-x1LSlxsAN1BjrKXN9JlcL7mfIB2btrRO2Bm4Zvw8gi_chS-YDYuCveYEOL3SieSjaeWy0TPg4za0zJW6FAzSNKVgb-XCIe1gEorL-eTa9pjkEPhaZja8Hp4JYp9Q8yPoVXXXHT3eHWdZf1kbOKjBNTqTs7cILpwQwEf_xpzfvr-JTc6P6-q0-1Hgan2yTaB62P70GN4pyw-mf2w8K9bmLBR6Av0u6s6kUF1dNej69iM-Pj2dHR9Wh-elJrwkv6NlkMpmdT5fuYiGjuOD2ZuIEuQdF0G6jOTiDApACFweCn9fIXzjCd0ai4_YdZcsPpnQ6SXqVaJs2gWo-JuF3rmuhWtophvQLJuFcrt69bnz8XzdvERa5fMtltL-Bi7oARkyxjSrl-iCjWdX2AGO4e-qzceZh7yQC0_Y_VMJrAMnFM0F5VLswqt5ofhfRuMV_CRAY7u-F28o7h5bRqlK7ds7ApmnvY8A1CfUPDgkdfFr8_jbwgp5PJumsKzpv_ge843FDinWil4Gz6khnUoyq8CXkvDanXByBAkp4vIdhNAIjMD_faJfINhA8jf4F
