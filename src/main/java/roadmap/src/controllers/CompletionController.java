package roadmap.src.controllers;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import roadmap.src.services.CompletionService;

import java.util.UUID;

@RestController
public class CompletionController {
    private final CompletionService completionService;


    public CompletionController(CompletionService completionService){
        this.completionService = completionService;
    }

    @PatchMapping("/quest/{questId}/complete")
    public ResponseEntity<String> completeQuest(@PathVariable String questId){
        completionService.completeQuest(UUID.fromString(questId));
        return new ResponseEntity<>("Quest completada!", HttpStatus.OK);
    }

    @PatchMapping("/goals/{goalId}/complete")
    public ResponseEntity<String> completeGoal(@PathVariable String goalId){
        completionService.completeGoal(UUID.fromString(goalId));
        return new ResponseEntity<>("Objetivo completado!", HttpStatus.OK);
    }

    @PatchMapping("/boss/{bossId}/complete")
    public ResponseEntity<String> completeBoss(@PathVariable String bossId){
        completionService.completeBoss(UUID.fromString(bossId));
        return new ResponseEntity<>("Boss derrotado!", HttpStatus.OK);
    }
}
