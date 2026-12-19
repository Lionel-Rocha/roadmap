package roadmap.src.services;

import org.springframework.stereotype.Service;
import roadmap.src.exceptions.PlayerException;
import roadmap.src.models.Player;
import roadmap.src.repositories.PlayerRepository;

import java.util.Optional;
import java.util.UUID;

@Service
public class PlayerService {

    private final PlayerRepository playerRepository;

    public PlayerService(PlayerRepository playerRepository){
        this.playerRepository = playerRepository;
    }

    public void create(String name, String avatar_url){
        Player player = new Player(name, avatar_url);
        playerRepository.save(player);
    }

    public Player read(UUID playerId){
        Player player = playerRepository.findById(playerId).orElseThrow();
        return player;
    }

    public void update(UUID playerId, String name, String avatar_url){
        Player player = playerRepository.findById(playerId).orElseThrow();
        if (name != null){
         player.setName(name);
        }
        if (avatar_url != null){
            player.setAvatar(avatar_url);
        }
        playerRepository.save(player);
    }

    public void delete(UUID playerId){
        Player player = playerRepository.findById(playerId).orElseThrow();
        playerRepository.delete(player);
    }

}
