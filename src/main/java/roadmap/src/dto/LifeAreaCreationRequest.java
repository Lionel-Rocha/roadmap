package roadmap.src.dto;

import java.util.UUID;

public record LifeAreaCreationRequest(UUID playerId, String name, String icon, String difficulty)
{ }
