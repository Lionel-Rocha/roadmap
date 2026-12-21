package roadmap.src.services;

import roadmap.src.exceptions.GoalException;
import roadmap.src.exceptions.LifeAreaException;
import roadmap.src.exceptions.PlayerException;
import roadmap.src.models.LifeArea;
import roadmap.src.models.Player;
import roadmap.src.models.Quest;
import roadmap.src.repositories.GoalRepository;
import roadmap.src.repositories.LifeAreaRepository;
import roadmap.src.repositories.PlayerRepository;
import roadmap.src.repositories.QuestRepository;

import java.util.UUID;

public class CompletionService {

    private final LifeAreaRepository lifeAreaRepository;
    private final GoalRepository goalRepository;
    private final PlayerRepository playerRepository;
    private final QuestRepository questRepository;

    public CompletionService(LifeAreaRepository lifeAreaRepository, GoalRepository goalRepository,
                             PlayerRepository playerRepository, QuestRepository questRepository){
        this.lifeAreaRepository = lifeAreaRepository;
        this.goalRepository = goalRepository;
        this.playerRepository = playerRepository;
        this.questRepository = questRepository;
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
    }

    //completar boss
}
