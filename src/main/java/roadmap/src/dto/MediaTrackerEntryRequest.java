package roadmap.src.dto;

import roadmap.src.models.MediaTrackerEntry.MediaType;

import java.time.LocalDate;

public record MediaTrackerEntryRequest(
        MediaType type,
        String externalId,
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
