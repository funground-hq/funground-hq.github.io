---
robots: noindex
search:
  exclude: true
title: "Creative coding · 3 weeks · a story you tell in pictures"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../../index.md).

# Creative coding · 3 weeks · a story you tell in pictures

## Week 3 · Make it better, make it move, and show it

**This week you will make:** a second edition of your book, one moment of the story that moves, and your finished piece: a printed book, a story that moves, or both.

**You need:** the same as in [week 2](week-2.md), with your first edition and your notes from steps 32 and 33. A printer is optional. Ask the adult who looks after it.

**Keeping your work:** at the end of every sitting, **File**, **Download .py**. Type in one Play tab only.

**Time:** three sittings of 60, 75 and 70 minutes.

---

## Sitting 7 · Fresh eyes · 60 minutes

### Step 34 · Hear it read · 15 minutes

**You will make:** a list of three things to try.

**Open it:** your first edition, the PDF, with your storyboard and your notes.

**Guess first:** Where will a new reader get stuck?

**Change it:**

1. Ask someone to read the book aloud to you. Do not explain anything. If nobody is near, read it yourself after a day away.
2. On your storyboard, mark each place they got stuck, each smile, and each page they turned quickly.
3. Write three things to try. If you have fewer, use these: cut five words from the page with the most words; make the hero easier to find on the page where it is hardest to find; change one of two pages that look alike.

**Look and choose:** Put the three in order, the most useful first.

**What you just did:** You heard your book as a reader meets it, without you there to explain, and turned what you noticed into a short plan.

### Step 35 · One change at a time · 15 minutes

**You will make:** your three changes, each one tested.

**Open it:** "my story". To compare, open "my story edition 1" from the list of sketches, look, and open "my story" again. Do not type in "my story edition 1".

**Guess first:** Before each change, say what you expect it to do.

**Change it:** Make your three changes, one at a time, with the page on your desk.

**Look and choose:** After each change, compare with the first edition. Keep the change or undo it.

**What you just did:** You changed one thing at a time, so you know which change made the difference.

### Step 36 · The page turn · 15 minutes

**You will make:** one surprise that waits for the page to turn.

**Open it:** "my story".

**Guess first:** A reader cannot see the next page. Where in your story do they most want to know what happens next?

**Change it:**

1. Find that place. End that page's words there, with the question still open.
2. Put the answer on the next page. You may have to move a sentence across, or split one page into two with the three moves.
3. Check the page numbers.

**Look and choose:** Read both versions aloud, and stop for a moment where the page turns. Keep the one that makes you want to turn it.

**What you just did:** You used the turn of a page as a pause. A book has this, and a single poster does not.

### Step 37 · A page that feels different · 10 minutes

**You will make:** one page that stands apart from the others.

**Open it:** "my story", with your most important page on the desk.

**Guess first:** Later lines are drawn on top of earlier ones. If one page paints a new sky after `place()`, will the other pages change?

**Change it:** Try one of these on that page only.

1. A new sky. After `place()`, add `f.fill("midnightblue")` and `f.rect(0, 0, 420, 320)`. Use the number where your own ground starts in place of `320`.
2. No words: `words("")`.
3. The hero alone, with every other call left out.

**Look and choose:** Download the PDF and go through it. Does that page stand out now? Keep one of the three, or none.

