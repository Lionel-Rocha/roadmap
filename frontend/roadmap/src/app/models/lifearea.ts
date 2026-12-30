export type LifeArea = {
  id: string,
  playerId: string,
  name: string,
  icon: string,
  xp: number,
  level: number,
  difficulty: Difficulty,
  lastActivityAt?: string | null,
}

export type Difficulty = 'EASY' | 'MEDIUM' | 'HARD';

export interface CreateLifeAreaRequest {
  name: string;
  icon?: string;
  color?: string;
  difficulty: Difficulty;
  goalDescription?: string;
  goalMetricValue?: number;
  goalMetricUnit?: string;
}
