package roadmap.src.dto;

import java.util.UUID;

public record BossCreationRequest(UUID lifeAreaId, String name, String description) {
}
