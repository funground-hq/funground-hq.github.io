---
robots: noindex
search:
  exclude: true
title: "Talk to a board · 3 weeks · an instrument that can teach its own tune"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../../index.md).
>
> **For the reviewer:** all of this is NEW. **Nothing here was tried on a real Uno, opened in a browser, or heard.** No wiring changes this week. What was run is in [checks](https://github.com/funground-hq/funground-product/blob/main/ux/courses/talk-to-a-board/three-weeks/checks.md).

# Talk to a board · 3 weeks · an instrument that can teach its own tune

## Week 3 · It teaches its tune

**This week you will make:** an instrument that holds a tune and teaches it: the screen asks for a note, the L light says "you found it", and a right pluck moves on.

**You need:** your instrument from [week 2](week-2.md), its "week 2" link, a pen, a small piece of card, and someone to teach. An adult in the room. The safety rules of week 1 hold.

Is your sketch lost, or broken beyond mending, and your "week 2" link too? Start from [a plain instrument as it is after week 2][play-week2]. Its marks are not yours: measure your own.

---

## Sitting 7 · A tune in the sketch · 65 minutes

### Step 27 · Write the tune as text · 15 minutes

**You will make:** a sketch that knows your tune, one letter for each pluck.
**Open it:** your sketch. At the top, write your tune from step 13 with the letters of step 10 and no spaces between them, and a counter:

```py
tune = "SRGRS"                  # the tune this instrument teaches
step = 0                        # which letter of the tune comes next
```

In `draw()`, above `if just_pressed:`, add:

```py
    want = tune[step]
```

And where you draw, with a `f.text_size(24)` line somewhere above it:

```py
    f.text("Find " + want, 40, 90)
```

**Guess first:** `tune[step]` takes one letter out of the text. With `step = 0`, which letter is it?
**Change it:**

1. Run it. Then change `step = 0` to `1`, then to `2`.
2. Change it to `5`, or to the number of letters in your tune. Read the error message. Put `0` back.

**Look and choose:** Python counts the letters from 0. So what is the biggest `step` your tune allows?
**What you just did:** you kept a tune as text, and took out one letter by its place. A place past the end is an error, and the message says so: "index out of range".

### Step 28 · A right pluck moves on · 20 minutes

**You will make:** a lesson that goes to the next note when the player plucks the right one.
**Open it:** your sketch. Add `step` to the `global` line. Then, under `note.play()`:

```py
        if letter == want:
            step = step + 1
```

`==` asks a question: are these two the same? One `=` gives a name a value. Two ask. The new lines start with eight spaces or more: they belong to `if just_pressed:`, and run only at a pluck.

**Guess first:** you play the whole tune, right to the last note. What happens at the next frame?
**Change it:** run it and play your tune, slowly. Pluck a wrong note on the way. Then finish the tune.
**Look and choose:** you met the error message of step 27 again. Which line caused it, and when? Say it before you read on.
**What you just did:** the sketch compared the note you chose with the note the tune wants. After the last right pluck, `step` went one past the end.

### Step 29 · The end of the tune · 15 minutes

**You will make:** a lesson that ends well and starts again.
**Open it:** your sketch. At the top add `tunes = 0`, and add `tunes` to the `global` line. Under `step = step + 1`, add:

```py
            if step == len(tune):
                step = 0
                tunes = tunes + 1
```

`len(tune)` is the number of letters in the tune.

**Guess first:** your tune has how many letters? So at which `step` does this `if` say yes?
**Change it:** run it and finish the tune twice. Then show the end in your own way: draw `"Tunes finished: " + str(tunes)`, or change the background while `tunes` is more than 0.
**Look and choose:** make your tune two letters longer. Did you have to change any other line? Keep the tune you want to teach.
**What you just did:** you mended the fault of step 28. Because the sketch asks `len(tune)`, the tune can grow and the lesson still ends in the right place.

### Step 30 · Click to start a lesson · 15 minutes

**You will make:** two ways to use your instrument: play freely, or take a lesson.
**Open it:** your sketch. At the top add `learn = False`. At the end, above `f.run()`, add:

```py
def mouse_pressed():
    global learn, step
    learn = not learn
    step = 0
```

Change `if letter == want:` to `if learn and letter == want:`. Then draw the `"Find "` text only in a lesson, with four more spaces in front of it, and words of your own the rest of the time:

```py
    if learn:
        f.text("Find " + want, 40, 90)
    else:
        f.text("Click here for a lesson", 40, 90)
```

**Guess first:** you click on the canvas in the middle of a lesson. Where does the next lesson start?
**Change it:** run it. Click, take a lesson, click again, play freely.
**Look and choose:** what should the screen say in each way of playing, so that a stranger knows what to do? Write those words into the sketch.
**What you just did:** one value, `learn`, switches the whole instrument between two jobs. Lesson 2 switched a light the same way.

**Test on your board:** click for a lesson. Play your tune with one wrong pluck in it. The wrong pluck should sound, and the lesson should wait. After the last note the lesson should start again. Press **Share**.

**If it does not work:**

- **A click does nothing.** Click on the canvas itself, not beside it ([lesson 2](https://funground-hq.github.io/lessons/board/02_light/#when-nothing-happens)).
- **A right pluck does not move on.** Are the letters in `tune` the same letters as in your `letter = ...` lines, capitals and all? Are there spaces in `tune`? Take them out.
- **"index out of range".** Check the three lines of step 29, and their spaces.
- **An error message you do not know.** See [how to read an error](https://funground-hq.github.io/guide/errors/).

---

## Sitting 8 · The light says "found it" · 70 minutes

### Step 31 · A light for the right note · 20 minutes

**You will make:** an L light that comes on when the slider is on the note the tune wants. A learner can then watch their hand, not the screen.
**Open it:** your sketch. Under the `now = f.millis()` line, above your beat lines, add:

```py
    if learn:
        found = letter == want
        if found and not light and now - changed > 350:
            board.send("LED 1")
            light = True
            changed = now
        if light and not found and now - changed > 350:
            board.send("LED 0")
            light = False
            changed = now
    else:
```

Then put four more spaces in front of every beat line, from `gap =` down. The beat now belongs to `else:`, and runs only in free play.

Read `found = letter == want` from the right: `letter == want` asks, and the answer, `True` or `False`, is kept under the name `found`.

**Guess first:** the slider sits right on a mark, and the number jumps from one band to the next and back. Without `now - changed > 350`, what would the light do?
**Change it:**

1. Run it and click for a lesson. Slide slowly along the string. Where does the light come on?
2. Hold the slider on a mark between two notes. Count the flashes in five seconds.
3. Change both `350` to `1000`. Slide again. Then choose your own number, **never below 350**: that keeps the light under three flashes a second.

**Look and choose:** a quick light or a calm light? Which helps a learner more?
**What you just did:** the board measured, your sketch decided, and the board showed the answer beside the player's hand. The wait stops a shaky reading from becoming a flicker.

### Step 32 · Watch a first learner · 15 minutes

**You will make:** a list of three things that went wrong.
**Open it:** your instrument, and paper.
**Guess first:** where will a learner get stuck first? Write it down.
**Change it:** ask someone to learn your tune. Say only "click the screen for a lesson". Then say nothing, and do not point. Write down everything that goes wrong, in their hands or in your sketch.
**Look and choose:** mark the three faults that mattered most. Was your guess one of them?
**What you just did:** you tested with a person. A fault that you never meet yourself still counts.

### Step 33 · Mend what they met · 20 minutes

**You will make:** an instrument with the three faults mended.
**Open it:** your sketch, your card and your list.

| What happened | Try this |
|---|---|
| They could not tell which band is which note | Bigger names on the paper. A different colour for each note on the screen |
| The light came on with the slider in the air | That is stray electricity, as in lesson 4. Write on the card: "Keep the wire on the strip" |
| The light flickered | A bigger wait in step 31. Wider bands |
| Right notes played wrong | Measure your marks again, as in step 18. Paper moves, and pencil wears |
| They did not see that the tune had ended | Make the end bigger: words, a colour, a count |
| The tune was too long | Teach the first four notes. Short tunes are learnt first |

**Guess first:** before each mend, say what you think it will do.
**Change it:** one change at a time. Test each with the same person, or a new one.
**Look and choose:** which mend helped most? Which fault was in the sketch, which in the body, and which in the words?
**What you just did:** you mended faults that somebody else found for you.

### Step 34 · Two versions, one choice · 15 minutes

**You will make:** a choice you can explain.
**Open it:** your sketch. Press **Share** and keep the link: that is version A.
**Guess first:** which will a learner like more, A or a version with one thing changed?
**Change it:** change one thing for version B: the tune, the voice, the wait of the light, or the words on the screen.
**Look and choose:** let someone learn the tune on A and on B, without saying which is which. Keep one. Write down why.
**What you just did:** you compared two versions and chose with a reason.

**Test on your board:** take a lesson with your eyes on your hand, not on the screen. The light alone should lead you through the tune. Press **Share**.

**If it does not work:**

- **The light never comes on in a lesson.** Check Connect, and wait two seconds. Check that `if learn:` is spelt as in step 31.
- **The light is on but a pluck does not move on.** Pluck while the light is on. The sketch reads the string at the moment of the pluck.
- **The beat has gone in free play.** Check that every beat line has four more spaces, under `else:`.

---

## Sitting 9 · Finish it and teach with it · 60 minutes

### Step 35 · Finish the body and write its card · 20 minutes

**You will make:** an instrument that explains itself.
**Open it:** your instrument, a pen and a small card.
**Guess first:** can you say how to start and play it in five lines?
**Change it:**

1. Write the instrument's name on the body. Label the string, the pluck, the second knob and the light with their jobs.
2. Write the card. Five lines: how to start (the link, Run, Connect, wait two seconds), how to play, how to take a lesson, what the light means, and one line that says "the light blinks".
3. Add one sentence for the curious: what the board measures, what line of text travels along the cable, and what your sketch decides.

**Look and choose:** read the card to someone who has not seen the instrument. Change any line they did not follow.
**What you just did:** you wrote down what a player needs, and how your sketch and your board talk.

### Step 36 · Start from cold · 10 minutes

**You will make:** proof that your card is enough.
**Open it:** nothing. Pull the cable out and close Play.
**Guess first:** which line of your card will turn out to be missing?
**Change it:** follow your own card, word for word, and do nothing that is not written on it.
**Look and choose:** add what was missing. Press **Share** and write the last link on the card.
**What you just did:** you tested the instructions, not only the instrument.

### Step 37 · Teach and perform · 20 minutes

**You will make:** a player who learnt your tune from your instrument.
**Open it:** your instrument, with its card.
**Guess first:** how many tries will they need to finish the tune?
**Change it:** give the instrument and the card to someone who has never seen it. Help only if the card fails. When they have learnt the tune, play something together: one of you on the string, one on the second knob.
**Look and choose:** count their tries. Ask them what they would change. Ask before you photograph or record a person, and before you share it.
**What you just did:** your instrument taught a person. That was point 4 of the brief.

### Step 38 · Look back · 10 minutes

**You will make:** three sentences about your own work.
**Open it:** your plan from step 1, and the brief in week 1.
**Guess first:** how many of the brief's five points did you meet?
**Change it:** tick the points. Then write: the fault that took longest to find, the choice you are most pleased with, and what you would build next.
**Look and choose:** read your first guess from step 1. How many notes did your pencil line hold in the end?
**What you just did:** you finished a piece that somebody else can use.

**Test on your board:** the test was step 37. If a stranger learnt your tune, it works.

**If it does not work:** go back to the list at the end of the sitting where that part was built. The test bench from Maker shows which part has stopped answering.

## You have finished the 3 weeks

**You made:** an instrument of your own design, with a pencil string, a pluck you built, a second knob, a light that keeps the beat and marks the right note, a tune it teaches, and a card.
**You can now:** build inputs from simple things and measure what they can do, read them in a sketch, decide, and send an answer back to the board. You can find a fault by counting, and mend it one change at a time.
**Next:** make a box for your instrument with [Make it in 2D](https://funground-hq.github.io/learn/make-2d/). Teach it a raga with [the guide's chapter on ragas and talas](https://funground-hq.github.io/guide/17_ragas_and_talas/). More board steps are listed as "Coming" on the [path page](https://funground-hq.github.io/learn/board/#coming).

The three sittings add up to 195 minutes, and the three weeks to 585: a little under 10 hours.

[play-week2]: https://funground-hq.github.io/play/#code=lVXbjts2EH3XVwy0D5VTVZG1XncRdBMESVoUSFGg7fuCkkayYoo0SArK5us7vNlarx20erCt4ZxzhnPzDbyHA2eDgEFoo6YRhcmBaRgMDBqYAbNDQNGC7GBG3ENVwO9Gw8jUns4VgpAGnuSk9BsYkemJTPYV5CyKZBgPUhnoJtErORENUXdJp-S4sAUnbV8iopZMtUmiGTz4g-LAp2afpR82aQ7r4m4F9rkB5o9ziqhFkKLBHGrsJIVhQ9d7NM0OtGHK6ISMZ3QfI13Sv5D6dDybKewH-JVxjXDpuQHrYfXqyRgpoKXbUzAInWIjAuvlu2QvZE0sd-sKrpC4gI0aRP-DBjGNNSqHqr4DCyhsJGXSOp-gZlKCkCXANcGGrkvFdEHqHIwEvWMhc0zvKZCEy9nKb0qA_6yvR8Y5ahMD2Q39zpJUV1gucdRD3y8oOFGYWIOk2THRY2svlyRJix2BzXTIVm8Sy9cVeviG2XZT5hR4uXJG11EFSQhsDPXRn39s0lVAt4rNEdxzWTNuC5q7WPxnRdmhdObgAskhRLBg5oM2KDIvFlLvvn6EtbMNnX__BbZeyT6hKTyFQtZm6fsy9SRIV33uWZ27roNr5H4L6_IEiQ3gDGy0xbYMXTGyw6OyF8jC3WyVc3B1yoGytqYbcjYeHv5RE3qJg0KtXc59BPOg8HIxLQbm3cBxORK0TuxUOK4vkzaPJ8L4i1H57Tqxw7Tkomk-DVNO1Cgcs8PF2T7ycjSPvSRaSxMpo8T_4KWt51n99AeGxJmI0q0SdrWbKaOufckxh0lwy8ioe0iuRjoMHWQ3rWOkqA0q4kz_TmNJXXO8hbtyUdOgrPBoOSH_Okf-fAHZswvI39IkQpe1eQ6mvcieqMFDBmbfSgOnzg9t37OD2xUlNX3st1dwX5aR3JbCj7IvzAw_xVGicAl-UvRdpqkKWfr500eIre4CD9vAVvFoPC0F4o2C18XWy9yci5UXxPzqCQumZs3e_31lac3pJQC6oqOEZGmv2NPR1Ayq4ZhtbFpcZV6TenVLqbnb0rDd3tqP8oxA8jY93cDuAkjbYbxEvC3dontJQkNo8Oht8Kt5dJux2ixtWeqCSik6-vdxK2F1zuf9Fiv6mXsV_LflS6119ZzEN10O1b3dM1YhSbpCTXZ1_gs&file=board.py%3AjVddj9NGFH33r7gyL3YxJlnKS6qAVrCtkFqogApVdBVN4knirmO7MxOyEeK_99w7449sdmkjgY1n5n6ce-65QxzHy0aZYkZuq2mrq1YbeZWvVGlrm9rS3mpyDTlV3fBT1XRpin1ZN_QH_iRFs7JPw96ncjLNo-gjzPCy2cNCVdZ6gb9uKGHz66Yq4GmpbVnA9La0tC4rneZ0GZySvdFutaVy1zbG2WEPvBccEP7V7DnYst7YWRQRfuI7XzV1rVcuiV-9--3HOOUFKmFQu32bpDNqWl1Lkiu1rHxifcYJNv5eqSMdmz2ttk3Dmfer-GisrtbpyFtVWqfrxLsJPxgpjDokaUb6izZHWhu10wBZ3WhePGyVG5ndKktWlUWGGJGcrCLbgyodkhv54uUk_vXqNU3jzqEcGWw1tRawqVmT07dudNpohdOXk3gUKx-slHVU73fLk9rvtLJ7o9kiKWrLOqMJYzWdXDyLIiVOjdb0RVV7FKN0dKN1C660vKtQDvl6v6hTzchyEbVBAf33l0DHbziU-Mrr8EIX9HeD-Au28svb1y9TLngUsOZIkz5myXOImCFk4n0q3ZZAPPmayYZdwxS2DqYQaj1DuJaWe-eQnI-LJAhOi5faSq3AUtPsQMe141hMudm6bnMAZ6drl0dvgJ7WMNwerTalqjxkq2bX7h0wTdqj2-LTkx0SbOEecVRVvzv9yTOOWQAUVcV1OuZRHMeRZz-t9_XGCIrYs44iZ44zKWxY94YifbvSraM38vHKmMbMxqx8NASINOrGdaFo9P9KGfAUUR4YvR6zyFNMDs3pLdgVRb6ec_pZVQD17PeIPpo98Nzquis1-wtdqYtIkH7w-HCem90zAsdPSBFJ-ecUIwnufzpqF5-Y-B5HosgrUchnsdW8MqdlHN8bjvQjVwcQlV84iNCgDCE8I8vDtql830WL0LYw-Pn6PnO8y3Ii0rnc-g3zxY6ihG0hQbRgrdIc3CRayKcHgfM5s-BadbT0_ury9Z--CKWPHqU2DP8idOycvn67N9-7mjBWAq2gyShKtFAQ6CJg-JAVrp6SUDilZg8mNyaTLusiO6CFgrGFcpJoFBV63fElYS7Pg5R70qMx3j0s4TnxIhcA1o2WrC2PLECTMauQAOswvi05InfgSsBbYXNuOfawqZolCC9Ez0QZMkEkI2EOHsIZPEOx8eYrhRcpE54eZrxIcmL3xNK5iftPdhXPTumeMV8zcCzrlr9-yzyjRdg7ieBfx3ffyPkHeQiyGU2nzy8mE8hkudPAYz5JqVx3La-Zab3NoC8nVq7kW9nU5976c51g-IXQOP3qwPF1visrzNMkDRyQecf9MlT-w_fHHUboHgUG3cOYzAnyvGlQbmHceY8xefwM78vflSRXbdtHEELqxn0f0CvWcrmdgOyjaS-OPdH6hUEm7k5_dIG0BWds794A7vLyXhp15BnYhjL2iDPaQ4WCAq_z0i5E5hctOsWGc_wzuCyZ2qPh9fFxqJ-_RvjXsu6g8jeiH0TbuqC44vKS27YqXbKM_6rHd4-x1LSlxsAN1BjrKXN9JlcL7mfIB2btrRO2Bm4Zvw8gi_chS-YDYuCveYEOL3SieSjaeWy0TPg4za0zJW6FAzSNKVgb-XCIe1gEorL-eTa9pjkEPhaZja8Hp4JYp9Q8yPoVXXXHT3eHWdZf1kbOKjBNTqTs7cILpwQwEf_xpzfvr-JTc6P6-q0-1Hgan2yTaB62P70GN4pyw-mf2w8K9bmLBR6Av0u6s6kUF1dNej69iM-Pj2dHR9Wh-elJrwkv6NlkMpmdT5fuYiGjuOD2ZuIEuQdF0G6jOTiDApACFweCn9fIXzjCd0ai4_YdZcsPpnQ6SXqVaJs2gWo-JuF3rmuhWtophvQLJuFcrt69bnz8XzdvERa5fMtltL-Bi7oARkyxjSrl-iCjWdX2AGO4e-qzceZh7yQC0_Y_VMJrAMnFM0F5VLswqt5ofhfRuMV_CRAY7u-F28o7h5bRqlK7ds7ApmnvY8A1CfUPDgkdfFr8_jbwgp5PJumsKzpv_ge843FDinWil4Gz6khnUoyq8CXkvDanXByBAkp4vIdhNAIjMD_faJfINhA8jf4F
