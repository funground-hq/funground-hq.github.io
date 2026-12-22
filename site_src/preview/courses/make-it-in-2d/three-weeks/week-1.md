---
robots: noindex
search:
  exclude: true
title: "Make it in 2D · 3 weeks · a case for a real device, with a hole for every plug"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../../index.md).

# Make it in 2D · 3 weeks · a case for a real device, with a hole for every plug

## Week 1 · A paper case with every hole in the right place

**In three weeks you will make:** a case for one real device that you or your family own, such as a small radio, a calculator or a board. The device works while it is inside, because every plug, button and light has a hole in the right place.

**The brief.** Make a case that a device can work inside. It must:

1. fit a real device that you choose and measure;
2. have a hole or a notch for everything that must stay in reach, each in the right place;
3. be proved in paper before card, and with a test piece before the real cut;
4. carry something of yours on its lid;
5. be finished: the case, your test pieces, and a page of your numbers.

**What is fixed:** flat walls, a floor and a lid, drawn by the box library. **What is yours:** the device, the room round it, each hole, the joints, the card, how the lid opens, and what is on it. The only example is a stand-in, a "radio" with made-up plugs. It only shows where lines go.

**Read this first.**

- The box library is new, and its page is marked "under testing". FunGround had one box cut by a laser. It was too tight, and none of the sides went in. Nobody had cut a test piece first.
- Nobody has made this case from these pages. Nothing was printed or cut while they were written.
- So you test before you cut: on paper this week, with a test piece next week. A machine is a last, extra step with an adult, and no page here promises that machine-cut parts will fit.

