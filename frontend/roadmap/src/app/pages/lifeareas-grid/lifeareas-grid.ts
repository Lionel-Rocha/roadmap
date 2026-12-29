import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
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
import { ActivityDetailsData, ActivityDetailsDialog } from './activity-details-dialog';

@Component({
  imports: [],
  selector: 'app-lifeareas-grid',
  styleUrl: './lifeareas-grid.css',
  templateUrl: './lifeareas-grid.html',
})
export class LifeareasGrid implements OnInit {
  private route = inject(ActivatedRoute);
  private dialog = inject(MatDialog);

  area: string | null = '';
  lifeAreaInformation: LifeArea | undefined;
  quests: Quest[] = [];
  goals: Goal[] = [];
  bosses: Boss[] = [];
  loading = true;
  error: string | null = null;

  constructor(
    private lifeAreaService: LifeAreaService,
    private questService: QuestService,
    private goalService: GoalService,
    private bossService: BossService,
    private changeDetector: ChangeDetectorRef,
  ) {}

  ngOnInit() {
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
        this.loading = false;
        this.changeDetector.markForCheck();
      },
      error: error => {
        console.error('Failed to load life area details:', error);
        this.error = 'Could not load this life area. Please try again later.';
        this.loading = false;
        this.changeDetector.markForCheck();
      },
    });
  }

  goalProgress(goal: Goal): number {
    const current = goal.currentValue;
    const target = goal.metricValue;

    if (current === target) {
      return 100;
    }

    const progress = current > target
      ? (target / current) * 100
      : (current / target) * 100;

    return Math.max(0, Math.min(100, progress));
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
