---
robots: noindex
search:
  exclude: true
title: "Make it in 2D · Curious · 30 minutes"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../index.md).

# Make it in 2D · Curious · 30 minutes

**You will make:** the flat parts of a small box, on the screen, with your own word on the front and a hole in the lid. You will change a size and watch the parts change with it.

**You need:** a computer with a browser. A phone should work too, but these steps have not been tried on one yet, and a computer is easier because you drag sliders and type a little. Nothing to install, no account, and nothing is printed or cut today.

**Who it is for:** learners of 12 and over. If you are younger, do it with an adult.

**You do not need to know any coding.**

## How this page works

This page is your route. Each step gives you a link to open, a guess to make before you look, and a change to make. In every step you do the same four things: **run it, change it, see it, ask why.**

Three things to know about Play:

- Play runs a sketch by itself when you open it, and again a moment after you stop typing. So make your guess **before** you open the link or type the change. You can also press **Run** at any time.
- While you are half-way through typing a line, Play may show a message that something is wrong. Finish the line and it goes away.
- On a phone, tap **Edit** before you type and **Done** when you finish.

## Step 1 · Three changes in Play · 5 minutes

**You will make:** a circle in your own colours and size.

**Open it:** [Play, with the three changes beside the code](https://funground-hq.github.io/play/?guide=first-five)

Play is where you write code and run it on this site. A panel beside the code asks for one change at a time.

**Change it:** do the first two changes the panel asks for. They change two colours.

**Guess first:** the third change is the number 80. It is how wide the circle is. If you type 160, will the circle be twice as wide? Say your guess, then try it.

**What you just did:** you changed a program and ran it. That is all the coding the next steps need.

## Step 2 · Drag a size · 5 minutes

**You will make:** a box that is wider, then narrower.

**Open it:** [Finger-jointed box, in Play](https://funground-hq.github.io/play/?example=projects-10_finger_box). If no picture comes, press **Run**.

You see six flat shapes with the letters A to F. They are the six sides of a box, laid flat. A is the front, B the top, C and D the left and right ends, E the bottom and F the back. Below the picture are four **sliders**: bars with a knob that you drag.

**Guess first:** when you drag **width mm**, how many of the six shapes will change?

**Change it:** drag **width mm** to 130. Then drag it to 40.

**Look:** count the shapes that changed. Which two stayed the same? Why those two?

**What you just did:** you changed one number, and every part that shares that size changed with it.

## Step 3 · A thicker sheet · 5 minutes

The teeth on the edges are called **fingers**. The fingers of one side slot into the gaps of the side it meets. That holds the box together.

**Guess first:** **sheet mm** is how thick your wood or card is. When it goes from 3 to 6, what happens to the fingers?

**Change it:** drag **sheet mm** to 6. Then drag it to 2.

**Look:** look at one finger. What changed: how wide it is, or how far it sticks out?

**What you just did:** you found a rule of the box. A finger sticks out as far as the sheet is thick, so that it fills the gap in the side it meets.

## Step 4 · Your word on the front · 5 minutes

**Open it:** stay in the same sketch. Find this line near the top of the code:

```py
NAME = "My box"
```

The words `My box` are on A, the front. You will change them to a nickname, or to any word you like.

**Guess first:** if your word is wider than the front, what will happen? Will the box grow, will the letters shrink, or will the word run over the edge?

**Change it:** type your word between the quote marks. Then add more words, until they are wider than the front.

**Look:** was your guess right? Now make it fit: drag **width mm**, or take words away. Each time the sketch runs again, the sliders go back to where they started. The word is blue and the edges are red. Red lines will be cut. Blue will be drawn on the surface.

**What you just did:** you changed a size for a reason. The box now fits your word.

## Step 5 · A hole in the lid · 7 minutes

**Guess first:** you will cut a round hole in B, the top. Will the circle be red or blue?

**Open it:** stay in the same sketch. The code calls each flat side a **face**. Find the line that says only `face_A()`. It is a few lines under `def draw():`. Add three lines under it. Start each line with four spaces, as the line above them does. A message may show while you type; finish all three lines and it goes away.

```py
    face = box.face("B")
    face.cut()
    face.circle(50, 40, 15)
```

The three numbers are how far across, how far down and how wide the hole is, in millimetres. Across and down are measured from the top-left corner of the top.

**Change it:**

1. Change 15 to 30. Is the hole twice as wide now?
2. Change 50 to 5. The sketch stops, and Play shows a message in the bar at the top. Read it. It tells you what to do.
3. Put 50 back.

**Look:** why did the box refuse a hole at 5? Look at what is along that edge.

**What you just did:** you cut a shape out of a face. The sketch stopped you from cutting into the fingers.

## Step 6 · Keep two versions · 3 minutes

Use **Save picture** in Play to keep a picture of your box. On a phone it is under **⋯**. Change one thing: a slider, the word or the hole. Save a second picture.

If you drag **width mm** or **depth mm** a long way down, the sketch stops with the same kind of message as in step 5. The hole has not moved, and the top is now too small for it. Press **Run** to start again.

Show both to someone. Say the one thing you changed, and what it did to the box.

## You made

The parts of a box with your own word on it, in two versions.

## You can now

- change a number in a sketch and say what it will do to the parts,
- say why the fingers are as long as the sheet is thick,
- read the message when a sketch stops.

## Next

[Tinkerer · 3 hours](tinkerer-3-hours.md): you print a bookmark at its true size, and you build this box from paper.
