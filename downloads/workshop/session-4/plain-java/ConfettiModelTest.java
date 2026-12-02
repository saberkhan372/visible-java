public class ConfettiModelTest {
    public static void main(String[] args) {
        // fall: the boundary at the floor
        Confetti touching = new Confetti(10, 0, 580, 10);
        touching.fall(600);
        check("touching the floor, landed", true, touching.hasLanded());
        check("touching the floor, y", 590, touching.getY());

        Confetti above = new Confetti(10, 0, 579, 10);
        above.fall(600);
        check("one pixel above, landed", false, above.hasLanded());

        touching.fall(600);
        check("a landed piece stays put", 590, touching.getY());

        // countLanded: empty, none, one, all
        check("empty model, countLanded", 0, new ConfettiModel(600).countLanded());
        check("starting five, countLanded", 0, stepped(0).countLanded());
        check("after 108 frames, countLanded", 1, stepped(108).countLanded());
        check("after 197 frames, countLanded", 5, stepped(197).countLanded());

        // removeLanded: two landed pieces side by side
        ConfettiModel late = stepped(159);
        check("after 159 frames, removeLanded", 3, late.removeLanded());
        check("after 159 frames, size after", 2, late.size());
    }

    /** Returns a model with the five starting pieces, run for the given number of frames. */
    private static ConfettiModel stepped(int frames) {
        ConfettiModel model = new ConfettiModel(600);
        model.addStartingPieces();
        for (int frame = 1; frame <= frames; frame++) {
            model.step();
        }
        return model;
    }

    private static void check(String name, int expected, int actual) {
        report(name, expected == actual, "" + expected, "" + actual);
    }

    private static void check(String name, boolean expected, boolean actual) {
        report(name, expected == actual, "" + expected, "" + actual);
    }

    private static void report(String name, boolean passed, String expected, String actual) {
        String result = passed ? "PASS" : "FAIL";
        System.out.println(result + "  " + name + ": expected " + expected + ", got " + actual);
    }
}
