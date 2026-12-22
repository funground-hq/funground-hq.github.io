---
robots: noindex
search:
  exclude: true
title: "Machine learning and AI · 3 weeks · a game that reads your signs"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../../index.md).

# Machine learning and AI · 3 weeks · a game that reads your signs

## Week 3 · Make it a game that someone else plays

**Last week you made:** a reader tested by two hands, mended with new examples, with a card of its scores.

**This week you will make:** a game built on your reader. It asks for a sign, reads what the player draws, and answers. While people play, it keeps count of how often the reader was right. You finish with the game, a link to it, and an honest label.

**You need:** your sketch from week 2, paper, and in sitting 9 two or three people you know to play.

**The Python you will write:** about 25 lines, a few at a time. Each new word is explained where it first appears. If a step feels fast, the lessons named in it take 10 to 15 minutes each.

**A fair game.** The reader is sometimes wrong. So your game never tells a player that they drew badly. It says what it read. A guess is not a fact, and a wrong guess is the reader's mistake.

**Time:** three sittings of about 65 minutes. Start each one as before: open Play, untick **Auto-run**, open your sketch, press **Run**.

---

## Sitting 7 · A game that asks and checks · 65 minutes

### Step 27 · Plan the game · 10 minutes

**You will make:** a plan on paper.

The plainest game asks for a sign, checks the drawing and gives a point. Yours should be about something. Some places to start: signs are spells against a creature that comes closer; signs are orders to a robot; each sign lights one diya; a guard lets you pass only if you know the signs.

**Change it:** draw your space, a box 210 wide and 300 high. Draw what the player sees in it. Then write one line for each of these:

- what happens when the reader reads the sign that was asked for;
- what happens when it reads another sign;
- what happens when it is not sure;
- how the game ends.

**Guess first:** which of your signs will cause the most trouble in the game? Look at last week's card.

### Step 28 · A drawing that is finished · 15 minutes

**Guess first:** in a game nobody presses a number key. How could the sketch know that a drawing is finished?

**Change it:** press **P**. The screen turns pale blue and the tools go away: this is play. Draw a sign and lift the pen. A grey bar fills under the pad. When it is full, the drawing is finished and the pad clears. Press **P** again to get the tools back.

At that moment the machine looks for a function called `finished`, and runs it once. It hands it the name it read and the score, as it does for `react`. Write it now. Put these lines under piece 6, above the line that starts `# ===== THE MACHINE`:

<!-- check: piece 7 -->
```py
# 7. Your game.
said = "Draw a sign"


def finished(name, score):
    global said
    said = "I read: " + name
```

And add three lines at the end of `react`. Start them as far in as the `if` lines, and no further: a line that sits under an `if` runs only when its answer is yes.

<!-- check: end-of react -->
```py
    f.fill("black")
    f.text_size(16)
    f.text(said, 505, 325)
```

**Read it:**

