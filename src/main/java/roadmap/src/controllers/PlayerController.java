package roadmap.src.controllers;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import roadmap.src.dto.PlayerCreationRequest;
import roadmap.src.dto.PlayerUpdateRequest;
import roadmap.src.models.Player;
import roadmap.src.services.PlayerService;
import tools.jackson.databind.ObjectMapper;

import java.util.UUID;

@RestController
@RequestMapping("/player")
public class PlayerController {
    //create
    //read
    //update
    //delete

    private final PlayerService playerService;

    public PlayerController(PlayerService playerService){
        this.playerService = playerService;
    }

    @PostMapping("/create")
    public ResponseEntity<String> create(@RequestBody PlayerCreationRequest request){
        //Request já vai fazer a validação toda.
        //tudo dando certo, retorna ok
        try{
            playerService.create(request.name(), request.avatar());
            return new ResponseEntity<>("Player criado.", HttpStatus.CREATED);
        } catch (Exception e) {
            String msg = """
            Houve um erro interno na criação do player.
            Detalhes: %s
            """.formatted(e.getMessage());
            return new ResponseEntity<>(msg , HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @GetMapping("/read/{userId}")
    public ResponseEntity<String> read(@PathVariable String userId){
        try{
            Player player = playerService.read(UUID.fromString(userId));
            String json = new ObjectMapper().writeValueAsString(player);
            return new ResponseEntity<>(json, HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>("Houve um erro interno lendo os dados do player.", HttpStatus.INTERNAL_SERVER_ERROR);

        }
    }

    @PutMapping("/update/{playerId}")
    public ResponseEntity<String> update(@PathVariable String playerId, @RequestBody PlayerUpdateRequest request){
        try{
            playerService.update(UUID.fromString(playerId), request.name(), request.avatar_url());
            return new ResponseEntity<>("Usuário atualizado com sucesso!", HttpStatus.OK);
        } catch(Exception e){
            return new ResponseEntity<>("Houve um erro interno lendo os dados do player.", HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @DeleteMapping("/delete/{playerId}")
    public ResponseEntity<String> delete(@PathVariable String playerId){
        try{
            playerService.delete(UUID.fromString(playerId));
            return new ResponseEntity<>("Usuário apagado com sucesso.", HttpStatus.OK);
        } catch (Exception e){
            return new ResponseEntity<>("Houve um erro interno apagando os dados.", HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}
