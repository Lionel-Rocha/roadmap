package roadmap.src.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import roadmap.src.models.MediaTrackerEntry;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import jakarta.persistence.LockModeType;

public interface MediaTrackerEntryRepository extends JpaRepository<MediaTrackerEntry, UUID> {
    List<MediaTrackerEntry> findAllByPlayerIdOrderByFinishDateDesc(UUID playerId);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select trackerEntry from MediaTrackerEntry trackerEntry where trackerEntry.id = :entryId")
    Optional<MediaTrackerEntry> findByIdForUpdate(@Param("entryId") UUID entryId);
}
