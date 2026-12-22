---
robots: noindex
search:
  exclude: true
title: "Circuits · Tinkerer · 3 hours"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../index.md).

> **For the reviewer: what runs in Play today.** Circuits is on the **test site only**, and not on PyPI. On the test site, only the night light has an "Open in Play" link, and only the night light is tested in Play. Each sketch on this page has a link that carries its code to the test site's Play. Play's own code says it loads the circuits library for any sketch that imports it, and they do: all nine links on this page were opened and run in the test site's Play on 22 December 2026, on a computer, by an automated browser (see [the link check](https://github.com/funground-hq/funground-product/blob/main/ux/courses/play-link-check-2026-12-22.md)). All ran with no error, about 20 seconds after the first opening. **Not tried:** dragging a slider or holding the button (the browser tool could not). **Found:** in steps 13 and 15 the pin D2 card's text "input pullup · reads 1" is cut off at the card's edge, so the number the learner is told to watch could not be read. That is for Engineering to fix in the circuits library. The blink in steps 5 and 7 was slower than half a second in that browser. All the code on this page was run on a computer with the simulator built from the repository.

# Circuits · Tinkerer · 3 hours

**You will make:** a signal light with your own rhythm, and then a lamp with a button and modes that you invent.

**You need:**

- a computer with a keyboard and a mouse or trackpad, and a browser. Nothing to install and no account
- paper and a pencil, for your guesses
- to have done [Curious · 30 minutes](curious-30-minutes.md)
- a little Python helps: what a variable is, and what `if` does. Each new piece of Python is explained where it first appears

**Everything here is simulated.** There is no board, no battery and no wire. The computer works out what the electricity would do. Nothing can get hot or break. Where a real part would behave differently, the step says so.

**Who it is for:** learners of 12 and over. If you are younger, do it with an adult.

**How each step works:** look, predict, make, compare, choose, extend. To predict is to write your guess down *before* you run. A wrong guess is the useful kind: it shows you what to look at. Play runs your sketch again a moment after you stop typing. Every slider, switch and knob then goes back to where the code puts it.

There are 17 steps in six parts. Together they take about 3 hours. Stop after any part and come back later.

| Part | Steps | You meet | Minutes |
|---|---|---|---|
| 1 | 1 to 4 | one loop: a battery, a resistor, an LED | 38 |
| 2 | 5 to 7 | a pin that code switches · **you make a signal light** | 35 |
| 3 | 8 to 10 | a knob | 30 |
| 4 | 11 and 12 | the night light, built by you | 22 |
| 5 | 13 to 15 | a button · **you make a lamp with modes** | 35 |
| 6 | 16 and 17 | when things go wrong | 20 |

---

## Part 1 · One loop

### Step 1 · A loop that lights · 10 minutes

**You will make:** the smallest circuit there is: a battery, a resistor and an LED.

**Open it:** [Open in Play (test site)](https://funground-hq-test.github.io/play/#code=XY7LTkMhEIb38xQTVpA05CxMTU3Oxpq400cwFIaWhAIZQKNPL6f1aOMs5vLPN5dwLpkb-p6OnHtyaCp6CP_UNxvY9tDq0l5zAIvzb6X310SK10QYcy5CgdUH0xrxpxQl9io2KJ5fnkZ4z7HVebcQTDXUlvkPMcPl07nOd_fTQkRy8iL-DNscM8_iyERpHDlQsqfbTx4XQVoFAI48Vmq9SPUAOMzrGr5I7rbTBrfTtDKOzceKXPbpXpxpJNWNdIXGhNfck1TwDQ) and press **Run**.

```python
import funground as f
import funground_circuits as circuits

c = circuits.Circuit("One loop")
c.battery("plus", "GND", volts=9)
c.resistor("plus", "a", ohms=470)
c.led("a", "GND", color="green")
bench = circuits.Bench(c)


def setup():
    f.size(960, 600)


def draw():
    bench.update()
    bench.draw()


f.run()
```

Read the three lines that start with `c.`. Each one adds a part. The words in quotes are the places where its two ends are joined. Two ends with the same name are joined, as if a wire ran between them. So the electricity can go from the battery's `"plus"` end, through the resistor to `"a"`, through the LED to `"GND"`, and back into the battery. (`"GND"` is short for "ground", the usual name for the place the battery's minus end is joined to.) A whole loop like that is a **circuit**.

![Three cards on the bench: the battery B1 at 9 V, the resistor R1 of 470 ohms with 6.78 V across it, and the green LED1, glowing, with 2.22 V. All three cards say I 14.4 mA.](images/tinkerer-one-loop.png)

**Guess first:** Each card has a line that starts with **I**, the current: how much electricity flows through that part. Will the three cards show three different currents, or the same one?

**Change it:**

