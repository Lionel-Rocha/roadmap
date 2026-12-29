import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { BossCreationRequest } from '../../src/app/models/boss';

@Injectable({ providedIn: 'root' })
export class BossService {
    constructor(private api: ApiService) {}

    create(request: BossCreationRequest): Observable<string> {
        return this.api.post<string>('/boss/create', request);
    }
}