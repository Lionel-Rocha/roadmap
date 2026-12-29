import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {CommonModule, NgOptimizedImage} from '@angular/common';
import {RouterModule} from '@angular/router';
import { PlayerService } from '../../../../core/services/player.service';
import {LifeAreaService} from '../../../../core/services/lifearea.service';
import {Player} from '../../models/player';
import {LifeArea} from '../../models/lifearea';
import {LifeareasAll} from '../lifeareas-all/lifeareas-all';
import {MatIcon} from '@angular/material/icon';
import {MatIconButton} from '@angular/material/button';
import {RouterLink} from '@angular/router';
import {Tasks} from '../../layout/tasks/tasks';
@Component({
  imports: [CommonModule, RouterModule, LifeareasAll, MatIcon, MatIconButton, Tasks],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home implements OnInit {
  player: Player | undefined;
  lifeAreas: LifeArea[] = [];
  loading = false;
  error: string | null = null;

  constructor(
    private playerService: PlayerService,
    private lifeAreaService: LifeAreaService,
    private changeDetector: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadPlayer();
  }

  loadPlayer(): void {
    this.loading = true;
    this.error = null;

    this.playerService.list('46f90037-0ccb-4d47-b968-bc31d67f4b83').subscribe({
      next: (player) => {
        this.player = player;
        this.loadLifeAreas(player.id);
        this.loading = false;
        this.changeDetector.markForCheck();
      },
      error: (error) => {
        this.error = `Erro ao carregar jogador: ${error.message}`;
        this.loading = false;
        this.changeDetector.markForCheck();
      }
    });
  }

  loadLifeAreas(playerId: string): void {
    this.lifeAreaService.list(playerId).subscribe({
      next: (lifeAreas) => {
        this.lifeAreas = lifeAreas;
        this.changeDetector.markForCheck();
      },
      error: (error) => {
        console.error('Erro ao carregar life areas:', error);
        this.changeDetector.markForCheck();
      }
    });
  }
}
