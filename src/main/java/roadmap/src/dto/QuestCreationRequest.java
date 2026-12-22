package roadmap.src.dto;

import java.time.LocalDate;
import java.util.Date;

public record QuestCreationRequest(String lifeAreaId, String name, String type, String description, String date) {
}
