package roadmap.src.controllers;

import org.springframework.boot.web.server.Http2;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import roadmap.src.dto.GoalCreationRequest;
import roadmap.src.dto.GoalInformationUpdateRequest;
import roadmap.src.dto.GoalUpdateRequest;
import roadmap.src.exceptions.GoalException;
import roadmap.src.models.LifeArea;
import roadmap.src.repositories.GoalRepository;
import roadmap.src.repositories.LifeAreaRepository;
import roadmap.src.services.LifeAreaService;
import tools.jackson.databind.ObjectMapper;

import java.util.List;
import java.util.UUID;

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

    //read específico

    @GetMapping("/{goalId}")
    public ResponseEntity<String> read(@PathVariable String goalId){
        try{
            UUID id = UUID.fromString(goalId);
            LifeArea.Goal goal = lifeAreaService.readGoal(id);
            String json = new ObjectMapper().writeValueAsString(goal);
            return new ResponseEntity<>(json, HttpStatus.OK);
        }catch (Exception e) {
            String msg = """
            Houve um erro na leitura do objetivo.
            Detalhes: %s
            """.formatted(e.getMessage());
            return new ResponseEntity<>(msg, HttpStatus.INTERNAL_SERVER_ERROR);
        }

    }

    //update current value
    @PostMapping("/update")
    public ResponseEntity<String> update(@RequestBody GoalUpdateRequest request){
        try{
            lifeAreaService.updateGoal(request.goalId(), request.currentValue());
            return new ResponseEntity<>("Atualização feita no objetivo " + request.goalId(), HttpStatus.OK);
        } catch (GoalException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        } catch (Exception e){
            String msg = """
            Houve um erro na leitura do objetivo.
            Detalhes: %s
            """.formatted(e.getMessage());
            return new ResponseEntity<>(msg, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @PutMapping("/update-information")
    public ResponseEntity<String> updateInformation(@RequestBody GoalInformationUpdateRequest request){
        try{
            lifeAreaService.updateGoalInformation(UUID.fromString(request.goalId()), request.description());
            return new ResponseEntity<>("Objetivo atualizado", HttpStatus.OK);
        } catch (Exception e){
            String msg = """
            Houve um erro na atualização do objetivo.
            Detalhes: %s
            """.formatted(e.getMessage());
            return new ResponseEntity<>(msg, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @DeleteMapping("/{goalId}")
    public ResponseEntity<String> delete(@PathVariable String goalId){
        try{
            lifeAreaService.deleteGoal(UUID.fromString(goalId));
            return new ResponseEntity<>("Objetivo removido com sucesso", HttpStatus.OK);
        } catch (Exception e){
            String msg = """
            Houve um erro na remoção do objetivo.
            Detalhes: %s
            """.formatted(e.getMessage());
            return new ResponseEntity<>(msg, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @GetMapping("/area/{areaId}")
    public ResponseEntity<String> listAllFromArea(@PathVariable String areaId){
        List<LifeArea.Goal> goalList = lifeAreaService.listAllFromLifeArea(UUID.fromString(areaId));
        String json = new ObjectMapper().writeValueAsString(goalList);
        return new ResponseEntity<>(json, HttpStatus.OK);
    }

    @GetMapping("/player/{playerId}")
    public ResponseEntity<String> listAllFromPlayer(@PathVariable String playerId){
        List<LifeArea.Goal> goalList = lifeAreaService.listAllFromPlayer(UUID.fromString(playerId));
        String json = new ObjectMapper().writeValueAsString(goalList);
        return new ResponseEntity<>(json, HttpStatus.OK);
    }
}
