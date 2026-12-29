import {Injectable} from '@angular/core';
import {ApiService} from './api.service';
import {LifeArea} from '../../src/app/models/lifearea';
import {Observable} from 'rxjs';

@Injectable({providedIn: 'root'})
export class LifeAreaService {
  constructor(private api: ApiService) { }

  list(id: string):Observable<LifeArea[]>{
    return this.api.get<LifeArea[]>(`/lifearea/list/${id}`)
  }

  get(id: string): Observable<LifeArea> {
    return this.api.get<LifeArea>(`/lifearea/${id}`);
  }
}
