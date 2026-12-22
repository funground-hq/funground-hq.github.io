---
robots: noindex
search:
  exclude: true
title: "Machine learning and AI · Tinkerer · 3 hours"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../index.md).

# Machine learning and AI · Tinkerer · 3 hours

**You will make:** two things of your own. Part-way, a rule that lets a drawing game name a new thing. At the end, a small machine in Python that sorts two kinds of thing you choose.

**You need:** a computer with a mouse or a trackpad and a keyboard, and the Chrome browser. Paper and a pencil. No camera, no microphone, no account and nothing to install. Play asks before it downloads a model for the drawing steps (2 MB in step 1, and 1.5 MB more in step 6): press **Download**. The word game downloads its word numbers (0.6 MB).

**Who it is for:** learners of 12 and over. If you are younger, do it with an adult.

**Do first:** [Curious · 30 minutes](curious-30-minutes.md). You need no maths beyond adding and multiplying, and you do not need to know any Python.

**How long:** 18 steps, 171 minutes. With a short break after each part, that is about 3 hours. You can stop after any part and come back.

**How each step works:** every step sends you to a page or a sketch that is already on the site. Read the **Guess first** line here before you open it. Say your guess aloud or write it down. Then do what the step says, and look.

If you took the route with no camera in Curious, you have done step 7 and the first half of step 8.

---

## Part 1 · What a model sees and says · 56 minutes

### Step 1 · Play a round of Doodle cards · 10 minutes

