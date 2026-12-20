package roadmap.src.models;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.UUID;

@Entity
@Getter
public class Quest {
    @Id
    private UUID id;
    private UUID lifeAreaId;
    @Enumerated(EnumType.STRING)
    private QuestType type;
    @Setter
    private String name;
    @Setter
    private String description;
    @Setter
    private boolean completed;

    protected Quest(){}

    public Quest(UUID lifeAreaId, QuestType type, String name, String description, boolean completed){
        this.id = UUID.randomUUID();
        this.lifeAreaId = lifeAreaId;
        this.type = type;
        this.name = name;
        this.description = description;
        this.completed = completed;
    }



}
