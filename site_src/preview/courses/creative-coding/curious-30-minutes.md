---
robots: noindex
search:
  exclude: true
title: "Creative coding · Curious · 30 minutes"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../index.md).

# Creative coding · Curious · 30 minutes

**You will make:** a picture of three shapes in which the shape you choose stands out.

**You need:** a computer with a browser (Play is made for Chrome). A phone should work too, but these steps have not been tried on one yet. Nothing to install and no account. You do not need to know any Python. The first time you open Play it has about 12 MB to load, so give it a moment.

**Who it is for:** learners of 12 and over. If you are younger, do it with an adult.

**How each step works:** look, predict, make, compare, choose, extend. To predict is to say your guess first. Play runs your sketch again a moment after you stop typing. So say your guess *before* you type.

There are 5 steps. Together they take about 30 minutes.

---

### Step 1 · Look before you change anything · 5 minutes

**You will make:** the starting picture, on your own screen.

**Open it:** [Open the three shapes in Play](https://funground-hq.github.io/play/#code=ZcxNCoMwEAXgfU4RXE2gSGyt9DoxJhocjeQHsaevE6FddDGzeHzvuWXzIXGb1zH4vA5cRW4Zs3V0bwNdK2-8lVKcQa_0fBmo9sklUwly1iFCFeejx0yRrYPRCajYndeURwtfm_yiki9Uu6DRwONOqPmTo8ehOIPotmjg-YO0-7pwnPwOgn0A). This is the code you will see. A program like this is called a sketch.

```python
import funground as f

f.size(640, 400)
f.background("white")

f.fill("skyblue")
f.rect(40, 60, 160, 100)

f.fill("tomato")
f.circle(320, 110, 100)

f.fill("gold")
f.ellipse(520, 110, 160, 80)

f.show()
```

**Guess first:** Read the code before you press anything. How many shapes will there be? What colours? Now press **Run**.

![Three shapes in a row near the top of a white canvas: a blue rectangle, a red circle and a yellow ellipse](images/curious-30-minutes-01.png)

Look at the picture for a moment. Which shape do you notice first? Where is the empty space?

**Change it:** Change `"gold"` to `"seagreen"`. On a phone, tap **Edit** first. Which shape changed?

**Look and choose:** Keep the green, or put the gold back. It is your picture.

**What you just did:** You found out that the picture is made by the lines, from top to bottom. `f.fill` picks a colour. The line after it draws a shape in that colour. The shape you changed is an ellipse: a circle that has been stretched.

### Step 2 · Make one shape bigger · 6 minutes

**You will make:** a picture in which the circle is the first thing anyone sees.

**Open it:** carry on in the same sketch.

**Guess first:** If the circle gets much bigger, which shape will you notice first?

**Change it:**

1. Find `f.circle(320, 110, 100)`. Change `100` to `180`.
2. Now try `40`.
3. Find `f.ellipse(520, 110, 160, 80)`. It ends with two sizes. Change `80` to `160`. What shape is it now? Keep it, or put `80` back.

**Look and choose:** Compare the big circle and the small one. In which picture does the circle lead? Keep the size you like best.

**What you just did:** The last number in `f.circle` says how wide the circle is. An ellipse and a rectangle end with two sizes: how wide, then how tall. You changed what people notice first by changing one size.

### Step 3 · Move it · 8 minutes

**You will make:** the same three shapes, in new places.

**Open it:** the same sketch.

**Guess first:** The circle line starts `f.circle(320, 110`. If `110` becomes `250`, will the circle go up, down, left or right?

**Change it:**

1. Change `110` to `250`. Look at the space above the circle and below it.
2. Find `f.rect(40, 60, 160, 100)`. Change `40` to `150`. The rectangle moves towards the circle. Does the group feel connected, or crowded?
3. Try two numbers of your own.

**Look and choose:** Which do you like better: shapes close together, or shapes with space between them? Keep one.

**What you just did:** The first two numbers say where a shape is: how far across, then how far down. For a circle that point is its middle. For a rectangle it is the top-left corner. You did not change any shape, only its place. Yet the space around it changed, and so did how it sits with the others.

### Step 4 · Change what is behind · 5 minutes

**You will make:** the same arrangement on a new background.

**Open it:** the same sketch.

**Guess first:** On a dark background, will the same shape still stand out?

**Change it:**

1. Change `f.background("white")` to `f.background("navy")`.
2. Now give the background the colour of your ellipse: `"gold"`, or `"seagreen"` if you kept the green. Look for the ellipse. Only its thin outline is left.
3. Try one of your own: `"black"`, `"skyblue"`, `"orchid"`.

**Look and choose:** Pick the background on which *your* chosen shape stands out most.

**What you just did:** The background is part of the picture. A shape stands out when it is different from what is around it. A shape on a background of its own colour is still there, but it almost disappears.

### Step 5 · Choose, keep and tell · 6 minutes

**You will make:** your finished picture, and one sentence about it.

**Open it:** the same sketch.

**Guess first:** Which shape will another person see first? Ask someone. If nobody is near, look away, look back, and catch where your eye lands.

**Change it:** Make one last change that helps your chosen shape stand out. Only one.

**Look and choose:** Put your picture beside the starting picture in step 1. Finish this sentence aloud: "I changed ___ in the code, and in the picture ___." Then open **File** and choose **Keep as my sketch**. Play keeps it in this browser and calls it "Shared sketch". Choose **File**, **Rename**, and call it "three shapes", or a name that fits your picture.

**What you just did:** You compared two versions and chose one. You will do that in every step of this path.

---

**You made:** a picture of three shapes, arranged so that the one you chose stands out.

**You can now:** run a sketch, change one number or one colour, and say what that did to the picture.

**Next:** [Tinkerer · 3 hours](tinkerer-3-hours.md). You will design a mark of your own and set it out in a pattern.
