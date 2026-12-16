package roadmap.src.repositories;

import org.springframework.stereotype.Repository;
import roadmap.src.models.LifeArea;
import roadmap.src.models.Player;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface PlayerRepository extends JpaRepository<Player, UUID> {
}
