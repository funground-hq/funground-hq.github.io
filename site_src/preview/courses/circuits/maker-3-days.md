---
robots: noindex
search:
  exclude: true
title: "Circuits · Maker · 3 days"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../index.md).

> **For the reviewer: what runs in Play today.** Circuits is on the **test site only**, and not on PyPI. The starter sketch below has a link that carries its code to the test site's Play. Play's own code says it loads the circuits library for any sketch that imports it, and it does: the link was opened and run in the test site's Play on 22 December 2026, on a computer, by an automated browser (see [the link check](https://github.com/funground-hq/funground-product/blob/main/ux/courses/play-link-check-2026-12-22.md)). Both sliders, the button card and "level 0" appeared. Dragging the sliders and holding the button were not tried. The printed case on day 3 is optional: it needs the install, the Solids path, a 3D printer and real parts. The starter and every recipe were run on a computer with the simulator built from the repository.

# Circuits · Maker · 3 days

**You will make:** a light of your own design, with a job to do. You decide what it reacts to, how it behaves and who it is for. You build it on the bench, test it, give it a body, and show it.

**You need:**

- a computer with a browser, a keyboard and a mouse or trackpad. Nothing to install and no account
- to have done [Tinkerer · 3 hours](tinkerer-3-hours.md). The step numbers below point back to it
- paper, a pencil and a ruler
- for the body, one of: coloured pencils · thin card, scissors and tape · or, only if you have them, the Solids path, a 3D printer and an adult

**Who it is for:** learners of 12 and over. If you are younger, do it with an adult.

**Three days** means three sittings of 60 to 90 minutes, one on each day. Each day ends with something finished.

**How to work:** look, predict, make, compare, choose, extend. Guess before you run. Make one change at a time. When you cannot decide between two ideas, make both and keep one.

**What is real and what is not.** The circuit is **simulated**: no board, no parts, nothing that can get hot. Your design, your code, your tests and the body you make are real, and they are yours.

## Your brief

> Design a light with a job. Say who it is for and where it lives. Decide what it reacts to and how it behaves. Build it, test it, give it a body, and explain it to someone.

You choose one or more from each row.

| Decide | Some choices | You met it in Tinkerer |
|---|---|---|
| What it reacts to | the dark · a press · a turn of a knob · time passing | steps 11, 13, 8, 6 |
| How it behaves | snaps on and off · fades in · flashes a rhythm · steps through modes | steps 11, 10, 6, 15 |
| How it looks | one, two or three LEDs · red, orange, yellow, green, blue or white | step 7 |
| What it is for | a person and a place | you decide |

Some lights other people might make: a night light that fades in so it does not wake a small child, a "busy / free" sign for a desk, a reading lamp with a knob, a rear light with three modes, a lighthouse for a model. These are only to start you thinking. Yours can be none of them.

---

## Day 1 · Decide it, and get a first version working · about 75 minutes

### Step 1 · Look at three lights · 10 minutes

**You will make:** notes on three lights that have a job.

Find three lights near you that do something by themselves or when touched: a street lamp, the light on a charger, a torch, a doorbell. For each one write three things: what it reacts to, how it behaves, what it is for.

**Guess first:** Which of your three has a sensor in it, and which only has a switch?

### Step 2 · Write your brief card · 10 minutes

**You will make:** a card with four lines. Fill it in for your own light.

```
My light is for ......................... (who, and where)
It reacts to ............................
When that happens, it ...................
It looks like ........................... (how many LEDs, which colours)
```

Use a nickname or an invented person if you like. Never put a full name, an address or a school in your code or on your card.

### Step 3 · Draw it · 10 minutes

**You will make:** a quick drawing of the object, not the circuit. Where does the light come out? Where is the sensor, the button or the knob? Which way up does it stand? Draw two different shapes and mark the one you prefer.

### Step 4 · Open the starter and clear the bench · 15 minutes

**You will make:** a bench that holds only the parts your light needs.

