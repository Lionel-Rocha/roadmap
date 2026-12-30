package roadmap.src.controllers;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import roadmap.src.dto.JournalDayResponse;
import roadmap.src.dto.JournalSaveRequest;
import roadmap.src.services.JournalService;

import java.time.LocalDate;
import java.util.UUID;

@RestController
@RequestMapping("/journal")
public class JournalController {
    private final JournalService journalService;

    public JournalController(JournalService journalService) {
        this.journalService = journalService;
    }

    @GetMapping("/{playerId}/{date}")
    public JournalDayResponse readDay(@PathVariable UUID playerId, @PathVariable LocalDate date) {
        return journalService.readDay(playerId, date);
    }

    @PutMapping("/{playerId}/{date}")
    @ResponseStatus(HttpStatus.OK)
    public JournalDayResponse saveDay(@PathVariable UUID playerId, @PathVariable LocalDate date,
                                      @RequestBody JournalSaveRequest request) {
        return journalService.saveDay(playerId, date, request);
    }
}
