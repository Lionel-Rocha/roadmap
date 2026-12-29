package roadmap.src.controllers;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import roadmap.src.dto.BossCreationRequest;
import roadmap.src.dto.BossUpdateRequest;
import roadmap.src.models.Boss;
import roadmap.src.services.BossService;
import tools.jackson.databind.ObjectMapper;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/boss")
public class BossController {

    private final BossService bossService;

    public BossController(BossService bossService) {
        this.bossService = bossService;
    }

    @PostMapping("/create")
    public ResponseEntity<String> create(@RequestBody BossCreationRequest request) {
        try {
            Boss boss = bossService.create(request.lifeAreaId(), request.name(), request.description());
            String json = new ObjectMapper().writeValueAsString(boss);
            return new ResponseEntity<>(json, HttpStatus.CREATED);
        } catch (Exception e) {
            return new ResponseEntity<>("Houve um erro na criação do boss: " + e.getMessage(),
                    HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @GetMapping("/{bossId}")
    public ResponseEntity<String> read(@PathVariable UUID bossId) {
        try {
            Boss boss = bossService.read(bossId);
            String json = new ObjectMapper().writeValueAsString(boss);
            return new ResponseEntity<>(json, HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>("Houve um erro na leitura do boss: " + e.getMessage(),
                    HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @GetMapping("/lifearea/{lifeAreaId}")
    public ResponseEntity<String> listFromLifeArea(@PathVariable UUID lifeAreaId) {
        try {
            List<Boss> bosses = bossService.listAllFromLifeArea(lifeAreaId);
            String json = new ObjectMapper().writeValueAsString(bosses);
            return new ResponseEntity<>(json, HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>("Houve um erro na listagem dos bosses: " + e.getMessage(),
                    HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @PutMapping("/update")
    public ResponseEntity<String> updateInformation(@RequestBody BossUpdateRequest request) {
        try {
            Boss boss = bossService.updateInformation(request.bossId(), request.name(), request.description());
            String json = new ObjectMapper().writeValueAsString(boss);
            return new ResponseEntity<>(json, HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>("Houve um erro na atualização do boss: " + e.getMessage(),
                    HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @DeleteMapping("/{bossId}")
    public ResponseEntity<String> delete(@PathVariable UUID bossId) {
        try {
            bossService.delete(bossId);
            return new ResponseEntity<>("Boss removido com sucesso.", HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>("Houve um erro na remoção do boss: " + e.getMessage(),
                    HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}
