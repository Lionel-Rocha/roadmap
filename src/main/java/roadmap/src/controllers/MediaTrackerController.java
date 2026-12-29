package roadmap.src.controllers;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import roadmap.src.dto.MediaTrackerEntryRequest;
import roadmap.src.dto.MediaTrackerEntryUpdateRequest;
import roadmap.src.models.MediaTrackerEntry;
import roadmap.src.services.MediaTrackerService;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/media-tracker")
public class MediaTrackerController {
    private final MediaTrackerService service;

    public MediaTrackerController(MediaTrackerService service) {
        this.service = service;
    }

    @GetMapping("/{playerId}")
    public List<MediaTrackerEntry> list(@PathVariable UUID playerId) {
        return service.list(playerId);
    }

    @GetMapping("/entry/{entryId}")
    public MediaTrackerEntry read(@PathVariable UUID entryId) {
        return service.read(entryId);
    }

    @PostMapping("/{playerId}")
    @ResponseStatus(HttpStatus.CREATED)
    public MediaTrackerEntry create(@PathVariable UUID playerId, @RequestBody MediaTrackerEntryRequest request) {
        return service.create(playerId, request);
    }

    @PutMapping("/entry/{entryId}")
    public MediaTrackerEntry update(@PathVariable UUID entryId, @RequestBody MediaTrackerEntryUpdateRequest request) {
        return service.update(entryId, request);
    }

    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<String> handleInvalidEntry(IllegalArgumentException error) {
        return ResponseEntity.badRequest().body(error.getMessage());
    }
}
