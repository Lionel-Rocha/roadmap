package roadmap.src.services;

import org.springframework.stereotype.Service;
import roadmap.src.exceptions.BossException;
import roadmap.src.exceptions.GoalException;
import roadmap.src.exceptions.LifeAreaException;
import roadmap.src.exceptions.PlayerException;
import roadmap.src.models.*;
import roadmap.src.repositories.*;

import java.util.Date;
import java.util.UUID;

@Service
public class CompletionService {

    private final LifeAreaRepository lifeAreaRepository;
    private final GoalRepository goalRepository;
    private final PlayerRepository playerRepository;
    private final QuestRepository questRepository;
    private final BossRepository bossRepository;

    public CompletionService(LifeAreaRepository lifeAreaRepository, GoalRepository goalRepository,
                             PlayerRepository playerRepository, QuestRepository questRepository, BossRepository bossRepository){
        this.lifeAreaRepository = lifeAreaRepository;
        this.goalRepository = goalRepository;
        this.playerRepository = playerRepository;
        this.questRepository = questRepository;
        this.bossRepository = bossRepository;
    }

    public void completeGoal(UUID goalId){
        LifeArea.Goal goal = goalRepository.findById(goalId).orElseThrow(() -> new GoalException("Objetivo não encontrado."));
        LifeArea lifeArea = goal.getLifeArea();
        UUID playerId = lifeArea.getPlayerId();
        Player player = playerRepository.findById(playerId).orElseThrow();

        //goal é 600 xp
        lifeArea.rewardXp(600);
        player.rewardXp(600);
        goal.completeGoal();

        lifeAreaRepository.save(lifeArea);
        playerRepository.save(player);
        goalRepository.save(goal);

    }

    public void completeQuest(UUID questId){
        Quest quest = questRepository.findById(questId).orElseThrow(() -> new GoalException("Objetivo não encontrado."));
        LifeArea lifeArea = lifeAreaRepository.findById(quest.getLifeAreaId()).orElseThrow(() -> new LifeAreaException("Área não encontrada."));
        UUID playerId = lifeArea.getPlayerId();
        Player player = playerRepository.findById(playerId).orElseThrow();

        int amount = 0;

        //espero que essa forma seja tão elegante quanto eu esperava que ela fosse.
        switch(quest.getType()){
            case ONCE, DAILY -> amount = 10;
            case WEEKLY -> amount = 50;
            case MONTHLY -> amount = 100;
        }

        lifeArea.rewardXp(amount);
        player.rewardXp(amount);
        quest.setCompleted(true);

        questRepository.save(quest);
        playerRepository.save(player);
        lifeAreaRepository.save(lifeArea);
    }

    //completar boss
    public void completeBoss(UUID bossId){
        Boss boss = bossRepository.findById(bossId).orElseThrow(() -> new BossException.BossNotFoundException("Boss não encontrado."));
        LifeArea lifeArea = lifeAreaRepository.findById(boss.getLifeAreaId()).orElseThrow();
        Player player = playerRepository.findById(lifeArea.getPlayerId()).orElseThrow();
        int amount  = 1000;
        lifeArea.rewardXp(amount);
        player.rewardXp(amount);
        boss.setStatus(Status.COMPLETED);
        boss.setCompletedAt(new Date());

        playerRepository.save(player);
        lifeAreaRepository.save(lifeArea);
        bossRepository.save(boss);
    }
}
