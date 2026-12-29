import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Boss, BossCreationRequest } from '../../src/app/models/boss';

@Injectable({ providedIn: 'root' })
export class BossService {
    constructor(private api: ApiService) {}

    create(request: BossCreationRequest): Observable<string> {
        return this.api.post<string>('/boss/create', request);
    }

    readFromLifeArea(lifeAreaId: string): Observable<Boss[]> {
        return this.api.get<Boss[]>(`/boss/lifearea/${lifeAreaId}`);
    }

    markAsCompleted(bossId: string): Observable<string> {
        return this.api.patchText(`/boss/${bossId}/complete`, {});
    }
}