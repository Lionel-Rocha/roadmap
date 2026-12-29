import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {Player} from '../../models/player';
import {LifeArea} from '../../models/lifearea';
import {PlayerService} from '../../../../core/services/player.service';
import {LifeAreaService} from '../../../../core/services/lifearea.service';
import {RouterLink} from '@angular/router';
import {ProgressBar} from '../../layout/progress-bar/progress-bar';

@Component({
  imports: [
    RouterLink,
    ProgressBar
  ],
  selector: 'app-lifeareas-all',
  styleUrl: './lifeareas-all.css',
  templateUrl: './lifeareas-all.html',
})
export class LifeareasAll implements OnInit {
  lifeAreas: LifeArea[] = [];
  loading = false;
  error: string | null = null;

  constructor(
    private lifeAreaService: LifeAreaService,
    private changeDetector: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadLifeAreas('46f90037-0ccb-4d47-b968-bc31d67f4b83');
  }

  loadLifeAreas(playerId: string): void {
    this.lifeAreaService.list(playerId).subscribe({
      next: (lifeAreas) => {
        this.lifeAreas = lifeAreas;
        this.changeDetector.markForCheck();
      },
      error: (error) => {
        console.error('Erro ao carregar life areas:', error);
        this.error = 'Não foi possível carregar as áreas da vida.';
        this.changeDetector.markForCheck();
      }
    });
  }

}
