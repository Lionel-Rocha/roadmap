package roadmap.src.controllers;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import roadmap.src.dto.LifeAreaCreationRequest;
import roadmap.src.dto.LifeAreaUpdateRequest;
import roadmap.src.models.LifeArea;
import roadmap.src.services.LifeAreaService;
import tools.jackson.databind.ObjectMapper;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/lifearea")
public class LifeAreaController {

    private final LifeAreaService lifeAreaService;

    public LifeAreaController(LifeAreaService lifeAreaService){
        this.lifeAreaService = lifeAreaService;
    }

    @PostMapping("/create")
    public ResponseEntity<String> createLifeArea(@RequestBody LifeAreaCreationRequest request){
        try{
            lifeAreaService.create(request.name(),request.playerId(), request.icon(),request.difficulty());
            return new ResponseEntity<>("Área criada.", HttpStatus.CREATED);
        } catch (Exception e) {
            String msg = """
            Houve um erro interno na criação da área.
            Detalhes: %s
            """.formatted(e.getMessage());
            return new ResponseEntity<>(msg , HttpStatus.INTERNAL_SERVER_ERROR);
        }

    }

    @GetMapping("/list/{playerId}")
    public ResponseEntity<String> listLifeAreas(@PathVariable String playerId){
        try{
            List<LifeArea> lifeAreaList = lifeAreaService.listLifeAreas(UUID.fromString(playerId));
            String json = new ObjectMapper().writeValueAsString(lifeAreaList);
            return new ResponseEntity<>(json, HttpStatus.OK);
        } catch (Exception e) {
            String msg = """
            Houve um erro interno na listagem das áreas.
            Detalhes: %s
            """.formatted(e.getMessage());
            return new ResponseEntity<>(msg, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @GetMapping("/{lifeAreaId}")
    public ResponseEntity<String> lifeArea(@PathVariable String lifeAreaId){
        try{
            LifeArea lifeArea = lifeAreaService.read(UUID.fromString(lifeAreaId));
            String json = new ObjectMapper().writeValueAsString(lifeArea);
            return new ResponseEntity<>(json, HttpStatus.OK);
        } catch (Exception e) {
            String msg = """
            Houve um erro interno na listagem das áreas.
            Detalhes: %s
            """.formatted(e.getMessage());
            return new ResponseEntity<>(msg, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    //update

    @PutMapping
    public ResponseEntity<String> updateLifeArea(@RequestBody LifeAreaUpdateRequest request){
        try{
            lifeAreaService.update(UUID.fromString(request.lifeareaId()), request.name(), request.icon());
            return new ResponseEntity<>("Área atualizada com sucesso!", HttpStatus.OK);
        } catch (Exception e) {
            String msg = """
            Houve um erro interno na atualização da área.
            Detalhes: %s
            """.formatted(e.getMessage());
            return new ResponseEntity<>(msg, HttpStatus.INTERNAL_SERVER_ERROR);
        }

    }

    @DeleteMapping
    public ResponseEntity<String> deleteLifeArea(@PathVariable String lifeAreaId){
        try{
            lifeAreaService.delete(UUID.fromString(lifeAreaId));
            return new ResponseEntity<>("Área removida com sucesso!", HttpStatus.OK);
        } catch (Exception e) {
            String msg = """
            Houve um erro interno na remoção da área.
            Detalhes: %s
            """.formatted(e.getMessage());
            return new ResponseEntity<>(msg, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }


}
