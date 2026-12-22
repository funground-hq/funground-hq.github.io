---
robots: noindex
search:
  exclude: true
title: "Circuits · 3 weeks · a minder: a gadget that keeps watch for you"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../../index.md).

> **For the reviewer.** Circuits is on the **test site only**. On 22 December 2026 an automated browser opened the five Play links, and each ran. Dragging a slider and holding a button in Play are not reported. All code was also run on a computer without a window. [checks.md](https://github.com/funground-hq/funground-product/blob/main/ux/courses/circuits/three-weeks/checks.md) has the detail.

# Circuits · 3 weeks · a minder: a gadget that keeps watch for you

## Week 1 · It watches, and it signals

**In three weeks you will make:** a minder. It is a gadget that keeps watch over one thing in your life. It senses, it decides, and it acts: with a light, with a motor that does something, and with words on a small screen. It makes no sound: the bench has none. You design it, test it, and explain it with numbers.

**The brief.** Your minder must:

1. have a job you can say in one sentence, for a person and a place you choose;
2. sense at least two things;
3. decide between three states: calm, watch and alarm;
4. act in three ways: a light, a motor and words;
5. be tested, safe to build, and explained by you.

**What is fixed:** the bench, and the kinds of part. **What is yours:** the job, what it senses, where the lines between the states lie, what the light, the motor and the words mean, and every number. The only example is the **stand-in**. It watches light and wetness for nobody. It shows where lines go: its numbers and its words are not for you to copy.

**This week you will make:** version 1. It senses two things, decides between three states, and signals with a light.

**You need:** a computer with a browser, a keyboard and a mouse or trackpad; paper, a pencil and a calculator. Do [Maker · 3 days](../maker-3-days.md) first. Nothing to install, no account. For learners of 12 and over; younger with an adult.

**Everything on the bench is simulated.** No board, no parts, nothing that can get hot. Your design, your code, your sums and your tests are real. Where a real part would behave differently, the step says so.

**Keeping your work.** Three weeks is long for one browser to hold your only copy. End every sitting with **File**, **Download .py**. **File**, **Open file** brings it back. Type in one Play tab only.

**Time:** nine sittings of about 60 minutes, three each week. Nobody has timed them. In every step, write your guess before you change anything: Play runs your sketch again a moment after you stop typing, and every slider goes back to where the code puts it.

Every sitting goes round the same loop: **look, predict, make, compare, choose, extend.**

---

## Sitting 1 · Choose the job, and a first sense · 60 minutes

### Step 1 · Look at three minders · 10 minutes

**You will make:** notes on three things that keep watch.

**Open it:** no computer yet. Find three near you: a fridge that beeps when its door is left open, a pressure cooker's whistle, the alarm on a water tank, a car that beeps when it reverses, a phone that warns of a low battery.

**Guess first:** for each one, what does it sense?

**Change it:** write three things for each: what it senses, how it tells you, and whether it also does something by itself.

**Look and choose:** which one would you miss most if it stopped working?

**What you just did:** you saw that a minder has three parts: it senses, it decides, it acts.

### Step 2 · Write your brief card · 10 minutes

**You will make:** a card for your own minder.

```
My minder watches ....................... for ............ (who, and where)
It senses ............... and ...............
It is calm when .........................
It is on watch when .....................
It raises the alarm when ................
```

Some jobs other people might choose: a plant on a balcony that dries out, a cupboard or a tiffin box that should stay shut, the water tank on the roof, clothes on the line when rain comes, a corridor at night, a pet's water bowl. They are only to start you thinking.

The starter already senses **light** (dusk, or a lid that opens). Choose one more sense: **wetness** (soil, rain, a tank), **movement** (someone passes), or **a loud sound** (a clap, a knock).

**Look and choose:** write two cards for two jobs. Keep the one you care about more. Use a nickname or an invented person. Never put a full name, an address or a school on your card or in your code.

### Step 3 · Open the starter and make it yours · 15 minutes

**You will make:** the smallest minder: one sense, two states, one light.

**Open it:** [the starter, in Play (test site)](https://funground-hq-test.github.io/play/#code=jVPBbtswDL3rKwjnMHtLDSfpCjRYDt2K7TCsAzpgOwaKRNtCFCmQ5KVZ0X8fJSeZG-wQHSyJJh_5Him12VoXoO5M42xnJHAPNVNn1qVQTnQq-Pj7eGZsBFe0ILQIW-7ob7wyAYuTT_mpP-TZtz1slJHosoIZbuzQ6YHuuRiDNSvLnVxqlIvPXHssmCi1atqw9Gi8dXn2_mc2huyuoq_unhazqipguEYQPREmc0iBBODQKx9icArLvjzc0zapltV5cA8AEIlGQgbdPLELOws-8D0E2yAZ3CvY-9sIy-kznf4H8QAbcbxqDNd9ZW88HCHmwPWO7z2sEbeUPbJGmSfIQ7nCausWmUOZFZegsxUa0Q5F_hgNeZQ-oXUb4xfXxamJptus0HnY2w5Eay1pmLp5f_f4lWBIaLhojWCF2u6oIBUJcqlMMyZOlLMz_QBJ7tbs8fuvH4Q7BbgU19mdB1uDoBGhg0mcE03GmMSaOh-6bV7MWfSvS6_-YD6ZzKrY7ArewWR2A28hJi4OEdLx3TEgIZXdVvKAOTn0SZM2_UglOaI1CUy1Ry1LTpLbZhmZpgErzsuugIRYaS7WiXgsZjqLtt_o9rByqVvDbBKFkoN0NHgBKV0muN5kyaTqQxEfIPanJ_DKl2vuyHmIy0X4B5pq3zlFXG-ppIh4iD0FA9ILhOpMipZ6e0LpNetVPKheK63z6-p4DfhEjzd14mZoy-usZ_CctpdT7c9pe4mPiRpXly0mtyu6xq7VpetMXrC_), and press **Run**. The first time is slow.

```python
import funground as f
import funground_circuits as circuits

# ---- the parts ----
c = circuits.Circuit("My minder")
nano = circuits.Nano(c, onboard_led=False)
c.light_sensor("5V", "A0", lux=300)             # sense 1: light
c.resistor("A0", "GND", 10_000)                 #   its partner: the two stay together
c.resistor("D9", "a", 220)                      # the signal light's resistor: always keep it
c.led("a", "GND", color="red")                  # the signal light
bench = circuits.Bench(nano, columns=4)

# ---- numbers you choose ----
DARK = 300                                      # below this reading, it counts as dark
ROWS = 2                                        # rows of cards on the bench


def setup():
    f.size(1130, 100 + 136 * ROWS)


def draw():
    bench.update()

    # ---- sense ----
    light = nano.analog_read("A0")              # 0 is black dark, 1023 is very bright

    # ---- decide ----
    state = "calm"
    if light < DARK:
        state = "alarm"

    # ---- act ----
    nano.write(9, 1 if state == "alarm" else 0)

    # ---- show ----
    bench.draw()
    f.fill(40)
    f.text_size(16)
    f.text(f"light {light}   state {state}", 20, f.height - 20)


f.run()
```

Then choose **File**, **Keep as my sketch**, and **Rename** it "my minder". This is your one sketch for three weeks.

The lines that start `# ----` split the sketch into parts. Each step says which part a new line goes in. `state` holds a word, not a number: `==` asks "is it this word?". The last `f.text` line writes under the cards. Inside `f"..."`, a name in curly brackets is replaced by its value.

**Guess first:** drag the slider on the LDR1 card to the left. At which reading will the word change from calm to alarm?

**Change it:**

1. Drag slowly and watch the line of text under the cards.
2. Put your minder's name in place of `"My minder"`.
3. Change the LED's colour: red, orange, yellow, green, blue or white.

**Look and choose:** which colour says "look here" best? Keep it. If the picture is too big for your screen, use the **−**, **Fit** and **+** buttons under it.

![The starter's bench with the slider at 2 lux: pin A0 reads 250, pin D9 is HIGH, the red LED carries 12.2 mA, and the text says "light 250 state alarm".](images/starter-in-the-dark.png)

**What you just did:** you met the shape that every step keeps: sense, decide, act.

### Step 4 · Measure before you decide · 15 minutes

**You will make:** a table of what your light sensor reads.

**Open it:** carry on in "my minder".

**Guess first:** the slider goes from 1 lux (a dark room) to 10,000 lux (outdoors). Will the reading rise evenly along the way?

**Change it:** drag the slider to each light level, as near as you can, and write down the reading from the line of text.

| Light (lux) | 1 | 10 | 100 | 1000 | 10,000 |
|---|---|---|---|---|---|
| `light` reads | | | | | |

**Look and choose:** between which two levels does the reading change most? Now choose your own `DARK` for your job, from your table, and type it in.

**What you just did:** you measured first and chose the number second. This sensor tells dark from dusk well, and bright from very bright badly: from 1 to 10 lux the reading climbs by about 340, and from 1000 to 10,000 by about 30.

### Step 5 · Keep it · 10 minutes

**You will make:** a saved first sketch, and a list.

**Change it:** choose **File**, **Download .py**. Then, under your brief card, write two lists: "It already does" and "It does not yet".

**What you just did:** you ended with something that runs, and a plan.

---

## Sitting 2 · A second sense · 60 minutes

### Step 6 · Add your second sense · 15 minutes

**You will make:** a minder with two senses.

**Open it:** "my minder". Choose **one** of these three. Its first line or two go in the parts, above the `bench =` line. Its last line goes in **sense**.

```py
# Wetness: a probe with two prongs. The slider is how wet it is.
c.soil_probe("5V", "A1", moisture=0.6)          # sense 2: wetness
c.resistor("A1", "GND", 10_000)                 #   its partner
    wet = nano.analog_read("A1")                # low is dry, high is wet

# Movement: hold the mouse button down on its card to wave at it.
c.motion_sensor("5V", "D3", "GND")              # sense 2: movement
    moved = nano.digital_read(3) == 1           # True while something moves

# A loud sound: hold the mouse button down on its card to clap.
c.sound_sensor("5V", "D3", "GND")               # sense 2: a loud sound
    heard = nano.digital_read(3) == 0           # this module goes to 0 when it hears
```

Then set `ROWS = 3`, and add your new name to the text line, inside the quotes: for example `wet {wet}`.

**Guess first:** how many new cards will the bench show? Count the part, its partner if it has one, and the pin.

**Change it:** run it. Work the new sensor and watch your new name in the line of text.

**Look and choose:** point at the new sensor's card and read the sentence on the right. The movement sensor gives 3.3 V, not 5 V. A pin reads 1 from 3.0 V up, so that is enough, with little to spare.

**What you just did:** you added a part and read it in the way that fits it: a number from 0 to 1023, or a plain yes or no.

### Step 7 · Predict a reading with a sum · 15 minutes

**You will make:** a prediction on paper that matches the bench.

**Open it:** carry on. Look at the LDR1 card: the top number on it is the sensor's resistance now, in ohms (Ω). 1 kΩ is 1000 Ω.

The sensor and its partner share the 5 V, as in [Tinkerer](../tinkerer-3-hours.md) step 11. The partner's share is what the pin reads:

```
reading = 1024 × partner ÷ (partner + sensor)
```

1024 is the number of steps the pin counts in. At 300 lux the card says 925 Ω. So the sum is 1024 × 10,000 ÷ 10,925 = 937.3. The pin counts whole steps, so it reads 937.

**Guess first:** drag to 10 lux, read the ohms, and work out the reading before you look at it.

**Change it:**

1. Check your answer against the line of text.
2. If you chose wetness, do the same for the S1 card at 20 % and at 80 %.

**Look and choose:** how far out were you? One step out is the pin's own tiny leak, which you met in Tinkerer step 8.

**What you just did:** you used the **divider sum**. With it you can tell what a sensor will read before you build anything.

### Step 8 · Choose the partner resistor · 15 minutes

**You will make:** a sensor that tells apart the two settings your job needs.

**Open it:** carry on. Pick the sensor that matters most to your job, and two settings your minder must tell apart: for a plant, perhaps "needs water" and "watered"; for a corridor, "dusk" and "dark".

**Guess first:** the partner is 10,000 Ω. Would 1000 or 100,000 push your two readings further apart?

**Change it:** try each partner. At each of your two settings, write down the reading. To save dragging, type the setting in the part's own line: `lux=10`.

| Partner | Reading at setting 1 | Reading at setting 2 | The gap |
|---|---|---|---|
| 1000 | | | |
| 10,000 | | | |
| 100,000 | | | |

**Look and choose:** keep the partner with the widest gap. Then choose `DARK`, or your own line, again: every reading has moved. If your second sense gives a yes or no, do this for the light sensor.

**What you just did:** you matched a partner to a sensor. The gap is widest when the partner is close to the sensor's own resistance at the settings you care about. For the stand-in's light sensor between 1 and 10 lux, the gaps are 73, 341 and 249.

### Step 9 · Two senses in one rule · 15 minutes

**You will make:** an alarm that listens to both senses.

**Open it:** carry on. In **decide**, change the `if` line to use both senses. Two ways, with the stand-in's names. If you chose wetness, also add `DRY = 150` under `DARK`.

```py
    if light < DARK and wet < DRY:              # both must be true
    if light < DARK or wet < DRY:               # one is enough
```

For a yes or no sense, write its name alone: `if light < DARK and moved:`.

**Guess first:** there are four cases: both true, only the first, only the second, neither. In how many is it an alarm with `and`? With `or`?

**Change it:** try `and`, then `or`. Set up all four cases on the bench each time.

**Look and choose:** which fits your job? A cupboard guard may want "light **and** movement". A plant may want "dry **or** dark".

**What you just did:** you combined two readings into one decision, with `and` or with `or`.

---

## Sitting 3 · Three states and a signal · 65 minutes

### Step 10 · Three states · 15 minutes

**You will make:** a minder that knows calm, watch and alarm.

**Open it:** carry on. Replace the lines in **decide** with a ladder like this one, using your own senses and your own lines:

```py
    if wet < DRY:
        state = "alarm"
    elif light < DARK:
        state = "watch"
    else:
        state = "calm"
```

`elif` means "or else, if". `else` means "in every other case". Each of the three is a rung of the ladder. Python starts at the top and takes the first rung that is true. With movement, the first two rungs might be `if moved and light < DARK:` and `elif moved:`.

**Guess first:** your first two tests are both true: in the stand-in, it is dark **and** dry. Which word will the text show?

**Change it:**

1. Set up that case and see.
2. Swap the tests of the first two rungs. Set up the same case again.

**Look and choose:** put the most urgent state on the top rung. Check your ladder against your brief card.

**What you just did:** you wrote a decision with an order. The first true rung wins, so the order is part of the design.

### Step 11 · One light, three signals · 10 minutes

**You will make:** a light that shows which state the minder is in.

**Open it:** carry on. Replace the `nano.write` line in **act** with:

```py
    blink = int(c.time * 2) % 2                 # 0, 1, 0, 1 on the bench's clock
    if state == "alarm":
        nano.write(9, blink)
    elif state == "watch":
        nano.write(9, 1)
    else:
        nano.write(9, 0)
```

`c.time` is the bench's own clock, in seconds. It is the number after "circuit time" at the top right. `int(c.time * 2)` is a whole number that goes up twice in each of those seconds, and `% 2` turns it into 0, 1, 0, 1.

**Guess first:** with `* 2`, how many flashes will you count while the bench's clock goes from 10 to 20?

**Change it:** count them. Then try `* 1` and `* 4`. Do not go above `* 6`.

**Look and choose:** decide what each state looks like: off, steady, a slow flash or a quick one.

**What you just did:** you timed a signal by the bench's clock. In a slow browser that clock runs slower than a wall clock, so the flash slows down too, but ten of its seconds always hold the same number of flashes.

> **Flashing.** Fast flashing can make some people feel ill. Keep to three flashes a second or fewer, which is `* 6`, and say so before you show a light that flashes.

### Step 12 · How bright? Choose the resistor · 15 minutes

**You will make:** a light with a current that you chose.

**Open it:** carry on. Set up the alarm, so that the light is on.

On a pin, about 4.8 V is there to share. A red LED takes about 2.0 V for itself, orange and yellow 2.1, green 2.2, blue and white 3.0. The rest is across the resistor:

```
current = (4.8 − LED volts) ÷ ohms
```

**Guess first:** for a red LED and 220 Ω, work it out, in amps and then in mA.

**Change it:**

1. Read **I** on the LED1 card and compare.
2. Choose a current between 3 and 15 mA. Work out the ohms: ohms = volts ÷ amps. Use the nearest of 150, 220, 330, 470 and 1000, and read **I** again.

**Look and choose:** bright enough to notice, or dim enough to sleep beside? A second light needs its own pin and its own resistor ([Maker](../maker-3-days.md) step 7).

**What you just did:** you chose the current and let the sum give the resistor. At bigger currents the bench reads a little less than the sum, because the pin sags. Never leave the resistor out. A real LED and a real pin would be damaged.

### Step 13 · Test it like an engineer · 15 minutes

**You will make:** a test table with six rows. Fill in the first three columns before you run anything.

| The situation | What I set on the bench | What it should do | What it did |
|---|---|---|---|
| A calm day | | calm, light off | |
| | | | |

Add a row for each state, a row just above and just below each of your lines, and one for "both at once".

**Look and choose:** where "should" and "did" differ, decide which was wrong: the minder, or what you expected.

**What you just did:** you tested against what you wrote down first.

### Step 14 · Show version 1 · 10 minutes

**You will make:** a first showing.

**Change it:** **File**, **Download .py**. Show the bench to someone without telling them the job. Let them work the sliders.

**Look and choose:** ask "What do you think it is watching?" Write down the answer, and update your two lists from step 5.

**Week 1 is done when** your minder senses two things, shows three states with its light, and your test table is full.

**You made:** version 1 of your minder.
**You can now:** add a sensor, predict its reading with a sum, choose its partner, and write a decision with three states.
**Next:** [week 2](week-2.md). Your minder gets a motor, and you find out why a pin cannot drive one.

Lost your sketch? Open [the stand-in at the end of week 1](https://funground-hq-test.github.io/play/#code=lVRNi9swEL37VwwOpXabNXayu7ChOWwb2kNhC7vQ0lOQ5XEsokhBkpumy_73juR8bwqpD7Ilzzy9efMksVhq46Bu1czoVlXALNSROFmdcmF4K5z1v7ffUdSDK3rANQhLZuivn0YcxruY7FP3kcRPjqnqSihYCFWhidNIMaUPQx9onvA-aFVqZqqpxGr8mUmLacQzKWaNm1pUVpskvvke9yG-z2mU7e_xMM9TOHx64CMRihGERAIwaIV1PjmkxV8eJvQq8ml-mtwBAPhyfVkKzSjU6FYarGNrcHqGtGAI1mohp0ujS9yxKmhcaNqsNTjOs9v0Na_BCFZIwNYeMyv-m9lR_uTO5zMahsMzqZt8X4oVM8VkJ85bC1uIETC5YmsLc8QlbeOFxyoJkBteXEttxrHBKk4vQY9KVLw57PNHv5D47ge0dqHs-DrduUm1ixKNhbVugTdak1zBVpP7x68EQ72Gi54elCj1iggJXyCrhJr1qSbas1Wdkytm5tHk8SfBFjcXwl6Ea9bR47cfT54uXAxr9MqCroGT-elDBSmDelEUVViTd1y7TNJR5OPrzIo_mBTFMPdmyeE9FMNbeAd-43STURm22iYEpKxdVsxhQgHdpkHyzpRBZb8a-kbcfYsyRp3Us6kvNByd9JR2DqRDKRmfBz09mcHQr_1Cs4bSBBP4UHL8edDitZN64CUWQco-NIThJ4RwxLtCLqoD4qIOm3wA6mlXtH_oyDqknWMmmVnEYR0lxXZ1UjQ560z4ijnebMMtnongTBLeISPG3Z5OKYWaU5xQLuGZEwuk9gxSeAODM-33beyHcRTc1DA1Q0uXjuBIEICMjpFFrumSJpfszEHHl0vN51sFNux29e55B-lXRlD_7_odu3Svxj6vK_xfeUV6RpLjkPzEXg31cq9K8GHnzI2TayFlcp1vpw5_01Uf3H17uJbUcdey5_B62XjqmYaXXVuew-uFbqoBaVlnDYaUK5r6U1FnplVJGv0F). It is not your minder.
