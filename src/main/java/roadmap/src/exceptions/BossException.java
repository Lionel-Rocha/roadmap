package roadmap.src.exceptions;

public class BossException extends RuntimeException {
    public BossException(String message) {
        super(message);
    }

    public static class BossNotFoundException extends BossException {
        public BossNotFoundException(String message) {
            super(message);
        }
    }
}

