package roadmap.src.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import roadmap.src.models.JournalEntry;

import java.time.LocalDate;
import java.util.Optional;
import java.util.UUID;

public interface JournalEntryRepository extends JpaRepository<JournalEntry, UUID> {
    Optional<JournalEntry> findByPlayerIdAndEntryDate(UUID playerId, LocalDate entryDate);
}
