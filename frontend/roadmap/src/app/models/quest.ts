export interface Quest {
  id: string;
  lifeAreaId: string;
  type: string;
  name: string;
  completed: boolean;
  description: string;
  date: string;
}

export interface QuestByDateRequest{
  playerId: string;
  date: string;
}

export interface QuestCreationRequest{
  lifeAreaId: string;
  type: string;
  name: string;
  completed: boolean;
  description: string;
  date: string;
}

export interface QuestByDateRequest{
  playerId: string,
  date: string
}