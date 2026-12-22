---
robots: noindex
search:
  exclude: true
title: "Learn to code · Maker · 3 days: a scene of your own"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../index.md).

# Learn to code · Maker · 3 days: a scene of your own

**You will make:** a small scene that you can play with, starting from an empty file. You choose the place, what is in it, what moves, and what happens when someone uses the mouse or the keys. At the end you have a link to send to someone, and you can say how your scene works.

This page is not a sketch to copy. It is a plan for three days, with choices at every step. Two people who follow it should end with two different scenes.

**You need:**

- A computer with a browser and a keyboard. Play is made for Chrome.
- Nothing to install, and no account.
- Paper and a pencil.
- Three sittings of 60 to 90 minutes, one on each day.
- [Tinkerer · 3 hours](tinkerer-3-hours.md) first, or lessons 4 to 15. This page uses only what those lessons teach.
- This course is written for learners of 12 and over. If you are younger, do it with an adult.

**Where your sketch is kept.** Play keeps your sketches in this browser, on this computer. Use the same computer and browser on all three days. Each day you will also save a link, in case something goes wrong.

**The three days:** day 1, choose your scene and get one thing on the canvas (about 75 minutes). Day 2, make it move and answer (about 70). Day 3, compare versions, tidy and share (about 70). That is about 215 minutes. Nobody has timed a learner yet.

**How to work:** look, predict, make, compare, choose, extend. That means: make one change at a time. Guess before you press Run. When you cannot decide between two ideas, make both and keep the one you like.

