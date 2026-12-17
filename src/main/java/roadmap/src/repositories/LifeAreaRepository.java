package roadmap.src.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import roadmap.src.models.Boss;
import roadmap.src.models.LifeArea;

import java.util.List;
import java.util.UUID;

@Repository
public interface LifeAreaRepository extends JpaRepository<LifeArea, UUID> {
    List<LifeArea> findAllAreasByPlayerId(UUID playerId);
}
