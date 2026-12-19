package roadmap.src.models;

import jakarta.persistence.Id;
import lombok.Getter;
import lombok.Setter;

import java.util.UUID;

@Getter
public class Quest {
    @Id
    private UUID id;
    private LifeArea lifeArea;
    private QuestType type;
    @Setter
    private String name;
    @Setter
    private String description;
    @Setter
    private boolean completed;

    protected Quest(){}

    public Quest(LifeArea lifeArea, QuestType type, String name, String description, boolean completed){
        this.id = UUID.randomUUID();
        this.lifeArea = lifeArea;
        this.type = type;
        this.name = name;
        this.description = description;
        this.completed = completed;
    }



}
