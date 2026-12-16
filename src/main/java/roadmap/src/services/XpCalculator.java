package roadmap.src.services;

public final class XpCalculator {
    public static final double EXPONENT = 1.6;
    public static final long GLOBAL_C = 150;
    public static final double LEVEL_10_MULTIPLIER = 118.3;

    private XpCalculator() {}

    public static long xpForNextLevel(int level, double c) {
        if (level < 1) throw new IllegalArgumentException("level must be >= 1");
        return Math.round(c * Math.pow(level, EXPONENT));
    }

    public static int levelFor(long xp, double c) {
        if (xp < 0) throw new IllegalArgumentException("xp must be >= 0");
        int level = 1;
        long accumulated = 0;
        while (accumulated + xpForNextLevel(level, c) <= xp) {
            accumulated += xpForNextLevel(level, c);
            level++;
        }
        return level;
    }
}