---
robots: noindex
search:
  exclude: true
title: "Talk to a board · Curious · 30 minutes"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../index.md).
>
> The steps follow the live lesson [Meet the board](https://funground-hq.github.io/lessons/board/01_hello/), which the path page says was run on a real Arduino Uno on 5 December 2026. These parts are NEW and **not tried on a board**: the blinking L light in steps 1 and 2, the way to get `line_link.ino` in step 2, and changes 2 and 3 in step 4. The Play link in step 3 was made and decoded again, and **not opened in a browser**.

# Talk to a board · Curious · 30 minutes

**You will make:** a board that answers your sketch, and notes of your own that it answers in different ways.

A **board** is a very small computer with no screen. Yours is an Arduino Uno. A **sketch** is a short program. **Play** is the page on this site where you run sketches and change them.

This path is for learners of 12 and over. Younger learners are welcome too. At any age, this rung needs an adult beside you.

## What you need

- An Arduino Uno and its USB cable. If nothing works, try another cable.
- A computer with Chrome or Edge. A phone cannot talk to a board.
- **An adult, for the whole 30 minutes.** Together you install one program, the Arduino IDE. The adult can do that before you sit down.
- No account.

**This rung does not start in Play.** You hold the board first, then you put a program on it. Play comes in step 3.

**Stay safe.** Read [Safety and responsibility](https://funground-hq.github.io/safety/#making-things) with the adult first. Stand the board on card, not on metal. Never connect anything to a mains socket.

## No board yet?

The lessons need a real board. You can still start today:

- Do the four steps under [Just enough Python](https://funground-hq.github.io/learn/board/#1-just-enough-python): about 50 minutes in Play, with no board.
- Look at the picture in [What is a board?](https://funground-hq.github.io/lessons/board/01_hello/#what-is-a-board) to learn the parts by name.
- The parts are listed on the [path page](https://funground-hq.github.io/learn/board/). Ask an adult before anyone buys anything.

### Step 1 · Find six things on your board · 5 minutes

**You will make:** nothing yet. You get to know the board.
**Open it:** [What is a board?](https://funground-hq.github.io/lessons/board/01_hello/#what-is-a-board)
**Guess first:** the board has no screen. How could it show you that it has power?
**Change it:** turn your board the same way round as the picture. Put a finger on the USB socket, the L light, pin 2, 5V, GND and A0. Then push the cable into the board and into the computer.
**Look and choose:** a small green light comes on. Now look at the L light. Some new boards arrive with a tiny program inside that blinks it. If yours blinks, remember that for step 2. If not, nothing is wrong.
**What you just did:** you found the **pins**, the metal holes that wires go into, and you gave the board power.

### Step 2 · Put a program on the board, with the adult · 15 minutes

**You will make:** a board that can read notes from a sketch.
**Open it:** [Put the program on the board](https://funground-hq.github.io/lessons/board/01_hello/#put-the-program-on-the-board)
**Guess first:** when the adult presses Upload, what on the board will show that the program is going across?
**Change it:** follow the lesson's five steps with the adult. In its step 2, the link shows `line_link.ino` on GitHub, a site where code is kept. The adult downloads the file there, or copies all of its text into the Arduino IDE, in place of the text that is already there. You do this once: the board remembers its program.
**Look and choose:** two small lights flicker, then stop. If your L light was blinking in step 1, look at it now. What changed?
**What you just did:** you gave the board a program called `line_link`. A board only understands the notes its own program knows.

### Step 3 · Ask the board its name · 5 minutes

**You will make:** your first conversation with a board.
**Open it:** [the lesson's sketch, opened in Play][play-hello]. Use this link. The lesson's own "Open it" link shows the code on GitHub and does not open Play. Then read [Run it](https://funground-hq.github.io/lessons/board/01_hello/#run-it) in the lesson.
**Guess first:** press **Run**. The canvas is the area where the sketch draws. It says "The board says: nothing yet". What will it say after you connect?
**Change it:** press **Connect** and choose your board from the list. Wait two seconds.
**Look and choose:** read the canvas again. Which words came from the board?
**What you just did:** your sketch wrote the note `HELLO`, and the board wrote its name back. They talk in short lines of text along the cable.

Nothing happens? See [When nothing happens](https://funground-hq.github.io/lessons/board/01_hello/#when-nothing-happens).

### Step 4 · Send your own notes · 5 minutes

**You will make:** two notes, and the board's two answers.
**Open it:** [Your turn](https://funground-hq.github.io/lessons/board/01_hello/#your-turn), with the sketch from step 3.
**Guess first:** you will change `"HELLO"` to `"LED 1"`. What will the board say? Will anything else happen?
**Change it:** one change at a time. Press Run after each, and wait two seconds.

1. Change `"HELLO"` to `"LED 1"`. Read the canvas, then look at the L light.
2. Send a word the board has never met: a nickname or a made-up word, such as `"ZORP"`. Guess its answer first. Then look at the L light again.
3. Send `"led 1"` in small letters. Does the board mind? Look at the light once more.

**Look and choose:** write down two of your notes and the answer to each. Which answer surprised you most?
**What you just did:** the board did what one note asked, and wrote back to say so. When it did not know a note, it said that too: `ERR` is short for error.

## You have finished Curious

**You made:** a board that answers your sketch, and two notes with two different answers.
**You can now:** name six parts of an Arduino Uno, put a program on it with an adult, and send it a note and read its answer.
**Next:** [Tinkerer · 3 hours](tinkerer-3-hours.md). A click switches the board's light, two wires become a switch, and a pencil line becomes a knob.

[play-hello]: https://funground-hq.github.io/play/#code=TY_BCsIwEETv-YolXlKUUlREvHhQwYPixbuk7UaDNZHslqpfb2ytuMc3w87MANYeCfiCkHsdStCOGgxLYW93HxhM7c7B1y4KBKanrVUIUaIBQq7vKlkIiGdSsi9Us2k2gnGWJS1s3WnhncOClVwd9lP5rxC6UsntZrc7RN59LYNu-qedq7LE6FTyzcl1ce2aKdlcLKPsFWOrSsm8ioYfY3zwqa02nv8zJY-_5aSftAAJwz5QE49gEpfMs08tk4b6k_8G&file=board.py%3AjVddj9NGFH33r7gyL3YxJlnKS6qAVrCtkFqogApVdBVN4knirmO7MxOyEeK_99w7449sdmkjgY1n5n6ce-65QxzHy0aZYkZuq2mrq1YbeZWvVGlrm9rS3mpyDTlV3fBT1XRpin1ZN_QH_iRFs7JPw96ncjLNo-gjzPCy2cNCVdZ6gb9uKGHz66Yq4GmpbVnA9La0tC4rneZ0GZySvdFutaVy1zbG2WEPvBccEP7V7DnYst7YWRQRfuI7XzV1rVcuiV-9--3HOOUFKmFQu32bpDNqWl1Lkiu1rHxifcYJNv5eqSMdmz2ttk3Dmfer-GisrtbpyFtVWqfrxLsJPxgpjDokaUb6izZHWhu10wBZ3WhePGyVG5ndKktWlUWGGJGcrCLbgyodkhv54uUk_vXqNU3jzqEcGWw1tRawqVmT07dudNpohdOXk3gUKx-slHVU73fLk9rvtLJ7o9kiKWrLOqMJYzWdXDyLIiVOjdb0RVV7FKN0dKN1C660vKtQDvl6v6hTzchyEbVBAf33l0DHbziU-Mrr8EIX9HeD-Au28svb1y9TLngUsOZIkz5myXOImCFk4n0q3ZZAPPmayYZdwxS2DqYQaj1DuJaWe-eQnI-LJAhOi5faSq3AUtPsQMe141hMudm6bnMAZ6drl0dvgJ7WMNwerTalqjxkq2bX7h0wTdqj2-LTkx0SbOEecVRVvzv9yTOOWQAUVcV1OuZRHMeRZz-t9_XGCIrYs44iZ44zKWxY94YifbvSraM38vHKmMbMxqx8NASINOrGdaFo9P9KGfAUUR4YvR6zyFNMDs3pLdgVRb6ec_pZVQD17PeIPpo98Nzquis1-wtdqYtIkH7w-HCem90zAsdPSBFJ-ecUIwnufzpqF5-Y-B5HosgrUchnsdW8MqdlHN8bjvQjVwcQlV84iNCgDCE8I8vDtql830WL0LYw-Pn6PnO8y3Ii0rnc-g3zxY6ihG0hQbRgrdIc3CRayKcHgfM5s-BadbT0_ury9Z--CKWPHqU2DP8idOycvn67N9-7mjBWAq2gyShKtFAQ6CJg-JAVrp6SUDilZg8mNyaTLusiO6CFgrGFcpJoFBV63fElYS7Pg5R70qMx3j0s4TnxIhcA1o2WrC2PLECTMauQAOswvi05InfgSsBbYXNuOfawqZolCC9Ez0QZMkEkI2EOHsIZPEOx8eYrhRcpE54eZrxIcmL3xNK5iftPdhXPTumeMV8zcCzrlr9-yzyjRdg7ieBfx3ffyPkHeQiyGU2nzy8mE8hkudPAYz5JqVx3La-Zab3NoC8nVq7kW9nU5976c51g-IXQOP3qwPF1visrzNMkDRyQecf9MlT-w_fHHUboHgUG3cOYzAnyvGlQbmHceY8xefwM78vflSRXbdtHEELqxn0f0CvWcrmdgOyjaS-OPdH6hUEm7k5_dIG0BWds794A7vLyXhp15BnYhjL2iDPaQ4WCAq_z0i5E5hctOsWGc_wzuCyZ2qPh9fFxqJ-_RvjXsu6g8jeiH0TbuqC44vKS27YqXbKM_6rHd4-x1LSlxsAN1BjrKXN9JlcL7mfIB2btrRO2Bm4Zvw8gi_chS-YDYuCveYEOL3SieSjaeWy0TPg4za0zJW6FAzSNKVgb-XCIe1gEorL-eTa9pjkEPhaZja8Hp4JYp9Q8yPoVXXXHT3eHWdZf1kbOKjBNTqTs7cILpwQwEf_xpzfvr-JTc6P6-q0-1Hgan2yTaB62P70GN4pyw-mf2w8K9bmLBR6Av0u6s6kUF1dNej69iM-Pj2dHR9Wh-elJrwkv6NlkMpmdT5fuYiGjuOD2ZuIEuQdF0G6jOTiDApACFweCn9fIXzjCd0ai4_YdZcsPpnQ6SXqVaJs2gWo-JuF3rmuhWtophvQLJuFcrt69bnz8XzdvERa5fMtltL-Bi7oARkyxjSrl-iCjWdX2AGO4e-qzceZh7yQC0_Y_VMJrAMnFM0F5VLswqt5ofhfRuMV_CRAY7u-F28o7h5bRqlK7ds7ApmnvY8A1CfUPDgkdfFr8_jbwgp5PJumsKzpv_ge843FDinWil4Gz6khnUoyq8CXkvDanXByBAkp4vIdhNAIjMD_faJfINhA8jf4F
