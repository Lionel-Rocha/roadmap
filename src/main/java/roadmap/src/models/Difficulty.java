package roadmap.src.models;

public enum Difficulty {
    EASY(6, 90),
    MEDIUM(12, 180),
    HARD(18, 275);

    private final int targetMonths;
    private final int curveCoefficient;

    Difficulty(int targetMonths, int curveCoefficient) {
        this.targetMonths = targetMonths;
        this.curveCoefficient = curveCoefficient;
    }

    public int targetMonths() { return targetMonths; }
    public int curveCoefficient() { return curveCoefficient; }
}