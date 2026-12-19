package roadmap.src.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import roadmap.src.models.Quest;

import java.util.UUID;

@Repository
public interface QuestRepository extends JpaRepository<Quest, UUID> {

}