**Open it:** [Step 0: Play the game](https://funground-hq.github.io/learn/ml/doodle-cards/game/), then its button, or [go straight to the game in Play](https://funground-hq.github.io/play/?example=models-20_doodle_cards).

**Guess first:** a card names a thing to draw, such as a ladder. You draw only its first line and stop. What will the machine say?

**Try it:** play one round of five cards. On one card, stop after your first line and read the guess. On another card, draw something that is not one of its 15 things, such as a cat. You will lose that card. It is worth it.

**Look:** did the guess change between your first line and your last? What did it call your cat?

**What you just did:** you met a model that names drawings. It can only say one of the 15 things it learnt.

### Step 2 · See what the model sees · 8 minutes

**Open it:** [Step 1: What the model sees](https://funground-hq.github.io/learn/ml/doodle-cards/what-it-sees/).

**Guess first:** you will draw a ladder small, in a corner. Then you will draw it big, in the middle. Will the machine's two pictures look different?

**Try it:** do "Small, then big" from the page's list. The page shows one grid at a time, so look hard at the first grid before you press Clear. Then do "Draw the same thing in another order".

**Look:** compare the two grids. Move the pointer over a dark square and read its number.

**What you just did:** you saw that a model gets numbers, not a picture: 784 of them here. How big you drew, where, in what colour and in what order never reach it.

### Step 3 · Read the scores · 7 minutes

**Open it:** [Step 2: Fifteen scores, one guess](https://funground-hq.github.io/learn/ml/doodle-cards/scores/).

**Guess first:** the machine never learnt cats. When you pick the cat drawing, will its top score be low, or will it be sure of a wrong answer?

**Try it:** pick "A ladder", "Just a circle", "A cat" and "A scribble", one after another.

**Look and choose:** for each one, write the top name and whether its bar is long or short. Which of the four answers would you trust least? Say why.

**What you just did:** you read a model's scores. It gives one score to each thing it knows, and the biggest is its guess. A big score means "I am sure". It does not mean "I am right". You saw the same in Curious, when your model named an empty box.

### Step 4 · Change how sure it must be · 8 minutes

**Open it:** [Guess my doodle in Play](https://funground-hq.github.io/play/?example=models-19_guess_my_doodle). Its page is [in the gallery](https://funground-hq.github.io/gallery/models/19_guess_my_doodle/).

The sketch starts with a clock already drawn, and names it. This is your first change to code. In Play the code sits beside the picture. It starts with a long note in plain words. Scroll down past the note to the lines in capital letters, and find `SURE = 0.6`. The sketch says "It is a ..." when the best score is 0.6 or more, and "Maybe a ...?" when it is less.

**Guess first:** you will change 0.6 to 0.9. Will the sketch say "Maybe" more often, or less often?

**Change it:** first, with 0.6: click **Clear** on the sketch to wipe the pad, then draw a clock, a plain circle and a cat, one at a time. Clear the pad between them. Note "It is" or "Maybe" for each. Now change the number to 0.9 and press **Run**. Draw the same three things again.

**Look and choose:** which number would you keep? Think of the cat: is it better for the sketch to say "It is a ..." about a cat, or "Maybe"?

**What you just did:** you moved a **cutoff**: the score above which the sketch acts as if it is sure. The model did not choose that number. A person did, and now you have.

### Step 5 · Shapes plus rules · 8 minutes

**Open it:** [Step 4: Shapes plus rules](https://funground-hq.github.io/learn/ml/doodle-cards/shapes-and-rules/#try-the-rules). The step before it, [Words the pen knows](https://funground-hq.github.io/learn/ml/doodle-cards/words-the-pen-knows/), is an extra 5 minutes if you want it.

**Guess first:** a triangle above a square is a house. You drag the triangle below the square. Is it still a house?

**Try it:** add a triangle, then a square. Drag the triangle about. Make a snowman from three circles. Then tick "Add my own rule: an ice cream is a circle above a triangle", and make an ice cream.

**Look:** read "What the rules say" each time. Which rule holds?

**What you just did:** you used a program with two parts. A network names each shape. A network is a kind of model: it learnt the shapes from examples. Rules, written in plain code, say what the shapes make together. The rules learnt nothing. A person wrote them.

### Step 6 · Make: a rule of your own · 15 minutes

**You will make:** a new thing that the game can name.

**Open it:** the page's part [Write your own rule](https://funground-hq.github.io/learn/ml/doodle-cards/shapes-and-rules/#write-your-own-rule), and [Shapes and rules in Play](https://funground-hq.github.io/play/?example=models-22_shapes_and_rules). The sketch's page is [in the gallery](https://funground-hq.github.io/gallery/models/22_shapes_and_rules/).

**Do this first:** from the page, copy the three lines of the `ice_cream` rule, from `def` to `return`. Do not copy the page's `RULES` line. In Play, scroll down past the long note, find the line that starts `RULES =`, and paste the rule above it. Then add `, ice_cream` inside the square brackets of that line, after `lollipop`. Press **Run**. Click **Free** on the sketch for free drawing. Draw a circle above a triangle. Draw each shape in one go, without lifting the pen.

**If it stops with an error:** read the last line of the message. Most often a bracket, a comma or a quote mark is missing, or a line has lost the spaces at its start. Play also runs the code by itself a moment after you stop typing, so an error can show while a line is half written. Finish the line and press **Run**.

**Now yours:** choose a thing made of two different shapes. The shapes are circle, square, triangle, line, rectangle, star, diamond, zigzag and squiggle. The words are `above`, `below`, `beside` and `inside`. Copy your ice cream rule and paste the copy above `RULES`. Give it a new name, with `_` in place of any space, and change the two shapes and the word `above`. Then add your rule's name to the `RULES` line, as you did for the ice cream. A fish could be a diamond beside a triangle:

```py
def fish(parts):
    """A diamond beside a triangle (the tail)."""
    return made_of(parts, "diamond", "triangle") and beside(the(parts, "diamond"), the(parts, "triangle"))
```

**Guess first:** you draw your thing with the two shapes in the wrong places. Will your rule still hold?

**Look and choose:** does your rule answer when you draw your thing? If it does not, read what the network called each part. Then change either your drawing or your rule, and say which you changed and why.

**What you just did:** you gave the machine a new thing to name, and you gave it no new examples. The network is the same as before. Only your rule is new.

---

## Part 2 · A machine that learns to sort · 69 minutes

### Step 7 · You against two machines · 10 minutes

**Open it:** [Step 0: You against two machines](https://funground-hq.github.io/learn/ml/lemon-or-orange/game/), or [the game in Play](https://funground-hq.github.io/play/?example=projects-11_you_against_two_machines).

**Guess first:** both machines start knowing nothing. After the first 10 fruits, who will be ahead: you, the memory machine or the neuron machine?

**Try it:** play the three sets of ten fruits.

**Look:** compare set 1 with set 3 for each player. Watch the neuron machine's line move after every fruit.

**What you just did:** you watched two machines learn from examples, one fruit at a time. One keeps every fruit. The other keeps only three numbers.

### Step 8 · Sort by remembering · 12 minutes

**Open it:** [Step 1: Sort by remembering the examples](https://funground-hq.github.io/learn/ml/lemon-or-orange/nearest-neighbour/).

The page works out a distance with a rule about triangles. If you have not met that rule, read the result and go on. Distance means how far apart two dots are on the chart.

On this page, k is how many of the nearest examples vote.

**Guess first:** one orange will get the wrong label. With k = 1, what will happen to the chart around it? And with k = 3?

**Try it:** on the first chart, tap to place a fruit and try k = 1, 3 and 5. Tick both boxes. Then go to the chart of the harder basket, move k from 1 to 9, and read "correct in the fair test" each time. The fair test hides one fruit at a time and asks the others what it is.

**Look and choose:** which k would you keep for the harder basket? Say why.

**What you just did:** you used **nearest neighbour**: keep the examples, find the ones closest to the new thing, and let them vote. Your camera model in Curious worked this way.

### Step 9 · One score from two numbers · 10 minutes

**Open it:** [Step 2: One score from two numbers](https://funground-hq.github.io/learn/ml/lemon-or-orange/dot-product/).

**Guess first:** you will press "Size only". Will size alone put every lemon below every orange?

**Try it:** press "Size only", then "Colour only". Then move the two sliders until every lemon has a lower score than every orange. Do the "Check yourself" sum.

**Look:** read "All twenty scores on one line". Write down your two importance numbers.

**What you just did:** you multiplied each number by how much it counts, and added the results. That gives one score. The sum is called a dot product.

### Step 10 · Build a neuron by hand · 10 minutes

**Open it:** [Step 3: Build a neuron by hand](https://funground-hq.github.io/learn/ml/lemon-or-orange/perceptron/).

The page gives the importance numbers of step 9 a new name: **weights**. Its three knobs are the two weights and the cutoff.

**Guess first:** the page starts with the weight for colour at 0, and its line stands upright. You will set the weight for size to 0 and the weight for colour to 1. Which way will the line stand then: upright, flat or tilted?

**Try it:** check your guess. Then turn the three knobs until the page says 20 correct out of 20. Write down your three numbers. Then find a second, different set of three that also gets 20.

**Look and choose:** you have two machines that are both right about all twenty fruits. Tap an empty spot between the two groups to place a new fruit. Try it with each set of knobs. Do the two machines agree? Which one would you trust more?

**What you just did:** you added a cutoff to a score, and the score became a decision. That machine is called a neuron. Everything it does is in three numbers, and on the chart it is one straight line.

### Step 11 · One number for how wrong · 5 minutes

**Open it:** [Step 4, the part "One number for how wrong the neuron is"](https://funground-hq.github.io/learn/ml/lemon-or-orange/gradient-descent/#one-number-for-how-wrong-the-neuron-is).

**Guess first:** the neuron looks at a lemon. Once it is 0.9 sure that it is an orange. Once it is 0.1 sure. How many times more does the first mistake cost: 9 times, or more?

**Try it:** move the slider "Score minus cutoff" and read the confidence: how sure the neuron is that the fruit is an orange, from 0 to 1. Then read the two example cards.

**Look:** compare 0.81 with 0.01.

**What you just did:** you met the **total error**: one number that says how wrong the machine is about all its examples. A big miss counts far more than a small one.

### Step 12 · Walk downhill · 8 minutes

**Open it:** [Step 4, the part "One knob first: walk downhill"](https://funground-hq.github.io/learn/ml/lemon-or-orange/gradient-descent/#one-knob-first-walk-downhill).

**Guess first:** with a step size of 7, will the ball reach the bottom sooner, or will it never settle?

**Try it:** try the step sizes 0.2, 2 and 7. Press "Start again" and then "Run" each time.

**Look and choose:** which step size would you use? Say why.

**What you just did:** you let a machine lower its own error. The slope is how steep the ground is where the ball stands. It says which way to turn a knob. The step size says how far.

### Step 13 · All three knobs at once · 7 minutes

**Open it:** [Step 4, the part "Now all three knobs at once"](https://funground-hq.github.io/learn/ml/lemon-or-orange/gradient-descent/#now-all-three-knobs-at-once).

**Guess first:** will the machine find the same three numbers that you found in step 10?

**Try it:** press "Train". Write down its three numbers and how many it gets right. Press "New random start" and train again.

**Look:** put its numbers beside yours, and beside its own second run. Are they the same?

**What you just did:** you watched **training**. The machine turned its own knobs, one small step downhill after another. The method is called gradient descent.

### Step 14 · Play again, with one change · 7 minutes

**Open it:** [the game in Play](https://funground-hq.github.io/play/?example=projects-11_you_against_two_machines). Scroll down past the long note at the top of the code, and find `STEP_SIZE = 0.5`.

**Guess first:** you will change 0.5 to 5. What will the neuron machine's line do?

**Change it:** change it to 5, press **Run** and play one set. Then change it to 0.05 and play one more set.

**Look and choose:** read the neuron machine's score each time. Which step size would you keep?

**What you just did:** you found, in real code, the step size from step 12. It is one more number that a person sets.

---

## Part 3 · Words, and a sorter of your own · 46 minutes

### Step 15 · The same sum, on words · 8 minutes

**Open it:** [Odd one out](https://funground-hq.github.io/learn/ml/word-games/#odd-one-out), or [the game in Play](https://funground-hq.github.io/play/?example=projects-13_odd_one_out).

**Guess first:** four words appear, and one does not belong. Before you pick, say which word the machine will leave out. For a word with two meanings, such as *bat*, will it agree with you?

**Try it:** play five puzzles.

**Look:** the four bars show how close each word is to the other three. In how many of the five did you and the machine agree?

**What you just did:** you saw words turned into numbers. To this machine a word is a list of 300 numbers. How close two words are is the sum from step 9: multiply in pairs and add.

### Step 16 · Read the neuron in Python, and run it · 15 minutes

**Open it:** [Step 5: Write the same neuron in Python](https://funground-hq.github.io/learn/ml/lemon-or-orange/python/).

**Guess first:** how many of the 20 fruits will the program get right? Will its three numbers match yours from step 10?

**Try it:** read the seven pieces. Each one is something you have already done by hand. Press "Run in Play", then **Run**. Read what it printed under **Output**.

**Look:** the lines that say "total error": does the number fall? Then read the three knobs, the count of correct fruits, and the picture.

**What you just did:** you ran a whole learning machine as one short program. The score is one line of it. The walk downhill is a few more.

### Step 17 · Break it on purpose · 8 minutes

**Open it:** the same page, at [Now change it](https://funground-hq.github.io/learn/ml/lemon-or-orange/python/#now-change-it).

**Guess first:** with 200 steps in place of 4000, will it still get 20 of 20?

**Change it:** change `steps = 4000` to `steps = 200` and run it. Put 4000 back. Then change `step_size = 0.005` to `step_size = 0.5` and run it. Put 0.005 back.

**Look and choose:** write "_ of 20" for each change. Which change did more harm?

**What you just did:** you saw that the settings a person chooses decide whether training gets there.

### Step 18 · Make: a basket of your own · 15 minutes

**You will make:** a machine that sorts two kinds of thing that you choose.

**Choose:** two kinds of thing, and two numbers that describe each one. Keep every number between 0 and 10. You may measure real things or invent them. Some ideas: leaves from two plants, by length and width in centimetres. Two kinds of ball, by how big and how bouncy. Cats and dragons, by tail length and fierceness.

**Change it:** in Play, in the program from step 16, find the list `fruits`. Put your own things in place of the 20 fruits: six of each kind. Each one is `(first number, second number, answer),`. The answer is 0 for your first kind and 1 for your second. A cat with a tail of 2 and a fierceness of 1 would be `(2, 1, 0),` and a dragon of 8 and 9 would be `(8, 9, 1),`. Keep the comma after each one, the word `fruits`, and the two square brackets. Change the note above the list to say what your numbers mean.

**Guess first:** will it get all 12 right? Picture your things as dots on a chart. Could one straight line part the two kinds?

**Look:** read "_ of 12 correct" in Output. In the picture, the gold dots are your first kind and the orange dots your second. The green line is what the machine learnt.

**Then ask it:** add this as the last line, with two numbers of your own, and run it again: `print(confidence(6, 6, w_size, w_colour, cutoff))`. It prints how sure the machine is that the new thing is your second kind.

**Choose, and say why:** which two numbers did you choose to describe your things? Why do those two tell the kinds apart? If the machine gets some wrong, look at the picture: are the two kinds mixed together?

Press **Keep as my sketch** in Play, so that your machine is kept in this browser.

**What you just did:** you chose what to measure, and the machine found its three numbers by itself. Choosing what to measure is the part that people do.

---

**You made:** a rule of your own for a drawing game, and a machine in Python that sorts two kinds of thing you chose.

**You can now:** say what a model sees, what a score is, how a neuron decides, and how a machine learns by lowering its error. You can explain why you chose your two numbers.

**Next:** [Maker · 3 days](maker-3-days.md). You teach a model three things of your own, and make a sketch that uses it. If you want more first: [Many neurons working together](https://funground-hq.github.io/learn/ml/lemon-or-orange/network/) shows what one straight line cannot do, and [Make new words](https://funground-hq.github.io/learn/ml/lemon-or-orange/new-words/) shows how a chatbot builds its answer.