**When you see an error:** it is normal. Go to [When something goes wrong](#when-something-goes-wrong) on this page.

## Day 1 · Choose your scene and get one thing on the canvas

### Step 1 · Choose your scene · 10 minutes

**You will make:** a plan on paper: four lines and a small drawing.

A scene is a place with things in it. Here are some ideas. Take one, change one, or use your own. Your own is best.

| A scene | Something that moves by itself | Something that answers you |
|---|---|---|
| A street at night | A car | The windows light up while a button is down |
| A fish tank | Bubbles | A fish follows the mouse |
| A face | Eyes that look left and right | It smiles while a button is down |
| A road | A lorry | You drive a car |

Now write four lines on your paper:

1. My scene is ...
2. The main thing in it is ...
3. By itself, ... moves.
4. When someone ..., then ...

Then draw your main thing on the paper. Use only rectangles, circles and ovals: the shapes you know. Three to six are enough. A fish can be an oval, a small circle for an eye and a rectangle for a tail.

Do not put your real name, your school or your address in your scene. A nickname is fine.

**What you just did:** You decided what to make before you wrote any code.

### Step 2 · Start from an empty file · 10 minutes

**You will make:** an empty canvas, from lines you typed yourself.

**Open it:** open [Play](https://funground-hq.github.io/play/). Open the **File** menu beside the sketch's name and choose **New sketch**. Play gives you the circle from lesson 1. Select all of the code (hold Ctrl and press A) and delete it.

Now type the lines every sketch needs, from memory: the `import` line, `setup()` with the size, `draw()` with a background, and `f.run()` at the end.

If you would rather start from them, here they are. This is the only whole sketch this page gives you. A line that starts with `#` is a comment: a note for you. Python skips it.

```python
# My scene
import funground as f

# Things your sketch must remember go here (lesson 10).


# Your own commands go here (lesson 12).


def setup():
    f.size(640, 400)


def draw():
    f.background("skyblue")
    # Draw your scene here, from the back to the front.


f.run()
```

[Open these lines in Play](https://funground-hq.github.io/play/#code=ZY-7bsMwDEV3fcVFvEhAYDhFkKFz12xdOvpB2YYjMhAlBO7X13ICdAgngjwXPKxwXaE9MZk53CUm-MxjlMwDWoU3psL3NPOoWCVH6EKpnxCyJkQKFDqKGAUTRYK9kaowTo2rTUn-lIg8GL2E0PKg7-jHjg7koZTy3bpPg618rfMv2cu5OeLcNO7FDLF9_CNd2y9PV3vQZe1umQ5u31X42siXcvluv3qEjxKQJkKJIsneb0NOxcLXMbN15g8). If you use the link, choose **File**, **Keep as my sketch**, so that Play keeps it for you.

Then choose **File**, **Rename**, and give your sketch a name.

**Guess first:** Before you press Run, say what you will see.

**What you just did:** You started a sketch from nothing. Every sketch that moves has these four parts.

### Step 3 · Paint the place · 10 minutes

**You will make:** the background of your scene, and one big shape that says where we are: a road, the ground, a floor, the sea bed.

Choose a background colour: a name, or three numbers as in lesson 5. Then add one big rectangle or oval for the ground, under the background line.

**Guess first:** Move your ground line so that it is *above* the `f.background` line, still inside `draw()`. Before you press Run, guess what will happen to the ground. Then run it, and put the line back.

The background paints over everything. So does every shape: a later line is drawn on top of an earlier one. So draw far things first and near things last.

**Look and choose:** Try two backgrounds: one for day and one for night. Which one fits your scene? Keep it.

**What you just did:** You found that the order of the lines is the order of the paint.

### Step 4 · Draw your main thing · 15 minutes

**You will make:** your main thing, near the middle of the canvas, from three to six shapes.

Look at your drawing on paper. Start with its biggest shape. Add one shape, press Run, then add the next. Remember lesson 3: the first number is how far across, and the second is how far down.

**Guess first:** Before each Run, put your finger on the screen where you think the new shape will land. Were you close?

**Look and choose:** Change one shape's size so that your thing looks younger, heavier or sillier. Keep the look you want.

**What you just did:** You built one thing out of several shapes, one shape at a time.

### Step 5 · Make it a command of your own · 15 minutes

**You will make:** a command, such as `fish(x, y)`, that draws your thing anywhere.

This is lesson 12 again, with your thing in place of the snowman.

1. Above `setup()`, write `def` and a name for your thing, with `x` and `y` in brackets and a colon at the end. The first line of the snowman's recipe in [lesson 12](https://funground-hq.github.io/lessons/code/12_your_own_function/) shows the pattern.
2. Move your shape lines, and their colour lines, out of `draw()` and under it. Each one must still start with four spaces.
3. In the biggest shape, change its two place numbers to `x` and `y`.
4. Change every other shape so that it is measured from `x` and `y`. If the biggest shape was at `320, 250` and the eye was at `350, 240`, the eye is 30 across and 10 up. So it becomes `x + 30, y - 10`.
5. In `draw()`, call your command once, with numbers.

**Guess first:** Call your command a second time with different numbers. Before you press Run, guess: will the whole thing appear in the new place, or will a part of it stay behind?

If a part stays behind, that part still has plain numbers in it. Go back to point 4.

**What you just did:** You wrote a function with two parameters. One short line now draws your thing anywhere.

### Step 6 · Look and choose · 10 minutes

Choose **File**, **Duplicate**. Play makes a copy of your sketch. In the copy, change one thing about your main thing: its colours, its size, or one of its shapes. Go between the two with the list of sketches at the top of Play. Yours are under **My sketches**.

**Look and choose:** Which version do you like more? Say one reason. Keep both for now.

### End of day 1 · 5 minutes

Press **Share**. Play copies a link that holds your code. Paste it where you will find it tomorrow: a note, a document, or a message to yourself. If your sketch is ever lost, the link brings it back.

On your paper, write one line: "Tomorrow I want ... to move."

**Today you made** an empty file into a place, with one thing in it that your own command draws.

## Day 2 · Make it move and make it answer

### Step 1 · Open it and make a copy · 5 minutes

Open [Play](https://funground-hq.github.io/play/) and choose the version you liked from **My sketches**. Choose **File**, **Duplicate**, and rename the copy "day 2". Work in the copy, so that day 1 stays safe.

### Step 2 · Make one thing move by itself · 15 minutes

**You will make:** one thing that crosses your scene without your help.

Look at line 3 on your paper. The thing can be your main thing. Or it can be a new, small thing made of one or two shapes, such as a cloud or a bubble.

This is lesson 10. You need three things:

1. At the top, a variable that remembers where the thing is. Give it a name that says what it holds, and a place to start: `cloud_x = 0`.
2. As the first line inside `draw()`, the word `global` and that name.
3. Inside `draw()`, one line that draws the thing with the variable as its first number, and one line that adds a little to the variable:

```py
cloud_x = cloud_x + 2
```

**Guess first:** What will a minus number do in place of `2`? What will `0.5` do? Try both.

**Look and choose:** Try a slow speed, then a fast one. Which fits the thing: a cloud, a lorry, a bubble? Keep it.

**What you just did:** You made a value that the sketch remembers and changes in every frame.

### Step 3 · Bring it back · 10 minutes

**You will make:** a thing that never leaves your scene for good.

Your thing goes off the edge and does not come back. Choose one of two ways to fix that.

- **It bounces.** This is lesson 10: keep the speed in a variable too, and use two `if`s to turn it round.
- **It comes round again.** When it has gone off one side, put it back on the other side:

```py
if cloud_x > 700:
    cloud_x = -80
```

If your thing goes to the left, turn the two lines round: when it is less than `-80`, put it back at `700`.

**Guess first:** The canvas is 640 wide. Why `700` and `-80`, and not `640` and `0`? Guess, then try `640` and `0` and watch the edges closely.

**Look and choose:** Which way fits your thing? A ball bounces. A cloud comes round again. What does yours do?

**What you just did:** You used `if` to keep a moving thing inside the scene.

### Step 4 · Make it answer · 15 minutes

**You will make:** something that happens only when someone uses the mouse or the keys.

Look at line 4 on your paper. Then choose one of these. If you have time, do two.

| You want | Use | Look back at |
|---|---|---|
| A thing that follows the mouse | `f.mouse_x` and `f.mouse_y` where its place numbers are | Lesson 13 |
| Something that changes while a button is down | `if f.is_mouse_pressed:` and a line under it | Lessons 13 and 15 |
| A thing you drive | `if f.key_down("left"):` and a variable that you change | Lesson 14 |

For keys, click the picture first, so that the keys go to your scene and not into your code.

**Guess first:** Before you press Run, say what a visitor will have to do, and what they will see. Then be the visitor.

**What you just did:** You made your scene listen to the person who plays with it.

### Step 5 · Repeat something · 10 minutes

**You will make:** a row of things from one loop: stars, fence posts, windows, bubbles, flowers.

This is lesson 11. Write a `for` loop with `range`, and use `i` to place each thing a little further along. You can call your own command inside the loop, as with the row of snowmen. Put your command's name where this one says `tree`:

```py
for i in range(4):
    tree(40 + i * 150, 240)
```

If the thing to repeat is new, write a second command for it first, as in day 1, step 5. One shape is enough.

**Look and choose:** Change the number of things and the gap between them. Make it crowded. Make it calm. Which fits your scene?

**What you just did:** You used a loop and your own function together.

### Step 6 · Play it and choose · 10 minutes

Play with your scene for two minutes without looking at the code.

**Look and choose:** Is anything too fast to follow, or too slow to notice? Change one number and play again. Keep the better version.

### End of day 2 · 5 minutes

Press **Share** and keep the new link with yesterday's.

**Today you made** your scene move, and made it answer.

### When something goes wrong

It will, and that is normal. Read the **last line** of the message first, as in lesson 7.

| The last line starts with | Look for |
|---|---|
| `SyntaxError` | A missing colon, bracket or quote mark |
| `IndentationError` | A line under `def`, `if` or `for` that is not four spaces in |
| `NameError` | A spelling slip, or a variable you forgot to make at the top |
| `TypeError` | A command of yours called with too few or too many numbers in its brackets |
| `UnboundLocalError` | A missing `global` line at the top of `draw()` |
| `AttributeError` | A spelling slip after `f.` |

If there is no message but the picture is wrong, check the order of your lines: is something being painted over?

If you cannot find the fault, go back to the last version that worked. More help is in [When something goes wrong](https://funground-hq.github.io/guide/errors/).

## Day 3 · Compare, tidy and share

### Step 1 · Play it like a visitor · 10 minutes

Make a copy for day 3, as you did yesterday. Then play with your scene for a minute. On your paper, write one thing you like, one thing that bothers you, and one thing you would add.

If someone is near, let them play without telling them what to do. What do they try first?

### Step 2 · Two versions of one thing · 15 minutes

**You will make:** a choice you can explain.

Take the thing that bothers you. Choose **File**, **Duplicate**. In the copy, change only that thing.

**Look and choose:** Play both. Keep one. Finish this sentence, out loud or on paper: "I chose ... because ..."

**What you just did:** You compared two versions and chose one for a reason.

### Step 3 · One more thing · 15 minutes

Look at the thing you would add. If it uses only what you know, add it now. If you have no idea, pick one of these:

- Day and night: a second background while a button is down (lesson 15).
- A second thing that moves, at a different speed.
- A colour that changes when something crosses the middle (lesson 9).

Keep any flashing slow: three flashes a second or fewer. Fast flashing can make some people feel ill.

### Step 4 · Tidy it · 10 minutes

**You will make:** code that someone else can read.

- On the first line, write a comment with your scene's title and your nickname. A comment starts with `#`.
- Above each part, write a short comment that says what it draws.
- Give your variables names that say what they hold: `cloud_x` is better than `x`. Change the name in every place it appears.
- Delete lines that do nothing.

Press Run after each change. Tidying must not change what the scene does.

### Step 5 · Say how it works · 10 minutes

Read your sketch from the top, as lesson 15 did with the night sky. Find and point at your function, a variable that the sketch remembers, an `if`, a loop, and the line that listens to the mouse or the keys.

Then finish these three sentences:

1. "My scene is ..."
2. "It moves because ..."
3. "When you ..., it ..., because ..."

### Step 6 · Share it · 10 minutes

First read [Sharing your work](https://funground-hq.github.io/safety/#sharing-your-work) on the Safety page. Check that your code and its comments hold no full names, addresses, school names or phone numbers.

Press **Share**. Anyone who opens the link sees your code and can run it. Send it to someone you know, with your three sentences. **Save picture** keeps a picture of your scene too.

## You made

A scene of your own, from an empty file. It has a place, a thing that your own command draws, something that moves by itself, something that answers the mouse or the keys, and something repeated by a loop.

## You can now

- start a sketch from nothing;
- plan a small project and build it one change at a time;
- keep versions, compare them and choose;
- find a fault and fix it;
- say how your own program works.

## Next

- [Creative coding](https://funground-hq.github.io/learn/creative/): patterns, colour, type and print.
- [The gallery](https://funground-hq.github.io/gallery/): more than a hundred sketches to run, change and take apart.