- `said` is made at the top, outside every function, so it is not forgotten between frames.
- `global said` lets `finished` change it, as in [lesson 10](https://funground-hq.github.io/lessons/code/10_remember/).
- `"I read: " + name` joins two pieces of text into one.
- `react` runs for every frame and shows `said`. `finished` runs once for each drawing.

Press **Run**, then **P**, and draw.

**Look:** does the line change once for each drawing, and stay until the next?

**What you just did:** you made the sketch remember the last thing that happened.

### Step 29 · Ask for a sign · 15 minutes

**Guess first:** the game will ask for a moon, and you will draw a star. What should it say? Look at your plan.

**Change it:** add one line under `said = "Draw a sign"`, with one of your own names:

<!-- check: piece 7 -->
```py
target = "moon"
```

Change `finished`:

<!-- check: function finished -->
```py
def finished(name, score):
    global said
    if name == target:
        said = "Yes, a " + target + "!"
    else:
        said = "I read: " + name
```

And add one line at the end of `react`:

<!-- check: end-of react -->
```py
    f.text("Draw: " + target, 505, 300)
```

**Read it:** `target` is the sign the game asks for. `else:` means "if not": the line under it runs when the name is not the target. See [lesson 9](https://funground-hq.github.io/lessons/code/09_choose/).

**Look:** press **Run** and **P**. Draw the target, then another sign. Read both answers. Neither says "wrong".

**What you just did:** you gave the game a right answer to compare with. That makes every round a small test of the reader.

### Step 30 · A new sign each time, and points · 15 minutes

**Guess first:** the game will pick the next sign at random. Can it ask for the same sign twice in a row?

**Change it:** add `points = 0` under `target = "moon"`. Then change `finished`: one word more in the `global` line, and two new lines.

<!-- check: piece 7 -->
```py
points = 0
```

<!-- check: function finished -->
```py
def finished(name, score):
    global said, target, points
    if name == target:
        points = points + 1
        said = "Yes, a " + target + "!"
        target = f.random_choice(NAMES)
    else:
        said = "I read: " + name
```

And at the end of `react`:

<!-- check: end-of react -->
```py
    f.text(str(points) + " points", 505, 275)
```

**Read it:** `f.random_choice(NAMES)` picks one of your names by chance. `str(points)` turns the number into text, so that `+` can join it to " points".

A plain game now looks like this. Yours will not stay plain.

![A plain game on a pale blue screen: a star on the pad with a grey bar under it, and a box that says star, 2 points, Draw: star, and Yes, a hill!](images/game.png)

**Look and choose:** play ten drawings. After a wrong reading the game asks for the same sign again. Would you rather it moved on? Then copy the `target = ...` line under `else:` as well. Try both, and keep one.

### Step 31 · Be fair when it is not sure · 10 minutes

**Guess first:** with `SURE = 0.8`, will the game misread fewer drawings? What will it cost?

**Change it:** put a new question first. The old `if` becomes `elif`, which means "or else, if":

<!-- check: function finished -->
```py
def finished(name, score):
    global said, target, points
    if name == "not sure":
        said = "Not sure. Draw it again."
    elif name == target:
        points = points + 1
        said = "Yes, a " + target + "!"
        target = f.random_choice(NAMES)
    else:
        said = "I read: " + name
```

Play ten drawings with `SURE` at 0.5, and ten at 0.8. Count the wrong readings and the "Not sure" answers each time.

**Look and choose:** a wrong reading can annoy a player more than being asked again. Too many "Not sure" answers annoy too. Keep the value that suits your game.

**What you just did:** you decided what the game does with a doubtful guess. That decision belongs to the person who builds the game.

Choose **File**, **Download .py**.

---

## Sitting 8 · Make it yours, and let it count · 65 minutes

### Step 32 · The look and the story · 20 minutes

**You will make:** your space as your plan shows it.

**Change it:** work in `react`. Some things to choose between:

- **What asks for the sign?** The word alone, or a picture of the thing. Do not show the sign itself, unless you want an easy game. Your pictures from step 11 answer to `name`, the reader's guess while the player draws. An `if target == "moon":` in front of a picture shows it when the game asks for a moon.
- **Should the player see the guess while they draw?** The line `f.text(name, 505, 75)` shows it. Delete the line, and the game is harder.
- **What shows progress?** A number can drive a picture, as in Maker step 9: `f.circle(595, 200, 40 + points * 15)` grows with every point.
- **Colours and words.** Change what the game says. Keep each line short: your space is 210 wide.

**Guess first:** before each Run, say what will change on the screen.

**Look and choose:** play with the guess shown, and with it hidden. Which game is better to play? Keep that one.

**Take care:** no fast flashing, as in step 11. A sound for a right answer is possible ([guide chapter 16](https://funground-hq.github.io/guide/16_sound/), not used in this course): start quiet.

### Step 33 · Count the reader while people play · 15 minutes

In your game the sign that was asked for is known. So each finished drawing is a test drawing that the reader has never been given, made by whoever is playing.

**Guess first:** in ten of your own drawings, how many will be read as you meant, and how many will be "not sure"?

**Change it:** add two counts under `points = 0`:

<!-- check: piece 7 -->
```py
rounds = 0
unsure = 0
```

In `finished`, add the two names to the `global` line, and add two lines: one that counts every drawing, and one that counts the doubtful ones.

<!-- check: function finished -->
```py
def finished(name, score):
    global said, target, points, rounds, unsure
    rounds = rounds + 1
    if name == "not sure":
        unsure = unsure + 1
        said = "Not sure. Draw it again."
    elif name == target:
        points = points + 1
        said = "Yes, a " + target + "!"
        target = f.random_choice(NAMES)
    else:
        said = "I read: " + name
    print("Drawings:", rounds, " read right:", points, " not sure:", unsure)
```

**Read it:** `print` writes a line under Output.

**Look:** play ten drawings and read the last line under Output. The drawings that were neither right nor "not sure" were read as another sign. Week 2's tests counted the nearest name even when the score was low. The game says "not sure" then, so the two counts are not the same kind.

**Take care:** if your game gives points in another way, count the right readings in a count of their own.

**What you just did:** you built the test into the game. This count treats a player's slip as the reader's mistake. That is the fair way round.

### Step 34 · An ending · 15 minutes

**Guess first:** after the last round, what should happen when the player draws again?

**Change it:** a game of ten drawings needs two more questions in `finished`. Put the first directly under the `global` line:

<!-- check: after-global finished -->
```py
    if rounds == 10:
        return
```

And put the second at the very end of `finished`, as far in as the `print` line:

<!-- check: end-of finished -->
```py
    if rounds == 10:
        said = "The end: " + str(points) + " of 10"
```

**Read it:** `return` with nothing after it means "leave the function now". After ten drawings, `finished` does nothing more. To play again, press **Run**.

**Look and choose:** is ten the right length for your game? Would your plan's ending be better: first to five points, or a creature that arrives? Change the numbers and the words to suit it.

### Step 35 · Start in play, and say how to play · 15 minutes

**Change it:**

1. In piece 4, change `START = "teach"` to `START = "play"`. Now Run opens the game. **P** still brings back the tools.
2. Add one or two lines of text to `react` that tell a new player what to do: draw the sign, lift the pen, wait for the bar.
3. `REST`, in piece 4, is how long the pen must rest before a drawing counts as finished, in frames: about 60 pass in a second. Try 40, 70 and 120 with a sign that has two strokes.

**Guess first:** with `REST = 40`, what will happen to a sign of two strokes?

**Look and choose:** keep the `REST` that lets you finish every sign without waiting too long.

Then press **Share**, paste the link into a new tab, and press **Run**. Play as a stranger would. The link holds your code, and your examples are in your code. So the reader arrives already taught.

Choose **File**, **Download .py**.

---

## Sitting 9 · Other people play · 65 minutes

### Step 36 · Three players · 20 minutes

**Ask first.** Find two or three people to play. At least one should be someone who has never drawn for your reader. Tell them the game is testing the reader, not them.

**Guess first:** for which player will the reader be right most often? Why?

**Change it:** each person plays one game. Do not help, and do not show how you draw the signs. After each game, copy the last line under Output onto paper, with a letter for the player. Press **Run** for the next player.

**Look:** make a table: the player's letter, whether they taught the reader, the drawings read right, and the "not sure" ones. Write down, too, what confused each player. Was it the game, or the reader?

**What you just did:** you tested the whole piece with the people it is for.

### Step 37 · One last mend · 15 minutes

**Guess first:** which one change would help the next player most?

**Change it:** make one change only.

- If the reader misread one sign often: press **P** for the tools, check that the screen is white, and teach three to five new drawings of it. If a player draws them, ask first, and press **D** until it shows a letter that nobody has used: E or F. Copy the new lines into `EXAMPLES` and press **Run**.
- If players did not know what to do: change your words on the screen.
- If drawings were cut off, or "Not sure" came too often: change `REST` or `SURE`.

Then the players play once more, if they can: at least one who taught the reader and one who did not.

**Look and choose:** compare the counts before and after. Keep the change only if it helped.

### Step 38 · The label · 15 minutes

**You will make:** a label that goes wherever your game goes. Write it as lines that start with `#`, at the very top of your code. Python skips such lines.

<!-- check: top -->
```py
# SIGN GAME: (its name)
# Mine: the signs, the examples, the tests, the counting rule and the game. Given by the course: THE MACHINE
# It reads: (your signs)
# It learnt from: (how many) drawings by A and (how many) by B
# Fresh test, new drawings by the same two people: C (.. of ..), D (.. of ..)
# In play, for people who taught it: (.. of ..) read right, (..) not sure
# In play, for people who did not: (.. of ..) read right, (..) not sure
# It gets wrong: (what, and why)
# It must not be used to judge a drawing, or the person who drew it
```

Take the fresh test from Output as it is now. For the "In play" lines, add up all the games of each group played after your last change: one game of ten is a small test. If a group has none, write "before my last mend" beside its line. Add the letter of anyone new who taught the reader in step 37. Use letters, not names.

**Look:** read the two "In play" lines aloud. If they differ, say why in one sentence.

**What you just did:** you said what your model learnt from, how well it works and for whom. The guide does the same for the models it uses.

### Step 39 · Show it and share it · 15 minutes

**Ask again.** Other people's drawings are in your code. Ask them before you share the link. If someone says no, delete the lines with their letter from `EXAMPLES` and `TESTS`, run your tests again, and change your label.

Press **Share**, and keep the link with your cards. Choose **File**, **Download .py**.

Show the game to someone. Let them play. Then say how it works, in your own words. You can start from this:

> "I drew every sign many times and gave each drawing a name. For a new drawing, it counts the squares that differ from each of my examples, and says the name of the nearest. In ___ drawings it was right ___ times for me. For a new person it was right ___ times in ___, because ___."

---

**You made:** a game that reads four to six signs of your own, taught and tested by more than one hand, with a count from real play and a label that says how far to trust it.

**You can now:** collect examples, write the rule that compares them, test fairly, find the reason for a mistake, mend a model by changing its examples, build a model into something people use, and say honestly how well it works.

**Next:** your reader learnt from a few dozen drawings by two people. [Guess my doodle](https://funground-hq.github.io/gallery/models/19_guess_my_doodle/), from Tinkerer step 4, uses a model that learnt from 52,500 drawings by players all over the world, and it does not compare squares one by one. Play asks before it downloads that model (2 MB). [Many neurons working together](https://funground-hq.github.io/learn/ml/lemon-or-orange/network/) shows what such a model is made of. [A chart the machine draws itself](https://funground-hq.github.io/learn/ml/lemon-or-orange/picture-map/) works with pictures of handwritten digits, 8 squares by 8 like your reader's. The guide's [Teach a model](https://funground-hq.github.io/guide/20_models/#teach-a-model) shows a far bigger picture model that also learns from your examples. It needs a camera and a 10 MB download, and this course has not tried it on drawn signs.
