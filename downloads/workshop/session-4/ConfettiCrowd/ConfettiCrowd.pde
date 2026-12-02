// One answer to the Session 4 confetti missions:
// count the landed pieces, sweep them away with s, and throw a handful with a click.
ArrayList<Confetti> pieces = new ArrayList<Confetti>();

void setup() {
  size(800, 600);
  noStroke();
  textSize(20);
  for (int i = 0; i < 60; i++) {
    pieces.add(new Confetti());
  }
}

void draw() {
  background(20, 24, 60);
  for (Confetti p : pieces) {
    p.fall(height);
    drawConfetti(p);
  }
  fill(255);
  text(countLanded() + " landed of " + pieces.size(), 16, 32);
}

void drawConfetti(Confetti p) {
  if (p.hasLanded()) {
    fill(255, 200, 60);
  } else {
    fill(255);
  }
  square(p.getX(), p.getY(), p.getSize());
}

int countLanded() {
  int count = 0;
  for (Confetti p : pieces) {
    if (p.hasLanded()) {
      count++;
    }
  }
  return count;
}

// Backward, so removing a piece never skips the one after it.
int sweep() {
  int removed = 0;
  for (int i = pieces.size() - 1; i >= 0; i--) {
    if (pieces.get(i).hasLanded()) {
      pieces.remove(i);
      removed++;
    }
  }
  return removed;
}

void keyPressed() {
  if (key == 's') {
    println("swept " + sweep());
  }
}

void mousePressed() {
  for (int i = 0; i < 10; i++) {
    int s = (int) random(3, 16);
    int x = constrain(mouseX + (int) random(-40, 40), 0, width - s);
    pieces.add(new Confetti(s, x, mouseY, (int) random(1, 5)));
  }
}
