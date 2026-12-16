package roadmap.src.dto;

import java.util.Date;
import java.util.UUID;

public record PlayerResponse(
        UUID id,
        String name,
        String avatar,
        String telegram,
        int coins,
        Date creationDate,
        int globalXp,
        int globalLevel
) {
}
