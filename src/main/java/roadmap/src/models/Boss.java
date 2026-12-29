package roadmap.src.models;


import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Id;
import lombok.Getter;
import lombok.Setter;

import java.util.Date;
import java.util.UUID;

//boss é de um goal (tem vários bosses por um goal)
@Entity
@Getter
public class Boss {
    @Id
    private UUID id;
    private UUID lifeAreaId;
    @Setter
    private String name;
    @Setter
    private String description;
    @Setter
    @Enumerated(EnumType.STRING)
    private Status status;
    private Date creationDate;
    @Setter
    private Date completedAt;

    public Boss() {}

    public Boss(UUID lifeAreaId, String name, String description, Status status){
        this.id = UUID.randomUUID();
        this.lifeAreaId = lifeAreaId;
        this.name = name;
        this.description = description;
        this.status = status;
        this.creationDate = new Date();
        this.completedAt = null;
    }

}
