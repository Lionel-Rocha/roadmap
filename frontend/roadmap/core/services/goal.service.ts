import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Goal, GoalCreationRequest } from '../../src/app/models/goal';

@Injectable({ providedIn: 'root' })
export class GoalService {
  constructor(private api: ApiService) {}

  create(request: GoalCreationRequest): Observable<string> {
    return this.api.postText('/goals/create', request);
  }

  readFromArea(area: string): Observable<Goal[]> {
    return this.api.get<Goal[]>(`/goals/area/${area}`);
  }

  updateCurrentValue(goalId: string, currentValue: number): Observable<string> {
    return this.api.postText('/goals/update', { goalId, currentValue });
  }
}
