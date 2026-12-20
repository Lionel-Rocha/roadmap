package roadmap.src.services;

import roadmap.src.models.LifeArea;
import roadmap.src.repositories.QuestRepository;

import java.util.UUID;

public class QuestService {

    private final QuestRepository questRepository;

    public QuestService(QuestRepository questRepository){
        this.questRepository = questRepository;
    }

    //criar quest

    public void createQuest(UUID lifeAreaId, String name, String type, String description){

    }

    //atualizar quest

    // resetar quest diária

    //resetar quest semanal

    //resetar quest mensal



    //ler todas as quests de uma life area


}
