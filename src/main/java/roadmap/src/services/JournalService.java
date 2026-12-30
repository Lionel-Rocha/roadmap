package roadmap.src.services;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import roadmap.src.dto.JournalDayResponse;
import roadmap.src.dto.JournalSaveRequest;
import roadmap.src.dto.QuestCompletionSummary;
import roadmap.src.models.JournalEntry;
import roadmap.src.models.QuestCompletion;
import roadmap.src.repositories.JournalEntryRepository;
import roadmap.src.repositories.PlayerRepository;
import roadmap.src.repositories.QuestCompletionRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
public class JournalService {
    private final JournalEntryRepository journalRepository;
    private final QuestCompletionRepository completionRepository;
    private final PlayerRepository playerRepository;

    public JournalService(JournalEntryRepository journalRepository, QuestCompletionRepository completionRepository,
                          PlayerRepository playerRepository) {
        this.journalRepository = journalRepository;
        this.completionRepository = completionRepository;
        this.playerRepository = playerRepository;
    }

    @Transactional(readOnly = true)
    public JournalDayResponse readDay(UUID playerId, LocalDate date) {
        requirePlayer(playerId);
        JournalEntry entry = journalRepository.findByPlayerIdAndEntryDate(playerId, date).orElse(null);
        return response(playerId, date, entry);
    }

    @Transactional
    public JournalDayResponse saveDay(UUID playerId, LocalDate date, JournalSaveRequest request) {
        requirePlayer(playerId);
        JournalEntry entry = journalRepository.findByPlayerIdAndEntryDate(playerId, date)
                .orElseGet(() -> new JournalEntry(playerId, date, "", "", ""));
        entry.update(textOrEmpty(request.bestPart()), textOrEmpty(request.learned()), textOrEmpty(request.gratefulFor()));
        entry = journalRepository.save(entry);
        return response(playerId, date, entry);
    }

    private void requirePlayer(UUID playerId) {
        if (!playerRepository.existsById(playerId)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Player not found.");
        }
    }

    private JournalDayResponse response(UUID playerId, LocalDate date, JournalEntry entry) {
        List<QuestCompletionSummary> quests = completionRepository
                .findAllByPlayerIdAndCompletedOnOrderByQuestNameAsc(playerId, date)
                .stream()
                .map(this::summary)
                .toList();
        int totalXp = quests.stream().mapToInt(QuestCompletionSummary::experiencePoints).sum();
        return new JournalDayResponse(
                date,
                entry == null ? "" : entry.getBestPart(),
                entry == null ? "" : entry.getLearned(),
                entry == null ? "" : entry.getGratefulFor(),
                quests,
                totalXp
        );
    }

    private QuestCompletionSummary summary(QuestCompletion completion) {
        return new QuestCompletionSummary(completion.getQuestId(), completion.getQuestName(),
                completion.getExperiencePoints());
    }

    private String textOrEmpty(String value) {
        return value == null ? "" : value;
    }
}
