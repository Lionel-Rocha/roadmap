package roadmap.src.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import roadmap.src.models.Quest;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Repository
public interface QuestRepository extends JpaRepository<Quest, UUID> {
    List<Quest> findByLifeAreaId(UUID lifeAreaId);
    @Query("""
    SELECT q FROM Quest q
    WHERE q.date = :date
      AND q.lifeAreaId IN (
          SELECT la.id FROM LifeArea la WHERE la.playerId = :playerId
      )
    """)
    List<Quest> findAllByDateAndPlayerId(@Param("date") LocalDate date,
                                         @Param("playerId") UUID playerId);
}
