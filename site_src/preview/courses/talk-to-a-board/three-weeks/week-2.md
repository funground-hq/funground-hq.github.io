---
robots: noindex
search:
  exclude: true
title: "Talk to a board · 3 weeks · an instrument that can teach its own tune"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../../index.md).
>
> **For the reviewer:** all of this is NEW. **Nothing here was tried on a real Uno, opened in a browser, or heard.** Steps 16, 17 and 19 are wiring that no live lesson has, and are marked. What was read and run is in [checks](https://github.com/funground-hq/funground-product/blob/main/ux/courses/talk-to-a-board/three-weeks/checks.md).

# Talk to a board · 3 weeks · an instrument that can teach its own tune

## Week 2 · A body, a second knob and a beat

**This week you will make:** the instrument itself, on card, with a pluck you built, a second knob, and a light that keeps time.

**You need:** your instrument from [week 1](week-1.md) and its "week 1" link. New this week: one more jumper wire (6 in all), two paper clips, plain paper, a piece of thin card bigger than this page, and tape. An adult in the room. The safety rules of week 1 hold. **Cable out before any wire moves.**

Is your sketch lost, or broken beyond mending, and your "week 1" link too? Start from [a plain instrument as it is after week 1][play-week1]. Its marks are not yours: measure your own.

---

## Sitting 4 · A body and a pluck of your own · 70 minutes

### Step 15 · Plan the body · 10 minutes

**You will make:** a drawing of the card, with a place for every part.
**Open it:** paper and a pen. Lay the parts on the card first.
**Guess first:** which hand will slide, and which will pluck?
**Change it:** draw the card. Put the strip along the edge nearest the player. Put the pluck where the other hand rests. Put the board at the back, where the cable reaches the computer and the L light can be seen. Keep the board off the strip: pencil lets electricity through, and the board has metal points underneath.
**Look and choose:** hold your hands over the drawing as if you were playing. Move any part that is in their way.
**What you just did:** you designed the instrument round the player's hands.

### Step 16 · Build a pluck from two wires · 20 minutes

> New wiring, **not tried on a real Uno**. It is lesson 3's switch: one wire in pin 2, one in GND, and two ends that touch.

**You will make:** a switch of your own design.
**Open it:** [Wire it: two wires](https://funground-hq.github.io/lessons/board/03_wire/#wire-it-two-wires) in lesson 3. Pull the cable out. Take the two wires out of the breadboard. One stays in pin **2**, in the top row. The other stays in **GND**, in the bottom row. Their free ends are now your switch.
**Guess first:** which design below will give exactly one note for one press?
**Change it:** build one, or invent your own.

| Design | How |
|---|---|
| A flap | Fold a strip of card in half. Tape one wire end inside each half, so that the metal ends meet when you press the fold shut |
| A flap with clips | The same, with a paper clip pushed over each half and each wire's metal end held under its clip. The clips meet |
| A tap | Tape the GND wire's end flat on the card. Hold the wire from pin 2 like a drumstick, and tap its end on the first |

In every design, fix the GND wire's end down, so that it cannot stray onto the 5V wire.

Push the cable in. Run your sketch and press ten times. Count the notes.

**Look and choose:** ten presses, ten notes? Is it as steady as the button was? Keep the pluck that suits your instrument, and say why.
**What you just did:** you built a switch. The board waits a moment before it believes a touch, so a short shake at the start of a press does not count twice.

### Step 17 · Draw the long strip and wire it · 25 minutes

> New wiring, **not tried on a real Uno**: the lesson's strip is about 10 cm long. This one is longer, and its last part is kept for step 19.

**You will make:** a new string, fixed to the card.
**Open it:** [Wire it](https://funground-hq.github.io/lessons/board/04_knob/#wire-it) in lesson 4. Cable out.
**Guess first:** a longer strip gives each note more room on the paper. Will it also give a bigger jump?
**Change it:**

1. On plain paper, shade a strip 15 to 20 cm long and 1 cm wide, close to one long edge of the paper. Press hard, until no white shows.
2. Beside the strip, not on it, draw a pen line 4 cm from one end. Those last 4 cm are the **tail**. The rest is the string.
3. Tape the paper to the card, with the strip at the card's edge.
4. Tape the resistor's leg flat on the end of the string, far from the tail. The **5V** wire stays on the resistor's other leg.
5. Tape the **GND** wire, from the GND hole in the top row, flat on the end of the tail.
6. The wire in **A0** stays free: it is your slider.
7. Stand the board on the card, away from the strip. Check every wire against the lesson's picture and the drawing in step 19. Then push the cable in.

**Look and choose:** open the test bench. Slide along the string. Was your guess right? If the number jumps more than before, shade the strip darker, or draw a shorter one.
**What you just did:** you rebuilt the lesson's knob as a string that is part of your instrument.

### Step 18 · Find your marks again · 15 minutes

**You will make:** marks that fit the new string.
**Open it:** your sketch.
**Guess first:** will your old marks still play the right notes?
**Change it:** measure the smallest number, the biggest number and the jump, on the string only, as in step 6. Choose new marks. Put them in the sketch and on the paper, with each note's name.
**Look and choose:** each band is wider on the paper, but the tail took some of your numbers. Add a note only if the rule of step 6 allows it.
**What you just did:** you measured again after a change.

**Test on your board:** slide to each note and pluck it ten times, without looking at the screen. Nine or more should be right. Press **Share**.

**If it does not work:**

- **The pluck is "down" all the time.** The two ends touch when nobody presses. Bend the flap open.
- **One press gives two notes, or the circle flickers.** A shaky touch is many quick touches ([lesson 3](https://funground-hq.github.io/lessons/board/03_wire/#when-nothing-happens)). Press firmly, or make the metal faces bigger.
- **The number hardly changes.** Check that the taped wire ends really touch the pencil ([lesson 4](https://funground-hq.github.io/lessons/board/04_knob/#when-nothing-happens)).
- **Nothing answers.** Check Connect, and wait two seconds.

---

## Sitting 5 · A second knob · 65 minutes

### Step 19 · Clip a second wire to the strip · 15 minutes

> New wiring, **not tried on a real Uno**. `line_link` measures pin A1 in the same way as pin A0.

**You will make:** a second knob, on the tail of your strip.
**Open it:** your instrument. Cable out.
**Guess first:** two wires will now feel the same strip. Will moving one change the other's number?
**Change it:** push the sixth jumper wire into **A1**, the hole next to A0. Lay its metal end flat on the tail. Push a paper clip over the edge of the card, so that it presses the wire's end onto the pencil. Cable in.

![A drawing of an Arduino Uno wired to a pencil strip on card, with the six wires of steps 16 to 19](images/instrument-wiring.png)

*A plan of all six wires, drawn from the lessons and from the board's program. It is not a photo, and it was not tried on a real Uno.*
**Look and choose:** slide the clip along the tail and back. Does it hold the wire, and can it still move? If the clip scrapes the pencil away, shade the tail again.
**What you just did:** you gave the board a second place to measure. A knob with a clip stays where you leave it.

### Step 20 · Ask about it, and meet a fault · 10 minutes

**You will make:** a fault, and a guess about its cause.
**Open it:** your sketch. Add one line under the `knob = ...` line, and one under the line that draws `"knob "`:

```py
    knob2 = board.read("A1")
```

```py
    f.text("second knob " + str(knob2), 40, 60)
```

**Guess first:** slide the clip from one end of the tail to the other. What will the second number do?
**Change it:** run it and slide the clip. Then slide the string's slider.
**Look and choose:** the second number says 512 and stays there. Lesson 4 knows this number: "The board has not answered yet." The string's number still moves. Guess why one pin gets answers and the other gets none. Write your guess down.
**What you just did:** you found a fault and described it exactly: which number, what value, and what still works.

### Step 21 · Ask in turns · 20 minutes

**You will make:** two knobs that both answer.

The cause is in the helper, `board.py`. It asks the board one question at a time, and waits for the answer before it asks again. Your sketch asks about A0 first in every frame, so A0 takes every turn. A1 is never asked.

**Open it:** your sketch. At the top, make three values that last from frame to frame:

```py
knob = 512                      # the string's number
knob2 = 512                     # the second knob's number
turn = 0                        # counts frames, to share the asking
```

Add `knob, knob2, turn` to the `global` line. Then put these lines in place of your two `board.read` lines:

```py
    turn = turn + 1
    if turn < 6:
        knob = board.read("A0")
    else:
        knob2 = board.read("A1")
    if turn > 10:
        turn = 0
```

**Guess first:** the string is now asked about for five frames in every eleven. Will you feel it answer more slowly?
**Change it:**

1. Run it. Slide the clip, then the slider.
2. Change `6` to `30` and `10` to `60`. Slide each knob. Then put `6` and `10` back.

**Look and choose:** which pair of numbers feels better in your hands? Keep it. Was your guess from step 20 right?
**What you just did:** you mended a fault by giving each pin a turn. `knob` and `knob2` moved to the top because each must keep its number while the other is asked.

### Step 22 · Stretch its numbers · 20 minutes

**You will make:** a second knob that goes from 0 to 1.
**Open it:** your sketch.
**Guess first:** the tail is the last part of the strip. Will its numbers reach from 0 to 1023?
**Change it:**

1. Slide the clip to each end of the tail. Write the two numbers at the top of the sketch, with your own values:

    ```py
    low2 = 40                       # the second knob's smallest number
    high2 = 240                     # the second knob's biggest number
    ```

2. Under the turn lines, add:

    ```py
        amount2 = f.map_range(knob2, low2, high2, 0, 1, clamp=True)
    ```

3. Show it for now, at the end of `draw()`: `f.circle(40 + amount2 * 560, 380, 20)`. Slide the clip and watch the dot cross the canvas.

**Look and choose:** does the dot reach both edges? If not, change `low2` or `high2`.
**What you just did:** `f.map_range` stretched your knob's own range onto 0 to 1. `clamp=True` keeps the answer inside 0 to 1 when a reading strays.

**Test on your board:** slide the string's slider from end to end: the second number should stay still. Slide the clip: the string's number should stay within its jump. Pluck each note: if one has moved since step 18, set its mark again. Press **Share**.

**If it does not work:**

- **Both numbers stay at 512.** The board has not answered. Check Connect, and wait two seconds ([lesson 4](https://funground-hq.github.io/lessons/board/04_knob/#when-nothing-happens)).
- **The second number wanders by itself.** The clip is not pressing the wire onto the pencil. A pin that touches nothing picks up stray electricity.
- **The second number hardly changes.** Shade the tail again, darker.
- **The second number still says 512.** Check the turn lines of step 21, and that the pin is written `"A1"`, with a capital A.
- **An error names `turn`, `knob` or `knob2`.** Check the three lines at the top, and the `global` line.

---

## Sitting 6 · The second knob and the light get jobs · 65 minutes

### Step 23 · Give the second knob its job · 15 minutes

**You will make:** a use for `amount2`.
**Open it:** your sketch. Take the test dot out.

| The second knob sets | Write |
|---|---|
| How loud each note is | `note.set_volume(0.2 + amount2 * 0.8)` on the line above `note.play()` |
| How fast the beat is | Wait for step 24 |
| Something in your picture | Use `amount2` where a shape needs a size, a place or a colour |

**Guess first:** with the loudness job, you slide the clip while a note is still sounding. Does that note change?
**Change it:** write the job. Run it. Start quiet.
**Look and choose:** ask a second person to work the clip while you play. Is two players better than one? Keep the job that makes it better.
**What you just did:** you gave a second input a job of its own. A volume goes from 0 to 1, and `amount2` is ready for that.

### Step 24 · The light keeps the beat · 20 minutes

**You will make:** an L light that flashes in time, so that a player can keep time.
**Open it:** your sketch. Take three lines of step 5 out, because the light gets a new job: `board.send("LED 1")`, `if just_let_go:` and the line under it. At the top add `light = False` and `changed = 0`, and add both names to the `global` line. Then, under your pluck lines:

```py
    now = f.millis()
    gap = 600
    if not light and now - changed > gap:
        board.send("LED 1")
        light = True
        changed = now
    if light and now - changed > 100:
        board.send("LED 0")
        light = False
```

`f.millis()` is the time since the sketch started, in milliseconds. 1000 of them make a second.

**Guess first:** with a `gap` of 600, how many flashes will you count in ten seconds?
**Change it:**

1. Run it and count for ten seconds.
2. Try `gap = 1000`, then `gap = 400`. **Never go below 400:** that keeps the light under three flashes a second.
3. For a knob that sets the speed, write `gap = 400 + amount2 * 800`.

**Look and choose:** play your tune with one pluck on each flash. Which speed suits it? Keep that.
**What you just did:** your sketch kept time and told the board when to flash. `changed` remembers when the light last came on.

### Step 25 · Draw the screen · 15 minutes

**You will make:** a picture that belongs to your instrument.
**Open it:** your sketch. Two recipes to start from:

| Show | Write |
|---|---|
| Where the slider is | `f.circle(40 + knob / 1023 * 560, 330, 30)` |
| The beat, on the screen | `f.fill("gold" if light else "dimgray")`, then a small `f.circle` |

**Guess first:** what does a player need to see, and what is only decoration?
**Change it:** take out what you no longer need, such as the two numbers. Draw your instrument's picture, one shape at a time. Run after each.
**Look and choose:** show two versions to someone. Keep the one they can read from a step away.
**What you just did:** you chose what the player sees.

### Step 26 · Show week 2 · 15 minutes

**You will make:** a second audience.
**Open it:** your instrument.
**Guess first:** will they look at the light, the screen or the strip?
**Change it:** say first that the light flashes. Hand it over. Ask them to play three notes in time with the light. Watch.
**Look and choose:** write down what they looked at, and one thing to change. Press **Share** and keep the link with the words "week 2".
**What you just did:** you finished an instrument with a body, two knobs, a pluck and a beat.

**Test on your board:** count the flashes for ten seconds. Ten seconds are 10,000 milliseconds, so a `gap` of 600 gives about 16. Then pull the cable out, push it in, open your "week 2" link, and play.

**If it does not work:**

- **The screen's beat shows but the L light does not flash.** Did you press Connect, and wait two seconds ([lesson 2](https://funground-hq.github.io/lessons/board/02_light/#when-nothing-happens))?
- **The light stays on.** Check the three lines under `if light and`.
- **An error message about volume.** A volume must be from 0 to 1. Check `clamp=True` in step 22.

## You have finished week 2

**You made:** an instrument on card, with a string, a pluck you built, a second knob and a light that keeps the beat.
**You can now:** build a switch, read two measuring pins in turn, stretch a knob's range, and keep time in a sketch.
**Next:** [week 3](week-3.md). Your instrument learns a tune, and teaches it.

The three sittings add up to 200 minutes.

[play-week1]: https://funground-hq.github.io/play/#code=lZPfj9MwDMff81dY2Usnqqrb7QBNOtCJOxASCAl4n9LW7cKyZEpSlfHX46Q_1rsbD_RhWux8P7ZjewH3cFJCapDaedseUfsUhAPpQToQHvweAXUFpoYO8QCrDD57B0dhD-S3CNp4OJvWui0cUbiWTOEIptMZk8eTsR7qVjfWtIQhdM1qa44z23DJhcOoKIywFWNOwF3vyE6qLQ8J_7DhKSVxu4TwLUD07pQyqhCMLjGFAmtDaYTU3QF9uQfnhfWOkfEZ7mHEseZFqMfJ11Had_BRKIdw7VtAuBHiFa33RkNF1VMyCLUVRwTRmPeMsQprcOjbU7LcsqCrMyf_YPJ6k6ewyfNlNMbSs9JojaWngr993fDloK6s6EZxo0whVIg8kynpPOqkJx20KSjv3mNRVAm_z3nvO1l0DqvJ3UmL10v7aVuEbi8Vziuk6QhFRtav1vndBTj-E9TbMB3hbeYsas7lbVJCo47kqBtbNXEV-l1jCBswI3IM8R9cGuKe2jdzILBoImScDHH1AQJDmQ6djxdTaLUKRAFKUrgCyQnlXugGw-JEImXt0RKT_-DRIOu-He_gNs_7Bs4iW5wsF-X358o3V5SNuKL8xNkonffmqZjGXJyHSbkMkKN3SviXxwdYDZMyQvpGbP95P0zWMNWFKA_9cie8UHQYUHVWS6US3hhV8QAe-4hhs3hjxXm6WUpbKkxu1rQb65x-Vuv8KYVm0uN03-Nvv4vrtN7MbQmPr8fhFY2WTcJhGbYthZv8pXYWJIr7N6UM3oYMgoKxOrNtWLG_&file=board.py%3AjVddj9NGFH33r7gyL3YxJlnKS6qAVrCtkFqogApVdBVN4knirmO7MxOyEeK_99w7449sdmkjgY1n5n6ce-65QxzHy0aZYkZuq2mrq1YbeZWvVGlrm9rS3mpyDTlV3fBT1XRpin1ZN_QH_iRFs7JPw96ncjLNo-gjzPCy2cNCVdZ6gb9uKGHz66Yq4GmpbVnA9La0tC4rneZ0GZySvdFutaVy1zbG2WEPvBccEP7V7DnYst7YWRQRfuI7XzV1rVcuiV-9--3HOOUFKmFQu32bpDNqWl1Lkiu1rHxifcYJNv5eqSMdmz2ttk3Dmfer-GisrtbpyFtVWqfrxLsJPxgpjDokaUb6izZHWhu10wBZ3WhePGyVG5ndKktWlUWGGJGcrCLbgyodkhv54uUk_vXqNU3jzqEcGWw1tRawqVmT07dudNpohdOXk3gUKx-slHVU73fLk9rvtLJ7o9kiKWrLOqMJYzWdXDyLIiVOjdb0RVV7FKN0dKN1C660vKtQDvl6v6hTzchyEbVBAf33l0DHbziU-Mrr8EIX9HeD-Au28svb1y9TLngUsOZIkz5myXOImCFk4n0q3ZZAPPmayYZdwxS2DqYQaj1DuJaWe-eQnI-LJAhOi5faSq3AUtPsQMe141hMudm6bnMAZ6drl0dvgJ7WMNwerTalqjxkq2bX7h0wTdqj2-LTkx0SbOEecVRVvzv9yTOOWQAUVcV1OuZRHMeRZz-t9_XGCIrYs44iZ44zKWxY94YifbvSraM38vHKmMbMxqx8NASINOrGdaFo9P9KGfAUUR4YvR6zyFNMDs3pLdgVRb6ec_pZVQD17PeIPpo98Nzquis1-wtdqYtIkH7w-HCem90zAsdPSBFJ-ecUIwnufzpqF5-Y-B5HosgrUchnsdW8MqdlHN8bjvQjVwcQlV84iNCgDCE8I8vDtql830WL0LYw-Pn6PnO8y3Ii0rnc-g3zxY6ihG0hQbRgrdIc3CRayKcHgfM5s-BadbT0_ury9Z--CKWPHqU2DP8idOycvn67N9-7mjBWAq2gyShKtFAQ6CJg-JAVrp6SUDilZg8mNyaTLusiO6CFgrGFcpJoFBV63fElYS7Pg5R70qMx3j0s4TnxIhcA1o2WrC2PLECTMauQAOswvi05InfgSsBbYXNuOfawqZolCC9Ez0QZMkEkI2EOHsIZPEOx8eYrhRcpE54eZrxIcmL3xNK5iftPdhXPTumeMV8zcCzrlr9-yzyjRdg7ieBfx3ffyPkHeQiyGU2nzy8mE8hkudPAYz5JqVx3La-Zab3NoC8nVq7kW9nU5976c51g-IXQOP3qwPF1visrzNMkDRyQecf9MlT-w_fHHUboHgUG3cOYzAnyvGlQbmHceY8xefwM78vflSRXbdtHEELqxn0f0CvWcrmdgOyjaS-OPdH6hUEm7k5_dIG0BWds794A7vLyXhp15BnYhjL2iDPaQ4WCAq_z0i5E5hctOsWGc_wzuCyZ2qPh9fFxqJ-_RvjXsu6g8jeiH0TbuqC44vKS27YqXbKM_6rHd4-x1LSlxsAN1BjrKXN9JlcL7mfIB2btrRO2Bm4Zvw8gi_chS-YDYuCveYEOL3SieSjaeWy0TPg4za0zJW6FAzSNKVgb-XCIe1gEorL-eTa9pjkEPhaZja8Hp4JYp9Q8yPoVXXXHT3eHWdZf1kbOKjBNTqTs7cILpwQwEf_xpzfvr-JTc6P6-q0-1Hgan2yTaB62P70GN4pyw-mf2w8K9bmLBR6Av0u6s6kUF1dNej69iM-Pj2dHR9Wh-elJrwkv6NlkMpmdT5fuYiGjuOD2ZuIEuQdF0G6jOTiDApACFweCn9fIXzjCd0ai4_YdZcsPpnQ6SXqVaJs2gWo-JuF3rmuhWtophvQLJuFcrt69bnz8XzdvERa5fMtltL-Bi7oARkyxjSrl-iCjWdX2AGO4e-qzceZh7yQC0_Y_VMJrAMnFM0F5VLswqt5ofhfRuMV_CRAY7u-F28o7h5bRqlK7ds7ApmnvY8A1CfUPDgkdfFr8_jbwgp5PJumsKzpv_ge843FDinWil4Gz6khnUoyq8CXkvDanXByBAkp4vIdhNAIjMD_faJfINhA8jf4F
