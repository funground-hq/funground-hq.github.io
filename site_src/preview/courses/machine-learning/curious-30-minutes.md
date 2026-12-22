---
robots: noindex
search:
  exclude: true
title: "Machine learning and AI · Curious · 30 minutes"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../index.md).

# Machine learning and AI · Curious · 30 minutes

**You will make:** a model that you taught yourself, in two versions: A with a few examples and B with many. Each gets a score. A model is a program that gets its answers from examples. You will see how in the first two steps.

**You need:** a computer with a camera and a keyboard, and the Chrome browser. Paper and a pencil, to keep score. Nothing to install and no account. Play asks before it downloads a model file of 10 MB. With no camera, take [the route with no camera](#no-camera) at the end.

**Who it is for:** learners of 12 and over. If you are younger, do it with an adult.

**Be fair:** use your own hand. The camera's pictures stay on your computer. Ask before the camera points at anyone else. See [Safety and responsibility](https://funground-hq.github.io/safety/#the-camera-the-microphone-and-other-people).

All 5 steps use one sketch from the site, [Teach by example](https://funground-hq.github.io/learn/ml/meet-a-model/#5-teach-by-example). With 2 minutes to get the camera going, they take 30 minutes.

---

### Step 1 · Teach it one thing · 5 minutes

**You will make:** a model that knows one name.

**Open it:** [Teach by example in Play](https://funground-hq.github.io/play/?example=models-06_teach_by_example). Allow the camera. You should see yourself, with a gold box in the middle. If the sketch shows a photo in place of you, the camera is not on: try Play's [camera check](https://funground-hq.github.io/play/camera-check/). Click the picture once, so that it gets your keys.

**Guess first:** you will teach it "thumbs up" and nothing else, then take your hand away. What will it say about the empty box?

**Change it:** hold a thumb up inside the gold box and press the **1** key. Play asks before it downloads the model, most likely now, at your first key press: press **Download** and wait for it. Then hold down **1** until the count beside "thumbs up" reaches about 5. It counts fast, and one or two more do not matter. Each count is one picture that the sketch keeps. Take your hand away.

**Look:** read the big word at the top right. Was your guess right?

**What you just did:** you gave a model examples. It can only answer with a name it was taught. It has no way to say "I do not know".

### Step 2 · Teach it "nothing" · 5 minutes

**Guess first:** which will it find harder to tell apart: a thumb up from a thumb down, or a hand from no hand?

**Change it:** with no hand in the box, hold **0** until "nothing" reaches 5. Turn your thumb down and hold **2** until "thumbs down" reaches 5.

**Look:** show it a thumb up, a thumb down and an empty box. The longest bar is the guess. Which two did it mix up more? Was your guess right?

**What you just did:** you gave each example a name, called its **label**. The model finds the examples most like what it sees now, and gives their label.

### Step 3 · Version A: few examples · 6 minutes

**Change it:** press **Stop**, then **Run**. The model has forgotten everything: what you teach lasts only while the sketch runs. Click the picture again. Teach 2 examples of each of the three names: tap the key and watch the count. One more or one fewer does not matter.

**Guess first:** you will show it 10 thumbs, 5 up and 5 down, moving your hand a little each time. How many will it get right?

**Look:** do the 10 tries. Mark each right guess on paper. Write "A: _ of 10". Was it close to your guess?

**What you just did:** you tested a model by counting. One lucky guess proves nothing.

### Step 4 · Version B: many examples · 7 minutes

**Guess first:** will B beat A? By how much?

**Change it:** do not press Stop. Add examples until each name has 10. Move your hand while you hold the key: nearer, further, to the side.

**Look and choose:** do the same 10 tries. Write "B: _ of 10". Which version would you keep, and why?

**What you just did:** you changed the examples, and the guesses changed. That is how a model learns.

### Step 5 · Break it, then mend it · 5 minutes

**Guess first:** you taught it with one hand. Will it know your other hand?

**Change it:** test version B with your other hand, 5 tries. Or move, so that something different is behind your hand. More to try: [Break it](https://funground-hq.github.io/learn/ml/meet-a-model/#6-break-it).

**Look:** how many of 5 were right? Then mend it: teach 5 examples of exactly what it got wrong, and try again.

**What you just did:** you found a gap in the examples, and you filled it. A wrong answer points to something the model was never shown.

---

**You made:** a model taught by you, in two versions, with a score for each.

**You can now:** say what a model is: a program that learnt its answers from examples. You can say what you changed between A and B.

**Next:** [Tinkerer · 3 hours](tinkerer-3-hours.md): look inside the model you used here, and build a small machine that learns.

---

### No camera

Two pages from the site, about 30 minutes. The first is best on a computer.

1. **[You against two machines](https://funground-hq.github.io/learn/ml/lemon-or-orange/game/) · 12 minutes.** Guess first: both machines start knowing nothing. Which will be ahead after 10 fruits? Play the three sets. Look: the memory machine's chart fills with the fruits it has seen. Those are its examples. Compare set 1 with set 3.
2. **[Sort by remembering](https://funground-hq.github.io/learn/ml/lemon-or-orange/nearest-neighbour/#the-rule-ask-the-closest-examples) · 13 minutes.** On the first chart, set k to 1 and tick "Show the answer for every spot on the chart". This is version A. Guess first: one orange will get the wrong label. What will happen around it? Tick "Put a wrong sticker on one orange". This is version B. Then set k to 3.
3. **Say it · 5 minutes.** Say what you changed between A and B, and what it did to the answers.

**You made:** a machine's chart in two versions, with one example changed. **Next:** [Tinkerer · 3 hours](tinkerer-3-hours.md), where you have already done step 7 and half of step 8.
