package roadmap.src.models;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "quest_completions")
public class QuestCompletion {
    @Id
    private UUID id;
    private UUID questId;
    private UUID playerId;
    private String questName;
    private int experiencePoints;
    private LocalDate completedOn;

    protected QuestCompletion() {}

    public QuestCompletion(UUID questId, UUID playerId, String questName, int experiencePoints, LocalDate completedOn) {
        this.id = UUID.randomUUID();
        this.questId = questId;
        this.playerId = playerId;
        this.questName = questName;
        this.experiencePoints = experiencePoints;
        this.completedOn = completedOn;
    }

    public UUID getQuestId() { return questId; }
    public String getQuestName() { return questName; }
    public int getExperiencePoints() { return experiencePoints; }
    public LocalDate getCompletedOn() { return completedOn; }
}
