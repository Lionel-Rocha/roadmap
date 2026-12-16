package roadmap.src.controllers;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import roadmap.src.dto.PlayerCreationRequest;
import roadmap.src.dto.PlayerUpdateRequest;
import roadmap.src.models.Player;
import roadmap.src.services.PlayerService;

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

    @GetMapping("/read/{id}")
    public ResponseEntity<String> read(@PathVariable UUID userId){
        try{
            Player player = playerService.read(userId);
            return new ResponseEntity<>(player.toString(), HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>("Houve um erro interno lendo os dados do player.", HttpStatus.INTERNAL_SERVER_ERROR);

        }
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<String> update(@PathVariable UUID playerId, @RequestBody PlayerUpdateRequest request){
        try{
            playerService.update(playerId, request.name(), request.avatar_url());
            return new ResponseEntity<>("Usuário atualizado com sucesso!", HttpStatus.OK);
        } catch(Exception e){
            return new ResponseEntity<>("Houve um erro interno lendo os dados do player.", HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> delete(@PathVariable UUID playerId){
        try{
            playerService.delete(playerId);
            return new ResponseEntity<>("Usuário apagado com sucesso.", HttpStatus.OK);
        } catch (Exception e){
            return new ResponseEntity<>("Houve um erro interno apagando os dados.", HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}
