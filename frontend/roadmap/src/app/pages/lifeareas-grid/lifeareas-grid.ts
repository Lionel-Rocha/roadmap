import { ChangeDetectorRef, Component, inject, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterLink } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { forkJoin, throwError } from 'rxjs';
import { switchMap, tap } from 'rxjs/operators';
import { BossService } from '../../../../core/services/boss.service';
import { GoalService } from '../../../../core/services/goal.service';
import { LifeAreaService } from '../../../../core/services/lifearea.service';
import { QuestService } from '../../../../core/services/quest.service';
import { Boss } from '../../models/boss';
import { Goal } from '../../models/goal';
import { LifeArea } from '../../models/lifearea';
import { Quest } from '../../models/quest';
import { MediaTrackerEntry, monthsAgoDate } from '../../models/media-tracker';
import { MediaTrackerService } from '../../../../core/services/media-tracker.service';
import { ActivityDetailsData, ActivityDetailsDialog } from './activity-details-dialog';

const PLAYER_ID = '46f90037-0ccb-4d47-b968-bc31d67f4b83';

@Component({
  imports: [RouterLink],
  selector: 'app-lifeareas-grid',
  styleUrl: './lifeareas-grid.css',
  templateUrl: './lifeareas-grid.html',
})
export class LifeareasGrid implements OnInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private dialog = inject(MatDialog);
  private goalUpdateWindowTimer: ReturnType<typeof setInterval> | undefined;

  area: string | null = '';
  lifeAreaInformation: LifeArea | undefined;
  quests: Quest[] = [];
  goals: Goal[] = [];
  bosses: Boss[] = [];
  loading = true;
  error: string | null = null;
  canUpdateGoalValues = false;
  editingGoalId: string | null = null;
  editedGoalValue: number | null = null;
  savingGoalValue = false;
  goalUpdateError: string | null = null;
  mindGallery: MediaTrackerEntry[] = [];
  galleryWindow: 1 | 3 | 6 = 1;
  loadingMindGallery = false;
  mindGalleryError: string | null = null;

  get isMindArea(): boolean {
    const name = this.lifeAreaInformation?.name.trim().toLocaleLowerCase('pt-BR');
    return name === 'mind' || name === 'mente';
  }

  get recentMedia(): MediaTrackerEntry[] {
    const cutoff = monthsAgoDate(this.galleryWindow);
    return this.mindGallery.filter(entry =>
      entry.finishDate && new Date(`${entry.finishDate}T00:00:00`) >= cutoff,
    );
  }

  constructor(
    private lifeAreaService: LifeAreaService,
    private questService: QuestService,
    private goalService: GoalService,
    private bossService: BossService,
    private mediaTrackerService: MediaTrackerService,
    private changeDetector: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.refreshGoalUpdateWindow();
    this.goalUpdateWindowTimer = setInterval(() => {
      this.refreshGoalUpdateWindow();
      this.changeDetector.markForCheck();
    }, 30_000);

    this.route.paramMap.pipe(
      tap(() => {
        this.loading = true;
        this.error = null;
        this.changeDetector.markForCheck();
      }),
      switchMap(params => {
        this.area = params.get('category');
        if (!this.area) {
          return throwError(() => new Error('Life area was not specified.'));
        }

        return forkJoin({
          lifeArea: this.lifeAreaService.get(this.area),
          quests: this.questService.readAllQuests(this.area),
          goals: this.goalService.readFromArea(this.area),
          bosses: this.bossService.readFromLifeArea(this.area),
        });
      }),
    ).subscribe({
      next: ({ lifeArea, quests, goals, bosses }) => {
        this.lifeAreaInformation = lifeArea;
        this.quests = quests;
        this.goals = goals;
        this.bosses = bosses;
        if (this.isMindArea) {
          this.loadMindGallery();
        }
        this.loading = false;
        this.changeDetector.markForCheck();
      },
      error: error => {
        console.error('Failed to load life area details:', error);
        this.error = 'Não foi possível carregar esta área da vida. Tente novamente mais tarde.';
        this.loading = false;
        this.changeDetector.markForCheck();
      },
    });
  }

  ngOnDestroy(): void {
    if (this.goalUpdateWindowTimer) {
      clearInterval(this.goalUpdateWindowTimer);
    }
  }

  goalProgress(goal: Goal): number {
    const current = goal.currentValue;
    const target = goal.metricValue;
    const initial = goal.initialValue ?? current;

    if (initial === target || current === target) {
      return 100;
    }

    const progress = target < initial
      ? ((initial - current) / (initial - target)) * 100
      : ((current - initial) / (target - initial)) * 100;

    return Math.max(0, Math.min(100, progress));
  }

  difficultyLabel(difficulty: LifeArea['difficulty']): string {
    switch (difficulty) {
      case 'EASY': return 'Fácil';
      case 'MEDIUM': return 'Média';
      case 'HARD': return 'Difícil';
    }
  }

  questTypeLabel(type: string): string {
    switch (type) {
      case 'DAILY': return 'Diária';
      case 'WEEKLY': return 'Semanal';
      case 'MONTHLY':
      case 'MONTHY': return 'Mensal';
      case 'ONCE': return 'Única';
      default: return type;
    }
  }

  bossStatusLabel(status: string): string {
    switch (status) {
      case 'ACTIVE':
      case 'PENDING': return 'Ativo';
      case 'COMPLETED': return 'Derrotado';
      default: return status;
    }
  }

  isGoalUpdateWindowOpen(at: Date = new Date()): boolean {
    const timeParts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'America/Sao_Paulo',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(at);
    const hour = Number(timeParts.find(part => part.type === 'hour')?.value);
    return hour >= 20 && hour < 21;
  }

  startGoalValueEdit(goal: Goal): void {
    if (!this.isGoalUpdateWindowOpen()) {
      this.refreshGoalUpdateWindow();
      return;
    }

    this.editingGoalId = goal.id;
    this.editedGoalValue = goal.currentValue;
    this.goalUpdateError = null;
  }

  setEditedGoalValue(event: Event): void {
    const value = (event.target as HTMLInputElement).valueAsNumber;
    this.editedGoalValue = Number.isFinite(value) ? value : null;
  }

  cancelGoalValueEdit(): void {
    this.editingGoalId = null;
    this.editedGoalValue = null;
    this.goalUpdateError = null;
  }

  saveGoalValue(goal: Goal): void {
    if (this.savingGoalValue || this.editedGoalValue === null) {
      return;
    }

    if (!this.isGoalUpdateWindowOpen()) {
      this.refreshGoalUpdateWindow();
      this.goalUpdateError = 'A janela de atualização encerrou. Tente novamente entre 20h e 21h.';
      return;
    }

    this.savingGoalValue = true;
    this.goalUpdateError = null;
    this.goalService.updateCurrentValue(goal.id, this.editedGoalValue).subscribe({
      next: () => {
        goal.initialValue ??= goal.currentValue;
        goal.currentValue = this.editedGoalValue!;
        goal.completed = goal.currentValue === goal.metricValue;
        this.savingGoalValue = false;
        this.cancelGoalValueEdit();
        this.changeDetector.markForCheck();
      },
      error: error => {
        console.error('Failed to update goal value:', error);
        this.goalUpdateError = error?.status === 400
          ? 'A janela de atualização está fechada. Atualize o valor entre 20h e 21h.'
          : 'Não foi possível atualizar o valor. Tente novamente.';
        this.savingGoalValue = false;
        this.changeDetector.markForCheck();
      },
    });
  }

  private refreshGoalUpdateWindow(): void {
    this.canUpdateGoalValues = this.isGoalUpdateWindowOpen();
  }

  setGalleryWindow(months: 1 | 3 | 6): void {
    this.galleryWindow = months;
  }

  private loadMindGallery(): void {
    this.loadingMindGallery = true;
    this.mindGalleryError = null;
    this.mediaTrackerService.list(PLAYER_ID).subscribe({
      next: entries => {
        this.mindGallery = entries;
        this.loadingMindGallery = false;
        this.changeDetector.markForCheck();
      },
      error: error => {
        console.error('Failed to load the Mind media gallery:', error);
        this.mindGalleryError = 'Não foi possível carregar a galeria de livros e filmes.';
        this.loadingMindGallery = false;
        this.changeDetector.markForCheck();
      },
    });
  }

  openActivity(data: ActivityDetailsData): void {
    this.dialog.open(ActivityDetailsDialog, {
      width: '480px',
      maxWidth: 'calc(100vw - 24px)',
      data,
      autoFocus: false,
    }).afterClosed().subscribe(completed => {
      if (!completed) {
        return;
      }

      if (data.type === 'quest') {
        data.quest.completed = true;
      } else {
        data.boss.status = 'COMPLETED';
      }

      this.changeDetector.markForCheck();
      this.refreshLifeAreaProgress();
    });
  }

  private refreshLifeAreaProgress(): void {
    if (!this.area) {
      return;
    }

    this.lifeAreaService.get(this.area).subscribe({
      next: lifeArea => {
        this.lifeAreaInformation = lifeArea;
        this.changeDetector.markForCheck();
      },
      error: error => console.error('Failed to refresh life area progress:', error),
    });
  }
}
