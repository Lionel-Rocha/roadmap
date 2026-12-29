export interface Goal {
  id: string;
  lifeAreaId: string;
  completed: boolean;
  description: string;
  metricValue: number;
  metricUnit: string;
  initialValue?: number;
  currentValue: number;
}

export interface GoalCreationRequest{
  lifeAreaId: string;
  description: string;
  metricValue: number;
  metricUnit: string;
  currentValue: number;
}
