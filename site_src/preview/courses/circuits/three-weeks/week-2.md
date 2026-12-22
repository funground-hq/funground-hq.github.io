---
robots: noindex
search:
  exclude: true
title: "Circuits · 3 weeks · a minder: a gadget that keeps watch for you"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../../index.md).

# Circuits · 3 weeks · a minder: a gadget that keeps watch for you

## Week 2 · It does something about it

**This week you will make:** version 2. Your minder gets a motor that does a job, a safe way to switch it, its own battery, and a rule that does not wear it out.

**You need:** "my minder" from [week 1](week-1.md), paper and a pencil. Lost it? Open [the stand-in at the end of week 1](https://funground-hq-test.github.io/play/#code=lVRNi9swEL37VwwOpXabNXayu7ChOWwb2kNhC7vQ0lOQ5XEsokhBkpumy_73juR8bwqpD7Ilzzy9efMksVhq46Bu1czoVlXALNSROFmdcmF4K5z1v7ffUdSDK3rANQhLZuivn0YcxruY7FP3kcRPjqnqSihYCFWhidNIMaUPQx9onvA-aFVqZqqpxGr8mUmLacQzKWaNm1pUVpskvvke9yG-z2mU7e_xMM9TOHx64CMRihGERAIwaIV1PjmkxV8eJvQq8ml-mtwBAPhyfVkKzSjU6FYarGNrcHqGtGAI1mohp0ujS9yxKmhcaNqsNTjOs9v0Na_BCFZIwNYeMyv-m9lR_uTO5zMahsMzqZt8X4oVM8VkJ85bC1uIETC5YmsLc8QlbeOFxyoJkBteXEttxrHBKk4vQY9KVLw57PNHv5D47ge0dqHs-DrduUm1ixKNhbVugTdak1zBVpP7x68EQ72Gi54elCj1iggJXyCrhJr1qSbas1Wdkytm5tHk8SfBFjcXwl6Ea9bR47cfT54uXAxr9MqCroGT-elDBSmDelEUVViTd1y7TNJR5OPrzIo_mBTFMPdmyeE9FMNbeAd-43STURm22iYEpKxdVsxhQgHdpkHyzpRBZb8a-kbcfYsyRp3Us6kvNByd9JR2DqRDKRmfBz09mcHQr_1Cs4bSBBP4UHL8edDitZN64CUWQco-NIThJ4RwxLtCLqoD4qIOm3wA6mlXtH_oyDqknWMmmVnEYR0lxXZ1UjQ560z4ijnebMMtnongTBLeISPG3Z5OKYWaU5xQLuGZEwuk9gxSeAODM-33beyHcRTc1DA1Q0uXjuBIEICMjpFFrumSJpfszEHHl0vN51sFNux29e55B-lXRlD_7_odu3Svxj6vK_xfeUV6RpLjkPzEXg31cq9K8GHnzI2TayFlcp1vpw5_01Uf3H17uJbUcdey5_B62XjqmYaXXVuew-uFbqoBaVlnDYaUK5r6U1FnplVJGv0F). It is not your minder.

**Everything on the bench is simulated.** This week that matters more: some steps do on purpose what would damage real parts. The steps say which.

**The trick from step 8** saves dragging this week too: `lux=2`, `moisture=0.2`, or `motion=True` or `loud=True` added inside a part's brackets.

**From now on, do not use `analog_write`** in this sketch. With a motor on the bench, a pin that switches hundreds of times a second makes the simulator very slow.

---

## Sitting 4 · A motor, and why a pin is too weak · 60 minutes

### Step 15 · Decide what your minder does · 10 minutes

**You will make:** one more line on your brief card.

**Open it:** no computer yet. Find three things at home with a small motor in them: a toy car, a hand fan, a phone that buzzes, the pump of an air cooler.

**Guess first:** in each, what tells the motor when to run: a person, or the thing itself?

**Change it:** add this line to your card. Your motor could turn a fan, a small pump, a spinner that scares crows, a winder that pulls a cover across.

```
When ...................., my minder's motor .................... until ....................
```

**Look and choose:** think of two jobs for the motor and keep the one that helps the person on your card most.

**What you just did:** you gave your minder a way to act on the world, not only to report on it. On the bench it is one small toy motor: what it turns is your design.

### Step 16 · A motor straight from a pin · 10 minutes

**You will make:** a mistake, on purpose, to see what the bench says.

**Open it:** "my minder". Add the first line in the parts, above the `bench =` line, and the second in **act**:

```py
c.motor("D5", "GND")                            # the motor, straight on a pin: wrong on purpose
    nano.write(5, 1 if state == "alarm" else 0)
```

**Guess first:** a pin should give 20 mA at most. This motor takes about 130 mA when it runs freely. What will the pin D5 card show when the alarm starts?

**Change it:** make the alarm happen. Read **I** on the pin D5 card at once, and again after a few seconds. Point at the M1 card and read its sentence.

![Part of the stand-in's bench. The card for pin D5 has a red border and reads 91.2 mA. The motor's card reads 2.72 V and 4761 rpm.](images/motor-on-a-pin.png)

**Look and choose:** how many times over its 20 mA is the pin at the start?

**What you just did:** you overloaded a pin. In the stand-in it carries 174 mA at the start and still 79 mA once the motor turns. The pin sags to 3 V, so the motor is weak as well. **With real parts, never join a motor to a pin**: the pin would likely be damaged.

### Step 17 · A switch that the pin can work · 15 minutes

**You will make:** a motor that the pin only *tells* to run.

**Open it:** carry on. Replace the `c.motor` line with these five, and set `ROWS = 4`:

```py
c.battery("6V", "GND", 6)                       # the motor's own supply: four AA cells
c.motor("6V", "k")                              # the motor
c.diode("k", "6V", model="1N4007")              #   its diode, backwards on purpose
c.resistor("D5", "b", 1000)                     #   the base resistor
c.npn("k", "b", "GND", model="TIP120")          #   the transistor: the motor's switch
```

A **transistor** has three legs. Here the **collector** is joined to `"k"`, the **base** to `"b"` and the **emitter** to GND. A small current into the base lets a large current flow from the collector to the emitter. So the motor's current runs from the battery, through the motor, through the transistor, and back to the battery. The pin only feeds the base. Leave the diode for step 22.

**Guess first:** will the pin D5 card now show more than 20 mA, or less?

**Change it:** make the alarm happen. Read **I** on the pin D5 card and on the M1 card. Point at the Q1 card and read its sentence.

![Part of the stand-in's bench with the five new parts. The battery B1 and the motor M1 carry 126 mA, the motor turns at 9653 rpm, the transistor Q1 has 630 mV across it, and pin D5 carries 3.71 mA with no red border.](images/transistor-switch.png)

**Look and choose:** how many times bigger is the motor's current than the pin's?

**What you just did:** you used a transistor as a switch. In the stand-in, 3.7 mA from the pin switches 126 mA. The transistor keeps 0.63 V for itself, so the motor gets 5.37 V of the battery's 6.

### Step 18 · The base resistor, by a sum · 15 minutes

**You will make:** a base resistor that you chose and can defend.

**Open it:** carry on. A pin that gives little current stays near 5 V. The base of this transistor takes about 1.2 V for itself. The rest, 3.8 V, is across the base resistor:

```
base current = 3.8 ÷ ohms
```

With 1000 Ω that is 0.0038 amps, 3.8 mA. The bench says 3.71.

**Guess first:** work out the base current for 100 Ω and for 10,000 Ω. Which one breaks a rule you know?

**Change it:** try 100, 220, 10,000 and 100,000 in the base resistor's line. Each time, make the alarm happen and write down the pin's current and the motor's speed in rpm.

| Base resistor | Pin D5's current | Does the motor run? |
|---|---|---|
| 100 | | |
| 220 | | |
| 1000 | 3.71 mA | yes |
| 10,000 | | |
| 100,000 | | |

**Look and choose:** choose your value and write one sentence that says why.

**What you just did:** you found the two ends of a range. Too small, and the pin is overloaded: 100 Ω gives 30 mA and a red border, more than a real pin is made for. The resistor is what protects the pin. Too large, and the transistor never switches on: at 100,000 Ω the motor does not turn. In between, from 220 to 10,000, it runs. Step 20 tests the large end again. At large currents the bench reads less than the sum, because the pin sags.

### Step 19 · Keep it · 10 minutes

**You will make:** a saved sketch, and one new row in your test table: "the alarm starts: the motor runs, pin D5 under 20 mA, no red border".

**Change it:** run the test. Then **File**, **Download .py**.

---

## Sitting 5 · Power for a motor · 60 minutes

### Step 20 · The current at the start · 15 minutes

**You will make:** a measurement of the most your motor ever takes.

**Open it:** carry on. You are going to hold the motor's shaft so that it cannot turn. Change its line to `c.motor("6V", "k", stalled=True)`.

**Guess first:** running freely, the stand-in's motor takes 126 mA. Held still, will it take less, the same, or more?

**Change it:**

1. Make the alarm happen. Read **I** on the M1 card, and its sentence.
2. With the motor still held, try 10,000 as the base resistor and read the red line. Then put your own value back.
3. Take `, stalled=True` out again and watch **I** fall as the speed climbs.

**Look and choose:** the M1 sentence gives the sum: volts ÷ 2.5 Ω. Check it on paper.

**What you just did:** you met the **stall current**. A motor that turns makes a voltage of its own that pushes back against the battery, so little current flows. A motor that is still makes none, and only its thin wire limits the current: 2.1 A here, 17 times the running current. Every start begins like that. So a motor's switch is chosen for the stall current. That is why this transistor is a TIP120, made for 5 A. Its base resistor is chosen for that current too: at 10,000 Ω the transistor is only part-way on and overheats; from 220 to 1000 Ω it stays fully on. A real motor held still for long gets hot.

### Step 21 · Why the motor has its own battery · 10 minutes

**You will make:** the reason, on the bench.

**Open it:** carry on. Put `stalled=True` back. Take out the `c.battery` line, and change `"6V"` to `"5V"` in the motor's line and in the diode's line. Now the motor takes its current from the board.

**Guess first:** a board on a USB cable can give 500 mA. What will the bench say?

**Change it:**

1. Make the alarm happen and read the red line at the right.
2. Watch your line of text as the motor is switched on. Does a reading move that you did not touch?
3. Put all three lines back as they were, and take `stalled=True` out.

**Look and choose:** check that the red line has gone.

**What you just did:** you asked the board's supply for 1.7 A: a USB cable is meant to give 0.5 A. Your sensors share that supply: on the bench it sagged a little and their readings moved. A real board would likely restart. So a motor gets its own supply, and the two GNDs are joined. The site's Safety page asks the same for servos: "Give servos their own 5 volt supply".

### Step 22 · The kick, and the diode · 15 minutes

**You will make:** a spike, on purpose, and then its cure.

**Open it:** carry on. Take out the `c.diode` line.

**Guess first:** the motor's wire is a coil. A coil keeps its current going for a moment after the switch opens. With the switch open, where can that current go?

**Change it:**

1. Start the motor, then drag a slider so that the alarm ends and the motor is switched off. Read the red line.
2. Put the diode line back and do the same again.
3. Point at the D1 card while the motor runs.

**Look and choose:** the diode's first place is `"k"` and its second is `"6V"`. Swap them, start the motor, and read the red lines. Then put it right.

**What you just did:** you saw a coil kick. With nowhere to go, its current forces the voltage up: the bench works out about 900 V across the transistor, and says a real TIP120 breaks down at about 60 V, which can destroy it. The diode gives the current a way round. It sits backwards, so it carries nothing while the motor runs. The wrong way round it is a short across the motor: the bench works out 8.6 A, which would likely damage a real diode and transistor. **With real parts, never leave the diode out, and check its direction before you switch on.**

### Step 23 · Do not start it more often than you must · 20 minutes

**You will make:** a rule with a gap, so that the motor does not chatter.

**Open it:** carry on. With one line, a reading that hovers near the line starts the motor again and again, and every start takes about 2 A for a moment. So use two lines: one to start, one to stop. Choose the recipe that fits your sense.

```py
# For a sense that gives a number. DRY and WET go with your other numbers (you may have DRY already).
DRY = 150                                       # below this reading, the motor starts
WET = 400                                       # above this reading, the motor stops
    if wet < DRY:
        motor_on = True
    if wet > WET:
        motor_on = False

# For a sense that says yes or no: run on for 5 seconds of the bench's clock.
    if moved:
        last_seen = c.time
    motor_on = c.time - last_seen < 5
```

Put the recipe's indented lines at the end of **decide**. If your motor should start at a high reading, swap `True` and `False`. Both recipes need a name that lasts from one picture to the next. Add a new part above `def setup():`, and make `global` the first line inside `draw()`. Then change the motor's line in **act**:

```py
# ---- what it remembers ----
motor_on = False                                # for the first recipe
last_seen = -100                                # for the second recipe

    global motor_on, last_seen
    nano.write(5, 1 if motor_on else 0)
```

**Guess first:** with `DRY = 150` and `WET = 400`, the reading climbs slowly from 100 to 500. At which number does the motor stop? And on the way back down, where does it start?

**Change it:** try it. Then add `motor {motor_on}` to your line of text, and set your own two lines, or your own number of seconds.

**Look and choose:** a wide gap means few starts and a slow answer. A narrow gap answers quickly and starts the motor often. Choose for your job.

**What you just did:** you gave a rule a memory and a gap. Between the two lines the motor keeps doing what it was doing.

---

## Sitting 6 · The power table, and version 2 · 60 minutes

### Step 24 · Where does the current go? · 15 minutes

**You will make:** a power table for your minder.

**Open it:** carry on. Each card shows **I**, the current through that part.

**Guess first:** which part takes the most current? How many times more than all the others together?

**Change it:** fill in a table like this, with each part at its busiest.

| Part | Fed by | Current at its busiest |
|---|---|---|
| The signal light | the board, through pin D9 | |
| Each sensor and its partner | the board | |
| The transistor's base | the board, through pin D5 | |
| The motor, running | the battery | |
| The motor, held still | the battery | |

Add up the two supplies separately.

**Look and choose:** is every pin under 20 mA, and the board's total far under 500 mA?

**What you just did:** you made a **power budget**. In the stand-in, everything on the board's side adds up to about 13 mA. A real board takes more for itself; the bench does not count that. The motor takes 126 mA running: ten times as much, from its own battery.

### Step 25 · How long will the cells last? · 10 minutes

**You will make:** an estimate in hours, and a list of what it leaves out.

**Open it:** paper. A typical AA cell holds about 2500 mAh: on paper, 250 mA for ten hours, or 25 mA for a hundred. Four in a row give 6 V and still 2500 mAh. About 80 % of that is usable.

```
hours of running = 2500 × 0.8 ÷ the motor's mA
```

**Guess first:** before the sum: a day, a week or a month of running?

**Change it:** work it out for your motor's running current. Then decide how many minutes in each hour your motor would really run, and work out how many days the cells would last.

**Look and choose:** what would make them last longer: a wider gap, a shorter run, or a smaller job?

**What you just did:** you estimated a battery's life: about 16 hours of running for the stand-in. The sum leaves out the extra current of every start, the cells' slow loss on a shelf, and that a heavy draw gets less out of a cell. The library's lesson [Power and safety](https://funground-hq-test.github.io/new/circuits/15_power_and_safety/) lists what such a sum assumes.

### Step 26 · The safety check · 10 minutes

**You will make:** a minder with no warnings, and a list for a real build.

**On the bench:**

1. **No coloured borders and no red lines**, at rest, running, and at the moments the motor starts and stops.
2. **Every LED under 20 mA**, with its resistor.
3. **Every pin under 20 mA.** The motor's current never passes through a pin.
4. **The motor has its own supply**, its diode, and a base resistor.
5. **No fast flashing**: three flashes a second or fewer.

**With real parts** (the site's [Safety page](https://funground-hq.github.io/safety/#making-things)): work with an adult. Unplug the power before you change a wire. Never connect anything to a mains socket. Never join the two ends of a battery with a wire or a coin. If a battery or a part gets hot, unplug it and let it cool. The page says to keep fingers clear of a servo arm while a sketch runs: treat a motor's shaft the same way.

**What you just did:** you checked the design against rules that matter with real parts. On the screen a broken rule is a warning. On a table it is a damaged part.

### Step 27 · Test it again · 15 minutes

**You will make:** your test table from step 13, grown.

**Change it:** run every old row again. Add rows for the motor: when it starts, when it stops, and what it does when the reading sits between your two lines.

**Look and choose:** did any old row change its answer? Decide whether that is a fault or a better design.

**What you just did:** you tested the old behaviour again after adding the new.

### Step 28 · Show version 2 · 10 minutes

**You will make:** a second showing.

**Change it:** **File**, **Download .py**. Show the bench, the power table and the brief card to someone. Tell them the job this time.

**Look and choose:** ask "When should the motor stop?" Compare the answer with your rule.

**Week 2 is done when** your motor starts and stops by your rule, the bench shows no warnings, and your power table and test table are full.

**You made:** version 2: a minder that acts.
**You can now:** switch a motor with a transistor, choose its base resistor with a sum, say why it needs a diode and its own supply, and budget the current.
**Next:** [week 3](week-3.md). Your minder gets a screen and says what it sees in words.

Lost your sketch? Open [the stand-in at the end of week 2](https://funground-hq-test.github.io/play/#code=lVZRb9s2EH7XrzgoGCZtjiHZiYca84BsWYdhQDqkQYs9GRRFWYQpUiCpql6Q_94jJdlybA-ZHiiTvvv43d13Z_OqVtpC0ciNVo3MgRgoAv7qdE25pg23xn09fA6CK7jGB2zJoCYav3XbgMJqbzP9rfsQhR8tkfk1l1BxmTMdxoEkUo1NH3Af0QkomSmi87Vg-eo9EYbFAZ0Kvint2jBplI7C20_hBMK7BFfRfF3NkySG8XMFzpJBugTviACaGW6sc_Zu4R8P9_hKk3Xy2rkDAHDhurAk00sfo20VGEt2YNWG4YFGWKO4WNdaZWzPKsW1UnhZo9kqmS7iU16zJbQMgY05Zpb-b2ZH_vfvnD_BZT4_49r7u1AM30giuuR8b2CAWAIRLdkZ2DJW4zUu8SyPPGTPiyqh9CrULA_jt6AjREasZXoXhYtPB5zFBX49RKWQDjJTrQTT1LXYLaFQjYa7O6BMCJc4bzOgbsNLgKe46JtzlWPJts7VA1S4F6swfbhJkp9eYw1J914TyAjdtihRpCehbnStDDsuxK3DzXwZkwuVcJiOUUZQEIMrosha9ryyQ7Z6dk9__p3OkjA-RbGayKGG4_yZlltaBhmTtBw326_uIHIt6EvaVNKsbuJ9S8umypg2sFMN0FJhfF1v3989_oUw2HDwpucKMiZUi5S4UxnJudxMMJV4ZyO7cZITvQ3uH_9B2PT2jbAXcPeBuzbFeRR8_v0JYW-St8OSTH1h_wGrahM8fvj80cHCm1G1alErBdBBNL7wrgT7jLclsS4xmlWsy71PuL93jR4r8LMwCIKcFThGbFNH8TJw-MXU8H9ZlKbzxAsOfoR0voAfwBGNe49ck3Zw2AiVYX8O2P7Ms5k2dU4si9CpI-6pdTPL03Gnvq2RjxPPlGCjq83a5cpP1pPGSQBTmQnsGF9pR3A2d2dfcCRApv2McKY4EM-DpqedfQWu-AiS690ESsRwG0Q44p0zyvMRcV74S34GVFuXCPegVCzDm0MiiK5Cf84E2nZxojVq_ox5S7CxBnPDzlhQInq88zePavukGza2_AVQumctexWMwiTUHmLMBJdbNOPSRnRqecVQB7MYvoPZGV06vUz8uvRNWRK5YQZ_6DhlCAGM4NQwjCr8Y4Dy3asWBwsVim4Hyn3I-yQemPt6tpqjqN5NOnbxIcUHvy6bl_zS-Eyej02SzmR0eIt-jtw-ec7d2R1pu0QhHbLnm6Brlb61Ci5EdJMMW8u-4t8Q326L8VlUhJ1env3rpRf0My4ve008-9fLUFB4Hqi94IifYRmKack8yjVuXecWU93IKA6-AQ).
