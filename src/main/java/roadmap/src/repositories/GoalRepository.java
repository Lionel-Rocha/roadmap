package roadmap.src.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import roadmap.src.models.LifeArea;

import java.util.List;
import java.util.UUID;

@Repository
public interface GoalRepository extends JpaRepository<LifeArea.Goal, UUID> {
    List<LifeArea.Goal> findAllByLifeAreaId(UUID lifeAreaId);
    List<LifeArea.Goal> findAllByLifeAreaPlayerId(UUID playerId);
}
