package roadmap.src.services;

import org.springframework.scheduling.annotation.Scheduled;
import roadmap.src.exceptions.QuestException;
import roadmap.src.models.Quest;
import roadmap.src.models.QuestType;
import roadmap.src.repositories.QuestRepository;

import java.util.List;
import java.util.UUID;

public class QuestService {

    private final QuestRepository questRepository;

    public QuestService(QuestRepository questRepository){
        this.questRepository = questRepository;
    }

    public void createQuest(UUID lifeAreaId, String name, String type, String description){
        QuestType typeEnum = QuestType.valueOf(type);
        Quest newquest = new Quest(lifeAreaId, typeEnum, name, description, false);
        questRepository.save(newquest);
    }

    public void markAsCompleted(UUID questId){
        Quest quest = questRepository.findById(questId).orElseThrow(() -> new QuestException("Quest não encontrada."));
        quest.setCompleted(true);
        questRepository.save(quest);
    }

    public List<Quest> allQuests(UUID lifeAreaId){
        return questRepository.findByLifeAreaId(lifeAreaId);
    }

    public Quest readQuest(UUID questId){
        return questRepository.findById(questId).orElseThrow(() -> new QuestException("Quest não encontrada"));
    }

    @Scheduled(cron = "0 0 0 * * *", zone = "America/Sao_Paulo")
    public void resetDailyQuests(){
        //com certeza há uma forma mais elegante de escrever isso.
        List<Quest> questList = questRepository.findAll();
        for (Quest quest : questList) {
            if (quest.getType() == QuestType.DAILY && quest.isCompleted()) {
                quest.setCompleted(false);
            }
        }
    }

    //domingo 23:59
    @Scheduled(cron = "0 59 23 * * SUN", zone = "America/Sao_Paulo")
    public void resetWeeklyQuests(){
        List<Quest> questList = questRepository.findAll();
        for (Quest quest : questList) {
            if (quest.getType() == QuestType.WEEKLY && quest.isCompleted()) {
                quest.setCompleted(false);
            }
        }
    }

    //Todos os dias 1 do mês à meia-noite
    @Scheduled(cron = "0 0 0 1 * *", zone = "America/Sao_Paulo")
    public void resetMonthlyQuests(){
        List<Quest> questList = questRepository.findAll();
        for (Quest quest : questList) {
            if (quest.getType() == QuestType.MONTHLY && quest.isCompleted()) {
                quest.setCompleted(false);
            }
        }
    }


}
