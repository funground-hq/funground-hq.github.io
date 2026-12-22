---
robots: noindex
search:
  exclude: true
title: "Talk to a board · 3 weeks · an instrument that can teach its own tune"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../../index.md).
>
> **For the reviewer:** all of this is NEW. **Nothing here was tried on a real Uno, opened in a browser, or heard.** Week 1 uses only the wiring of lessons 3 and 4. What was run is in [checks](https://github.com/funground-hq/funground-product/blob/main/ux/courses/talk-to-a-board/three-weeks/checks.md).

# Talk to a board · 3 weeks · an instrument that can teach its own tune

## Week 1 · A string you can play

**In three weeks you will make:** an instrument. Its string is a pencil line. You pluck it with a switch you build. Your sketch chooses the note and plays it. **The sound comes from the computer, not from the board.** The board's L light tells the player something. At the end, the instrument teaches a tune you wrote to someone who has never seen it.

**The brief.** Your instrument must:

1. be played on parts you made: a string you drew, a pluck you built, and a second knob (week 2);
2. play notes you chose, in a voice you chose;
3. use the L light to tell the player something they need;
4. teach your tune to another person, with no help from you (week 3);
5. have a name, a body, and a card that says how to play it.

**What is fixed:** the Uno with `line_link` on it, pin 2, pins A0 and A1, and the L light. **What is yours:** the notes and their names, the voice, the pluck, the jobs of the second knob and the light, the tune, the picture and the body. Every number in a recipe is an example: yours come from your own strip.

**This week you will make:** a string with three or more notes, and a tune you can play on it.

**You need:**

- Your controller from [Maker · 3 days](../maker-3-days.md): the Uno with `line_link` on it, its cable, the button, the pencil knob, and a computer with Chrome or Edge
- The computer's speakers, or headphones
- Paper, a pen, and an adult in the room at every sitting. No account, and nothing to install
- From week 2: one more jumper wire (6 in all), two paper clips and a piece of card

This course is for learners of 12 and over. If you are younger, do it with an adult.

**Stay safe.** Read [Safety and responsibility](https://funground-hq.github.io/safety/#making-things) with an adult before sitting 1. The rules of Maker still hold:

- **Pull the USB cable out before you move a wire or add a part.**
- The board stands on card, not on metal. The resistor stays in the 5V wire. Power comes from the USB cable only, never from a mains socket.
- If a part gets hot, pull the cable out and let it cool.
- Keep any flashing, on the screen or on the L light, to three flashes a second or fewer.
- **Sound: start quiet, and turn it up slowly,** above all with headphones.
- Keep full names, addresses, school names and phone numbers out of your sketch. A shared link holds your code.

**Keeping your work.** In step 3 you press **Keep as my sketch**. At the end of every sitting, press **Share** and paste the link into a note, with the sitting's number.

**Time:** nine sittings of 60 to 70 minutes, three in each week. Nobody has timed them.

---

## Sitting 1 · Your first note · 65 minutes

### Step 1 · Decide what it is · 15 minutes

**You will make:** a plan on paper, with a name.
**Open it:** no computer yet. Think of an ektara, with its one string, or of a guitar: one hand chooses the note, the other plucks.
**Guess first:** how many different notes will fit on a pencil strip 10 cm long? Write your guess. You will measure it in step 6.
**Change it:** draw your instrument. Then answer four questions on the plan.

| Question | Some answers |
|---|---|
| What are your notes called? | Sa, Re, Ga · C, D, E · names you invent |
| Who will play it? | A friend · someone younger · a grandparent |
| What will the light tell the player? | "You plucked" · "this is the beat" · "you found the note" |
| What tune will it teach? | One you know · one you make up in week 3 |

**Look and choose:** give it a name. An invented name is fine.
**What you just did:** you decided what the piece is before you wrote any code.

### Step 2 · Check your parts · 10 minutes

**You will make:** proof that the knob, the button and the light still work.
**Open it:** [the test bench from Maker, step 2](../maker-3-days.md), or your own link to it. The wiring is the wiring of your controller: the button on pin 2 and GND, the strip between 5V (through the resistor) and GND, the slider on A0.
**Guess first:** your strip has been lying about for a while. Will it give the same numbers as on the day you drew it?
**Change it:** run, connect, wait two seconds. Slide, press, click.
**Look and choose:** if a part does not answer, mend it now, with the list at the end of this sitting.
**What you just did:** you tested each part alone before you built on it.

### Step 3 · Pluck one note · 15 minutes

**You will make:** a button that plays a note.
**Open it:** [the first note, in Play][play-first]. Press **Keep as my sketch**. Turn the computer's sound down low first.

```python
# My instrument: give it a name here
import funground as f
from funground import sound
import board

sa = sound.pluck("C4", 1.5)     # a sound, made once, before the sketch starts
was = False                     # was the button down one frame ago?


def setup():
    f.size(640, 400)
    board.connect("COM4")


def draw():
    global was
    board.listen()
    pressed = board.wire                    # True while the button is down
    just_pressed = pressed and not was      # True for one frame, when the press starts
    just_let_go = was and not pressed       # True for one frame, when the press ends
    was = pressed

    if just_pressed:
        sa.play()

    f.background("black")
    f.fill("gold" if pressed else "gray")
    f.circle(320, 200, 120)


f.run()
```

Two things are new. `from funground import sound` brings in the part of the library that makes sound. `sound.pluck("C4", 1.5)` makes the sound of a plucked string: the note C4, for 1.5 seconds. It is kept under the name `sa`, and `sa.play()` plays it. The rest is your frame from Maker.

**Guess first:** you will hold the button down for three seconds. How many times will the note play?
**Change it:**

1. Run, connect, wait two seconds, and press. Turn the sound up slowly until it is comfortable.
2. Change `"C4"` to `"G4"`, then to `"C5"`. The letter is the note, from A to G. The number is how high it is.
3. Change `1.5` to `0.3`, then to `3`.

**Look and choose:** choose the note your instrument starts from. In Indian music that note is called Sa, and it can be any note you like.
**What you just did:** you made a sound once, at the top, and played it when a press began. A sound made inside `draw()` would be made 60 times a second.

### Step 4 · Choose its voice · 10 minutes

**You will make:** the sound of your instrument.
**Open it:** your sketch.
**Guess first:** `"square"` and `"soft"` are two shapes of sound wave. Which will sound more like a flute?
**Change it:** try other lines in place of the `sa = ...` line. Run after each.

| Voice | Line |
|---|---|
| A plucked string | `sa = sound.pluck("C4", 1.5)` |
| A gentle pipe | `sa = sound.note("C4", 1, "soft")` |
| A hollow reed | `sa = sound.note("C4", 1, "square")` |
| A bright buzz | `sa = sound.note("C4", 1, "saw")` |

More voices are in the guide, under [Making sound](https://funground-hq.github.io/guide/16_sound/#making-sound).

**Look and choose:** keep the voice that fits the name you gave your instrument. Say why.
**What you just did:** you chose a voice. `sound.note` takes a note, a length and a wave.

### Step 5 · The light answers · 15 minutes

**You will make:** an L light that comes on with every pluck.
**Open it:** your sketch. Add one line under `sa.play()`, and two below it:

```py
    if just_pressed:
        sa.play()
        board.send("LED 1")
    if just_let_go:
        board.send("LED 0")
```

**Guess first:** you tap the button ten times. How many lines of text does the sketch send to the board?
**Change it:** run it, and tap slowly. Then swap `"LED 1"` and `"LED 0"`, so that the light goes dark with each pluck.
**Look and choose:** which way round tells a player more? Keep it. Tap no faster than three times a second: each tap is a flash.
**What you just did:** the board told your sketch about a press, and your sketch told the board what to show. Lines of text went both ways along the cable.

**Test on your board:** press five times. You should hear five notes and see the L light answer five times. Press **Share** and keep the link.

**If it does not work:**

- **No sound, and the circle turns gold.** The board and the sketch are fine: the computer makes the sound. Check its volume, and its speakers or headphones ([The sound is silent](https://funground-hq.github.io/guide/errors/#the-sound-is-silent)). Still nothing? Sound with a board connected has not yet been tried in Play. Tell us: the [path page](https://funground-hq.github.io/learn/board/) says where.
- **The circle never turns gold.** Check the wires in **2** and **GND** ([lesson 3](https://funground-hq.github.io/lessons/board/03_wire/#when-nothing-happens)).
- **The circle answers but the light does not.** Did you press Connect, and wait two seconds ([lesson 2](https://funground-hq.github.io/lessons/board/02_light/#when-nothing-happens))?
- **An error message about a note.** Note names go from A to G: see [the errors page](https://funground-hq.github.io/guide/errors/#sound-and-the-microphone).

---

## Sitting 2 · The string chooses the note · 65 minutes

### Step 6 · Measure your string · 15 minutes

**You will make:** three numbers that describe your strip.
**Open it:** your sketch. Add one line under `board.listen()`, and three at the end of `draw()`:

```py
    knob = board.read("A0")
```

```py
    f.fill("white")
    f.text_size(24)
    f.text("knob " + str(knob), 40, 30)
```

**Guess first:** hold the slider still in the middle of the strip. Will the number stay still?
**Change it:**

1. Slide to each end. Write down the smallest and the biggest number.
2. Hold still in the middle for ten seconds. Write down the lowest and the highest number you see. Take one from the other: that is your strip's **jump**.
3. Take the smallest number from the biggest: that is its **range**.

**Look and choose:** a note needs a band of numbers to itself. A starting rule: make each band at least four times as wide as the jump. With a range of 900 and a jump of 30, a band is 120 or more, so seven notes fit. Divide your range by four times your jump: how many fit on yours? Was your guess from step 1 right? Start with three, even if more fit.
**What you just did:** you measured what your own strip can tell apart. A shaky strip holds fewer notes.

### Step 7 · Two notes · 15 minutes

**You will make:** a string with a low half and a high half.
**Open it:** your sketch. Under the `sa = ...` line, make a second sound in your voice, one note higher:

```py
re = sound.pluck("D4", 1.5)
```

Above `if just_pressed:`, add three lines. Then change `sa.play()` to `note.play()`.

```py
    note = sa                   # the lowest note, unless a line below changes it
    if knob > 500:
        note = re
```

Use the number in the middle of your own range in place of `500`.

**Guess first:** the slider is at the GND end and you pluck. Which note plays? Why?
**Change it:** run it. Pluck at one end, then at the other. Then pluck right on your middle number, five times.
**Look and choose:** on the middle number, the note is sometimes low and sometimes high. Is the fault in the sketch, or in how you play? Keep your answer for step 12.
**What you just did:** `note` is a name that holds a sound. It starts as `sa`, and the `if` puts `re` in its place. Lesson 3 did the same with a colour: grey first, then green if the wire was joined.

### Step 8 · A third note, and more · 15 minutes

**You will make:** a string with three notes or more.
**Open it:** your sketch. Make a third sound at the top, called `ga`. Then add a second `if` under the first:

```py
    if knob > 700:
        note = ga
```

**Guess first:** what would you hear if the `700` lines came before the `500` lines?
**Change it:**

1. Choose your marks from your own range, so that the bands are about equal. Run, and pluck in each band.
2. Swap the two `if` blocks. Pluck at the 5V end. Then swap them back.
3. Add notes one at a time, as many as step 6 allows. Each needs a sound at the top and an `if` with a bigger mark.

| If Sa is C | Sa | Re | Ga | Ma | Pa | Dha | Ni | high Sa |
|---|---|---|---|---|---|---|---|---|
| Write | `"C4"` | `"D4"` | `"E4"` | `"F4"` | `"G4"` | `"A4"` | `"B4"` | `"C5"` |

You do not need all eight. Sa, Re, Ga, Pa and Dha alone make many tunes. The guide says more under [Sargam](https://funground-hq.github.io/guide/16_sound/#sargam).

**Look and choose:** which notes does your tune need? Keep those.
**What you just did:** each `if` asks a bigger question than the one before, and the last `if` that is true wins. So the marks must go up in order.

### Step 9 · Mark the notes on the paper · 10 minutes

**You will make:** a string that a player can read.
**Open it:** your sketch, running, and a pen.
**Guess first:** will your bands be the same width on the paper?
**Change it:** slide until the number is on your first mark. Draw a small pen line beside the strip there, not on it. Do the same for each mark. Write each note's name in the middle of its band.
**Look and choose:** are the bands equal on paper? If one is too narrow for a finger, move its mark in the sketch, and on the paper.
**What you just did:** you put the sketch's numbers where a hand can see them, as you did with your scale in Tinkerer.

### Step 10 · See the note on the screen · 10 minutes

**You will make:** a screen that names the note before you pluck.
**Open it:** your sketch. Under each line that sets `note`, add a line that sets `letter`:

```py
    note = sa                   # the lowest note, unless a line below changes it
    letter = "S"
    if knob > 500:
        note = re
        letter = "R"
```

Then draw it, at the end of `draw()`:

```py
    f.text_size(120)
    f.text(letter, 280, 130)
```

![A black canvas with the words "knob 600", a gold circle, and a large white letter R](images/week-1-screen.png)

*A plain instrument with a pretend reading of 600, made on a computer with no board. Yours will look different.*

**Guess first:** you slide without plucking. Does the letter change?
**Change it:** give every note one letter of its own, such as `S R G m P D N`. Run and slide.
**Look and choose:** letter big or small? In the middle or in a corner? Make the screen yours.
**What you just did:** the sketch now decides the note in every frame, and plays it only when you pluck.

**Test on your board:** slide to the middle of each band, look at the letter, and pluck. The letter, the name on the paper and the sound should agree. Press **Share**.

**If it does not work:**

- **The number stays near 512.** The board has not answered yet. Check Connect, and wait two seconds ([lesson 4](https://funground-hq.github.io/lessons/board/04_knob/#when-nothing-happens)).
- **The number jumps about.** Press the slider flat and firmly. Shade the strip darker.
- **Only two notes ever play.** Are your marks in order, smallest first?
- **The letter wanders when you lift the slider.** That is normal: a measuring pin that touches nothing picks up stray electricity. Pluck only while the slider is on the strip.

---

## Sitting 3 · Test it, mend it, play a tune · 60 minutes

### Step 11 · Test every note · 15 minutes

**You will make:** a table that shows which note fails most.
**Open it:** your sketch, and paper. Draw a row for each note, with two boxes: "right" and "wrong".
**Guess first:** which note will go wrong most often? Write it down.
**Change it:** for each note, lift the slider, put it down on that note's band without looking at the screen, and pluck. Then look: does the letter on the screen name the note you aimed at? Make a tally mark. Do this ten times.
**Look and choose:** which note has the most marks under "wrong"? Is it at an end of the strip, or next to a narrow band?
**What you just did:** you tested your instrument as a player uses it, and counted.

### Step 12 · Mend one thing at a time · 20 minutes

**You will make:** an instrument that plays the right note at least nine times in ten.
**Open it:** your sketch, and your table.

| What you see or hear | Try this |
|---|---|
| A wrong note near a mark | Move the mark halfway between the two numbers you get when you aim at each note |
| The number jumps | Press flat and firmly. Shade the strip darker |
| Two bands are too narrow | Take one note out |
| A note at the end never plays | Slide to that end and read the number. Put the mark below it |
| One press plays twice | Check that the line says `if just_pressed:` and not `if pressed:` |
| Nothing answers | Open the test bench from step 2 |

**Guess first:** before each mend, say what you think it will do.
**Change it:** make one change. Test that note ten times again. If it did not help, undo it.
**Look and choose:** look at your guess from step 11, and your answer from step 7. Was the fault in the sketch, in the strip, or in the playing?
**What you just did:** you found a fault by counting, and mended it by changing one thing at a time.

### Step 13 · Write a tune and play it · 15 minutes

**You will make:** a first tune, written down.
**Open it:** your instrument, and paper.
**Guess first:** will someone know your tune when they hear it?
**Change it:** write a tune of five to eight plucks with your letters, such as `S R G R S`. Play it slowly, then at the speed you want.
**Look and choose:** play it to someone. Can they hum it back? If two notes sound too alike, change one of them at the top of the sketch.
**What you just did:** you played a tune on a pencil line.

### Step 14 · Show week 1 · 10 minutes

**You will make:** a first player.
**Open it:** your instrument.
**Guess first:** what will they do first, slide or pluck?
**Change it:** hand it to someone. Say only "one hand slides, one hand plucks". Watch.
**Look and choose:** write down one thing that confused them. Write one line: "Next week I will …". Press **Share** and keep the link with the words "week 1".
**What you just did:** you finished a first instrument and saw someone else play it.

**Test on your board:** pull the cable out, push it in, open your "week 1" link, press Run and Connect, wait two seconds, and play your tune.

**If it does not work:**

- **The board is not in the list.** Try another USB cable, and another USB socket ([lesson 1](https://funground-hq.github.io/lessons/board/01_hello/#when-nothing-happens)).
- **"The port is busy."** Only one program can talk to the board at a time. Close the other one.
- **An error says there is no module named `board`.** Open your link again: it holds the sketch and its helper file, `board.py`.

## You have finished week 1

**You made:** a string of three or more notes on a pencil line, a pluck, a light that answers, and a tune.
**You can now:** make and play a sound from a sketch, split a knob's numbers into bands, and test a part by counting.
**Next:** [week 2](week-2.md). Your instrument gets a body, a pluck you build yourself, a second knob, and a light that keeps time.

The three sittings add up to 190 minutes.

[play-first]: https://funground-hq.github.io/play/#code=lZI9a8MwEIZ3_YrDWWwwxknTDoHQodAtdOkeZOtkq5GloI-a9NdXku0khSzVYCyd3ufuvdMKDhcQyjrjB1RuB534RhAOKCg6IPRokIjhrI0D7lVntFcMqAVOuNHD3dl8ycbNomg0NYwQS2E_Baqz9O0pz962WQnr6rmAuFYhWwqXMFCGoFWLJTTItUFwPYI9oWt7sI4aZ8kY0u_hnUqL8GitIN6IusY7pxUwPaoAReAmeqKdfiWEMORg0flzXuxI1PHKih_MX7Z1Cdu6LtJhslC1WilsXSj847DNilnNDB0XcSd1Q2XMfCeTwjpU-UQ6G7QWWSh9Co7C4OPyP41HGHsh8d6FsMlIYn1564434PJHwxyUdsn_PSs08ua_DGhUiZx0S1uvXInu2OmAjZgFuaT4BxcVm6jTwGYCSUeC__Ew9TAuS8MboZfQs3kmDW1P0xPLs0aGTVbMES6kzLNOS5ZF3lIhxneRdYZerjdbYVqJ-dMmTHZTh896U8ch8sr4OJ5f&file=board.py%3AjVddj9NGFH33r7gyL3YxJlnKS6qAVrCtkFqogApVdBVN4knirmO7MxOyEeK_99w7449sdmkjgY1n5n6ce-65QxzHy0aZYkZuq2mrq1YbeZWvVGlrm9rS3mpyDTlV3fBT1XRpin1ZN_QH_iRFs7JPw96ncjLNo-gjzPCy2cNCVdZ6gb9uKGHz66Yq4GmpbVnA9La0tC4rneZ0GZySvdFutaVy1zbG2WEPvBccEP7V7DnYst7YWRQRfuI7XzV1rVcuiV-9--3HOOUFKmFQu32bpDNqWl1Lkiu1rHxifcYJNv5eqSMdmz2ttk3Dmfer-GisrtbpyFtVWqfrxLsJPxgpjDokaUb6izZHWhu10wBZ3WhePGyVG5ndKktWlUWGGJGcrCLbgyodkhv54uUk_vXqNU3jzqEcGWw1tRawqVmT07dudNpohdOXk3gUKx-slHVU73fLk9rvtLJ7o9kiKWrLOqMJYzWdXDyLIiVOjdb0RVV7FKN0dKN1C660vKtQDvl6v6hTzchyEbVBAf33l0DHbziU-Mrr8EIX9HeD-Au28svb1y9TLngUsOZIkz5myXOImCFk4n0q3ZZAPPmayYZdwxS2DqYQaj1DuJaWe-eQnI-LJAhOi5faSq3AUtPsQMe141hMudm6bnMAZ6drl0dvgJ7WMNwerTalqjxkq2bX7h0wTdqj2-LTkx0SbOEecVRVvzv9yTOOWQAUVcV1OuZRHMeRZz-t9_XGCIrYs44iZ44zKWxY94YifbvSraM38vHKmMbMxqx8NASINOrGdaFo9P9KGfAUUR4YvR6zyFNMDs3pLdgVRb6ec_pZVQD17PeIPpo98Nzquis1-wtdqYtIkH7w-HCem90zAsdPSBFJ-ecUIwnufzpqF5-Y-B5HosgrUchnsdW8MqdlHN8bjvQjVwcQlV84iNCgDCE8I8vDtql830WL0LYw-Pn6PnO8y3Ii0rnc-g3zxY6ihG0hQbRgrdIc3CRayKcHgfM5s-BadbT0_ury9Z--CKWPHqU2DP8idOycvn67N9-7mjBWAq2gyShKtFAQ6CJg-JAVrp6SUDilZg8mNyaTLusiO6CFgrGFcpJoFBV63fElYS7Pg5R70qMx3j0s4TnxIhcA1o2WrC2PLECTMauQAOswvi05InfgSsBbYXNuOfawqZolCC9Ez0QZMkEkI2EOHsIZPEOx8eYrhRcpE54eZrxIcmL3xNK5iftPdhXPTumeMV8zcCzrlr9-yzyjRdg7ieBfx3ffyPkHeQiyGU2nzy8mE8hkudPAYz5JqVx3La-Zab3NoC8nVq7kW9nU5976c51g-IXQOP3qwPF1visrzNMkDRyQecf9MlT-w_fHHUboHgUG3cOYzAnyvGlQbmHceY8xefwM78vflSRXbdtHEELqxn0f0CvWcrmdgOyjaS-OPdH6hUEm7k5_dIG0BWds794A7vLyXhp15BnYhjL2iDPaQ4WCAq_z0i5E5hctOsWGc_wzuCyZ2qPh9fFxqJ-_RvjXsu6g8jeiH0TbuqC44vKS27YqXbKM_6rHd4-x1LSlxsAN1BjrKXN9JlcL7mfIB2btrRO2Bm4Zvw8gi_chS-YDYuCveYEOL3SieSjaeWy0TPg4za0zJW6FAzSNKVgb-XCIe1gEorL-eTa9pjkEPhaZja8Hp4JYp9Q8yPoVXXXHT3eHWdZf1kbOKjBNTqTs7cILpwQwEf_xpzfvr-JTc6P6-q0-1Hgan2yTaB62P70GN4pyw-mf2w8K9bmLBR6Av0u6s6kUF1dNej69iM-Pj2dHR9Wh-elJrwkv6NlkMpmdT5fuYiGjuOD2ZuIEuQdF0G6jOTiDApACFweCn9fIXzjCd0ai4_YdZcsPpnQ6SXqVaJs2gWo-JuF3rmuhWtophvQLJuFcrt69bnz8XzdvERa5fMtltL-Bi7oARkyxjSrl-iCjWdX2AGO4e-qzceZh7yQC0_Y_VMJrAMnFM0F5VLswqt5ofhfRuMV_CRAY7u-F28o7h5bRqlK7ds7ApmnvY8A1CfUPDgkdfFr8_jbwgp5PJumsKzpv_ge843FDinWil4Gz6khnUoyq8CXkvDanXByBAkp4vIdhNAIjMD_faJfINhA8jf4F
