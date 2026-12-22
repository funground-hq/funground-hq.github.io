---
robots: noindex
search:
  exclude: true
title: "Make it in 2D · 3 weeks · a case for a real device, with a hole for every plug"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../../index.md).

# Make it in 2D · 3 weeks · a case for a real device, with a hole for every plug

## Week 3 · The lid, your marks, and a version for a machine

**This week you will make:** the lid, with a window and your own marks; a second copy of your design, ready for a laser cutter; and a page that says how the case was made. You finish with a case you can show and explain.

**You need:** your card case, test piece and sketches from [week 2](week-2.md); a printer; card or another sheet for the lid; and for a craft knife **an adult**, by the rules in week 2, step 16.

**Lost your sketch?** Open [the stand-in as it was at the end of week 2](https://funground-hq.github.io/play/#code=jVXfU5tAEH7nr9jBF1LRqo21ZiYP8VenM7Z21PrqXGCBG-Eucxyi_eu7ewcJMY0tD8Atu9_tft_eIquFNhayRuVGNyoFUUMWZEZXA5v0TnP9EgQXlw_fzi9hCqERqdQh0LUDbSEs2AIhETWCJAxtJmSgt1abFHKNNWjlXEqZBtc3P74SxskxrK4deNWNgRSfZYLgUigxI1gNRuaFjUEqqCrK4PInxR6P12J9ykYrFzAXyVNwP7u-JsfD401HzsOKeYnsLG0NBe2AtYWFlsoGtzc33ynyCNYisVrYVzCa4j0vjOLT7XM7n91ebAYWumUukidfYSKIEVn3MV9nXM7B_nqag21QJAUsyiafuB1VU83ReCjrcpZIhOXiGdkY3M0eWJ8rUZIUS7ykECp35d6bBkkwVOwNrVBeuUyWpBF9XximIAhSzKBG2yyi0SRgkGy_lr8x-jI-iOHTwcHIGakpvNlJukulfwCmLwan09Dg9NjtFlLVMsUpJ7MCqoRFI0UZhczRXNMtjD11Cut6yvTG8IQmmw63LxBtFM7G4cpWal1jFJ5ReKgV3XvoaUj9tx3UcdV16QQcSsyNK8DtAjpz7aJb1VGi9CN5EUcdY6kRbU-YXqCSKq8jnxdBRsOsddstZQYsmg9afic9o7B6feQj1VWGJOnKywkVsa9BPqDRqE_C7TSB_7924IxPbVd4TLpTe7iTIub6GX2tgrps6nLjVyZ3tPywjzQsOOOByeKLfRSlzBXpiYr4ZzW6t7d-rodO3lgjP21ib2llagv4CEfdukAeC2zo63YslGhpgxhEqVUeQ7OIgSJJRivKsm_lN7X4mNF7BDE3LSH4qcbH0U81W9ApzYtV4kljhywYTGzk5oJvfXq4zGAP6OSvl7IHznGPkqYb59t7cQXdYXJr92257ut38-JxGwsiMbqu32dgaxmJNEmJfy1kt0PelGa9nqFX975RwerI-DRdLeEVNc4hTx16UPDJP4X6dXfmJHqDMV5hnJ6O3sMgemnGWhqaS-EnNASUtomXekB1eE7QRwR9HMPn0XZQAfPGWhom_Y-Q_248Ban2bN80KhoFfwA) and put your own numbers and `port` lines in.

**About machines.** You do not need a laser cutter to finish. FunGround's one laser-cut box did not fit, and nothing here has been cut by a machine. So sitting 8 gets your files ready, says what to test first, and promises no fit.

---

## Sitting 7 · The lid · 75 minutes

### Step 25 · Read your first case · 10 minutes

**You will make:** a list.

**Guess first:** which will bother you first: getting the device out, reaching something on top, or how it looks?

**Look:** use the device in its case for a few minutes, as on a normal day.

**Choose:** write three things to change, and put them in order. Then decide what the lid must let you do: see a screen or a light, press a button, hear a speaker, or only keep dust out.

**What you just did:** you tested the case by using it. Makers call the first working one **version 1**.

### Step 26 · A window, placed from the device · 15 minutes

**You will make:** an opening in the lid, over the thing you need to see or press. You write its recipe.

**Look:** the lid is face B, seen from above with the front at the bottom. So measure on the device from above: "along" from its left edge, "back" from its back edge, then how wide and how deep the window is.

**Guess first:** the top edge of the lid lies over the back wall. Which sum takes you down the lid to your "back": the one that starts `face.height -`, or one that starts `CARD + ROOM +`?

**Change it:** write `window`. It starts like this, and needs one more line, a `face.rect(` with four values:

```py
def window(along, back, wide, deep):
    face = box.face("B")
    face.cut()
```

Then use it: add a line such as `window(10, 8, 30, 20)` as the first line inside `lid()`, with four spaces before it. A check: that window's left edge is `CARD + ROOM + 10` from the lid's left edge, and its top edge is `CARD + ROOM + 8` from the lid's top.

**Look and choose:** the library does not check a loose lid, so look for yourself. Is the window inside the lid? Does it sit on your word? To move the word, change the two sums at the end of the `face.text` line in `lid()`. Many small holes over a speaker, or one window: choose, and say why.

**What you just did:** you worked out a new sum for a face seen from another side, and wrote the function yourself.

### Step 27 · A tab to lift the lid · 10 minutes

**You will make:** a part that sticks out past the lid's front edge, for a finger.

**Guess first:** so far a red shape has been cut **out** of a face. What could the opposite be?

**Change it:** in `lid()`, add these two lines above `face.engrave()`:

```py
    face.add()
    face.rect(face.width / 2 - 10, face.height - 8, 20, 16, 4)     # a tab to lift the lid by
```

**Look:** after `face.add()`, a shape joins the face's outline. This one starts 8 mm inside the lid and reaches 8 mm past its front edge. The fifth number rounds its corners. Change its width and how far it sticks out, to suit your finger. The site's [pencil box](https://funground-hq.github.io/guide/projects/12_print_a_box/#a-box-with-a-cord-hinge) has a tab like it.

**Look and choose:** a tab, a notch in the front wall as on your Maker box, or neither? A lid with a hinge still needs a way to lift it.

**What you just did:** you met the third mode. `cut` takes away, `engrave` marks, and `add` joins on.

### Step 28 · Words and a pattern · 15 minutes

**You will make:** a word beside each opening, and a mark on the lid that is yours.

**Guess first:** the library writes a letter on every face that has no marks of your own. What will happen to the letter on the back wall when you write a word there?

**Change it:** add this recipe above `openings()`, and a line for each opening inside `openings()`, such as `label("F", 10, 12, "USB")`. The word starts at "along", and its bottom is "up" above the floor: choose an "up" a little above the opening. On the walls you have built, write the words by hand; a wall you mend in step 34 gets them printed.

```py
def label(letter, along, up, words):
    face = box.face(letter)
    face.engrave()
    face.text_size(3)                                # letters 3 mm tall
    face.text(words, CARD + ROOM + along, face.height - CARD - up)
```

Then give the lid a pattern. Use the turning pattern from [Maker, day 2, step 5](../maker-3-days.md), or draw a new one. Slide it, with `face.translate`, to a place clear of the window. Put it last in `lid()`: a slide moves everything after it.

**Look and choose:** make two versions of the lid. Does each mark stay on its face, and clear of every opening? Keep one, and say why.

**What you just did:** you made the case explain itself. A wall with your own words on it gets no letter from the library, so the words now say which wall is which.

### Step 29 · Choose the lid's sheet, check it, and cut it · 25 minutes

**You will make:** the lid.

**Look and choose:** the lid has a sheet of its own, so it can be another material.

- the same card as the walls;
- thinner, coloured card, cut with scissors;
- a stiff, clear sheet saved from packaging, cut by hand (with scissors, if it is thin): never send packaging to a laser. A clear lid needs no window. Nobody here has cut one, so try a corner first.

**Guess first:** lay your ruler on the case. How far should the lid's left edge be from the left edge of your window?

**Make it:**

1. Set `SAVE = True`. Run. Print `my_case_lid.pdf` at **Actual size**.
2. Cut the paper lid out with scissors, and lay it on the case with the device inside. Is the window over the right thing? Does the tab stick out far enough for a finger? Mend and print again.
3. Glue the print to your sheet, or tape it on if you want to take it off afterwards. Cut it, with your adult if it needs a knife. For small round holes, try a paper punch.
4. Fit the lid. For a tape hinge, run a strip of tape along its back edge. For a cord hinge, the parts list says how much cord to use; the lacing is on the site's box page, under [Put it together](https://funground-hq.github.io/guide/projects/12_print_a_box/#put-it-together), point 5.

Set `SAVE` back to `False`.

**What you just did:** you finished the case in card.

---

## Sitting 8 · A version for a machine · 70 minutes

### Step 30 · What a machine changes · 15 minutes

**You will make:** a kerf test on paper, and a reason why paper is not enough.

**Read:** [Send it to a laser cutter](https://funground-hq.github.io/guide/projects/12_print_a_box/#send-it-to-a-laser-cutter), from "Why don't the edges match?" to the end of that part. A laser burns away a thin line, the **kerf**. Your knife took nothing away, so your kerf was 0.

**Open it:** [the kerf test, in Play](https://funground-hq.github.io/play/?example=box-kerf_test). It is the site's own test piece: seven tabs and seven notches, each pair drawn for one kerf from 0 to 0.3 mm.

**Guess first:** the tab marked 0.3 is drawn wider than the tab marked 0. By how much? Could your ruler show it?

**Change it:** find `KERFS`, the list of seven numbers. Change the last one, 0.3, to 1, and see which tab grows. Put it back. Then download `kerf_test.pdf`, print it at **Actual size**, and measure the two end tabs.

**Look:** your test piece tried four gaps for a plug. This one tries seven kerfs for a finger. On paper the tabs look the same: they differ by less than a third of a millimetre. So this test has to be **cut**, by the machine that will cut the case. The right tab goes into its notch by hand, and holds.

**What you just did:** you read someone else's test piece, and found what a paper print cannot test.

### Step 31 · A machine copy of your case · 20 minutes

**You will make:** a second sketch, for a 3 mm sheet and a laser.

**Change it:** open "my case". Choose **File**, **Duplicate**, and **Rename** the copy "my case, machine". In the copy:

1. Change `CARD` to 3. The name now stands for the sheet's thickness. Under it, add:

```py
KERF = 0.2          # a first guess: the kerf test gives the real number
```

2. Change the material line to:

```py
    box.material("plywood", thickness=CARD, kerf=KERF)
```

3. Take out the `box.join` line, if you have one. A machine cuts fingers as easily as straight lines.
4. In the `box.loose` line, change `kerf=0` to `kerf=KERF`. For a clear lid, change `"lid"` to `"acrylic"` there as well.
5. Change `"my_case"` to `"my_case_machine"`.

**Guess first:** the sheet is thicker than your card. Is the case bigger outside? Are the openings still over the plugs?

**Look:** read the first line of the parts list. The openings follow, because every sum starts with `CARD`. If the faces no longer fit, take out the `box.sheet("A4")` line: the sheet is then A3, twice the size. Ask the person who cuts which sheet they use.

**What you just did:** you made a second version from the same measurements. That is what the named numbers and the recipes were for.

### Step 32 · Predict, then measure · 15 minutes

**You will make:** a paper check of the machine copy.

**Guess first:** work out two sizes on paper. The back wall's length: `LONG + 2 * ROOM + 2 * CARD`. Your first opening's width: `wide + 2 * GAP`.

**Make it:** set `SAVE = True`, run, and download the PDF of the walls, `my_case_machine_plywood.pdf`. If you kept the A4 line, print it at **Actual size**. An A3 sheet does not fit a home printer at true size: ask a print shop to print it, or check the sizes in the parts list. Measure the back wall and the opening.

**Look and choose:** they should be your two sums, as near as a ruler can show. The library has drawn each outline half a kerf bigger and each hole half a kerf smaller, a tenth of a millimetre, for the laser to burn away. If a number is not what you worked out, find out why before you go on.

**What you just did:** you predicted a measurement from your own sums, and checked it.

### Step 33 · Three files in order, and a note for the person who cuts · 20 minutes

**You will make:** the pack you would hand over, with a card that says how to cut it.

**Guess first:** FunGround's one laser-cut box was too tight, and none of the sides went in. What small piece, cut first, would have shown that at the lowest cost?

**Make it:** the files, in the order they are cut:

1. **The kerf test** (step 30), in the same sheet. It gives the real `KERF`.
2. **Your test piece.** Duplicate "my test piece". Change its `CARD` to the sheet's thickness, and in its material line write `"plywood"` and, after `kerf=`, the number the kerf test gave. One corner and four holes show whether the joint and the plug fit.
3. **The case,** only when both tests fit.

Then write the note. Every point is from the site's box page or its Safety page:

- the material and its thickness, as you measured it. Only plywood, MDF, card or acrylic. Never PVC or vinyl: burning them gives off a poisonous gas;
- red is cut, blue is engraved. In the DXF file these are the layers RED and BLUE;
- cut on the lines, with no offset of their own: the sketch has already allowed for the kerf;
- the sheet size;
- the lines are 1 point thin, and the shop can set the red lines to "hairline";
- cut the kerf test first, and send it back to you before anything else.

**What you just did:** you planned the tests before the cut. A beginner does not run the machine, and this pack tells an expert what to cut first.

---

## Sitting 9 · Finish it, show it, explain it · 60 minutes

### Step 34 · Mend what version 1 taught you · 25 minutes

**You will make:** the first two things on your list from step 25, mended.

**Guess first:** your case is made of flat parts. To mend one wall, how many parts must you cut again?

**Make it:** change the numbers in "my case". Print only what changed, check it on paper against the device, and cut that part again, with your adult if it needs a knife. A glued wall can stay: glue the new one over it, or cut it away.

**Look and choose:** the red lines and blue letters on the outside. Cover them with paper you like, draw over them, or leave them to show how the case was made. Choose, and say why.

**What you just did:** you replaced one part, not the whole. Flat parts make that possible.

### Step 35 · Your maker's page · 20 minutes

**You will make:** one page that would let someone else make your case again.

**Guess first:** which of your numbers would a stranger get wrong without your help?

**Make it:** on one sheet of paper, write or stick:

- the device, and its `LONG`, `DEEP` and `TALL`;
- your table of openings, as it ended;
- your card, its measured thickness, and your `GAP`, with what the test piece showed;
- three changes you made, and what showed you each one: the mat, the paper case, the test piece, or version 1;
- the printed assembly picture, `my_case_assembly.pdf`.

**What you just did:** you wrote down the numbers and the reasons, so that someone else can check your work.

### Step 36 · Show it and explain it · 15 minutes

**You will make:** the finished piece, shown.

**Guess first:** which part will be the hardest to explain?

**Make it:** set out the case with the device working inside, the paper case, the test piece and your page. Show someone, and tell them:

- how a measurement on the device became a hole in a wall;
- what a datum is, and what yours were;
- what your test piece told you that paper could not;
- why a machine needs a kerf test, and what you would cut first;
- one thing you would change in version 3.

To share a sketch, use **Share** in Play. The link holds your code, so keep full names and other personal details out of it.

### Extra · With an adult: have it cut by a machine

Not timed, and not needed. Read [Making things](https://funground-hq.github.io/safety/#making-things) again: a beginner does not run a laser cutter. With an adult, take your pack to a laser-cutting service, a makerspace or a school workshop. Have the kerf test cut first, then the test piece, then the case. Put the faces together with their marks **out**. This part is under testing: it may take more than one try, and each try costs money. If something does not fit, measure it, change the numbers, and print on paper again.

## You made

A case for a real device, with every opening where your measurements put it; a lid with a window and your own marks; a test piece; a version ready for a machine; and a page of your numbers.

## You can now

- measure from a datum, and write the sums that place a part;
- write functions with parameters, and change every part by changing one line;
- design, cut and read a test piece before the real cut;
- say what a kerf is, and why a machine needs a test that paper cannot give;
- explain a design by its numbers and its reasons.

## Next

- [Talk to a board](https://funground-hq.github.io/learn/board/): the other half of Make it physical. You can now give a board a home.
- [Creative coding](https://funground-hq.github.io/learn/creative/): patterns and letters for the next lid.
- A case for another device, from the same sketch and a new table.

**The times:** 75, 70 and 60 minutes: 205 in all. With weeks 1 and 2, 620 minutes, a little over 10 hours. All are estimates.
