package roadmap.src.dto;

import java.util.UUID;

public record QuestCompletionSummary(UUID questId, String questName, int experiencePoints) {
}
