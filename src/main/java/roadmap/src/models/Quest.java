package roadmap.src.models;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.springframework.cglib.core.Local;

import java.time.LocalDate;
import java.util.Date;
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
    @Setter
    private LocalDate date;

    protected Quest(){}

    public Quest(UUID lifeAreaId, QuestType type, String name, String description, boolean completed, LocalDate date){
        this.id = UUID.randomUUID();
        this.lifeAreaId = lifeAreaId;
        this.type = type;
        this.name = name;
        this.description = description;
        this.completed = completed;
        this.date = date;
    }



}