1. Change `ohms=470` to `ohms=1000`. Look at all three cards.
2. Change `"green"` to `"blue"` and read **I** again. Then put `"green"` back: the next three steps use the green LED's numbers.

**Look and choose:** Compare the glow at 470 and at 1000. Keep the one you like.

**What you just did:** You saw that there is one current in a loop. Parts joined one after another like this are **in series**, and the same current goes through each of them.

### Step 2 · Break the loop, then add a switch · 8 minutes

**You will make:** a loop with a gap that you open and close.

**Open it:** carry on in the same sketch.

**Guess first:** You are going to join the LED's second end to a new place, `"b"`, that nothing else touches. What will the current be?

**Change it:**

1. Change the LED line to `c.led("a", "b", color="green")`. LED1 gets an orange border. Point at it and read why.
2. Add this line under it, then click the S1 card a few times:

```py
c.switch("b", "GND")
```

**Look and choose:** With the switch open, read **I** on any card. With it closed, read it again.

**What you just did:** You made an **open circuit**, a loop with a gap, and no current flowed anywhere. Then you put a switch in the gap. A switch is a gap you control.

### Step 3 · Too much · 10 minutes

**You will make:** the same loop, pushed too far, and then made safe again.

**Open it:** carry on. Change the switch line to `c.switch("b", "GND", closed=True)`. Now the switch starts closed each time Play runs the sketch again.

**Guess first:** In step 1, more resistance gave less current. What will `ohms=100` do to the LED?

**Change it:**

1. Change the resistor to `ohms=100`. Two cards get a red border. Point at each one.
2. Try `220`, then `330`, then `390`. Which is the smallest that gives no red border?

| Resistor | LED1's current (simulated) | The bench says |
|---|---|---|
| 100 | 67 mA | the LED and the resistor are both past what they are made for |
| 220 | 30.6 mA | the LED is past 30 mA, where damage is likely |
| 330 | 20.5 mA | the LED is a little over its 20 mA |
| 390 | 17.4 mA | nothing: it is safe |

**Look and choose:** Choose a resistor that keeps the LED safe and still bright enough for you.

**What you just did:** You met a **rating**: the most a part should carry. A typical small LED is rated for 20 mA. The resistor is what protects it. On the screen you get a red border. A real LED at 67 mA would be damaged, and the simulation does not show you smoke.

### Step 4 · Guess with a sum · 10 minutes

**You will make:** a prediction on paper that matches the bench.

**Open it:** carry on, with the switch closed.

**Guess first:** This time, work it out. The battery pushes with 9 **volts** (V). The green LED takes about 2.2 V of that for itself. The rest, 9 − 2.2 = 6.8 V, is across the resistor. For a resistor:

```
current = volts ÷ ohms
```

So with 680 ohms: 6.8 ÷ 680 = 0.010 amps. One amp is 1000 mA, so that is 10 mA. Write that down.

**Change it:**

1. Set `ohms=680` and read **I**.
2. Now you choose. You want about 5 mA. Work out the ohms on paper first, then try it. Turn the sum round: ohms = volts ÷ amps, and 5 mA is 0.005 amps. Resistors are sold in fixed values. Near your answer there are 1200, 1500 and 1800.

**Look and choose:** How close was the sum? Which of the three values gets nearest to 5 mA?

**What you just did:** You used **Ohm's law**: current = volts ÷ ohms. With it you can choose a resistor before you run anything.

---

## Part 2 · A pin

### Step 5 · An LED on a pin · 10 minutes

**You will make:** an LED that code switches on and off.

