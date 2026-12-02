import java.util.ArrayList;

// The LandingTrace sketch with the picture taken away.
public class ConfettiModel {
    private ArrayList<Confetti> pieces;
    private int floor;

    public ConfettiModel(int f) {
        pieces = new ArrayList<Confetti>();
        floor = f;
    }

    /** Adds the five starting pieces, the same ones LandingTrace starts with. */
    public void addStartingPieces() {
        pieces.add(new Confetti(10, 120, 0, 3));
        pieces.add(new Confetti(14, 260, 300, 2));
        pieces.add(new Confetti(6, 400, -100, 4));
        pieces.add(new Confetti(12, 540, 480, 1));
        pieces.add(new Confetti(8, 680, -200, 5));
    }

    public void add(Confetti p) {
        pieces.add(p);
    }

    public int size() {
        return pieces.size();
    }

    /** Moves every piece one frame. */
    public void step() {
        for (Confetti p : pieces) {
            p.fall(floor);
        }
    }

    /** Returns how many pieces have landed. */
    public int countLanded() {
        int count = 0;
        for (Confetti p : pieces) {
            if (p.hasLanded()) {
                count++;
            }
        }
        return count;
    }

    /** Removes every piece that has landed. Returns how many it removed. */
    public int removeLanded() {
        int removed = 0;
        for (int i = pieces.size() - 1; i >= 0; i--) {
            if (pieces.get(i).hasLanded()) {
                pieces.remove(i);
                removed++;
            }
        }
        return removed;
    }

    public static void main(String[] args) {
        ConfettiModel model = new ConfettiModel(600);
        model.addStartingPieces();
        int frame = 0;
        int landed = 0;
        while (landed < model.size()) {
            frame++;
            model.step();
            int now = model.countLanded();
            if (now != landed) {
                System.out.println("frame " + frame + ": " + now + " landed");
                landed = now;
            }
        }
    }
}
