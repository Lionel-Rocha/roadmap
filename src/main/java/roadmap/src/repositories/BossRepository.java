package roadmap.src.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import roadmap.src.models.Boss;

import java.util.List;
import java.util.UUID;

@Repository
public interface BossRepository extends JpaRepository<Boss, UUID> {
    List<Boss> findAllByLifeAreaId(UUID lifeAreaId);
}
