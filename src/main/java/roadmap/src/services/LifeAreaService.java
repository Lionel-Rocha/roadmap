package roadmap.src.services;

import org.springframework.stereotype.Service;
import roadmap.src.exceptions.GoalException;
import roadmap.src.exceptions.LifeAreaException;
import roadmap.src.models.Difficulty;
import roadmap.src.models.LifeArea;
import roadmap.src.repositories.GoalRepository;
import roadmap.src.repositories.LifeAreaRepository;

import java.time.LocalTime;
import java.time.ZoneId;
import java.util.List;
import java.util.UUID;

@Service
public class LifeAreaService {
    private final LifeAreaRepository lifeAreaRepository;
    private final GoalRepository goalRepository;

    public LifeAreaService(LifeAreaRepository lifeAreaRepository, GoalRepository goalRepository){
        this.lifeAreaRepository = lifeAreaRepository;
        this.goalRepository = goalRepository;
    }

    public void create(String name, UUID playerId, String icon, String difficulty){
        try{
            Difficulty dif = Difficulty.valueOf(difficulty);
            LifeArea lifeArea = new LifeArea(playerId, name, icon, dif);
            lifeAreaRepository.save(lifeArea);
        } catch(Exception e){
            throw new LifeAreaException(e.toString());
        }
    }

    public LifeArea read(UUID lifeAreaId){
        LifeArea lifeArea = lifeAreaRepository.findById(lifeAreaId).orElseThrow(() -> new LifeAreaException("Essa Life Area não existe."));
        return lifeArea;
    }

    public void update(UUID lifeAreaId, String name, String icon){
           LifeArea lifeArea = lifeAreaRepository.findById(lifeAreaId).orElseThrow(() -> new LifeAreaException("Essa Life Area não existe."));
           if (!name.isBlank()){
               lifeArea.setName(name);
           }
           if (!icon.isBlank()){
               lifeArea.setIcon(icon);
           }
           lifeAreaRepository.save(lifeArea);
    }

    public void delete(UUID lifeAreaId){
        LifeArea lifeArea = lifeAreaRepository.findById(lifeAreaId).orElseThrow(() -> new LifeAreaException("Essa Life Area não existe."));
        lifeAreaRepository.delete(lifeArea);
    }

    public void createGoal(UUID lifeAreaId, String description, int metricValue, String metricUnit, int currentValue ){
        LifeArea lifeArea = lifeAreaRepository.findById(lifeAreaId).orElseThrow(() -> new LifeAreaException("Área não encontrada."));
        LifeArea.Goal goal = new LifeArea.Goal(description,lifeArea, metricValue, metricUnit, currentValue);
        goalRepository.save(goal);
        lifeArea.markActivity();
        lifeAreaRepository.save(lifeArea);
    }

    public LifeArea.Goal readGoal(UUID goalId){
        LifeArea.Goal goal = goalRepository.findById(goalId).orElseThrow(() -> new GoalException("Objetivo não encontrado"));
        return goal;
    }

    public void removeGoal(UUID goalId){
        LifeArea.Goal goal = goalRepository.findById(goalId).orElseThrow(() -> new GoalException("Objetivo não encontrado."));
        goalRepository.delete(goal);
    }

    public void updateGoal(UUID goalId, int currentValue){
        LocalTime now = LocalTime.now(ZoneId.of("America/Sao_Paulo"));
        if (now.isBefore(LocalTime.of(20, 0)) || !now.isBefore(LocalTime.of(21, 0))) {
            throw new GoalException("Os valores das metas só podem ser atualizados entre 20h e 21h (horário de São Paulo).");
        }
        LifeArea.Goal goal = goalRepository.findById(goalId).orElseThrow(() -> new GoalException("Objetivo não encontrado."));
        goal.updateGoal(currentValue);
        goalRepository.save(goal);
        LifeArea lifeArea = goal.getLifeArea();
        lifeArea.markActivity();
        lifeAreaRepository.save(lifeArea);
    }

    public void updateGoalInformation(UUID goalId, String description){
        LifeArea.Goal goal = goalRepository.findById(goalId).orElseThrow(() -> new GoalException(("Objetivo não encontrado.")));
        if (!description.isEmpty()){
            goal.setDescription(description);
        }
        goalRepository.save(goal);
    }

    public List<LifeArea> listLifeAreas(UUID playerId){
        List<LifeArea> playerLifeAreas = lifeAreaRepository.findAllAreasByPlayerId(playerId);
        return playerLifeAreas;
    }

    public void deleteGoal(UUID goalId){
        LifeArea.Goal goal = goalRepository.findById(goalId).orElseThrow(() -> new GoalException("Objetivo não encontrado."));
        goalRepository.delete(goal);
    }

    public List<LifeArea.Goal> listAllFromLifeArea(UUID lifeAreaId){
        List<LifeArea.Goal> goalList = goalRepository.findAllByLifeAreaId(lifeAreaId);
        return goalList;
    }

    public List<LifeArea.Goal> listAllFromPlayer(UUID playerId){
        List<LifeArea.Goal> goalList = goalRepository.findAllByLifeAreaPlayerId(playerId);
        return goalList;
    }

    //listar detalhes da lifearea (atividades, quests, bosses)

    //listar progresso dos goals

    //listar histórico de xp da lifearea

    //listar "saúde" da área (negligenciada ha quantos dias/etc)
}
