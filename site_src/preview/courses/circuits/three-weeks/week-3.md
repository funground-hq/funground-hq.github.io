---
robots: noindex
search:
  exclude: true
title: "Circuits · 3 weeks · a minder: a gadget that keeps watch for you"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../../index.md).

# Circuits · 3 weeks · a minder: a gadget that keeps watch for you

## Week 3 · It tells you in words, and it is finished

**This week you will make:** the finished minder. It gets a small screen for words, a button and a memory. You find faults by measuring, say how true the simulation is, and show your minder with a card that explains it.

**You need:** "my minder" from [week 2](week-2.md), your brief card, your power table and your test table. Lost it? Open [the stand-in at the end of week 2](https://funground-hq-test.github.io/play/#code=lVZRb9s2EH7XrzgoGCZtjiHZiYca84BsWYdhQDqkQYs9GRRFWYQpUiCpql6Q_94jJdlybA-ZHiiTvvv43d13Z_OqVtpC0ciNVo3MgRgoAv7qdE25pg23xn09fA6CK7jGB2zJoCYav3XbgMJqbzP9rfsQhR8tkfk1l1BxmTMdxoEkUo1NH3Af0QkomSmi87Vg-eo9EYbFAZ0Kvint2jBplI7C20_hBMK7BFfRfF3NkySG8XMFzpJBugTviACaGW6sc_Zu4R8P9_hKk3Xy2rkDAHDhurAk00sfo20VGEt2YNWG4YFGWKO4WNdaZWzPKsW1UnhZo9kqmS7iU16zJbQMgY05Zpb-b2ZH_vfvnD_BZT4_49r7u1AM30giuuR8b2CAWAIRLdkZ2DJW4zUu8SyPPGTPiyqh9CrULA_jt6AjREasZXoXhYtPB5zFBX49RKWQDjJTrQTT1LXYLaFQjYa7O6BMCJc4bzOgbsNLgKe46JtzlWPJts7VA1S4F6swfbhJkp9eYw1J914TyAjdtihRpCehbnStDDsuxK3DzXwZkwuVcJiOUUZQEIMrosha9ryyQ7Z6dk9__p3OkjA-RbGayKGG4_yZlltaBhmTtBw326_uIHIt6EvaVNKsbuJ9S8umypg2sFMN0FJhfF1v3989_oUw2HDwpucKMiZUi5S4UxnJudxMMJV4ZyO7cZITvQ3uH_9B2PT2jbAXcPeBuzbFeRR8_v0JYW-St8OSTH1h_wGrahM8fvj80cHCm1G1alErBdBBNL7wrgT7jLclsS4xmlWsy71PuL93jR4r8LMwCIKcFThGbFNH8TJw-MXU8H9ZlKbzxAsOfoR0voAfwBGNe49ck3Zw2AiVYX8O2P7Ms5k2dU4si9CpI-6pdTPL03Gnvq2RjxPPlGCjq83a5cpP1pPGSQBTmQnsGF9pR3A2d2dfcCRApv2McKY4EM-DpqedfQWu-AiS690ESsRwG0Q44p0zyvMRcV74S34GVFuXCPegVCzDm0MiiK5Cf84E2nZxojVq_ox5S7CxBnPDzlhQInq88zePavukGza2_AVQumctexWMwiTUHmLMBJdbNOPSRnRqecVQB7MYvoPZGV06vUz8uvRNWRK5YQZ_6DhlCAGM4NQwjCr8Y4Dy3asWBwsVim4Hyn3I-yQemPt6tpqjqN5NOnbxIcUHvy6bl_zS-Eyej02SzmR0eIt-jtw-ec7d2R1pu0QhHbLnm6Brlb61Ci5EdJMMW8u-4t8Q326L8VlUhJ1env3rpRf0My4ve008-9fLUFB4Hqi94IifYRmKack8yjVuXecWU93IKA6-AQ). It is not your minder.

**Everything on the bench is simulated.** Your design, code, sums and tests are real.

---

## Sitting 7 · Words on a screen · 60 minutes

### Step 29 · A screen on two wires · 15 minutes

**You will make:** a screen that says hello.

**Open it:** "my minder". Add the first line at the very top, under the other two `import` lines. Add the rest in the parts, above the `bench =` line. Set `ROWS = 5`.

```py
from funground_circuits.liquid_crystal_i2c import LiquidCrystal_I2C

c.lcd_backpack("5V", "GND", "A4", "A5")         # the screen, on two wires
lcd = LiquidCrystal_I2C(nano, 0x27, 16, 2)      # 0x27 is its address; 16 letters in each of 2 lines
lcd.init()
lcd.backlight()
lcd.print("Hello")
```

The `from` line fetches the code for this screen. The screen is an **LCD**: two lines of 16 letters. It needs power and only two wires for everything it shows: pin A4 carries the data and pin A5 carries a clock signal that times it. Several parts can share those two wires, so each has an **address**, a number it answers to. This screen's is `0x27`, which is 39 written the way engineers write addresses. The two wires together are called **I2C**. `lcd.init()` starts the screen.

**Guess first:** "Hello, I am your minder" has 23 letters and spaces. What will the screen show?

**Change it:**

1. Run it and read the screen on the LCD1 card.
2. Try the long message.

**Look and choose:** read **I** on the LCD1 card. Is it more or less than your signal light takes?

**What you just did:** you added a part that talks. The board does not switch it on and off: it sends it messages. A line holds 16 letters, and the rest is cut off. The screen and its backlight take 21.5 mA.

### Step 30 · A word for each state · 15 minutes

**You will make:** a screen that says what the minder thinks.

**Open it:** carry on. Take out the `lcd.print("Hello")` line. In **decide**, give each rung of your ladder a second line with your own words, 16 letters at most:

```py
    if wet < DRY:
        state = "alarm"
        top = "Too dry"
```

Add `shown = ""` under `# ---- what it remembers ----`, add `shown` to your `global` line, and put this in **act**:

```py
    if top != shown:                            # write only when the words change
        lcd.clear()
        lcd.print(top)
        shown = top
```

`!=` means "is not the same as". `shown` remembers what the screen says now.

**Guess first:** why not write to the screen in every picture?

**Change it:** make each state happen and read the screen. Watch the bench at the moment the words change.

**Look and choose:** read your three messages as the person on your brief card would. Should each say what to do, or what is wrong?

**What you just did:** you wrote to the screen only on a change. The board sends each letter as six small messages down the two wires, and that takes time. On the bench the picture may stop for a moment. This is the idea of [Tinkerer](../tinkerer-3-hours.md) step 14 again: act at the moment something changes.

### Step 31 · A number on the second line · 15 minutes

**You will make:** a second line that shows a reading.

**Open it:** carry on. In **act**, above the `if top != shown:` line, make a second message. Then change the `if` block so that it writes both lines:

```py
    bottom = f"wet {wet // 100}"                 # 0 to 10: it changes only now and then
    if top + bottom != shown:                   # write only when the words change
        lcd.clear()
        lcd.print(top)
        lcd.set_cursor(0, 1)                    # column 0 of line 1: the second line
        lcd.print(bottom)
        shown = top + bottom
```

For a sense that says yes or no, use words: `bottom = "someone here" if moved else "nobody"`.

**Guess first:** `wet // 100` turns 0 to 1023 into 0 to 10. Why not show the whole reading?

**Change it:** drag your slider slowly from end to end and watch the second line.

**Look and choose:** what does the person need to see: a number, a word, or both? Make the second line say it.

**What you just did:** you chose how fine a number to show. A sum can go inside the curly brackets, too. A reading that changes with every small move would make the board write all the time.

### Step 32 · When the screen shows only boxes · 15 minutes

**You will make:** a fault, on purpose, and its cure.

**Open it:** carry on. Change `0x27` to `0x3F` in the `lcd =` line.

**Guess first:** will the whole minder stop, or only part of it?

**Change it:**

1. Run it. Make the alarm happen. What still works?
2. Point at the LCD1 card and read its sentence. Then put `0x27` back.
3. Change `lcd.backlight()` to `lcd.no_backlight()`. Read **I** on the LCD1 card.

**Look and choose:** backlight on or off for your job? Add the screen to your power table from step 24.

**What you just did:** you sent messages to an address that no part answers to. So the screen was never started: it shows a row of boxes, as a real one does, and the rest carried on. The card still shows the screen's own address. Sellers often do not say whether a screen's address is 0x27 or 0x3F, so this is the first thing to check on a real one. Without its backlight the screen takes 1.5 mA, not 21.5.

End the sitting with **File**, **Download .py**.

---

## Sitting 8 · A press, a memory, and faults · 60 minutes

### Step 33 · It remembers, until you press · 15 minutes

**You will make:** a minder that can tell you what happened while you were away.

**Open it:** carry on. Each line's comment says where it goes.

```py
c.button("D2", "GND")                           # parts: sense 3, a press
nano.mode(2, "input_pullup")                    # parts: its pull-up
warned = False                                  # what it remembers
was_down = False                                # what it remembers
    down = nano.digital_read(2) == 0            # sense: True while the button is held
    if state == "alarm":                        # decide
        warned = True                           #   it remembers that there was an alarm
    if down and not was_down:
        warned = False                          #   one press: "I have seen it"
    was_down = down
    if warned:                                  # act: under your bottom = line
        bottom = bottom + "  was dry"
```

Add `warned` and `was_down` to your `global` line, and `warned {warned}` to your line of text. Use your own words in place of `was dry`, within the line's 16 letters.

**Guess first:** an alarm comes and goes while nobody is looking. What will the screen say afterwards?

**Change it:** make an alarm, end it, then hold the mouse button down on the BTN1 card. Read `warned` in your line of text, not on the pin's card: the card's number is cut off.

**Look and choose:** should a press also stop the motor? Write your answer on your brief card.

**What you just did:** you gave your minder a memory of an event, and a way for a person to answer it.

### Step 34 · Find three faults · 20 minutes

**You will make:** three diagnoses, each with a measurement.

**Open it:** [the broken minder, in Play (test site)](https://funground-hq-test.github.io/play/#code=jVdtb9s2EP6uX3FTMExaXVe2kxT15gFpsxbFhm7oghb7ZNASZRGmSY2UqnpB_vvuSEmWa8eLgUgWzXvu4b08p1zAXWE4h5zVsrLADIdCZBlXIBRUhbCwFSrjZgxv8Y4rfAuafuGw4iot8JprNNrpGgxnbgekOuPjQGxLbSrIa7U2ukZjZiE_Wl2mwqS1IN8Wuu9BbvT2xJ6xFP_UAp_NzlZMLsU0hRbwd_fLm_aH99M3QXABz_HjGJXMoAd6DFJY9H7Gb_yXKHxt9AYP7Q8bxoFiSg83fsDnKB3h2VeamWwpebZ4y6TlcZAiq3VRLS1XVpsovPoUjiC8SfAq66-LWZLEMPxcAO3kMJmDM0QAw62wFRk7s_Ddh1u8TZJl8q2xBwCggNGhFDdzd8Kq0YBH30Gl1xwXDMJaLeSyNHrFe1YTvG41OqsNXyTj6_iY13QODUdgaw-ZTYbMTtA6Zob2q7qqtIrC22lnfdLwGwqzOTAoDVGgRIy3WFDRFAGEKutqWdZS1mV4ngLueV6XB0e4fUUkGF5msyR-jAJF04q1YtLn5wcLHQTSkg3bWdhwXqIbyj3PojYqDjnVUptFaHh2it8xOsWIVRU3uyi8_rQP8XUM5whuNdJBZrpRYOuylLs55Lo2cHMDKZeScuf2dKibs4E_xEXbTFDI0QpNHQClQC7CyYfLJHn5LVYXdGc1ghVLNw12iSWpKGtTassPE3FFuJmvpEcyQZhOZhgWRGeKKKpULa_VPlotu7v3f06mSRgfo1SGqS6Hw_jZRlRpQXlMsyXxLvGv65Y2rTeX7no1wG3zmKJ0qpETRGy_RiDNAIFQOI7kKKJCHkHydfoST309gmncQdEaoNI6EcwyKvufcAtITnVhSYk5Q6nVOUyxaJR3MhYKhSt2X4m4qyZ89rI8kK7XtNC6x-qst8ouLuNeHlW9XZEXUvC00Jgqr5O3Nx9_QxiUL3jS5wJHgdSNHxo0CoRaj_BM6LNWXt4zZjbB7ce_EXZy9UTYR3D7HJLoobYHn3-9Q9jL5OmwbKW_8DOwurTBxz8-_4WwV_BkVKMbS5lKu_rvR2Uf8aZgFQXG8C33sXcBd36XaLEAN1kCbCHFs8GjXWbU792CLfxTGAZBkPEcxbOqyyieB0QlH1vxL48mk1ni2gyewWR2DT8CnSluLTLDms5gLfUKVamjMQLvn-7e8QicR7fZnWhclxmrOBZd4A_vjucl3B2JVl1dIksn5Ax1T6-XFG836450JKFGWEmsZ1ctxHw6o7UvqJCwMk4yaSuOqNOgk2OhuwAqIATJzG6E7zfrgh4QwSG1MXVQmVgLaliHhR26WEByiHRnao4ZFJL7zLr5RnAFl9lBHDKeimwQCJE70j8DdoCPOH2wfCtOSWSSmW3Yr2P50eqd1sTar3OJGD6eiIL9eQKmYahnRzDvUEqwwF1MOyzLT5inTB6TuJHSB0zK8MxRBgVMURru_AWwP0_u9KXcbm1p9NHYW_S94OJ_rgEPGquiVqO3IU5VDEyBA-78udQzfDVVuurL_IRTR_KcU624f1-ZQ_geCobCYjm9RFc-YIPezfoW0lg6W1zJQwrRPV1evKBWfQhPuEgwG_jj3ElqwdSak7zIHXJv3BnwmKqPuWO-P0nvq_3yDEJHytfWsGpZWu1LdoXTZoNWQlVROq7ElqN-YFt8j4PoBEPs1pG7HpCsGpHyfohZnmokiwrZCyOO4VTqdPP_VeB6tDECNefVyLOL952xt_NN8JjdJD7RAYdbEr9lsHiFdkSuL10y7_bhOrXKsy683y28VM5PFosDpGzu3yF8JhvMoFtsNA0PH8CeIQ36VHJmovhgrTSUHvR_uIzDYJnWhv4loZQ88rLsXwiwuHTuXi0od46WTxMtnXDmj7n3102iYRAOZwJuGJSVGx5-9rSzKhdSRpdJ91jxr_gPlZtf18O1KA-9_t2720M7CKh3HnoZu3e3h05n4L7L2cO-p-_9_QHf7KYYnnxccIf7HB9pOOZjU6soDv4D). It is the stand-in with three faults. Do not read the code yet.

**Guess first:** look at the bench for ten seconds. How many cards have an orange border? Is that the number of faults?

**Change it:** for each fault write three things, as the library's lesson [Find the fault](https://funground-hq-test.github.io/new/circuits/16_find_the_fault/) asks:

| The part I blame | The kind of fault | The reading that shows it |
|---|---|---|
| | backwards · open · wrong value | |

A **backwards** part has the full voltage across it the wrong way, and no current. An **open** circuit has a missing connection, and no current. A **wrong value** still works, but badly, and the bench gives no warning: only numbers find it. Then mend all three in the code.

**Look and choose:** which fault was hardest to find? Plant one fault in a copy of your own minder (**File**, **Duplicate**) and ask someone to find it.

**What you just did:** you found faults by measuring. The lesson's rule: an explanation is only as good as the measurement it quotes. In the broken minder, two orange borders are one loose wire, and one fault has no border: the probe's partner is 100 Ω, not 10,000, so it has only 12 mV across it and `wet` reads 2.

### Step 35 · How true is it? · 15 minutes

**You will make:** an honest list: what a real minder would do differently.

**Open it:** "my minder". Point at the light sensor, an LED or the button. After the bench's sentence comes **Model:** and what the simulation assumes about that part. For bigger parts the box has no room for it, so read on.

**Guess first:** which of your parts do you think is furthest from the real thing?

**Change it:** write one line for each of three parts: "The bench assumes ..., so a real one would ...".

The button "never bounces": a real one opens and closes a few times in one press. The movement sensor answers at once: a real one keeps its signal on for some seconds and needs up to a minute to settle after power-up. The probe's prongs never corrode. The battery never sags: real cells give less than 6 V while the motor starts. The motor's numbers are typical, not one maker's. No part warms up, and nothing is ever damaged.

**Look and choose:** which difference would change your design?

**What you just did:** you separated what the model shows from what a real part does. The library's lesson [How true is it?](https://funground-hq-test.github.io/new/circuits/09_how_true_is_it/) says more. Its list of parts was written before the motor and the transistor were added.

### Step 36 · Every part has a job · 10 minutes

**You will make:** a minder with nothing spare.

**Change it:** read your brief card. For every part on the bench, say its job in five words. Take out any part that has none, with the lines that read it, and set `ROWS` to fit.

**Look and choose:** is there a job on your card that no part does yet? Write it under "Next".

**What you just did:** you checked the design against its purpose. Then **File**, **Download .py**.

---

## Sitting 9 · Finish it and show it · 60 minutes

### Step 37 · The last test · 15 minutes

**You will make:** a full test table, with two rows for things that go wrong.

**Open it:** "my minder", and your table from step 27.

**Guess first:** a sensor's wire comes loose. Will your minder go calm, or raise the alarm?

**Change it:**

1. Run every row again, and add rows for the screen and the button.
2. Make a wire come loose: in the line of your most important sensor, change its pin's name to `"loose"`. For the stand-in's probe, `"A1"` becomes `"loose"`. See what the minder does. Then put it right.
3. Hold the motor still with `stalled=True`, as in step 20, and read your power table's last row again. Then take it out.

**Look and choose:** when a sensor fails, should the motor run or stay off? In the stand-in a loose probe reads 0, which looks dry, and the motor runs without end. Decide what is safe for your job and write it on your card.

**What you just did:** you tested how your design fails, not only how it works.

### Step 38 · What a real one would need · 15 minutes

**You will make:** a parts list, with the names real parts go by.

**Change it:** each card's second and third lines say what kind of part it is. List yours.

| On the bench | A real part of this kind |
|---|---|
| The board | an Arduino Nano, on a USB cable |
| LDR1 | a light-dependent resistor, like a GL5528 |
| The wetness probe | a soil moisture probe with two prongs |
| The movement sensor | an HC-SR501 module |
| The sound sensor | an LM393 sound module |
| M1, Q1, D1 | a small 130-size motor, a TIP120 transistor, a 1N4007 diode |
| B1 | four AA cells in a holder |
| LCD1 | a 16×2 LCD with an I2C backpack |

Add your resistors with their values, your LEDs, the button, and wire.

**Look and choose:** mark each part "at home", "to buy" or "to borrow".

**What you just did:** you turned a simulation into a shopping list. This course stops here, on the bench. Building with real parts needs an adult beside you and the rules of step 26. The path for real boards is [Talk to a board](https://funground-hq.github.io/learn/board/), which uses an Arduino Uno. Real numbers will be close to the bench's, and not the same.

### Step 39 · The card that explains it · 15 minutes

**You will make:** a card to stand beside your minder.

```
Name of the minder:                        It watches:
It is for:
It senses:                 It is calm / on watch / in alarm when:
The light means:           The motor:              The screen says:
One number I predicted with a sum: ......  and what the bench measured: ......
One choice I made, and why:
What happens if a sensor fails:
Simulated: the circuit and every number.   Real: the design, the code, the sums, the tests.
```

**Look and choose:** choose the sum you are proudest of: a sensor's reading, an LED's resistor, the base resistor, or the battery's hours.

**What you just did:** you explained a design with a number you worked out before you measured it.

### Step 40 · Show it · 15 minutes

**You will make:** the showing.

**Change it:** **File**, **Download .py**. Put the running bench, your card, your power table and your test table side by side. Let someone work the sliders and the button. If your light flashes, say so first.

**Look and choose:** ask one question: "What did you expect it to do that it did not?" Write down the answer, and one change you would make next.

**Week 3 is done when** your minder senses, decides, signals, acts and tells in words, the bench shows no warnings, and someone else has tried it.

---

**You made:** a minder of your own design: a simulated circuit with two or three senses, a light, a motor switched by a transistor and a screen, the code that decides, a power table, a test table and a card that explains it.

**You can now:** take a gadget from a one-line job to a tested design: predict a sensor's reading, choose resistors with sums, switch a load too big for a pin, budget current, write to a part that talks, find a fault by measuring, and say what is simulated and what is real.

**Next:** build with real parts in [Talk to a board](https://funground-hq.github.io/learn/board/). Or go on with the library's lessons on the test site, which need funground installed on a computer: [Sense, sound and move](https://funground-hq-test.github.io/new/circuits/18_sense_sound_and_move/) for a buzzer and a servo, [A motor kicks back](https://funground-hq-test.github.io/new/circuits/20_a_motor_kicks_back/), and [An LCD on two wires](https://funground-hq-test.github.io/new/circuits/32_an_lcd_on_two_wires/).

![The finished stand-in's bench: twenty cards in five rows. The screen's card shows "Too dry" and "wet 0 was dry".](images/finished-stand-in.png)

The whole stand-in, for comparison: [the finished stand-in](https://funground-hq-test.github.io/play/#code=lVdtb9s2EP6uX3FTMExaHVe2kxT15gFZshXFhmxIgxb7ZFASZROhSY2UqnpB_vvuSEmWayfLDEQST7znHt6rIjalNhUUtVoZXascmIUiEF9Jl5kwWS0qS6-756AwenNkz1iKv2uBa7O1FZNLMc2gBfzdvblqX7yfXgXBCZziD6o1h5IZtEDLIINFb2d85R-i8EPFVH4qFGyEyrkJ40AxpYdbb3AdZSPQKtXM5EvJ88WvTFoeBxnyWq2rpeXKahOF5x_DEYSXCV5l_WUxS5IYhr8ToJ0cJnNwighguBW2ImWnFr67ucbbJFkmXyt7AAByGR1LcTN3Z6waDXj4LVR6xVFgENZqIZel0SnvWU3wutForDZ8kYwv4kNe0zk0HIGt3Wc2-d_MUD-tq0qrKLyedtqHWocUZnNgUBqiQIEYb3TOoykCCFXW1bKspazL40g9BdxzWpd7R7h-SyQYXmazJH6KAnnTipVi0sfnOwsdBNKSDdtauOe8RDMUe55HDrJ1TaalNovQ8PwYv0N08hGrKm62UXjxcYdzEcNzBDca6SAz3SiwdVnK7RwKXRu4vISMS0mxc3s61PtnHb-Pi7q5IJejFqo6AAqBXISTm7MkefM1Vud0pzWClGX3DVYJ0lMYCFNqy_cDcU64qcuk5IlIECYxShkmRKeKKKpULa90562W3d37PyfTJIwPUSrDVBfDof9sI6psTXHM8iXxLvGvqxaPHV6euev5ALeNY2Y4V9QUXPk1AmkGCISN46AhRZTII0i-TN_gqS9GMI07KJKBsM6DLM8p7X_ALSA55QXKFXCWrUEXMMWkUd7IWChsXbF7JOIum3CdcoV7B63rZxK05jE7642yi7O4b5Cq3qRkZatryNYaQ-U75fXl7W8Ig-0LXvQ7gZRL3aBjBBUMy4VajfBMaLNWvsHnzNwH17d_Iezk_IWwT-D2MaSmh909-PTLHcKeJS-HZan-zJ-B1aUNbv_49AFhz-HFqEY3liKVdfnvcphC0Hu8WbOKHGP4hnvfO4c7u0vUWICbLAGWkOL5YGmXOdV7J7BrvwrDIAhyXmDzrOoyiucBUSnGVvzDo8lklrgyg1cwmV3A90BniluN3LCmU1hJnWJX6miMwNunuzc8AmfRbXYnGtdlziqOSRf4w7vj-RbujkRSl5fI0jVyhn1Pr5bkbzfrDvpIQoWQSsxnly3EfDoj2WfskJAa1zJpK46o46CTw0Z3ApRACJKb7QjWiEELRHBIrU8dVC5WggrWYWGFLhaQ7CPdmZpjBIXkPrJuvhHcmst8zw85z0Q-cIQoHOkfASvAe5x-mL4VpyAyycwm7OWYfiS905pYezmXiOH9iShYn0dgGob97ADmHbYSTHDn0w7L8iPqGZOHJC6l9A6TMnzmKIMEJi8Nd_4EWJ9Hd_pUbre2NHpv7DT6WnD-f64A9wqrolKjryFOWQxMgQPu7LnQ46cfKF31aX7EqCP5nFGtuP9emUP4HtYMG4vF0YBkvMMGtZv3JaQxdTYoKUJy0QNdXr-mUn0Mj5hIMBr4cu5a6pqpFaf2IrfIvXFnwGOq3ueO-e4kva324RWEjpTPrWHWsqzapWyK0-YetYSqomxciQ3H_oFl8S0OoiMMsVpH7rpHsmpExvshZnmmkSx2yL4x4hjOpM7u_zsLXI02RmDPeTvy7OJdZez0fBE8pTeJj1TA_pbEbxkIz1GPyPWpS-rdPpRTqbzq3PvNwrfK-dFkcYAUzd03hI9kgxF0wkbT8PAO7BnSoM8kZyaK92SlofCg_X0xDoNlVhv6l4RC8sTHsv8gwOTShfu0oNg5Wj5MJDpizB9zZ6-bREMn7M8E3DBIKzc8_OxpZ1UhpIzOkm5Z8S_4D5WbXxdDWVSEvv89uNtjOwiodh77Nvbgbo9dn4GHLmaPu5p-8PdH_LKbonuK8Zo73FNc0nAsxqZWURz8Cw).
