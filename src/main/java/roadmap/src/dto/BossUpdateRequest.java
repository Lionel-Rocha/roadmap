package roadmap.src.dto;

import java.util.UUID;

public record BossUpdateRequest(UUID bossId, String name, String description) {
}
