ArrayList<Confetti> pieces = new ArrayList<Confetti>();
int lastLanded = 0;

void setup() {
  size(800, 600);
  noStroke();
  //                       size  x    y    speed
  pieces.add(new Confetti(10, 120,    0, 3));
  pieces.add(new Confetti(14, 260,  300, 2));
  pieces.add(new Confetti( 6, 400, -100, 4));
  pieces.add(new Confetti(12, 540,  480, 1));
  pieces.add(new Confetti( 8, 680, -200, 5));
}

void draw() {
  background(20, 24, 60);
  for (Confetti p : pieces) {
    p.fall(height);
    drawConfetti(p);
  }

  int landed = 0;
  for (Confetti p : pieces) {
    if (p.hasLanded()) {
      landed++;
    }
  }
  if (landed != lastLanded) {
    println("frame " + frameCount + ": " + landed + " landed");
    lastLanded = landed;
  }
}

void drawConfetti(Confetti p) {
  if (p.hasLanded()) {
    fill(255, 200, 60);
  } else {
    fill(255);
  }
  square(p.getX(), p.getY(), p.getSize());
}
