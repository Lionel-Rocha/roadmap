package roadmap.src.dto;

import java.util.UUID;

public record GoalCreationRequest(UUID lifeAreaId, String description, int metricValue, String metricUnit, int currentValue) {
}
