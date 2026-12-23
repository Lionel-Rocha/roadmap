package roadmap.src.controllers;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import roadmap.src.dto.QuestByDateRequest;
import roadmap.src.dto.QuestCreationRequest;
import roadmap.src.models.Quest;
import roadmap.src.services.QuestService;
import tools.jackson.databind.ObjectMapper;

import java.time.LocalDate;
import java.time.ZoneId;
import java.time.temporal.TemporalAccessor;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/quest")
public class QuestController {
    private final QuestService questService;

    public QuestController(QuestService questService){
        this.questService = questService;
    }

    @PostMapping("/create")
    public ResponseEntity<String> create(@RequestBody QuestCreationRequest request){
        try{
            LocalDate localDate = LocalDate.parse(request.date());
            questService.createQuest(UUID.fromString(request.lifeAreaId()), request.name(),request.type(), request.description(), localDate);
            return new ResponseEntity<>("Quest criada com sucesso", HttpStatus.OK);
        } catch (Exception e) {
            String msg = """
            Houve um erro interno na criação da quest.
            Detalhes: %s
            """.formatted(e);
            return new ResponseEntity<>(msg , HttpStatus.INTERNAL_SERVER_ERROR);
        }

    }

    @GetMapping("/lifearea/{lifeAreaId}")
    public ResponseEntity<String> readAllFromLifeArea(@PathVariable String lifeAreaId){

    try{
        List<Quest> questList = questService.allQuests(UUID.fromString(lifeAreaId));
        String json = new ObjectMapper().writeValueAsString(questList);
        return new ResponseEntity<>(json, HttpStatus.OK);
    } catch (Exception e) {
        String msg = """
            Houve um erro interno.
            Detalhes: %s
            """.formatted(e.getMessage());
        return new ResponseEntity<>(msg, HttpStatus.INTERNAL_SERVER_ERROR);
    }

    }

    @PostMapping("/date")
    public ResponseEntity<String> allQuestsByDate(@RequestBody QuestByDateRequest request){
        try{
            List<Quest> questList = questService.getDateQuests(LocalDate.parse(request.date()), UUID.fromString(request.playerId()));
            String json = new ObjectMapper().writeValueAsString(questList);
            return new ResponseEntity<>(json, HttpStatus.OK);
        } catch (Exception e) {
            String msg = """
            Houve um erro interno.
            Detalhes: %s
            """.formatted(e.getMessage());
            return new ResponseEntity<>(msg, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

}
