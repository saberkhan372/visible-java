# Make learning transferable: confetti in a list, a model you can test

**Time:** one 50-minute class. **You need:** Processing or Pickcode, Java, the sketches
`ConfettiArray` and `LandingTrace`, and the files in `plain-java/`.

A sketch has two jobs: deciding what happens (the **model**) and drawing it (the **view**).
In these sketches, `Confetti.java` is the model. It knows each piece's size, place, and
speed, and the rule for falling, and it never draws. Because it is separate, the same file
runs in a sketch and in plain Java, where you can **test** it: check its answers against
answers you worked out first.

## 1. Run and predict (10 minutes)

Open `ConfettiArray`. Read `Confetti.java` and the sketch. **Before you press Run**, answer:

1. What will you see?

> ______________________________________________

2. What happens if you delete the `for` loop in `setup()`?

> ______________________________________________

Now run it, then try the change. Were you right? What did you miss?

> ______________________________________________

## 2. Delete just the third piece (10 minutes)

Open `LandingTrace`. It prints a line every time another piece lands.

1. Which piece lands first? Why? ______________________________
2. Add `pieces.remove(2);` as the last line of `setup()`. Which console line disappears?
   ______________________________
3. Change it to `pieces.remove(3);`. Which line disappears now? Which one is "the third
   piece"? ______________________________
4. Delete `drawConfetti(p);`. What changes in the window? What changes in the console?

Keep your changes for now. You will undo them in part 4.
   ______________________________

## 3. Ask the collection a question (10 minutes)

In `ConfettiArray`, change the array to an `ArrayList<Confetti>`. Then write a function in
the sketch:

```java
/** Returns how many pieces have landed. */
int countLanded()
```

Show its result in the corner of the window with `text()`. Watch it count up to 60.

## 4. Test the model in plain Java (15 minutes)

Put `Confetti.java`, `ConfettiModel.java`, and `ConfettiModelTest.java` in one folder.
`Confetti.java` is the same file the sketches use. Run the model first:

```
javac *.java
java ConfettiModel
```

Now put `LandingTrace` back the way it started: remove the `pieces.remove(...)` line and
restore `drawConfetti(p);`. Run it again, so the console shows all five pieces landing.

Does `java ConfettiModel` match that console? ______

**Before you run the tests**, write PASS or FAIL next to each test name in
`ConfettiModelTest.java`. Then run `java ConfettiModelTest`.

How many of your predictions were right? ______ out of 10

## 5. Explain (5 minutes)

Answer in full sentences.

1. When you deleted the drawing, the console didn't change. What is the difference between a
   model and a view?
2. Why does `fall()` take the floor as a parameter instead of reading `height`?
3. Name one test case you would add, and say what it would catch.

## What to hand in

- Your sketch, with the confetti falling as before and "N landed" in the corner.
- Your answers from parts 1 and 2.
- Your PASS/FAIL predictions, with the wrong ones circled.
- Your three answers from part 5.
