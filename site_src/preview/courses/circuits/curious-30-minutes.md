---
robots: noindex
search:
  exclude: true
title: "Circuits · Curious · 30 minutes"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../index.md).

> **For the reviewer.** Circuits is on the **test site only**: not on the live site, not on PyPI. The link in step 1 holds the same code as the test site's own "Open in Play" link for the night light. It was opened and run in the test site's Play on 22 December 2026, on a computer, by an automated browser (see [the link check](https://github.com/funground-hq/funground-product/blob/main/ux/courses/play-link-check-2026-12-22.md)). The bench, the slider under LDR1 and the text "A0 reads 937: light enough" appeared. The slider was drawn but the browser tool could not drag it, so moving it was not tried.

# Circuits · Curious · 30 minutes

**You will make:** a night light that comes on when *you* say it is dark enough, as bright as *you* choose.

**You need:** a computer with a browser and a mouse or trackpad. Nothing to install, no account, no Python. Not checked on a phone. You work in **Play**, FunGround's page with the code on one side and the result on the other.

**Who it is for:** learners of 12 and over. If you are younger, do it with an adult.

**Nothing here is real.** There is no board and no wire. The computer works out what the electricity would do: it is **simulated**. Nothing can break or get hot.

**How each step works:** run it, change it, see it, ask why. Say your guess before each change. Four steps, about 30 minutes.

### Step 1 · Make it dark · 6 minutes

**You will make:** the night light, switching on and off.

**Open it:** [Open the night light in Play (test site)](https://funground-hq-test.github.io/play/#code=jVPBjtowEL37K0ZGqI4URYEC1dJyoKXqoRWHrbSXaoW8jkMsjI1sp2z79R3bgaXqHuqD43kznnnzMh7BGozadwF03JfA8wG8NN464KZByEmvfEDzyA8S7Z9WB76XYA2s6_dw7qQBFUB5aLg7lBA6CcI2Mufyyf72eVOREXzXCvEI3NZ54wcTM0bfkzSiS8XPPODpmrCRAu9XRB1P1gVoe7N3to8kPbT_oDuhnOgVMkD35UyIgNXVqj7lA6PbFxloQQw39jZsizYTBRFVithl3ozOH2gJdF3jrvvn1du6LuC6RnC0bugU_dL7QUpuhCyhQ1w6lBCzXiRmORf9st3gZ1Lvasz4l39zF_0ct-k0ubRsWLKHS8Jq61b0l9TanrGVLOZNLx8jwGKHJXhhT3L1Y6jK6WNByGZ9_xXj55Mp_M8aAX-yfUCyUYJl-lnD-OBEIHpQ2nZHj8UsNhvBjusWbAtzeCCENLLFC6E_sWJJYsa28uq3ZHeLuoRF7D_HNI6fLyF5XFYQu6i44drud07yJulXpJDkOjsVMBNKCaodbn2A1KHUXkKdY5NGVX9qOEbfQrnmwKpVWrNZfTGDfMZBiEwni1sscoBIxsO4WcLYUxgDG6aA5ieCUrw8AlTEGvo6QZohaWy_72hRwgxFmb1LorSV6w0ryB8) and press **Run**. The first time is slow.

```python
# A night light: a light sensor and a resistor make a voltage on A0; when it is dark, the code lights the LED.
# Slide the light sensor's light on the bench and watch the code decide.
import funground as f
import funground_circuits as circuits

c = circuits.Circuit("Night light")
nano = circuits.Nano(c)
c.light_sensor("5V", "A0", lux=300)          # more light, less resistance, higher A0
c.resistor("A0", "GND", 10_000)
c.resistor("D9", "a", 220)
c.led("a", "GND", color="yellow")
bench = circuits.Bench(nano, scope=["A0", "a"])

DARK = 512                                     # about 10 lux: the sensor is 10 kilohms, so A0 is half of 5 V


def setup():
    f.size(960, 600)


def draw():
    light = nano.analog_read("A0")
    nano.write(9, 1 if light < DARK else 0)
    bench.update()
    bench.draw()
    f.fill(40)
    f.text_size(16)
    f.text("A0 reads %d: %s" % (light, "dark, so the light is on" if light < DARK else "light enough"), 40, 470)


f.run()
```

Each white card is one part. **LDR1** is a light sensor: a part that measures how much light falls on it. **LED1** is a small light. Leave the other cards for now: two resistors, the pins of the **board** (a pretend small computer that runs the code), and L, a tiny light on the board. The dark panel draws voltages as time passes.

**Guess first:** The slider on the LDR1 card sets how much light falls on the sensor. Which way must you drag it to make LED1 glow?

**Change it:** Drag the blue dot all the way left, then right.

![The night light's bench in the dark: the light sensor LDR1 is at 2 lux, the yellow LED1 glows with 11.8 mA, and pin A0 reads 250.](images/curious-night-light.png)

**Look and choose:** Stop the dot where the light is on. Point at the LED1 card and read the sentence that appears on the right, under the dark panel.

**What you just did:** The sensor measured the light, the code decided it was dark, and the code switched the LED on.

### Step 2 · Move the line · 8 minutes

**You will make:** a light that waits for the dark you choose.

**Open it:** carry on in the same sketch. A moment after you stop typing, Play runs the sketch again and the slider jumps back to 300 lux. So drag it again after each change.

**Guess first:** Under the cards, "A0 reads" shows a number from 0 (black) to 1023 (very bright). Drag slowly: the light comes on when the number drops below 512. Now find `DARK = 512` in the code. If you make it `300`, will the light come on while the room is still half light, or wait for a darker room?

**Change it:** Try `300`, then `700`. Each time, drag slowly from right to left and stop where the light comes on. Read the small number above the slider. It is the light in **lux**: about 1 is a dark room, 300 is a desk. You should find about 3 lux with `300`, and about 30 with `700`.

**Look and choose:** Which would you want on the stairs? Which beside a bed? Keep a number of your own, between 200 and 900. Outside that, the slider cannot reach the line.

**What you just did:** You moved a **threshold**: a line a measurement must cross before something happens. The circuit did not change. Only the code's decision did.

### Step 3 · Dimmer or brighter · 8 minutes

**You will make:** the brightness you choose.

**Open it:** carry on. After each change, drag the dot all the way left again, so the light is on.

**Guess first:** Find `c.resistor("D9", "a", 220)`. A **resistor** makes it harder for electricity to flow, and `220` says how hard. Will `1000` make LED1 brighter or dimmer?

**Change it:** First read **I** on the LED1 card. That is the **current**: how much electricity flows, in milliamps (mA). With `220` it is 11.8 mA. Try `1000`, then `470`, and read **I** each time. With `1000` it is 2.9 mA. Now try `100`. Two cards get a red border. Point at each.

**Look and choose:** Go back to `220` or more, and choose. A red border means too much: 22.8 mA, when the LED and the pin are made for 20. Here it is only a warning. A real LED could be damaged, and the bench would not show it.

**What you just did:** You set the current with one resistor. More resistance, less current, a dimmer light.

### Step 4 · Choose yours and show it · 8 minutes

**You will make:** two night lights, and one you keep.

**Guess first:** Think of two places, say a bedroom and a staircase. For each: on early or late, bright or faint?

**Change it:** Set `DARK` and the resistor for the first place. Press **Share**: it copies a link that holds your code. Paste the link somewhere you will find it again. Do the same for the second place. If you like, change `"yellow"` to red, orange, green, blue or white.

**Look and choose:** Open both links, one after the other. Keep the one you would really use.

**What you just did:** You designed something by changing two numbers. Tell someone in three sentences, with your numbers: what you changed, what it did, and why.

---

A real night light needs a board, a light sensor, two resistors, an LED, wires, USB power and an adult. Its numbers would differ a little. You need none of that here.

**You made:** a night light that comes on when you say, in two versions you can show.

**You can now:** run a simulated circuit, read a part's card, move a threshold, and set an LED's brightness with a resistor.

**Next:** [Tinkerer · 3 hours](tinkerer-3-hours.md): you build circuits from an empty page and make a lamp of your own.
