export interface Player{
  id: string;
  name: string;
  avatar: string;
  coins: number;
  globalXp: number;
  globalLvl: number;
  creationDate: string;
}

export interface CreatePlayerRequest {
  name: string;
  avatar?: string;
}

export interface PlayerResponse extends Player {
  lifeAreas: LifeAreaSummary[];
}

export interface LifeAreaSummary {
  id: string;
  name: string;
  icon: string;
  level: number;
  xp: number;
  annualTargetLevel: number;
}
