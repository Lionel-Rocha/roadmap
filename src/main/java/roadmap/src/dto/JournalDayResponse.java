package roadmap.src.dto;

import java.time.LocalDate;
import java.util.List;

public record JournalDayResponse(
        LocalDate date,
        String bestPart,
        String learned,
        String gratefulFor,
        List<QuestCompletionSummary> completedQuests,
        int totalXp
) {
}
