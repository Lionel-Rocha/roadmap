package roadmap.src.controllers;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import roadmap.src.dto.GoalCreationRequest;
import roadmap.src.repositories.GoalRepository;
import roadmap.src.repositories.LifeAreaRepository;
import roadmap.src.services.LifeAreaService;

@RestController
@RequestMapping("/goals")
public class GoalController {

    private final LifeAreaService lifeAreaService;

    public GoalController(LifeAreaService lifeAreaService){
        this.lifeAreaService = lifeAreaService;
    }

    @PostMapping("/create")
    public ResponseEntity<String> create(@RequestBody GoalCreationRequest request){
        try{
            lifeAreaService.createGoal(request.lifeAreaId(), request.description(), request.metricValue(), request.metricUnit(), request.currentValue());
            return new ResponseEntity<>("Objetivo criado com sucesso.", HttpStatus.OK);
        } catch (Exception e) {
            String msg = """
                    Houve um erro na criação do objetivo.
                    Detalhes: %s
                    """.formatted(e.getMessage());
            return new ResponseEntity<>(msg, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}
