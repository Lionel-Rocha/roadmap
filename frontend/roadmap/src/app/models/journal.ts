export interface JournalSaveRequest {
  bestPart: string;
  learned: string;
  gratefulFor: string;
}

export interface QuestCompletionSummary {
  questId: string;
  questName: string;
  experiencePoints: number;
}

export interface JournalDay extends JournalSaveRequest {
  date: string;
  completedQuests: QuestCompletionSummary[];
  totalXp: number;
}
