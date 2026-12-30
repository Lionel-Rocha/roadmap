import {ChangeDetectorRef, Component, OnDestroy, OnInit} from '@angular/core';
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
export class LifeareasAll implements OnInit, OnDestroy {
  private readonly neglectedAfterMs = 3 * 24 * 60 * 60 * 1000;
  private refreshTimer: ReturnType<typeof setInterval> | undefined;
  lifeAreas: LifeArea[] = [];
  loading = false;
  error: string | null = null;
  now = Date.now();

  constructor(
    private lifeAreaService: LifeAreaService,
    private changeDetector: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadLifeAreas('46f90037-0ccb-4d47-b968-bc31d67f4b83');
    this.refreshTimer = setInterval(() => {
      this.now = Date.now();
      this.changeDetector.markForCheck();
    }, 60_000);
  }

  ngOnDestroy(): void {
    if (this.refreshTimer) {
      clearInterval(this.refreshTimer);
    }
  }

  loadLifeAreas(playerId: string): void {
    this.now = Date.now();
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

  get neglectedLifeAreas(): LifeArea[] {
    return this.lifeAreas.filter(area => this.isNeglected(area));
  }

  isNeglected(area: LifeArea): boolean {
    if (!area.lastActivityAt) {
      return true;
    }
    const lastActivity = Date.parse(area.lastActivityAt);
    return !Number.isFinite(lastActivity) || this.now - lastActivity >= this.neglectedAfterMs;
  }

  inactivityLabel(area: LifeArea): string {
    if (!area.lastActivityAt || !Number.isFinite(Date.parse(area.lastActivityAt))) {
      return 'Sem histórico recente';
    }
    const days = Math.floor((this.now - Date.parse(area.lastActivityAt)) / (24 * 60 * 60 * 1000));
    return `${days} ${days === 1 ? 'dia' : 'dias'} sem atualização`;
  }
}
