---
robots: noindex
search:
  exclude: true
title: "Machine learning and AI · 3 weeks · a game that reads your signs"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../../index.md).

# Machine learning and AI · 3 weeks · a game that reads your signs

## Week 2 · Test it fairly, find where it fails, and mend it

**Last week you made:** a reader that knows your signs, with eight examples of each and a rule that you typed.

**This week you will make:** a reader that has been tested on drawings it was never taught, by two hands. You find its mistakes, find out why each one happened, and mend the worst by changing the examples. You finish with a card that shows the scores before and after.

**You need:** your sketch from week 1, and paper. For sittings 4 and 6, one other person for about ten minutes each time.

**The keys you will use this week:** **T** switches between teaching and testing. **D** changes the drawer's letter. **M** shows the mistakes. **E** is still the wall.

**One rule for the whole week:** a test drawing is never taught. The reader must not see the test before it sits it.

**Time:** 55, 60 and 65 minutes. Start every sitting as before: open Play, untick **Auto-run**, open your sketch, press **Run**.

---

## Sitting 4 · A fair test · 55 minutes

### Step 15 · Make your test drawings · 20 minutes

The "Hide-one test" asks the reader about your own examples. You drew them in one or two sittings, with one hand, close together in time. A new drawing may be less like them than they are like each other.

**Guess first:** you will test the reader with five new drawings of each sign. Will the score be higher or lower than the "Hide-one test"? Write both numbers down.

**Change it:**

1. Press **T**. The screen turns yellow and says TEST. Now a number key does not teach. It means "this drawing is a ...", and the reader is marked.
2. Draw one of your signs, as you naturally would. Do not look at the wall first. Press the number of the sign you drew. The line at the bottom says what the reader read, and counts. A test counts the nearest name, even when the score is under `SURE`.
3. Do this five times for each sign, in a mixed order.
4. Under Output, copy the new lines. Paste them between the square brackets of `TESTS`, in piece 3. Press **Run**.

**Look:** Output now has a new line, such as "Test drawings by A: 17 of 20 right". Under it, each kind of mistake has a line, such as "moon read as star: 2". Was your guess right?

**Take care:** after a Run the sketch is teaching again. Look at the colour of the screen before you press a number: white teaches, yellow tests.

**What you just did:** you made a test set: drawings that the model is never given. Its score is the one to trust.

### Step 16 · Another hand · 20 minutes

Your reader has only ever seen your hand.

**Ask first.** Ask someone you know to draw for you. Say that their drawings will be kept in your code under the letter B, with no name, and that you will ask again before you share it. Tell them this too: a wrong reading is the reader's mistake, not theirs.

**Guess first:** will the reader do better or worse with B's drawings than with your test drawings? Why?

**Change it:**

1. Show B your paper from step 1: the signs and their names. Do not show how you draw them on the pad.
2. Press **D** until the top line says "drawer B". Press **T** for TEST.
3. B draws each sign three times. You press the number of the sign they meant.
4. Copy the new lines into `TESTS`, after yours. Press **Run**.

**Look:** compare "Test drawings by A" with "Test drawings by B".