**You need:** a computer with a browser; a printer with A4 paper (about fifteen prints in three weeks; with no printer, a school, a library or a print shop can print your files at "actual size"); a ruler marked in millimetres; a pencil, scissors and sticky tape; your device and its cables. From week 2: card, glue, and for a craft knife **an adult**. Do [Maker · 3 days](../maker-3-days.md) first. For learners of 12 and over; younger with an adult. Read [Making things](https://funground-hq.github.io/safety/#making-things) with an adult before you start.

**Keeping your work:** as in Maker. End every sitting with **File**, **Download .py**.

**Time:** nine sittings, three a week, of 60 to 85 minutes. Nobody has timed them. Play runs your sketch again a moment after you stop typing, so say your guess before you type.

Every sitting goes round the same loop: **look, predict, make, compare, choose, extend.**

---

## Sitting 1 · Choose, measure and map · 65 minutes

### Step 1 · Choose your device · 10 minutes

**You will make:** a choice.

**Guess first:** find a phone in its cover, or anything else at home that works inside a case. How many openings does the case have? Count them, then say what each is for.

**Choose:** your device. Some ideas: a small radio or speaker, a calculator, a torch, a clock or a timer, a music player, a card reader, a board such as an Arduino Uno. It must have at least one thing you need to reach while it is in the case: a plug, a switch, a button, a light, a speaker.

- It must run on batteries or from a USB cable, and stay cool: nothing with a mains lead, nothing that gets warm. Card holds heat in. The Safety page's rule for batteries: if a battery or a part gets hot, unplug it and let it cool.
- If it is not yours, ask its owner first.
- A device up to about 160 mm long, 80 deep and 30 tall fits on printer paper. Play tells you in step 5 if yours does not.

**What you just did:** you chose what the case is for. Write one line: "My case is for ... and you can still ..."

### Step 2 · Measure it · 10 minutes

**You will make:** three sizes.

**Guess first:** set the device down as it will sit in the case, with its front towards you. Guess, in millimetres, how long it is from left to right, how deep from front to back, and how tall. Write the guesses down.

**Make it:** measure each size at its biggest place. Knobs and sockets that stick out count. For a rounded device, stand a book against each side and measure between the books. Round up to a whole millimetre.

**Look:** which guess was furthest out?

**What you just did:** you measured the smallest block your device fits inside: `LONG`, `DEEP` and `TALL`.

### Step 3 · A measuring mat at true size · 20 minutes

**You will make:** a printed mat that your device sits on, with a ruler along each side.

**Open it:** [the mat, in Play](https://funground-hq.github.io/play/#code=lVRRb9MwEH7PrzilDyQiLeloQVTiYWzdqJg2NCZeEKrc5JJYc-zKcVvKr-dsJ-k6VQysqolP3_m-7_NdeL1W2kCxkaVWG5kDa6AIgsv598XFHD5CqFnOVQi0BrCrmIG92mjIWIPACap0cHN3e03I91M4rIGH5bjlGUKhVQ0CCwNGgeZlZRLgEuqa6sy_Uu50cpTr8PQnXcKKZY8dPhjAkBYdxrYIpkIQXGIDKxRqZ7lTaA9Mo4MFxajhvzEKzydhTBt7kpcZhbuKG3RRg7_M0uGKUV1Hb-M-yAQvZRRmKA3qMIHuzQE0k41gps0ap9M4Af86SeMYTqwBNILnaDVZ5jXPc4GgCr9jhk4tuBBRuBJEtOcW-ctIIKVfHAiUpakSYDu2J-us-wlYHwO6DGhsAfLqR3h1f3f7YEnfzK8e4Nvicm43n84vvtjn_eL6cxv9OQssu2Ik1dLVj9t9Y7R6xAMdH7WGe81DTwXewFmn3ZF6sv8LIu5MMRU1kuPdWuG7xpcjSUwoWVpN5HiJEbnQnvoaxglM49mxx4ys1I-AW9R7mFLTJJDRlRvMfV_15V41vidR5kGX_lSerzuEl1W-jCSutq96n1tru8jxtf-b8HF6pNwKl5t6hbqVPk7twByEuVZyR_4P63c9a5dvfXON-Bw3PuuBWhk7Fh_Sk0NwYirMRkt38Wu2Rj1zr5Kq-abIVE0D3s7MShmjvKpnc2AfnUGBHXz6QERhjazZaC7LJc3XaJ0XbqqaSu2iOPgD), or copy this sketch into Play. Press **Run**.

```python
import funground as f

DEVICE = "radio"    # what your case is for
LONG = 75           # your device from left to right, in mm
DEEP = 54           # from front to back, in mm

# ---- leave the lines below as they are ----
f.size("A4")
f.background("white")
f.text_size(f.mm(3))
f.text_align("center", "center")
f.translate(f.mm(105), f.mm(140))                    # slide to the middle of the mat
f.fill("black")
f.text(DEVICE, 0, 0)
length, away = LONG, DEEP
for side in ["FRONT", "LEFT SIDE", "BACK", "RIGHT SIDE"]:
    f.no_fill()
    f.stroke("black")
    f.line(f.mm(-length / 2), f.mm(away / 2), f.mm(length / 2), f.mm(away / 2))      # this side of the device
    for along in range(0, length + 1, 5):            # a mark every 5 mm, counted from this side's left end
        f.line(f.mm(along - length / 2), f.mm(away / 2), f.mm(along - length / 2), f.mm(away / 2 + 3))
    f.no_stroke()
    f.fill("black")
    for along in range(0, length + 1, 10):           # a number every 10 mm
        f.text(along, f.mm(along - length / 2), f.mm(away / 2 + 6))
    f.text(side, 0, f.mm(away / 2 + 12))
    f.rotate(90)                                     # turn the paper: the next side comes to the bottom
    length, away = away, length

f.save("measuring_mat.pdf")
f.show()
```

Its moves are from Tinkerer. It draws the front side with its ruler, turns the paper by 90, and draws the next side.

**Guess first:** the FRONT ruler counts from the left. After the turn, where is the 0 of the LEFT SIDE ruler: near the front of the device, or near the back?

**Change it:** put your word, your `LONG` and your `DEEP` in the three lines at the top. Use whole numbers.

**Make it:** press **Download** beside `measuring_mat.pdf`. Print it at **Actual size** or **100 %**, not "Fit to page". Lay your ruler on the FRONT ruler: do 50 mm measure 50 mm? Then set your device on the mat, front to FRONT.

![A rectangle with the word radio in it and a ruler along each side: FRONT, LEFT SIDE, BACK and RIGHT SIDE](images/measuring-mat.png)

**Look:** does the device cover its outline, and no more? If not, measure again and print again.

**What you just did:** you made a measuring tool. Each ruler starts at the left end of its side, as you see that side from outside.

### Step 4 · Map every plug and button · 25 minutes

**You will make:** a table with one row for each thing that needs an opening.

**Guess first:** suppose a socket is 10 mm from the left end when you look at the back of your device. Now look at the device from the front. Is the socket near your left hand or your right?

**Make it:** push each cable into its socket. Draw this table and fill one row for each plug, button, switch, light or speaker on a side. Things on top wait for week 3.

| What | Side | Along | Up | Wide | Tall |
|---|---|---|---|---|---|
| USB plug | back | 10 | 3 | 12 | 7 |

- **Side:** turn the mat, with the device on it, until that side faces you.
- **Along:** from the 0 of that side's ruler to the left edge of the plug. Use the mat to see which end is 0, and your own ruler for the millimetres.
- **Up:** from the table to the bottom of the plug.
- **Wide** and **Tall:** the plug's body, the part you hold, where it would pass through a wall. It is bigger than the socket.

**Look and choose:** was your guess right? Seen from the front, a socket at the back swaps sides. That is why each side has a ruler of its own. Now choose: is there a plug or a light you are happy to cover? Cross out its row, and say why.

**What you just did:** you measured every place from two fixed starts: the left end of a side, and the table. Makers call a fixed start a **datum**.

**An Arduino Uno, or no device yet?** These sizes are from the board's published drawing and from FunGround's circuits library. Set the board down with its sockets to your left.

| What | Size in mm | How sure |
|---|---|---|
| The board | 68.6 long, 53.3 deep | The maker's drawing |
| With its USB socket, which sticks out 6.3 | `LONG` 75, `DEEP` 54, `TALL` 15 | Typical; measure yours |
| USB socket, on the left side | along 9.6, wide 12.0, tall 10.9 | Typical; the plug's body is bigger |
| Power socket, on the left side | along 41.0, wide 9.0, tall 11.0 | Typical |

Both sockets sit on top of the board. It is about 1.6 mm thick, and the solder points under it lift it about 1.5 mm, so "up" is about 3. With no board, design and build the paper case from these numbers, and wait for the real board before you cut card.

---

## Sitting 2 · The case on the screen · 65 minutes

### Step 5 · Walls round your device · 10 minutes

**You will make:** the six faces of your case, drawn round your three sizes.

**Open it:** [the case, in Play](https://funground-hq.github.io/play/#code=jVRNb9swDL37VxDOxVmNLOsSdAjgQ9pmw4BsGbqi10Cx6ViILQWSHLf79SMl56MtBkwHQ6L4qMdH0rLZa-OgbNXW6FYVICyUUWl0c2GTwWmjn6PofvH0_W4BGcRGFFLHQGsAXSUcuAohFxZBUgxtZmSgXadNAVuNFrTyLrUsouXq5zeKcTOF8xrAi24NFHiQOYKnUGNJYTUYua1cClJB0xCDxS_CTievsIGy0coDNiLfRY_z5ZIcP03fOzIPJzY1srN0Fip6Aa2DvZbKRQ-r1Q9CXsMrJDZ79wJGEz7owlEC3SO3u_nD_XtgpTvWIt-FDHNBikh7xPyeP7GeX0VN0p0weSXU1tN7NC2SwKgYDZ1QQelS1qQp3e8NU46iAkuw6Np9MpxFHKQcWfkHky-TcQqfx-OhN1IRg9mX4IqofgBONwWv66XB63fVH6SyssCMyZwDNcKhkaJOYs5po-kTpyFVhdZmLEcKOzRldvl8heiSeD6Jz7Zaa4tJfEvwWCv6HkNnMfXLv4N6rfqumoGPknKjCfCvgC59eXWnekmUXpMXadQrVhjRHQWjGMklTd31R1kCVyl4ne7FgRg3L2vu-T4VpBqevXxlEvY1yBOUDI-v-pdm8P9rALc8Vn2mKRWa-sG3stjoA4bkBM1N5rnxltUcni5GSNPMjC9MDp_dWtRyq6iAqEhwlr_fvfXzTXPzxpqE30EaLJ0sXAUf4bo_V8hzywbOuxyZViXD6C8), or copy this sketch. Press **Run**. Then **File**, **Keep as my sketch**, and **Rename** it "my case".

```python
import funground as f
from funground import box

DEVICE = "radio"    # what the case is for: this word goes on the lid
LONG = 75           # your device from left to right, in mm
DEEP = 54           # from front to back
TALL = 15           # from the table to its highest point
ROOM = 2            # empty room round the device, in mm
CARD = 2            # how thick your card is, in mm
SAVE = False        # change to True when you want the files to print


def setup():
    f.size(840, 300)
    box.size(LONG + 2 * ROOM, DEEP + 2 * ROOM, TALL + ROOM, inside=True)
    box.material("cardboard", thickness=CARD, kerf=0)
    box.sheet("A4")
    box.loose("B", "on", material="lid", thickness=CARD, kerf=0)   # the lid: loose, on a sheet of its own
    f.no_loop()


def draw():
    lid()
    box.show()
    if SAVE:
        box.save("my_case")
    else:
        print(box.report())


def lid():                                           # B is the lid, seen from above
    face = box.face("B")
    face.engrave()
    face.text_align("center", "center")
    face.text_size(7)
    face.text(DEVICE, face.width / 2, face.height / 2)


f.run()
```

It is the Maker sketch with two changes. The room inside is worked out from your device: `LONG + 2 * ROOM` is the device and the empty room on both sides (`*` means "times"). And the lid has its own sheet, the grey one, so that in week 3 it can be another material.

**Guess first:** the stand-in is 75 long, with 2 of room and card 2 thick. How long is the outside of its case?

**Change it:** put in your word and your three sizes. Run.

**Look:** the first line of the parts list gives the outside size. If Play says the faces "do not fit on a 297 x 210 mm sheet", make `ROOM` 1, or choose a smaller device.

**What you just did:** you let the sketch work the case out from the device. Change the device, and the case follows.

### Step 6 · One hole, placed from the device · 15 minutes

**You will make:** the first opening, for the first row of your table.

**Change it:** add this function above `f.run()`. Then add the line `openings()` above `lid()` inside `draw()`, with four spaces before it. `"F"` is the back wall. Use your own row's side: A is the front, C the left side, D the right.

```py
def openings():
    face = box.face("F")                             # F is the back wall
    face.cut()
    face.rect(CARD + ROOM + 10, face.height - CARD - 3 - 7, 12, 7)
```

The rectangle is the stand-in's USB plug: along 10, up 3, wide 12, tall 7. Put your own four numbers in their places ("tall" goes in twice). Read its two sums:

- **Across:** `CARD + ROOM + 10`. From the wall's left edge you cross the card of the next wall, then the empty room, then your "along".
- **Down:** `face.height - CARD - 3 - 7`. A face counts down from its top. So start at the bottom, `face.height`, and come up: past the floor's card, up your "up", up the plug's "tall".

**Guess first:** take `CARD + ROOM +` out, so that only your "along" is left. Which way does the hole move, and how far?

**Look:** try it, then put the sum back. With the sum, the hole is placed from the device. Without it, the hole is placed from the card's edge, and misses.

**What you just did:** you turned a measurement from your datum into a place on a wall.

### Step 7 · Say it once: a recipe with blanks · 15 minutes

**You will make:** your own command, `port`, that cuts an opening from one row of the table.

**Guess first:** a second plug needs the same two sums with four other numbers. What would you have to type again?

**Change it:** put these two functions in place of your `openings()`:

```py
def port(letter, along, up, wide, tall):
    face = box.face(letter)                          # the wall this plug goes through
    face.cut()
    face.rect(CARD + ROOM + along, face.height - CARD - up - tall, wide, tall)


def openings():
    port("F", 10, 3, 12, 7)                          # the USB plug
```

Then change the last line to your first row. Run: the hole should be where it was.

`port` is a recipe. The five names in its brackets are blanks, and each time you use the recipe you fill them in. Here `letter` is `"F"`, `along` is 10, and so on. A recipe is called a **function**, and its blanks are **parameters**. You have used other people's all along: `f.rect` has four blanks. For more practice, do [Lesson 12: Your own function](https://funground-hq.github.io/lessons/code/12_your_own_function/): 15 minutes.

**Look:** add a second line under the first, with the same four spaces: `port("F", 40, 3, 12, 7)`. How many holes now?

**What you just did:** you wrote the sums once. Each opening is now one line that reads like a row of your table.

### Step 8 · Every row of your table · 15 minutes

**You will make:** an opening for each row.

**Change it:** write one `port` line for each row.

**Guess first:** what happens if "tall" is 99, far taller than the wall?

**Look and choose:** try it. A hole that goes past the top edge becomes a **notch**, open at the top. For each plug, choose:

| | A hole | A notch |
|---|---|---|
| Good | The wall stays strong and looks neat | The device lifts out with its cable still in; scissors can cut it |
| Bad | The plug must come out before the device does | The wall is weaker, and the lid leaves a gap there |

**Guess again:** what does the library say if a sum goes past the end of the wall? Give one port an "along" bigger than your `LONG`. Read the last line of the message: it names the face. Put your number back.

![Five faces of a case on a brown sheet: the back wall has a hole and a notch, the left side a round hole. On a grey sheet, the lid with the word radio](images/stand-in-week-1.png)

*The stand-in. Yours has your own holes.*

**What you just did:** you drew every opening from your table, and chose a hole or a notch for each.

### Step 9 · A round hole: write the recipe yourself · 10 minutes

**You will make:** a second recipe, for round things: a button, a light, a headphone plug.

**Guess first:** a rectangle sits by its top-left corner. What does a circle sit by? (Tinkerer, step 3.)

**Change it:** write `round_port`. It starts like this, and needs one more line:

```py
def round_port(letter, along, up, across):
    face = box.face(letter)
    face.cut()
```

The last line is `face.circle(` and three values: across to the circle's middle, down to its middle, and its width. Work them out from the sums in `port`. A check: for a button 6 wide, 20 along and 5 up, the middle is 23 past `CARD + ROOM`, and `CARD + 8` above the wall's bottom edge. Stuck? The stand-in at the top of week 2 has one answer.

**Look and choose:** with no round things, write the recipe anyway, try it once, and take the try-out line away.

**What you just did:** you wrote a function of your own. The case now has every opening, on the screen.

---

## Sitting 3 · Prove it in paper · 65 minutes

### Step 10 · Print it at true size and measure · 10 minutes

**You will make:** your case on two sheets of paper.

**Guess first:** your back wall should be `LONG + 2 * ROOM + 2 * CARD` wide. What is that in millimetres?

**Make it:** change `SAVE = False` to `SAVE = True`. Run. Download `my_case_cardboard.pdf` and `my_case_lid.pdf`. Print both at **Actual size**. Measure the back wall: is it what you worked out?

**What you just did:** you checked the printer before trusting the paper.

### Step 11 · Hold the real plugs to the paper · 10 minutes

**You will make:** a first test of every opening.

**Guess first:** which opening are you least sure of?

**Make it:** lay each plug on its hole on the paper. The plug's body must fit inside the red line. Mark each one in pencil: a tick, or "wider", "taller".

**What you just did:** you did what the site's box page asks, under [Print it on paper first](https://funground-hq.github.io/guide/projects/12_print_a_box/#print-it-on-paper-first), point 3. Paper is cheap.

### Step 12 · Build the paper case round your device · 25 minutes

**You will make:** the case in paper, with the device inside and its cables plugged in.

**Guess first:** a wall is drawn as you see it from outside. If you turn a wall over, so that its print faces inwards, where does its hole go?

**Make it:**

1. Cut out the six faces with scissors, straight across the tips of the fingers. For a hole, fold the paper across the hole and snip out the half shape.
2. Tape the four walls round the floor, **print side out**. Play's message and the assembly picture say "letters inside", as on your Maker box. Not for this case: a wall turned over puts its hole at the wrong end.
3. The holes are drawn for a floor of card. So lay a pad as thick as `CARD` on the paper floor (four layers of cereal-box card make about 2 mm), and put the device on it, in the middle. Push each plug through its opening. Rest the lid on top.

**Look:** for each opening, does the plug go in without bending the paper? If it is off, which way, and by how many millimetres? Write that beside its row. Is there room to get the device in and out?

**What you just did:** you tested where each hole is, which a flat print cannot show.

### Step 13 · Mend it, print again, and show it · 20 minutes

**You will make:** the week's finished piece.

**Guess first:** how many prints will it take to get every hole right?

**Change it:** mend the numbers in your `port` lines and your table, one at a time. A hole too far left needs a bigger "along". A hole too low needs a bigger "up". Too tight to get the device in: a bigger `ROOM`.

**Make it:** print again, and swap in the walls that changed. Two or three rounds are normal.

**Look and choose:** when every plug goes in, show someone. Plug the device in and use it inside its paper case. Tell them how you knew where the holes go, and which hole you got wrong first.

Set `SAVE` back to `False`. Then **File**, **Download .py**.

## You made

A paper case at true size that your device works inside, and a table of every opening.

## You can now

- measure a place from a datum, and turn it into a place on a wall;
- write a function with parameters;
- prove a design in paper before it costs anything.

## Next

[Week 2](week-2.md): a test piece, and then the case in card.

**The times:** 65, 65 and 65 minutes: 195 in all. All are estimates.
