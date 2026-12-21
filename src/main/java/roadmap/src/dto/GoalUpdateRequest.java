package roadmap.src.dto;

import java.util.UUID;

public record GoalUpdateRequest (UUID goalId, int currentValue){


}