**What you just did:** you measured the reader for two groups, and not only for the group that taught it. What a model learnt from decides what it is good at. Bigger models are tested this way too. In the guide, [Why a model is sometimes wrong](https://funground-hq.github.io/guide/20_models/#why-a-model-is-sometimes-wrong) counts a words model's mistakes for a reader of US English and for a reader of Indian English.

### Step 17 · Read the table of mistakes · 15 minutes

**You will make:** a table on paper. Give it a row for each sign that was drawn, and a column for each name the reader can say.

**Guess first:** which box of the table will hold the biggest number of mistakes?

**Change it:** fill it from the lines under Output. "moon read as star: 2" puts a 2 in the row "moon", under "star". The right answers go in the boxes where the row and the column have the same name: for each sign, the number drawn by A and B together, less its mistakes.

**Look and choose:**

- Which sign is read best, and which worst?
- Is the worst mistake one-way? Compare "moon read as star" with "star read as moon".
- Was your guess in step 1 right about the two signs that get mixed up?
- Choose the three mistakes that matter most. Circle them.

**What you just did:** you turned one score into a map of where the reader fails. Two readers with the same score can fail in quite different places.

Choose **File**, **Download .py**.

---

## Sitting 5 · Find out why · 60 minutes

### Step 18 · Look at each mistake · 15 minutes

**Guess first:** for your worst mistake, what was the reader never shown that would explain it?

**Change it:** press **M**. A test drawing that was read wrongly appears on the pad, and the line at the bottom says whose it is and what it was read as. The bottom grid shows the example it was nearest to, with the red squares. Press **M** again for the next one. If **M** does nothing, your tests hold no mistake yet. On a yellow screen, add test drawings made in the ways on your list from step 13, and press **Run**.

![The pad shows a star as drawer B drew it, with six arms. The grid under it shows the nearest example, a wave, with red squares where the two differ](images/mistake.png)

**Look:** for each mistake, write one reason. These are the common ones:

- **Another way.** The sign was drawn in a way that no example shows: turned, squashed, or built differently.
- **Too alike.** Two of your signs share most of their squares.
- **A slip.** The drawing itself went wrong.
- **A bad example.** The nearest example is odd, or has the wrong name.

**What you just did:** you looked at the mistakes one by one. The score tells you how many. Only the drawings tell you why.

### Step 19 · Hunt for a bad example · 20 minutes

**You will make:** a wrong example on purpose, and then find out what it costs.

**Guess first:** one example in the wrong row, among eight good ones. How many of your test drawings will it spoil?

**Change it:**

1. Press **E** and write down the line at the bottom: the scores now.
2. Press **E** to go back. Draw your first sign, and press **2**. You have taught it under the wrong name.
3. Press **E**. Find it in the second row, and read the new scores.
4. Click it. It turns pale: it is switched off. Read the scores again.

![The wall: four rows of small drawings, one row for each sign. A moon at the end of the row of stars is pale](images/wall.png)

5. Now look along every row for a real odd one out. Click it off and on, and watch the scores.

**Look and choose:** an example that costs you right answers should go. Output names it when you click it, such as "Example 14 is off". The wall shows the same number under the drawing. It is the 14th line of `EXAMPLES`: count down to it, and delete that line. Do not copy the wrong example from Output into your code. Then press **Run**.

**What you just did:** you cleaned your data. A wrong example spoils only the drawings that land nearest to it, and sometimes none. That is why one can hide for a long time. A switched-off example comes back at the next Run; a deleted line does not.

### Step 20 · Take away the fit · 10 minutes

In step 2 the small ring and the big ring gave almost the same squares. The machine first moves each drawing to the middle and makes it as big as the grid. `FIT`, in piece 4, switches that on and off.

**Guess first:** with `FIT = False`, will the test scores go up or down?

**Change it:** change it, press **Run**, and read the two test lines. Draw a small sign in a corner and look at the top grid.

**Look and choose:** with the fit off, where and how big you draw reaches the reader. Is that what you want it to learn? Put back the value with the better scores.

**What you just did:** you changed what the model is given, and tested the change on the same test drawings. Nothing else changed, so the comparison is fair.

### Step 21 · Finer squares, or coarser · 10 minutes

**Guess first:** `GRID` is 8. Which will score best on your tests: 4, 8 or 16?

**Change it:** try each. Press **Run**, and write the test lines in a small table. Draw one sign at each setting and look at the top grid.

**Look and choose:** coarse squares lose the small differences between signs. Fine squares keep them, and keep every wobble of the hand as well. Keep the best value. If two are equal, keep the smaller: it is quicker.

### Step 22 · Write a mending plan · 5 minutes

For each of your three circled mistakes, write one line: its reason, and what you will change. Read your list from step 13 too: does it name the same weak spots?

| Reason | What to change |
|---|---|
| Another way | Teach three to five new drawings made that way |
| Too alike | Change one of the two signs, and teach it again. Or teach more of both |
| A bad example | Delete its line |
| A slip | Nothing. Write it down as a limit |

Choose **File**, **Download .py**.

---

## Sitting 6 · Mend it with examples, and prove it · 65 minutes

### Step 23 · Mend the worst mistake · 20 minutes

**Guess first:** how many of the test drawings, by A and by B, will be right after the mend? Write the number.

**Change it:** follow the first line of your plan, and nothing else. For new examples: check that the screen is white, draw, press the number, copy the lines into `EXAMPLES`, and press **Run**. If you change a sign, delete its old lines from `EXAMPLES` and from `TESTS`, teach it again, and make five new test drawings of it.

**Take care:** make new drawings. Never paste a line from `TESTS` into `EXAMPLES`. That shows the reader the exam paper, and the score stops meaning anything.

**Look and choose:** compare the test lines before and after. Did a different mistake appear? If the score is no better, take the new lines out again and try the next line of your plan.

**What you just did:** you mended a model by changing its examples, and kept the mend only because a test said it helped.

### Step 24 · Teach it another hand · 15 minutes

**Guess first:** B will give the reader three examples of each sign. Will "Test drawings by B" go up? Will "Test drawings by A" go down?

**Change it:** ask B again. Press **D** until the top line says "drawer B". Check that the screen is white. B draws each sign three times, and you press its number. Copy the lines into `EXAMPLES`. Press **Run**.

**Look:** read both test lines. Press **E**: the letter under each example says who drew it. Do B's drawings look different from yours?

**What you just did:** you widened what the reader learnt from, to make it fairer to B. The two test lines say whether that worked. Its code did not change.

### Step 25 · A fresh test, because the old one is used up · 15 minutes

You have looked at your test drawings and mended the reader to suit them. They are no longer drawings it knows nothing about. Their score can now flatter the reader.

**Guess first:** will fresh test drawings score as high as the old ones do now?

**Change it:** press **T** for TEST. Use new letters, so that the fresh drawings get lines of their own: press **D** until it says "drawer C" for you, and draw each sign three times. Then "drawer D" for your tester, three times each. Copy the lines into `TESTS` and press **Run**. On your card, write that C is you and D is B.

**Look:** "Test drawings by C" and "by D" are the honest scores. Write them down, and do not mend anything to suit them.

**What you just did:** you kept one test back until the end. A test you have studied turns into practice.

### Step 26 · The week's card, and showing it · 15 minutes

Write a second card.

| | Start of week 2 | Now |
|---|---|---|
| Examples of each sign | | |
| Hide-one test | | |
| Test drawings by A | | |
| Test drawings by B | | |
| Fresh test: by C (you), by D (B) | not made | |

Under the table, write what you changed, and what it still gets wrong.

Show someone the wall, your table of mistakes and the card. Tell them one mistake, why it happened, and what you did about it.

Choose **File**, **Download .py**.

---

**You made:** a reader that has been tested by two hands on drawings it was never taught, mended with new examples, with a card that says how well it works and for whom.

**You can now:** build a test set and keep it apart, read a table of mistakes, find the reason for a mistake in the drawings, clean a bad example out, and show with a test that a change helped.

**Next:** [week 3](week-3.md). The reader becomes a game, and the game keeps count of the reader while people play.
