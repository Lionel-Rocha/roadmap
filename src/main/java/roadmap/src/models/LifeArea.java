package roadmap.src.models;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import roadmap.src.exceptions.LevelException;
import roadmap.src.services.XpCalculator;

import java.time.Instant;
import java.util.List;
import java.util.Objects;
import java.util.UUID;

@Entity
@Getter
public class LifeArea {
    @Id
    private UUID id;
    private UUID playerId;
    @Setter
    private String name;
    @Setter
    private String icon;
    private long xp;
    private int level;
    @Enumerated(EnumType.STRING)
    private Difficulty difficulty;
    private double curveCoefficient;
    private Instant lastActivityAt;

    protected LifeArea(){}

    public LifeArea(UUID playerId, String name, String icon, Difficulty difficulty) {
        this.id = UUID.randomUUID();
        this.playerId = Objects.requireNonNull(playerId, "playerId");
        this.name = Objects.requireNonNull(name, "name");
        this.icon = icon;
        this.xp = 0;
        this.level = 1;
        this.difficulty = Objects.requireNonNull(difficulty, "difficulty");
        this.curveCoefficient = difficulty.curveCoefficient();
        this.lastActivityAt = Instant.now();
    }

    @Entity
    @Getter
    public static class Goal{
        @Id
        private UUID id;

        @ManyToOne
        @JoinColumn(name = "life_area_id")
        private LifeArea lifeArea;
        @Setter
        private String description;
        private int metricValue;
        private String metricUnit;
        private Integer initialValue;
        private int currentValue;
        private boolean completed;

        protected Goal(){}

        public Goal (String description, LifeArea lifeArea, int metricValue, String metricUnit, int currentValue){
            this.id = UUID.randomUUID();
            this.lifeArea = lifeArea;
            this.description = description;
            this.metricValue = metricValue;
            this.metricUnit = metricUnit;
            this.initialValue = currentValue;
            this.currentValue = currentValue;
            this.completed = false;
        }

        public void updateGoal(int currentValue){
            if (this.initialValue == null) {
                this.initialValue = this.currentValue;
            }
            this.currentValue = currentValue;
            this.completed = currentValue == this.metricValue;
        }

        public void completeGoal(){
            if (this.currentValue == this.metricValue){
                this.completed = true;
            }
        }

    }

    public void rewardXp(long amount) {
        if (amount < 0) {
            throw new IllegalArgumentException("Quantidade deve ser maior ou igual a 0");
        }
        this.xp += amount;
        this.level = XpCalculator.levelFor(this.xp, this.curveCoefficient);
        markActivity();
    }

    public void markActivity() {
        this.lastActivityAt = Instant.now();
    }

    public long xpToNextLevel() {
        return XpCalculator.xpForNextLevel(this.level, this.curveCoefficient) - this.xp;
    }
}