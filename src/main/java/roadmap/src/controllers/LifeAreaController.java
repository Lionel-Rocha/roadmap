package roadmap.src.controllers;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import roadmap.src.dto.LifeAreaCreationRequest;
import roadmap.src.services.LifeAreaService;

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

    //pegar as lifeAreas de um jogador

    //
}