**Open it:** [Open the starter in Play (test site)](https://funground-hq-test.github.io/play/#code=hVTbbtpAEH33V4xcRbUlahkSEiWqH9pC04dcpLSpVFUVWrxjs2LZtfYSQr--e4HEIbTlwayHmXPOzjmCrTqpDDRWtEpaQYFoaBK2V53VTNWWGe1_3p2TpIbq6a34FA9Zer0BztqFSXN4-XkDLXtAYAY20qrY9FaDICtMBBGyj3bj3rN6AFLMJVF0xpFWnwnXmCd1ESZnGoWWKkvH39MBpB9K9-T2sTouy_wlqyOsiQDfj2AWCJSopYNRqJk2HiIMp5c3E_c1LGflHkSE8ZOR04nuiDIC1UWomrUEbcgGpIJWgpEturJyFHNrjBRZOhntCF4BH1DaIHIg0DmBOmymWEmK2chBMNFZM-ss57Y7iBV1Rl6v03W-s93_dHbSoDBMrtDg80qHh0Xv6zRWiRfrnJz7QeIeo1GZ_-WuXtDVdOI07gYvgPA12WhYInaOwzuNNAtAW3NqyaWq0g1yLtf79392esEEJnMU9aKfqY--kPl9DkDXssPqp8P-lSdJQrFx3hrbZflF4rGaQrPfmJ2flgM4c3HY9lBF1ruWgF_YjhKDWR5KIZiOMnhGBOGynSkkNCRsf4klMA1zTuplCKRP3ujY1x5QbWCuPFZADTlAusOlrGWG8Ag8yqGqHNQT6jdlEdYLxrEXBI-6QE4D3FLI-WGNw9cbLV1KgrAkXhAfnOU9wn-l-cft_R3c3V9Nv8LlLXyZ3k2LeGnZNC4a47E_Ny6gLpAiwLNmu8L3MB6O4pr7tG4m6uiLXyvmDDgfxK685010a-tnwzjPTsrdq8FH9xfiPR6e9mtZGsmOaApHEXIAJy4Fp2chBU2hrMjy5A8)

```python
import funground as f
import funground_circuits as circuits

c = circuits.Circuit("My light")               # give it your light's name
nano = circuits.Nano(c, onboard_led=False)
c.light_sensor("5V", "A0", lux=300)            # it can sense the dark
c.resistor("A0", "GND", 10_000)                # the sensor's partner: the two stay or go together
c.button("D2", "GND")                          # it can feel a press
nano.mode(2, "input_pullup")                   # the button's pull-up: the two stay or go together
c.potentiometer("5V", "A1", "GND")             # it can feel a turn
c.resistor("D9", "a", 220)                     # the LED's resistor: always keep it
c.led("a", "GND", color="yellow")              # it can shine
bench = circuits.Bench(nano, scope=["a"])


def setup():
    f.size(960, 700)


def draw():
    bench.update()
    light = nano.analog_read("A0")             # 0 is black dark, 1023 is very bright
    pressed = nano.digital_read(2) == 0        # True while the button is held
    knob = nano.analog_read("A1")              # 0 to 1023

    level = 0                                  # YOUR RULES GO HERE. 0 is off, 255 is fully on
    if light < 512:
        level = 255

    nano.analog_write(9, level)
    bench.draw()
    f.fill(40)
    f.text_size(16)
    f.text("level %d" % level, 40, 670)


f.run()
```

This is not a finished light. It is a bench with every part you have met, and one rule to show where rules go.

**Guess first:** If you take out the two lines that add the button, how many cards will leave the bench?

**Change it:** Take out the parts your brief card does not name, one at a time, and run after each. The comments say which lines go together. For each part you take out, also take out the line in `draw()` that reads it. If a pin's card stays behind with an orange border, a line in `draw()` still reads that pin.

If you take out the light sensor, the rule `if light < 512:` has nothing to read, and Play stops with `NameError: name 'light' is not defined`. Put `level = 255` in place of the rule's two lines for now.

Then put your light's name in place of `"My light"`.

### Step 5 · Your first rule · 15 minutes

**You will make:** version 1: the simplest light that does the job on your card.

**Guess first:** Write your rule in words first: "if ..., the light is ...". Then say what the bench will show when you run it.

**Change it:** Replace the rule under `YOUR RULES GO HERE` with your own. Three ways to begin: `if light < 512:` for the dark, `if pressed:` for a press, `if knob > 512:` for a turn. `level = 255` is fully on, `level = 0` is off, and anything in between is dimmer. If it does not do what you guessed, read the numbers on the pin cards before you change the code.

### Step 6 · Keep version 1 · 15 minutes

**You will make:** a saved version 1, and a list of what it still lacks.

Press **Share** in Play and keep the link. Under your brief card, write two lists: "It already does" and "It does not yet". Then show version 1 to someone and ask what they expected it to do.

**Day 1 is done when** you have a brief card, a drawing, and a version 1 that runs.

---

## Day 2 · Make it behave, and test it · about 75 minutes

### Step 7 · Add the behaviour that makes it yours · 15 minutes

**You will make:** version 2.

Pick from these recipes, or write your own. Each one goes under `YOUR RULES GO HERE`.

```py
# Fade in as the room gets darker, with no sudden snap
if light < 512:
    level = (512 - light) // 2

# The knob sets the brightness
level = knob // 4

# The knob sets the line between dark and light
if light < knob:
    level = 255

# A rhythm. Put the RHYTHM line near the top of the sketch. Keep the 12 at 10 or more
RHYTHM = "1110000000"
level = 255 * int(RHYTHM[f.frame_count // 12 % len(RHYTHM)])

# One press on, the next press off. Put  lit = False  and  was_down = False  above def setup():
# and  global lit, was_down  as the first line inside draw()
if pressed and not was_down:
    lit = not lit
was_down = pressed
if lit:
    level = 255
```

To step through modes, use Tinkerer step 15 in the same way. Here the name is `pressed`, not `down`.

For a second LED, add its own resistor and LED on pin 10 or 11, as in Tinkerer step 7: `c.resistor("D10", "b", 220)` and `c.led("b", "GND", color="red")`. Give it its own level with `nano.analog_write(10, ...)`. If the cards run off the bottom, make the picture taller: `f.size(960, 840)`, and `800` in place of `670` in the last line of `draw()`.

**Guess first:** Before each run, say what you expect at three moments: in a bright room, at dusk, and in the dark.

### Step 8 · Make a rival, then choose · 15 minutes

**You will make:** version B, which differs from version 2 in one behaviour only. For example: snap on, against fade in.

Keep both links. Try each as if you were the person on your brief card. **Look and choose:** keep one, and write one sentence that says why. This sentence goes on your card on day 3.

### Step 9 · Test it like an engineer · 15 minutes

**You will make:** a test table with at least five rows. Fill in the first three columns before you run anything.

| The situation | What I set on the bench | What it should do | What it did |
|---|---|---|---|
| A bright room | sensor at 300 lux | off | |
| Dusk | sensor at 10 lux | | |
| Dark | sensor at 1 lux | | |
| | | | |
| | | | |

If your light has no sensor, change the first three rows to fit. Add rows for your own parts: the button pressed once, twice, and held; the knob at each end. Where "should" and "did" differ, decide which one was wrong: the light, or what you expected.

### Step 10 · The safety check · 10 minutes

**You will make:** a light with no warnings.

1. **No coloured borders.** A red border is too much current. An orange one is something loose or the wrong way round. Fix each one (Tinkerer steps 16 and 17).
2. **Every LED under 20 mA**, at its brightest. Read **I** on each LED's card.
3. **No fast flashing.** Three flashes a second or fewer. If your light flashes, say so before you show it.
4. **Every pin under 20 mA.** One LED on each pin, each with its own resistor.

On the screen these are warnings. On a real board they are the difference between a part that works and a part that is damaged.

### Step 11 · Tune it · 10 minutes

**You will make:** the final numbers. Change one number at a time: the line between dark and light, the resistor, the beat. Ask the person it is for, if you can.

### Step 12 · Keep version 2 · 10 minutes

**You will make:** a saved version 2.

Press **Share** and keep the link. Update your two lists from step 6.

**Day 2 is done when** your light does what your card says, your test table is full, and the bench shows no warnings.

---

## Day 3 · Give it a body, and show it · about 70 minutes

### Step 13 · What a real one would need · 15 minutes

**You will make:** a parts list for your light, with sizes.

Go through your sketch and list every part it adds. These sizes are **nominal**: typical parts, from the outlines the library names, not parts in your hand.

| Part | Typical size | The body needs |
|---|---|---|
| Arduino Nano (the board) | 45 × 18 mm | room inside, and a slot of about 10 × 6 mm in a wall for its USB cable |
| LED | 5 mm across, 8.6 mm tall | a 6 mm hole, so the light gets out |
| Light sensor | 5 mm across | a 6 mm hole, so it sees the room |
| Resistor | 2.3 mm across, 6.3 mm long | room inside |
| Button, knob | no size in the library yet | mark the place and write "measure a real one" |

A real light would also need wires, a USB cable for power, and an adult beside you. Unplug the power before you move a wire. Never connect anything to a mains socket. Never join the two ends of a battery. And its numbers would differ a little from the bench's, because real parts are never exactly typical. This course does not take you to real parts: that is the [Talk to a board](https://funground-hq.github.io/learn/board/) path.

### Step 14 · Plan the body · 15 minutes

**You will make:** your drawing from step 3 again, this time with sizes in millimetres.

**Guess first:** Should the LED and the light sensor sit close together or far apart? Think about what the sensor would see when the LED comes on.

Mark every hole from your parts list. Keep the sensor away from the LED, or facing another way: if the LED shines on its own sensor, the light thinks the room is bright, switches off, sees the dark, and switches on again. The bench cannot show you this. On the bench, the LED's light never reaches the sensor.

### Step 15 · Make the body · 20 minutes

**You will make:** one of these three. All three count.

- **A drawing.** A neat drawing at full size, from the front and from the side, with every hole labelled.
- **A card model.** Cut and fold thin card into your shape at full size, with the holes marked or made. It holds no electronics. It shows how big your light is and how it would sit. Use scissors. A craft knife needs an adult: under 10, an adult cuts; from 10 to 13, an adult stays beside you; from 14, an adult stays nearby.
- **A printed case (optional, and longer than one sitting).** If your light is a plain night light with one LED and one sensor, [day 2 of the library's night light page](https://funground-hq-test.github.io/new/circuits/ladder/3_days/) makes a case whose holes come from the parts list. It needs funground installed on a computer, the Solids path, a 3D printer, real parts to measure, and an adult.

### Step 16 · Write the card that explains it · 10 minutes

**You will make:** a card to stand beside your light.

```
Name of the light:
It is for:
It reacts to:            It behaves like this:
How it works: it measures ......, the code decides ......, and it ......
One choice I made, and why:
Simulated: the circuit and every number.  Real: the design, the code, the tests, the body.
```

### Step 17 · Show it · 10 minutes

Put the body, the card and the running bench side by side, and show them to someone. Let them work the slider, the button or the knob. Ask one question: "What did you expect it to do that it did not?" Write down their answer, and one change you would make next.

**Day 3 is done when** the body, the card and the working bench are side by side and someone else has tried your light.

---

**You made:** a light of your own design: a working simulated circuit, the code that gives it its behaviour, a test table, a body and a card that explains it.

**You can now:** take a small gadget from an idea to a simulation you can show. You can choose what it senses, write its rules, test it against what it should do, check it is safe, and say which parts of your work are simulated and which are real.

**Next:** [3 weeks · a minder: a gadget that keeps watch for you](three-weeks/week-1.md). It senses more than one thing, decides, and acts with a light, a motor and words on a small screen. It is a draft, like this page, and it is simulated to the end.

**More to try:** go deeper with the same parts in the circuits lessons on the test site: [Dimming with PWM](https://funground-hq-test.github.io/new/circuits/10_dimming_with_pwm/), [Power and safety](https://funground-hq-test.github.io/new/circuits/15_power_and_safety/) and [Is my program right?](https://funground-hq-test.github.io/new/circuits/13_is_my_program_right/). Those lessons need funground installed on a computer. Or give your light a printed body with the Solids path.
