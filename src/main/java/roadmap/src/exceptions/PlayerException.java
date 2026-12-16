package roadmap.src.exceptions;

import java.util.UUID;

public class PlayerException extends RuntimeException {
    public String PlayerNotFoundException(UUID playerId) {
        return ("Player de id " + playerId + "não encontrado.");
    }
}
