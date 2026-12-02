# Teacher guide: Make learning transferable

For the one-period lesson in `session-4-student-handout.md`. Every output below comes from
running the sketches against Processing 4's core library and the Java files with Java 17.
This guide is the rest of the lesson package: evidence to expect, assessment criteria,
likely misconceptions, and an implementation plan to fill in.

It picks up from the Session 3 confetti homework: a `Confetti` class with private fields,
two constructors, getters, and a `fall()` method.

## Where it fits

- **AP CS A:** arrays of objects, `ArrayList`, the standard count algorithm, and removing
  while traversing (Unit 4), with the class from Unit 3. Free-response Question 3 asks for a
  method like `countLanded()`. Explaining why code is correct is the written reasoning the
  course asks for.
- **Other courses:** any project with many things on screen, a unit on testing, or a
  simulation where the model matters more than the picture.

## Expected evidence

**Run and predict.** Sixty white squares, in thirteen sizes and four speeds, drift in from
above the window and stop when they touch the bottom, building a strip along the floor. The
slowest take up to about 20 seconds. Deleting the loop that fills the array stops the sketch
with a `NullPointerException` at `p.fall(height)`: `new Confetti[60]` makes sixty empty
slots, not sixty pieces.

**Delete just the third piece.** The `LandingTrace` console:

```
frame 108: 1 landed
frame 143: 2 landed
frame 159: 3 landed
frame 174: 4 landed
frame 197: 5 landed
```

The piece at index 3 lands first. It is the slowest, speed 1, but it starts at y 480. With
`pieces.remove(2)`, the frame 174 line disappears and the last line reads `frame 197: 4
landed`. With `pieces.remove(3)`, the frame 108 line disappears instead: index 3 is the
fourth piece. Deleting `drawConfetti(p)` leaves the window dark and the console identical.

**Ask the collection a question.**

```java
int countLanded() {
  int count = 0;
  for (Confetti p : pieces) {
    if (p.hasLanded()) {
      count = count + 1;
    }
  }
  return count;
}
```

The corner climbs from 0 to 60. One answer, with a sweep and a throw added, is
`ConfettiCrowd`.

**Test the model.** `java ConfettiModel` prints the same five lines as `LandingTrace`. All
ten tests print PASS. The two most likely to surprise students are "touching the
floor, landed" (exactly touching counts) and "after 159 frames, removeLanded" (three pieces
have landed by then, not two).

**Explain.** Strong answers:

1. The model is the state and the rules: sizes, places, speeds, and when a piece stops. The
   view is how that state is drawn. The model can run with no view at all.
2. In its own file, the class can't see the window, so it has to be told. Being told also
   means it can run in plain Java and in a test, where there is no window.
3. Any case that sits on a boundary or an edge: an empty list, every piece landed, a piece
   exactly touching the floor, or two landed pieces side by side (which catches a
   forward-looping remove).

## Assessment criteria

| Criterion | Not yet | Developing | Secure |
|---|---|---|---|
| **Works with a list of objects** | Pieces in separate variables or parallel arrays. | An `ArrayList`, but indexes are off by one (`remove(3)` for the third piece). | Fills, traverses, and removes by index correctly, and explains why indexes shift. |
| **Writes the query** | No loop, or the count isn't returned. | Loops and counts, but reads fields or repeats the landing rule instead of calling `hasLanded()`. | Starts at 0, visits every piece, calls `hasLanded()`, returns the count. |
| **Reasons about tests** | No predictions, or the predictions were changed after running. | Predictions made, wrong ones not explained. | Wrong predictions circled and explained. Names a new test case and what it would catch. |
| **Explains in writing** | Restates the code. | Correct but vague ("it's cleaner"). | Says what would go wrong without the change, with an example. |

Weight the last two rows most. A working sketch can hide a student who copied it. The
predictions and explanations can't.

## Likely misconceptions

- **"`new Confetti[60]` makes sixty pieces."** It makes sixty empty slots. Run the sketch
  without the fill loop and read the error together.
- **"The third piece is `remove(3)`."** Indexes start at 0. After any `remove`, everything
  after it slides down one place.
- **"The fastest piece lands first."** Landing depends on where a piece starts as well as
  its speed. Ask students to read the starting y before they watch.
- **"Taking out the drawing breaks the program."** The `LandingTrace` console keeps
  printing the same lines with no drawing at all. Show that before the transfer.
- **Removing inside `for (Confetti p : pieces)`.** Java stops with a
  `ConcurrentModificationException`. To remove, loop backward with an index.
- **"All the tests pass, so it's right."** The tests only check the cases someone thought
  of. A forward-looping `removeLanded()` passes eight of the ten checks. It fails only the
  two side-by-side checks: "after 159 frames, removeLanded" (expected 3, got 2) and "after
  159 frames, size after" (expected 2, got 3).

## Implementation plan

Fill this in for one class you teach. Bring it to Session 5.

| Question | Your answer |
|---|---|
| Course and grade level | |
| Where in the course this lands (unit, week) | |
| What students must already know | |
| How you will split the time (one period, or two) | |
| What you will cut or add for your students | |
| How students will hand in evidence | |
| Which criterion you will grade, and how | |
| Accommodations, or a lighter version for students who need one | |
| What you will listen for while students work | |
| One thing you will change after teaching it once | |
