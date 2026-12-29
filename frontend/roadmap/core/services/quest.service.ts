import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import {Quest, QuestByDateRequest, QuestCreationRequest} from '../../src/app/models/quest';

@Injectable({ providedIn: 'root' })
export class QuestService {
  constructor(private api: ApiService) {}

  create(request: QuestCreationRequest): Observable<string> {
    return this.api.postText('/quest/create', request);
  }
  readByDate(request: QuestByDateRequest): Observable<Quest[]>{
    return this.api.post<Quest[]>('/quest/date', request)
  }

  readAllQuests(area: string): Observable<Quest[]> {
    return this.api.get<Quest[]>(`/quest/lifearea/${area}`);
  }

  markAsCompleted(questId: string): Observable<string> {
    return this.api.patchText(`/quest/${questId}/complete`, {});
  }

}
