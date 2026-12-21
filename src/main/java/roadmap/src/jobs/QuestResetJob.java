package roadmap.src.jobs;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import roadmap.src.services.QuestService;

import java.util.logging.Logger;

@Component
public class QuestResetJob {

    //meia noite todos os dias

    public void resetDaily() {
        System.out.println("Rodando reset diário...");
    }


}