**Open it:** [Open in Play (test site)](https://funground-hq-test.github.io/play/#code=ZVDbasQgEH33KwZLQSG4IYWFLeShbUpfyv5AKYv10hWyGkZloV9fTcgS2nnQOWeOZ2Z0lylgApv9N4bsNcgIlrg_7Ek5VNmlWMtrToiC_obEy5Iw-uTh_XWA4GFyHg6UEy992EqPBTPFiRJooospIKPDgTZAZTm6rq2l0Wg2Y_p2HMqlwhiwp2h0cfwyXp23ls-VYLVRA1GFyfQfN8tPTgjRxkI0KU-MPxIoYUV0P4Yd9m0D-7ZdNRrldZVUO3FFl4qsKQ8syos5qfIjCXY7eGjhHjoOS9zVjW1AOMvRgizNVPC6gWDtf3q2n5cQedKyNOAbapmhDGQFZs84-QU)

```python
import funground as f
import funground_circuits as circuits

c = circuits.Circuit("An LED on pin 9")
nano = circuits.Nano(c)
c.resistor("D9", "a", 220)
c.led("a", "GND", color="red")
bench = circuits.Bench(nano, scope=["D9", "a"])


def setup():
    f.size(960, 600)


def draw():
    nano.write(9, f.frame_count // 30 % 2)       # on for half a second, off for half a second
    bench.update()
    bench.draw()


f.run()
```

There is no battery now. `circuits.Nano(c)` adds a simulated **Arduino Nano**, a small board with a tiny computer on it. Its metal legs are called **pins**. `"D9"` is pin 9. `nano.write(9, 1)` makes pin 9 push with 5 V, which is called **HIGH**. `nano.write(9, 0)` makes it 0 V, **LOW**. Two cards you can leave alone: L, a tiny light on the board itself, and pin D13, the pin it sits on.

`f.frame_count` counts the pictures drawn so far, about 60 each second. `// 30 % 2` turns that count into 0, 1, 0, 1, changing every 30 pictures.

**Guess first:** HIGH is 5 V. Will the "pin D9" card show exactly 5 V while the LED is on?

**Change it:**

1. Read **V** on the pin D9 card while the LED is on.
2. Change `// 30` to `// 60`. Then try `// 15`. Do not go below `// 10`: see the note.

**Look and choose:** Which speed looks like a warning? Which looks calm?

**What you just did:** You used a pin as a small power supply that code switches. It is not a perfect one: the more current it gives, the more its voltage sags. That is why it shows 4.69 V and not 5 V.

> **Flashing.** Fast flashing can make some people feel ill. Keep any light on this page to three flashes a second or fewer, and tell people before you show them something that flashes.

### Step 6 · Your own rhythm · 10 minutes

**You will make:** an LED that flashes in a pattern you wrote.

**Open it:** carry on in the same sketch. Add the two lines that start `RHYTHM` and `BEAT` above `def setup():`. Then make `draw()` look like this. Its first line becomes two:

```py
RHYTHM = "1010100000"          # 1 is on, 0 is off
BEAT = 12                      # how many pictures each 1 or 0 lasts. Keep it at 10 or more.

def draw():
    step = f.frame_count // BEAT % len(RHYTHM)
    nano.write(9, int(RHYTHM[step]))
    bench.update()
    bench.draw()
```

`RHYTHM[step]` picks one character out of the text: the first when `step` is 0, the next when it is 1. `len(RHYTHM)` is how many there are, so the pattern starts again at the end.

**Guess first:** Read `"1010100000"` aloud as "on, off, on, off". How many flashes will you see before the pause?

**Change it:** Write a rhythm of your own. Some to try: a lighthouse (`"1110000000"`), a heartbeat (`"1101100000"`), or the first letter of your nickname in Morse code, where a dot is `1`, a dash is `111` and the gap between them is `0`. S is three dots, `"10101"`. A is a dot and a dash, `"10111"`. Look up your own letter, and end with some `0`s for a pause.

**Look and choose:** Try two rhythms. Watch the dark panel on the right as well as the LED. It is a **scope**: it draws a voltage as time goes by, so it draws your rhythm as steps. Keep the rhythm that says what you mean.

**What you just did:** You separated *what the circuit is* from *what it does*. The circuit stayed the same. The behaviour is all in the code.

### Step 7 · Make it: a signal light · 15 minutes

**You will make:** a signal with two LEDs, for a job you choose: a level crossing, a "busy, do not disturb" sign, a lighthouse, a robot's eyes.

**Open it:** [Open in Play (test site)](https://funground-hq-test.github.io/play/#code=jZFRS8MwEMff8ymODCGF0bV7GEzog1unCDpBfRtjpGm6BtukJCljfnqTlOncfPAe2tzd7__PcRFtp7SFqpd7rXpZAjVQIXFR3TGhWS-s8e3TGSEG2XcWL4cDwc9HMGIvaYMjJKlU59Da5YRFiMWaG2Gs0gTnczwGTN1nOk18q-ElCTl-WOfux1SjdIY1L_GFMk08VVxIiytp0fTcaQsuWX0-zsIXiB9yDIapjmeb4eICbyOE7h9f394dj1MfiQ8MPzECW3PQ9dHWLagqZE-rHJSETkiYo7fV8mWde4OgDS743_o0QYvVnb8_ncKfMYIPzjsQFqh1OCgNrdIcIVTyCgy3fUeiW-TRKjbik5P5LBnDLHG7GphS08MJMdZ5ZY6sNG35jrmHtzCZQBjiBhouSVhIFGi_tPighXWmYxDSDs2Nd9lGV0yaDNCwkl9UeJW470rquPPSMJybtIp1L0mEvgA)

```python
import funground as f
import funground_circuits as circuits

c = circuits.Circuit("My signal")
nano = circuits.Nano(c)
c.resistor("D9", "a", 220)
c.led("a", "GND", color="red")
c.resistor("D10", "b", 220)
c.led("b", "GND", color="blue")
bench = circuits.Bench(nano, scope=["a", "b"])

FIRST = "1111100000"           # the rhythm of the LED on pin 9
SECOND = "0000011111"          # the rhythm of the LED on pin 10
BEAT = 12                      # keep it at 10 or more


def setup():
    f.size(960, 600)


def draw():
    step = f.frame_count // BEAT % len(FIRST)
    nano.write(9, int(FIRST[step]))
    nano.write(10, int(SECOND[step]))
    bench.update()
    bench.draw()


f.run()
```

**Guess first:** Both LEDs have the same 220 ohm resistor. Will the red one and the blue one carry the same current?

**Change it:**

1. Read **I** on LED1 and on LED2 while each is lit.
2. Change the colours and the two rhythms until the signal does its job. The colours are red, orange, yellow, green, blue and white. Keep `FIRST` and `SECOND` the same length.
3. Change the name `"My signal"` to say what it is.

**Look and choose:** Show it to someone without telling them what it is for. Can they guess? Change one thing and ask again.

**What you just did:** You gave each LED its own pin and its own resistor. And you found that colour matters: a blue LED takes about 3 V for itself and a red one about 2 V, so less is left for the blue one's resistor, and less current flows (8.2 mA, not 12.2 mA).

**You are part-way.** You have made a thing of your own. Press **Share** in Play and keep the link.

---

## Part 3 · A knob

### Step 8 · A knob becomes a number · 10 minutes

**You will make:** a circle whose colour and size you set by turning a knob.

**Open it:** [Open in Play (test site)](https://funground-hq-test.github.io/play/#code=XVDLTsMwELz7K1bhYkNk3KYtLVIOBSRuPXJBKHITu4ma2JEfKuLrsV2CApb82PHs7Ox2w6iNA-nVyWivGuAWJOr-oVXdmdp3zsbv6Y1QDeVvRJ-vD5zt4az0EbSCPcsIUlzpOe8QYlwTVNNRO6FcpwfhhMHZ-i3LIQs54Xw9vIRLt4MtF6xijOXgvFElowVBR6Hqdi75FAEcC-Vgaz2K8j3qfBCEUCMkWOH8iMkjgrAktd2XwLtN0NwwNnEawy8TJRWgfmy4E5jMoCspAanHEmJRyhXv9akygjc4FiYwXzfAwGlYsGWRgzR6ANeKyXweJ8ohpPYQJwMX7fsmxg107sew0pV1Rp8nM5LKru-xpK094mTkPsnDLRSxrW3YuzWZyLFUL3CxDPDqIR4M7uAnb_tHcsWm0IlPV6VJLTZzLDaY7FnIgkrwlRyQqJrk40AlNV5hgr4B)

```python
import funground as f
import funground_circuits as circuits

c = circuits.Circuit("A knob on A0")
nano = circuits.Nano(c)
c.potentiometer("5V", "A0", "GND", ohms=10_000, turn=0.3)
bench = circuits.Bench(nano, scope=["A0"])


def setup():
    f.size(960, 600)


def draw():
    bench.update()
    bench.draw()
    knob = nano.analog_read("A0")             # 0 to 1023, from the circuit, as a real Nano would read it
    f.no_stroke()
    f.fill(f.hsb(knob / 1023 * 360, 80, 95))
    f.circle(320, 470, 40 + knob / 8)
    f.fill(40)
    f.text_size(16)
    f.text("A0 reads " + str(knob), 40, 470)


f.run()
```

A **potentiometer** is a knob. It has three ends: one to `"5V"`, one to `"GND"`, and a middle one that slides between them as you turn. Here the middle one goes to pin **A0**, a pin that measures. `nano.analog_read("A0")` turns the voltage it finds, 0 to 5 V, into a whole number from 0 to 1023.

**Guess first:** The knob starts 30 % of the way up and A0 reads 307. What will it read at 50 %?

**Change it:**

1. Drag the slider on the POT1 card to 50 %, then to both ends.
2. Swap `"5V"` and `"GND"` in the potentiometer line. What does turning up do now?

**Look and choose:** Which way round feels right for a volume knob? Keep that one.

**What you just did:** You turned a position into a voltage and the voltage into a number. At 50 % it reads 511, not 512: a measuring pin lets a tiny current leak away, and real boards wobble by a count or two as well.

### Step 9 · The knob sets the pace · 10 minutes

**You will make:** an LED whose flashing you speed up and slow down by hand.

**Open it:** [Open in Play (test site)](https://funground-hq-test.github.io/play/#code=XVFNa8MwDL37V4iMgQ3B9VJWaCGHboUdBj3uMkZxHaU1a2zjOBT26ycnzSjzQdbH09OTbbvgY4J2cKfoB9eA7qFl9l_2YGw0g019Ls8-Ywbqv0i-Tg4vtvDt_BF6JHg6IwRtsBDMaefv8XuKuRHMyOATumR9hwkjL54_ihKKrcr2bb-jKw3R1UouMzhib_vkCbdbZ4QmU1Uqly7Y8DG-tRl_8bEuIjY0_ojOnO_nv-QEz6pK6I0PWH_ehuriSzDGGmzzEkPgYsOATit7-4N8vVIlrJSaMU3U1xkybl5DZpXa6Ys_HSJqkkXMYkQcUSdCWJd4KzsdDlG7E_LcWAIRP6lqmemzJ0TueJhYqU1tqADBGnoQpL8YySS838q5dUN2nDNKuEabSHBJ0tuoOzwY-s0Ei8Uk4xGqWRS9hRxCowl-n5p2o0VbGQfHBfsF)

```python
import funground as f
import funground_circuits as circuits

c = circuits.Circuit("A knob sets the pace")
nano = circuits.Nano(c)
c.potentiometer("5V", "A0", "GND", turn=0.3)
c.resistor("D9", "a", 220)
c.led("a", "GND", color="red")
bench = circuits.Bench(nano, scope=["A0", "a"])


def setup():
    f.size(960, 600)


def draw():
    knob = nano.analog_read("A0")
    beat = int(f.map_range(knob, 0, 1023, 60, 10))    # knob at 0: 60 pictures a beat. Knob at 1023: 10
    nano.write(9, f.frame_count // beat % 2)
    bench.update()
    bench.draw()


f.run()
```

`f.map_range` stretches one range of numbers onto another: here 0 to 1023 becomes 60 down to 10.

**Guess first:** With the knob all the way left, will the LED flash fast or slowly?

**Change it:**

1. Turn the knob from end to end.
2. Swap the `60` and the `10`. What changed?
3. Change `60` to `120`.

**Look and choose:** Keep the direction and the range that feel natural to your hand.

**What you just did:** You let a reading from the circuit steer the code. This is the pattern of every gadget with a small computer in it: **measure, decide, act**.

### Step 10 · The knob dims the light · 10 minutes

**You will make:** a dimmer.

**Open it:** carry on in the same sketch. In `draw()`, take out the line that starts `beat =`, and change the `nano.write` line to:

```py
    nano.analog_write(9, knob // 4)
```

`knob // 4` divides by 4 and drops what is left over, so 0 to 1023 becomes 0 to 255. `analog_write` takes a number from 0 (off) to 255 (fully on).

**Guess first:** Fully on, this LED carries 12.2 mA. With the knob half way, what will its card say?

**Change it:**

1. Turn the knob to 50 % and read **I** on LED1. Notice the word **avg** after every number.
2. Turn it slowly from end to end and watch the glow.

**Look and choose:** Find the dimmest setting you would still call "on". What number is A0 reading there?

**What you just did:** You dimmed an LED the way a board does it. A pin cannot give "a bit of" 5 V. So it switches on and off about 490 times a second, too fast to see, and stays on for a bigger or smaller share of the time. The card shows the average (6.1 mA at half way). This is called **PWM**. On a Nano only pins 3, 5, 6, 9, 10 and 11 can do it.

---

## Part 4 · The night light, built by you

### Step 11 · Light becomes a number · 12 minutes

**You will make:** the night light from Curious, and this time you know every line.

**Open it:** [Open in Play (test site)](https://funground-hq-test.github.io/play/#code=XVFBasMwELzrFYtKQAZjlDRNSakPaQM9FHLooZdSjCqvE4EiGckmaV9fSY6DWx_W2pnR7A5Sx9a6Dpre7J3tTQ3CQ0PUP7SSysledT7S45kQCeW1K56HA6M7tT90oGOlGTHC2KlsF3omMyKLpKg8Gm8do3fvNAe64aHq_lzecp7B9buBo3U4eAYevQeHXvlOGIk5HAKODjY8uA54dExe9GW3Db85r3hw_MNv15EXoSwWidJYs9RfLkmrrSvpN2ptTyHKFxp5mGZ5igCLCXPw0rZYflymCvqZEbLdvL0G_d18QQipsQGPXd-y7IHEUE3h1Q-y9YrnsIrLDZraidMoSYGDQxxRCCO03VcORZ3CZUmSqJNTXXAKOUE1l1uPkMaj9gh80KYARd_WIqin0DDzslWjtGZLPrYdnsMrxU3nqykWd4C4jIdZTWE2vs4yxFnepzhN4XrDMvIL)

```python
import funground as f
import funground_circuits as circuits

c = circuits.Circuit("Night light")
nano = circuits.Nano(c)
c.light_sensor("5V", "A0", lux=300)          # more light, less resistance, higher A0
c.resistor("A0", "GND", 10_000)
c.resistor("D9", "a", 220)
c.led("a", "GND", color="yellow")
bench = circuits.Bench(nano, scope=["A0", "a"])

DARK = 512


def setup():
    f.size(960, 600)


def draw():
    light = nano.analog_read("A0")
    nano.write(9, 1 if light < DARK else 0)
    bench.update()
    bench.draw()
    f.fill(40)
    f.text_size(16)
    f.text("A0 reads %d" % light, 40, 470)


f.run()
```

Look at the first two parts. The **light sensor** is a resistor that light changes: more light, less resistance. It sits between 5 V and A0. A plain resistor sits between A0 and GND. The two share the 5 V between them, like the two halves of the knob in step 8. Now it is light that turns the knob.

**Guess first:** You are going to swap the two, so the plain resistor is on top and the sensor is at the bottom. In the dark, will A0 read a low number, as now, or a high one?

**Change it:**

1. First drag LDR1's slider and write down what A0 reads at 2 lux and at about 300 lux.
2. Swap them: `c.resistor("5V", "A0", 10_000)` and `c.light_sensor("A0", "GND", lux=300)`. Read A0 at the same two light levels.
3. The light now comes on when it is bright. Change one character in `draw()` to put it right.

| Light on the sensor | A0 reads, sensor on top | A0 reads, sensor at the bottom |
|---|---|---|
| 2 lux | 250 | 773 |
| 300 lux | 937 | 86 |

**Look and choose:** Both ways work once the code agrees with the circuit. Keep the one you find easier to think about.

**What you just did:** You built a **voltage divider**: two resistances in a row that share out a voltage. A pin cannot measure resistance, only voltage, so this is how a sensor becomes a number.

### Step 12 · A knob sets the line · 10 minutes

**You will make:** a night light you can adjust without touching the code.

**Open it:** carry on in the same sketch. You add a knob on pin A1, show both readings on the scope, and let the knob be the line. That is two new lines and two changed ones. The comments say which:

```py
c.potentiometer("5V", "A1", "GND", turn=0.5)        # new: put it above the bench line
bench = circuits.Bench(nano, scope=["A0", "A1"])    # the bench line, changed

def draw():
    light = nano.analog_read("A0")
    dark = nano.analog_read("A1")                   # new
    nano.write(9, 1 if light < dark else 0)         # changed: dark, not DARK
```

Keep the rest of `draw()` as it was. If you swapped the halves in step 11, use your own `<` or `>`.

**Guess first:** If you turn the knob up, will the light come on in a brighter room, or only in a darker one?

**Change it:**

1. Set the light to about 30 lux. Turn the knob up and down until the LED switches.
2. Watch the scope while you do it. What are the two lines doing at the moment the LED changes?

**Look and choose:** Set the knob for the room you are sitting in.

**What you just did:** You moved a setting out of the code and into a part. The person who uses your night light can now tune it with a finger. On the scope, the LED switches at the moment the two lines cross.

---

## Part 5 · A button

### Step 13 · A button, and what it needs · 10 minutes

**You will make:** an LED that is on while you hold a button.

**Open it:** [Open in Play (test site)](https://funground-hq-test.github.io/play/#code=ZVDNagMhEL77FIO9KCzLdg-BFPbQNtBbXiEYnU2mbFT8IdCnr7pJSVsPMjN-fj9DF-9CgjnbU3DZGlARZkZ_pgdNQWdKsT7fa8Y0TD9d_74Wgr_CMafkLJfMKuseMfvSCy2Z7leI4LuRd8A_9rsbur84g2IsM7I-p4PPy5I9l_D_PIEnCyMEVCbCM2SbaIF0xps-fDqyEShBclAUimrASDG5UHS3VVeVaxyHamhBI1rfzHSg3eLCxE8BsSY5otXnxyhvdSCqZckYMzhDxJS9kC-smpv7SF8otpuhg80w3DEmqOsd0ij77I1KKGQbGXe1RaQtwtCJkloONZ4YJUwTDL_SD3BBVQL6kiqiaQTt5zVQYdx2ZSc0r5y4RIRBPuiuToqtuQ_ZCsm-AQ)

```python
import funground as f
import funground_circuits as circuits

c = circuits.Circuit("A button")
nano = circuits.Nano(c)
c.button("D2", "GND")
nano.mode(2, "input_pullup")                   # pin 2 reads 1 until the button joins it to GND
c.resistor("D9", "a", 220)
c.led("a", "GND", color="green")
bench = circuits.Bench(nano)


def setup():
    f.size(960, 600)


def draw():
    bench.update()
    down = nano.digital_read(2) == 0           # 0 means pressed
    nano.write(9, 1 if down else 0)
    bench.draw()


f.run()
```

Hold the mouse button down on the BTN1 card to press the button. `nano.digital_read(2)` gives 1 if pin 2 is near 5 V and 0 if it is near 0 V.

**Guess first:** The button joins pin 2 to GND when you press it. So what does pin 2 read while you are *not* pressing: 1 or 0? Look at the pin D2 card to check.

**Change it:**

1. Hold the button and watch the pin D2 card.
2. Change `"input_pullup"` to `"input"`. The D2 card gets an orange border. Point at it. What does the LED do now?
3. Put `"input_pullup"` back.

**Look and choose:** Make sure the button works again. Then swap the `1` and the `0` in the `nano.write` line. Now the light is on until you press, like a fridge light, which goes off when the door presses its button. Keep the way you like.

**What you just did:** You met a **pull-up**: a resistor inside the board, from the pin up to 5 V. It makes the pin read 1 when the button is open. Without it, the open button leaves the pin joined to nothing, which is called **floating**. The simulation reads a floating pin as 0. A real one reads 1 or 0 at random. With a pull-up, the button reads backwards: **0 means pressed**.

### Step 14 · One press, one change · 10 minutes

**You will make:** a light that one press switches on, and the next press switches off.

**Open it:** carry on in the same sketch. Add two names above `def setup():` and change `draw()`:

```py
lit = False
was_down = False

def draw():
    global lit, was_down
    bench.update()
    down = nano.digital_read(2) == 0
    if down and not was_down:
        lit = not lit
    was_down = down
    nano.write(9, 1 if lit else 0)
    bench.draw()
```

`global` lets `draw()` change the two names that were made outside it. `was_down` remembers whether the button was down in the picture before.

**Guess first:** If you hold the button for three whole seconds, how many times will the light change?

**Change it:**

1. Press and let go a few times. Then hold for three seconds.
2. Change the `if` line to `if was_down and not down:`. Press slowly. When does the light change now?

**Look and choose:** A change when you press, or when you let go? Try both and keep the one that feels right.

**What you just did:** You caught an **edge**: the moment something changes, not the time it stays changed. `down and not was_down` is true for one picture only, the first one of each press.

### Step 15 · Make it: a lamp with modes · 15 minutes

**You will make:** a lamp with one button that steps through modes. You invent the modes.

**Open it:** [Open in Play (test site)](https://funground-hq-test.github.io/play/#code=jVNNb5wwEL37V4yoIpkWEZZs0i7SXtpte0py6A9AXrAXq8ZGtind_vqODZtsV2kUDuAZv3nz9ZD9YKwHMeqDNaNugTkQRF5460baZpTehevTmZAGtk9W_mU-0OT-CIr1Q5ISzbQ5hzygTZuUNPl-9N5omuzKJIPk-8NuQee9aTkt0Sf1MPp6GJUaA1WTW-6k88Zi0CYEMXyVZRGuFG9ptCNTBo1Rxm6TqZOeY-ye66Y7r-NzcNCQLyXk_nH39Qfe3sCLzzvozAQ900cItTnwHY_9QcccCS6MLeB_wQEdQdKDdCA1aDNVGICGEYJMzNWtmTSSfGPKcUJIywU47seBphUJLCJ38g-nm7sig7sCO54xrWXTCXJQZs9UzJTBiTPexObzcWiZ5zSNriVfnHcrD9IzVVvOWlqmsMVmIkiKGcdQE9r4J9I5X3iW3mn8foBVClcwD_NiBlj2CneVhWFo2LPmJ3izpDnrP5YcnYr_4uqVsf7DHtMXVZzmUvhc2RZWz8WeKMvb2zfQrSrUvlJHMPqSs3yZ8z1QkQvLel43-Md4uL6GmwIngjN95i0rYOAUCkoo5rrIFNfANFPmUE8WFUs32UydkrMNztte9CCkUnRdnEzPf_s6aqT8dO6jScx61SZYyKyNNS5j_TFqSOR21DQlfwE)

```python
import funground as f
import funground_circuits as circuits

c = circuits.Circuit("My lamp")
nano = circuits.Nano(c)
c.button("D2", "GND")
nano.mode(2, "input_pullup")
c.resistor("D9", "a", 220)
c.led("a", "GND", color="white")
bench = circuits.Bench(nano)

MODES = 3                      # how many modes the lamp has
mode = 0                       # the mode it is in now: 0 is off
was_down = False


def setup():
    f.size(960, 600)


def draw():
    global mode, was_down
    bench.update()
    down = nano.digital_read(2) == 0
    if down and not was_down:
        mode = (mode + 1) % MODES              # 0, 1, 2, then back to 0
    was_down = down

    level = 0                                  # mode 0: off
    if mode == 1:
        level = 255                            # mode 1: fully on
    if mode == 2:
        level = 255 * (f.frame_count // 30 % 2)    # mode 2: a slow flash
    nano.analog_write(9, level)

    bench.draw()
    f.fill(40)
    f.text_size(28)
    f.text("mode %d" % mode, 40, 470)


f.run()
```

**Guess first:** The lamp starts in mode 0. How many presses bring it back to mode 0?

**Change it:**

1. Press the button and count.
2. Change mode 2 into something of your own. A dim mode is `level = 40`. A rhythm from step 6 is `level = 255 * int(RHYTHM[f.frame_count // 12 % len(RHYTHM)])`, with your `RHYTHM` line added near the top.
3. Add a fourth mode: set `MODES = 4` and write an `if mode == 3:` of your own.
4. Choose the colour, and change the name `"My lamp"`.

**Look and choose:** In what order should the modes come? Put the one you would use most straight after "off".

**What you just did:** You made the code remember a **state**, the mode it is in, and step it on with each press. `% MODES` makes the count go round.

---

## Part 6 · When things go wrong

### Step 16 · Three mistakes · 10 minutes

**You will make:** a bench full of faults, and a diagnosis for each one.

**Open it:** [Open in Play (test site)](https://funground-hq-test.github.io/play/#code=ZZBBa4QwFITv-RUhpwREdA8LW5BCu7S3vfa4xOTphrqJvBiE_vo-dRXb9ZBkJjNfEt29DzjwJvkWQ_KW68gb5v65V-PQJDfEaXtdM2Z4tan8fVlI8XXTAx_B04DBt69CMa992GcvpKXJePB10GivHdjqQ3cRFDM5CSnOJ5Fx8Xk502RCF7ASCJaE13eoBOEQootDQDF1VkHFspiaNQ2HQ7HxFtJsP3AtAvgNWGvzPdJV4hOunHpdCBEW5NqYLT46hMcD8xHdAPKU8fKPURZPTjk7NXhz2_-Wt8mQU1Axxiw0PMKQeqleGKevyaP7oQOOBDwWxZqxqMc1MiPz1FtNx6idtYSo0eSYvFTsFw)

```python
import funground as f
import funground_circuits as circuits

c = circuits.Circuit("What went wrong?")
nano = circuits.Nano(c, onboard_led=False)
c.led("D9", "GND", color="red", name="no resistor")
c.resistor("D10", "b", 220)
c.led("GND", "b", color="green", name="backwards")
c.resistor("D11", "loose", 220, name="loose wire")
nano.write(9, 1)
nano.write(10, 1)
nano.write(11, 1)
bench = circuits.Bench(nano)


def setup():
    f.size(960, 600)


def draw():
    bench.update()
    bench.draw()


f.run()
```

`onboard_led=False` takes the board's own light, L, off the bench. `name=` gives a part a label of your own.

**Guess first:** Read the four lines that add parts, before you run. Three of them hold a mistake. Which mistake is the dangerous one?

**Change it:** Change nothing yet. Point at every card with a coloured border and read what the bench says. Write one line for each fault: what is wrong, and the number that shows it.

![The bench titled "What went wrong?". The LED called "no resistor" glows and has a red border, with 115 mA. The LED called "backwards" is dark with an orange border. The resistor called "loose wire" has an orange border and almost no current. The card for pin D9 has a red border and 115 mA.](images/tinkerer-mistakes.png)

**Look and choose:** Which fault would you fix first on a real board, and why?

**What you just did:** You read the bench's two warning colours. **Red** means too much: here 115 mA through an LED made for 20, and through a pin made for 20. **Orange** means something is missing or the wrong way round. A real LED and a real pin would likely be damaged by the red one. The other two would only stay dark.

### Step 17 · Fix them · 10 minutes

**You will make:** the same bench with no coloured borders.

**Open it:** carry on in the same sketch.

**Guess first:** Before you type: what will you change for each of the three faults?

**Change it:** Fix one fault at a time and run after each. If you get stuck, here is one way:

```py
c.resistor("D9", "a", 220)
c.led("a", "GND", color="red", name="no resistor")
c.resistor("D10", "b", 220)
c.led("b", "GND", color="green", name="backwards")
c.resistor("D11", "loose", 220, name="loose wire")
c.led("loose", "GND", color="yellow")
```

**Look and choose:** Now open your lamp from step 15, or your signal from step 7. Are there any coloured borders? Is every LED under 20 mA?

**What you just did:** You found faults by reading and measuring, not by guessing. People who mend real circuits work the same way.

---

## What was simulated

All of it. Every volt and milliamp on this page was worked out by the computer from typical parts. A real board, real LEDs and real resistors would give numbers that are close and not the same, and a real button would sometimes count one press as two. To build any of this for real you would need a board, parts, an adult beside you, and the [Talk to a board](https://funground-hq.github.io/learn/board/) path, which uses a real Arduino Uno. You need none of that to go on here.

**You made:** a signal light with your own rhythm, and a lamp with modes that you invented.

**You can now:** build a circuit in code from an empty page, read its volts and milliamps, choose a resistor with a sum, read a knob, a light sensor and a button, and find a fault from what the bench tells you. You can explain one choice you made, for example why your lamp's modes come in the order they do.

**Next:** [Maker · 3 days](maker-3-days.md). You design a light of your own from the first minute: what it reacts to, how it behaves and what it is for.
