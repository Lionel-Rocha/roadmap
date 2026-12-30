package roadmap.src.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import roadmap.src.models.QuestCompletion;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

public interface QuestCompletionRepository extends JpaRepository<QuestCompletion, UUID> {
    List<QuestCompletion> findAllByPlayerIdAndCompletedOnOrderByQuestNameAsc(UUID playerId, LocalDate completedOn);
}
