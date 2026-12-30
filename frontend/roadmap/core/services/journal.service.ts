import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { JournalDay, JournalSaveRequest } from '../../src/app/models/journal';

@Injectable({ providedIn: 'root' })
export class JournalService {
  constructor(private api: ApiService) {}

  readDay(playerId: string, date: string): Observable<JournalDay> {
    return this.api.get<JournalDay>(`/journal/${playerId}/${date}`);
  }

  saveDay(playerId: string, date: string, request: JournalSaveRequest): Observable<JournalDay> {
    return this.api.put<JournalDay>(`/journal/${playerId}/${date}`, request);
  }
}