**What you just did:** You broke a pattern on purpose, as in Tinkerer step 14. Here the pattern is the pages. [Creative practice, lesson 3](https://funground-hq.github.io/course/03_contrast_colour/) has more about contrast and colour.

### Step 38 · Second edition · 5 minutes

**You will make:** your second edition, kept.

**Open it:** "my story".

**Guess first:** Is the second edition better on every page, or only on some?

**Change it:** Download the PDF. Choose **File**, **Duplicate**, and **Rename** the copy "my story edition 2". Open "my story" again and choose **File**, **Download .py**.

**Look and choose:** Open both PDFs at the page you changed most. Say in one line what is better.

**What you just did:** You kept both editions. The first shows how you decided.

---

## Sitting 8 · One moment that moves · 75 minutes

### Step 39 · Pages that flip · 15 minutes

**You will make:** a dot that crosses the page in a flip book.

**Open it:** [Open the flip try-out in Play](https://funground-hq.github.io/play/#code=dY_dCsIwDIXv-xShV63KKPiDeOeTjG5ra1jXlHZz6NPbbV4J5iKQk8P5EhwipRHsFFyiKXSgM1jGbJXxbQS_n7ksQ6A6j4l6I5ap0W2_uQV3GkNuKNHqs-i94B0OLunXqrSYWm_ESR3gqEq7KFnSKUEeTQQMkHRwRlzljUGpgjJzHbVbSJvwj7Ztv_lXBfstcgc_rCrrZ_nEeoyVQ7telR80C8k-).

```python
import funground as f

f.size("A5")
f.no_stroke()
f.background("gainsboro")
f.fill("dimgray")
f.circle(40, 300, 60)

for step in range(8):
    f.new_page()
    f.background("gainsboro")
    f.circle(80 + step * 40, 300, 60)

f.save("flip.gif")
f.show()
```

**Guess first:** One page is drawn before the loop. The loop runs 8 times and starts a new page each time. How many pages are there? What is different from one page to the next?

![Nine pages in a row. A grey dot is further to the right on each one](images/flip-frames.png)

**Change it:**

1. Run it. The screen shows only the last page. Download `flip.gif` from **Output** and open it. The dot moves.
2. In the loop, change `step * 40` to `step * 20`. Then try `range(16)`.
3. Let `step` change something else: how far down the dot is, or its size.

**Look and choose:** A few big jumps, or many small ones? Which is smoother? Which is funnier? Keep one.

**What you just did:** A loop can make pages. Saved with a name that ends in `.gif`, the pages are shown one after another, like a flip book. The counter moves the dot, as in Tinkerer step 12.

> Saving a GIF in Play was seen to work on 22 December, with the stand-in's sketch on a computer. If Play still shows an error at the save line, change `.gif` to `.pdf`, open the PDF, and go through its pages quickly with the arrow keys.

### Step 40 · How long a page stays · 10 minutes

**You will make:** a flip book that waits, and then moves.

**Open it:** the same try-out.

**Guess first:** Each page is shown for a tenth of a second. If the first page stayed for 2 seconds, what would you see?

**Change it:**

1. Under `f.size("A5")`, add `f.frame_duration(2)`. Run, download and watch. Every page is slow now.
2. Inside the loop, under `f.new_page()`, add `f.frame_duration(0.15)`, pushed in like the lines around it.
3. Try `0.05` and `0.3` there.

**Look and choose:** Which speed suits something falling? Which suits something creeping?

**What you just did:** `f.frame_duration` says how many seconds a page is shown. It sets the page you are on and the pages after it, until you set it again. The guide has more under [GIF and MP4](https://funground-hq.github.io/guide/13_saving_your_work/#gif-and-mp4).

### Step 41 · Choose your moment · 10 minutes

**You will make:** a plan for one movement, on paper.

**Open it:** your storyboard.

**Guess first:** Which box has the most movement in it?

**Change it:**

1. Choose one page where one thing moves in a straight line: it arrives, falls, rises or leaves.
2. On paper, write where the thing starts (its `x` and `y`) and where it ends.
3. With 8 pages there are 7 moves. Work out each move: the distance divided by 7, to the nearest whole number. The stand-in goes from `x` 190 to 302, which is 112, so each move is 16.

**Look and choose:** One moving moment is enough for a small story. Is this the one your story needs most?

**What you just did:** You planned a movement as a start, an end and a number of steps.

### Step 42 · Give the page a step · 15 minutes

**You will make:** your page with the moving thing at its start, and at its end.

**Open it:** "my story". Choose **File**, **Duplicate**, and **Rename** the copy "my story moving". Work in the copy.

**Guess first:** Your page recipe has no blanks. What blank does it need, so that a loop can move something in it?

**Change it:**

1. Write `step` between the brackets of that page's recipe.
2. In the call that draws the moving thing, add your sums. The stand-in's is `hero(190 + step * 16, 290 - step * 20, 60, 1)`.
3. Give the page's call a number, in the book and on your desk: `page_jump(0)`, with your own name. On the desk, try `0`, `4` and `7`.

**Look and choose:** Are the start and the end where you planned them? Change your sums until they are.

**What you just did:** You gave a page a blank. At step 0 the thing is at its start, and at step 7 it is at its end.

### Step 43 · Flip it · 15 minutes

**You will make:** your story as a file that plays, with one moment that moves.

**Open it:** "my story moving".

**Guess first:** A reader needs time for the words. How many seconds should an ordinary page stay?

**Change it:**

1. Under `f.size("A5")`, add `f.frame_duration(3)`.
2. In the book, replace that page's `f.new_page()` and call with a loop:

    ```py
    for step in range(8):
        f.new_page()
        f.frame_duration(0.15)
        page_jump(step)
    ```

3. On the page that follows, add `f.frame_duration(3)` under its `f.new_page()`.
4. Change the save line to `f.save("my_story.gif")`. Run, download and watch. If the GIF did not save in step 39, keep `.pdf` and flip through its pages.

**Look and choose:** Can you read every page in time? Read your longest page aloud and count the seconds. Change `3` to fit. Give the moving pages few words, or none.

Stuck? [Open the moving stand-in in Play](https://funground-hq.github.io/play/#code=nVXfb9owEH7PX3HyXtKNMgg_RivtYVsnTdrUvvQdOcEBj8RGtillf_3OdkziNnRrEQqx73zfd9_dGV7vpDJQ7sVayb1YAdVQJsmO7piCz0AOG24YSbjY2lVe0WJLEr092tWacqFzqSRJmsO4qXn1wBRJkmTFStgwJdPHARwHoPkfNoBKyu3FdQL4KYdCLrVRcsvSi2an5FWVkhWv14oeSdgtuCoq1okTuTuuT13hg4OC984ff0bDDI_DZbseD9r3yUVDOK9kse0i_YMrChPWihUGgRuEj9DFcyuvgOfv0XaoJwYMGDmq65WMkzqDjWWIsEcDwO8084_I1Ud96j3Jgv94NAqcDlKtdFozrem6Tf-50iHItA3yaXZOG8MezdJmno4X8Z45YrmIkKqmFYlMtOJrkZKKlaYxKKYN9lhjz-VjoIkELAn7mExDOt2OUmwVBU9tKH9qNp2dyoGhlmJf50yl_ifOvz-hrI91wYTBMYgwfcgBZGMLO18E2ELixPR2wanCbo7cuWxiH1bu0Ytin-cRNM9ltSLP85nMoz2rMrm5u4cvtzdw_-M7fP119-0naRTPvOL_W1IvWASQEgraULG65AJfpDqSoNB0FBUGvZQJMjWT4979zE5GVpiZrX4g5FRb2O0rfMytyRt8j5MbaUAzpoH6GMOGbbcPxhGHnZJ5xerXsxhfvUzjQIXRYCReDwakAG6GcL9hPipwa5Kw4etNH8cs4mg22AvnGbqa9TGchf2sn6KLq_vwJxH-7329S7Vhu7eIhPe2PYqX8njuBLM3qN_IzopnER2xDguG4_NqAm7fCTFvB6wBupUHsGBYC6yPCbXp02MamKBXl0j_bL95gM9OWDaNJ8w2EtIIg5Ut3GCVQ-dMvswwBJJQtGbL1V5Rw6VwNX3n0qzlAxdrP5vXwPCuOrpsB4ATi9owlTQ3GEYR7LC0Rlx0h7bHchqlHlvTwkkpla8-Iikq0GHR_iG3ZxoV4wTwD37WKU3blTFeX-JtA8W-p3I68egDilcfl06Y4ZqXxEnWNIcuFGPi2r3b43CUe6CK2XbaWj2l6EncsZz6-Bt5SC-Svw). It is not a story to copy.

![Eight pages in a row. A grey dot rises from the foot of a black block to its top](images/stand-in-jump.png)

**What you just did:** You saved the same pages in a second way. In the GIF each page is a frame: most stay long enough to read, and eight go by quickly.

### Step 44 · Book, moving story, or both · 10 minutes

**You will make:** a decision about your finished piece.

**Open it:** the PDF from "my story" and the GIF from "my story moving".

**Guess first:** Which will your listener from step 33 like better?

**Change it:** Show both to someone if you can.

**Look and choose:** A book can be printed and held, is read at the reader's own speed, and has room for more words. A moving story plays by itself, can be sent as a file, and shows one moment happening. Choose your finished piece: the book, the moving story, or both. Write one line saying why. Then **File**, **Download .py** for each sketch.

**What you just did:** You chose the form of your story after trying both forms with your own pages.

---

## Sitting 9 · Finish, show and explain · 70 minutes

### Step 45 · Last look · 10 minutes

**You will make:** your finished pages.

**Open it:** the sketch for the form you chose. If you chose both, do this step and the next in each sketch: a change in one does not reach the other.

**Guess first:** Is there anything you would be sorry to see in print?

**Change it:** Go through the list in step 32 once more. Read the cover and the last page too.

**Look and choose:** Fix what must be fixed. Leave what is good enough.

**What you just did:** You decided the piece is finished. That is a choice too.

### Step 46 · A page about the book · 10 minutes

**You will make:** a page that says how the book was made.

**Open it:** the same sketch.

**Guess first:** What would a reader be surprised to learn about your pictures?

**Change it:** Write a recipe such as `about`, and place it after your last page. A few centred words are enough. For example: "Every picture in this book was drawn with code." Add your nickname and the year. Leave out your full name and your school.

**Look and choose:** Plain words only, or with your hero, very small, beside them? Keep one.

**What you just did:** You told your reader what they are holding.

### Step 47 · Print it or send it · 15 minutes

**You will make:** your story in a form you can hand to someone.

**Open it:** your PDF or your GIF.

**Guess first:** Each page is half the size of a sheet of printer paper. In how many ways could the pages go on to sheets?

**Change it:** Choose one.

1. **Large pages.** Print one page on each sheet, with the print window set to fit the page to the paper. Staple the sheets down the left side.
2. **Small pages.** Set the print window to 2 pages on each sheet. Cut each sheet in half with scissors, put the pages in order, and staple.
3. **A folded booklet.** Some PDF programs have a "booklet" choice. It needs printing on both sides, and 8 or 12 pages in all. To reach that number, add pages that have only a background.
4. **No printer.** The PDF on a screen is your book. The GIF can be sent as a file.

**Look and choose:** Print one page first and look at it. Are the colours and the letters as you expected? Then print the rest.

**What you just did:** You made your story a thing in the world. The guide has more about paper under [Preparing a file for print](https://funground-hq.github.io/guide/13_saving_your_work/#preparing-a-file-for-print).

### Step 48 · Show it · 15 minutes

**You will make:** a reading of your finished story.

**Open it:** your book or your moving story.

**Guess first:** What will they ask you afterwards?

**Change it:** Read or show the story to someone, from the cover to the last page. Then say three things:

1. What your hero wanted, and why you chose that ending.
2. One page you changed, and what it was like before.
3. What you would add with three more weeks.

**Look and choose:** Decide where the story goes now: to a younger child, to a friend, on a shelf.

**What you just did:** You showed a finished piece and spoke about your choices.

### Step 49 · Say how it works · 10 minutes

**You will make:** an explanation of your own code.

**Open it:** "my story", beside the finished piece.

**Guess first:** Which part of the code will be hardest to explain?

**Change it:** With the same person, or aloud to yourself:

1. Point to the hero recipe. Change one number in it while they watch, and say which pages will change.
2. Point to the book lines. Say how a page gets its place in the order.
3. Point to the `words` recipe. Say what the red words mean.

**Look and choose:** Which of your recipes are you most pleased with? Say why.

**What you just did:** You explained how your code makes your story. A person who can explain it can change it.

### Step 50 · Look back · 10 minutes

**You will make:** two sentences about three weeks of work.

**Open it:** "my story week 1" and your finished piece, one after the other.

**Guess first:** What changed most between the three pictures of week 1 and the finished story?

**Change it:** Look at both. Finish these sentences: "The biggest change was ___." "Next time I would ___ sooner."

**Look and choose:** Choose **File**, **Download .py** once more, and keep every sketch and every file. Choose one to show first when someone asks what you can make.

**What you just did:** You compared where you started with where you ended.

Before you send your story on or post it online, read [Sharing your work](https://funground-hq.github.io/safety/#sharing-your-work). A story that goes online should have no full names, addresses, school names, phone numbers or photos of people, in its words or in its code.

---

**You made:** a story of your own in pages: your characters, your words and your ending, as a book, as a story that moves, or both, with the sketches that draw them and two earlier editions.

**You can now:** plan and build a document of many pages, keep a character and a page design the same throughout, set words in boxes, turn pages into frames that move, and improve a piece by testing it on readers.

**Next:** Three places to go, all on the website. [Creative practice with funground, lesson 9](https://funground-hq.github.io/course/09_motion_interaction/) makes things move without pages. [Lesson 11](https://funground-hq.github.io/course/11_capstone/) asks you to make a small visual world. The gallery sketch [A booklet with three pages](https://funground-hq.github.io/gallery/documents/01_booklet/) shows pages of different sizes.
