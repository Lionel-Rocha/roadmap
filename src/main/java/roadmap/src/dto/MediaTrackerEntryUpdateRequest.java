package roadmap.src.dto;

import java.time.LocalDate;

public record MediaTrackerEntryUpdateRequest(
        String title,
        String coverUrl,
        String summary,
        Integer year,
        String creator,
        String genre,
        String opinion,
        LocalDate startDate,
        LocalDate finishDate
) {}
