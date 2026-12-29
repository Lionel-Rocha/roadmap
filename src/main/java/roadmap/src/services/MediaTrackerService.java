package roadmap.src.services;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import roadmap.src.dto.MediaTrackerEntryRequest;
import roadmap.src.dto.MediaTrackerEntryUpdateRequest;
import roadmap.src.models.MediaTrackerEntry;
import roadmap.src.models.Player;
import roadmap.src.repositories.MediaTrackerEntryRepository;
import roadmap.src.repositories.PlayerRepository;

import java.util.List;
import java.util.UUID;

@Service
public class MediaTrackerService {
    private static final int FINISH_XP = 100;

    private final MediaTrackerEntryRepository entryRepository;
    private final PlayerRepository playerRepository;

    public MediaTrackerService(MediaTrackerEntryRepository entryRepository, PlayerRepository playerRepository) {
        this.entryRepository = entryRepository;
        this.playerRepository = playerRepository;
    }

    @Transactional(readOnly = true)
    public List<MediaTrackerEntry> list(UUID playerId) {
        return entryRepository.findAllByPlayerIdOrderByFinishDateDesc(playerId);
    }

    @Transactional(readOnly = true)
    public MediaTrackerEntry read(UUID entryId) {
        return entryRepository.findById(entryId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Entry not found."));
    }

    @Transactional
    public MediaTrackerEntry create(UUID playerId, MediaTrackerEntryRequest request) {
        Player player = playerRepository.findByIdForUpdate(playerId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Player not found."));
        if (request.type() == null) {
            throw new IllegalArgumentException("Media type is required.");
        }
        MediaTrackerEntry entry = new MediaTrackerEntry(playerId, request.type(), request.externalId(), request.title(),
                request.coverUrl(), request.summary(), request.year(), request.creator(), request.genre(),
                request.opinion(), request.startDate(), request.finishDate());
        rewardForCompletion(entry, player);
        return entryRepository.save(entry);
    }

    @Transactional
    public MediaTrackerEntry update(UUID entryId, MediaTrackerEntryUpdateRequest request) {
        MediaTrackerEntry entry = entryRepository.findByIdForUpdate(entryId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Entry not found."));
        Player player = playerRepository.findByIdForUpdate(entry.getPlayerId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Player not found."));
        entry.update(request.title(), request.coverUrl(), request.summary(), request.year(), request.creator(),
                request.genre(), request.opinion(), request.startDate(), request.finishDate());
        rewardForCompletion(entry, player);
        return entryRepository.save(entry);
    }

    private void rewardForCompletion(MediaTrackerEntry entry, Player player) {
        if (entry.markXpAwarded()) {
            player.rewardXp(FINISH_XP);
            playerRepository.save(player);
        }
    }
}
