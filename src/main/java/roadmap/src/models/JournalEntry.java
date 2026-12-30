package roadmap.src.models;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import jakarta.persistence.Index;

import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "journal_entries",
        uniqueConstraints = @UniqueConstraint(columnNames = {"player_id", "entry_date"}),
        indexes = @Index(columnList = "player_id, entry_date"))
public class JournalEntry {
    @Id
    private UUID id;
    @Column(name = "player_id", nullable = false)
    private UUID playerId;
    @Column(name = "entry_date", nullable = false)
    private LocalDate entryDate;
    @Column(columnDefinition = "text")
    private String bestPart;
    @Column(columnDefinition = "text")
    private String learned;
    @Column(columnDefinition = "text")
    private String gratefulFor;

    protected JournalEntry() {}

    public JournalEntry(UUID playerId, LocalDate entryDate, String bestPart, String learned, String gratefulFor) {
        this.id = UUID.randomUUID();
        this.playerId = playerId;
        this.entryDate = entryDate;
        update(bestPart, learned, gratefulFor);
    }

    public void update(String bestPart, String learned, String gratefulFor) {
        this.bestPart = bestPart;
        this.learned = learned;
        this.gratefulFor = gratefulFor;
    }

    public UUID getPlayerId() { return playerId; }
    public LocalDate getEntryDate() { return entryDate; }
    public String getBestPart() { return bestPart; }
    public String getLearned() { return learned; }
    public String getGratefulFor() { return gratefulFor; }
}
