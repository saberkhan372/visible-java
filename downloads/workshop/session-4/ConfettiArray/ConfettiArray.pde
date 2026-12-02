Confetti[] pieces = new Confetti[60];

void setup() {
  size(800, 600);
  noStroke();
  for (int i = 0; i < pieces.length; i++) {
    pieces[i] = new Confetti();
  }
}

void draw() {
  background(20, 24, 60);
  for (Confetti p : pieces) {
    p.fall(height);
    drawConfetti(p);
  }
}

void drawConfetti(Confetti p) {
  fill(255);
  square(p.getX(), p.getY(), p.getSize());
}
