// One piece of confetti: its own size, place, and speed, and the rule for falling.
// This file is the same in every Session 4 sketch and in plain-java.
// It never draws, so it runs anywhere Java runs.
public class Confetti {
    private int size;
    private int x;
    private int y;
    private int speed;
    private boolean landed;

    // No parameters: a random piece somewhere above an 800 x 600 window.
    // The class can't ask the sketch how big the window is, so the numbers are written in.
    public Confetti() {
        size = (int) (Math.random() * 13 + 3);
        x = (int) (Math.random() * 800);
        y = (int) (Math.random() * -600);
        speed = (int) (Math.random() * 4 + 1);
        landed = false;
    }

    // Overloaded constructor: the caller chooses everything.
    // Traces and tests use this one, so they get the same pieces every time.
    public Confetti(int s, int startX, int startY, int startSpeed) {
        size = s;
        x = startX;
        y = startY;
        speed = startSpeed;
        landed = false;
    }

    public int getSize() {
        return size;
    }

    public void setSize(int s) {
        size = s;
    }

    public int getX() {
        return x;
    }

    public int getY() {
        return y;
    }

    public int getSpeed() {
        return speed;
    }

    public boolean hasLanded() {
        return landed;
    }

    // Moves the piece down by its own speed.
    // The caller says where the floor is. Once the piece touches it, it stays there.
    public void fall(int floor) {
        if (!landed) {
            y = y + speed;
            if (y + size >= floor) {
                y = floor - size;
                landed = true;
            }
        }
    }
} // end Confetti class
