import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Player, PlayerResponse, CreatePlayerRequest } from "../../src/app/models/player";

@Injectable({providedIn: 'root'})
export class PlayerService {
  constructor(private api: ApiService) {
  }

  list(id: string): Observable<Player> {
    return this.api.read<Player>(`/player/read/${id}`)
  }
}
