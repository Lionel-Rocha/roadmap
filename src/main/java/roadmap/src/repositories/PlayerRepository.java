package roadmap.src.repositories;

import org.springframework.stereotype.Repository;
import roadmap.src.models.LifeArea;
import roadmap.src.models.Player;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.repository.query.Param;
import jakarta.persistence.LockModeType;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface PlayerRepository extends JpaRepository<Player, UUID> {
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select player from Player player where player.id = :playerId")
    Optional<Player> findByIdForUpdate(@Param("playerId") UUID playerId);
}
