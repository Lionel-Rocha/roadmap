package roadmap.src.models;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "media_tracker_entries")
public class MediaTrackerEntry {
    @Id
    private UUID id;
    private UUID playerId;
    @Enumerated(EnumType.STRING)
    private MediaType type;
    private String externalId;
    @Column(length = 300)
    private String title;
    @Column(length = 2048)
    private String coverUrl;
    @Column(columnDefinition = "text")
    private String summary;
    private Integer year;
    private String creator;
    private String genre;
    @Column(columnDefinition = "text")
    private String opinion;
    private LocalDate startDate;
    private LocalDate finishDate;
    private boolean xpAwarded;

    protected MediaTrackerEntry() {}

    public MediaTrackerEntry(UUID playerId, MediaType type, String externalId, String title, String coverUrl,
                             String summary, Integer year, String creator, String genre, String opinion,
                             LocalDate startDate, LocalDate finishDate) {
        this.id = UUID.randomUUID();
        this.playerId = playerId;
        this.type = type;
        this.externalId = externalId;
        update(title, coverUrl, summary, year, creator, genre, opinion, startDate, finishDate);
    }

    public void update(String title, String coverUrl, String summary, Integer year, String creator, String genre,
                       String opinion, LocalDate startDate, LocalDate finishDate) {
        if (title == null || title.isBlank()) {
            throw new IllegalArgumentException("Title is required.");
        }
        if (startDate != null && finishDate != null && finishDate.isBefore(startDate)) {
            throw new IllegalArgumentException("Finish date cannot be before start date.");
        }
        this.title = title.trim();
        this.coverUrl = coverUrl;
        this.summary = summary;
        this.year = year;
        this.creator = creator;
        this.genre = genre;
        this.opinion = opinion;
        this.startDate = startDate;
        this.finishDate = finishDate;
    }

    public boolean markXpAwarded() {
        if (finishDate == null || xpAwarded) {
            return false;
        }
        xpAwarded = true;
        return true;
    }

    public UUID getId() { return id; }
    public UUID getPlayerId() { return playerId; }
    public MediaType getType() { return type; }
    public String getExternalId() { return externalId; }
    public String getTitle() { return title; }
    public String getCoverUrl() { return coverUrl; }
    public String getSummary() { return summary; }
    public Integer getYear() { return year; }
    public String getCreator() { return creator; }
    public String getGenre() { return genre; }
    public String getOpinion() { return opinion; }
    public LocalDate getStartDate() { return startDate; }
    public LocalDate getFinishDate() { return finishDate; }
    public boolean isXpAwarded() { return xpAwarded; }

    public enum MediaType {
        BOOK,
        FILM
    }
}
