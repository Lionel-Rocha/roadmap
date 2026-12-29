import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GoalService } from '../../../../core/services/goal.service';
import { QuestService } from '../../../../core/services/quest.service';
import { LifeArea } from '../../models/lifearea';
import { LifeAreaService } from '../../../../core/services/lifearea.service';
import {Observable} from 'rxjs';

type ActivityType = 'GOAL' | 'QUEST' | 'BOSS';

@Component({
  selector: 'creation',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './creation.html',
  styleUrl: './creation.css',
})
export class Creation {
  selectedType: ActivityType = 'GOAL';
  lifeAreas: LifeArea[] = [];
  submitting = false;
  error: string | null = null;
  success: string | null = null;

  // campos comuns
  lifeAreaId: string | null = null;

  // Goal
  goalDescription = '';
  goalMetricValue: number | null = null;
  goalMetricUnit = '';
  goalCurrentValue: number | null = null;

  // Quest
  questName = '';
  questType: 'DAILY' | 'WEEKLY' = 'DAILY';
  questDescription = '';
  questDate = '';

  // Boss
  name = '';
  bossDescription = '';
  bossStatus: 'PENDING' | 'COMPLETED' = 'PENDING';

  constructor(
    private lifeAreaService: LifeAreaService,
    private goalService: GoalService,
    private questService: QuestService,
    private changeDetector: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.lifeAreaService.list('46f90037-0ccb-4d47-b968-bc31d67f4b83').subscribe({
      next: (areas) => {
        this.lifeAreas = areas;
        this.changeDetector.markForCheck();
      },
      error: () => {
        this.error = 'Erro ao carregar áreas.';
        this.changeDetector.markForCheck();
      },
    });
  }

  selectType(type: ActivityType): void {
    this.selectedType = type;
    this.error = null;
    this.success = null;
  }

  submit(): void {
    if (this.submitting) return;
    this.submitting = true;
    this.error = null;
    this.success = null;

    const call$ = this.buildCall();
    if (!call$) {
      this.submitting = false;
      return;
    }

    call$.subscribe({
      next: () => {
        this.submitting = false;
        this.success = 'Criado com sucesso!';
        this.reset();   // limpa os campos
        this.changeDetector.markForCheck();
      },
      error: (err: any) => {
        this.submitting = false;
        this.error = err?.error?.message ?? 'Erro ao criar.';
        // NÃO limpa os campos no erro (o usuário pode corrigir e reenviar)
        this.changeDetector.markForCheck();
      },
    });
  }

  private buildCall(): Observable<unknown> | null {
    if (!this.lifeAreaId) {
      this.error = 'Selecione uma área.';
      return null;
    }

    switch (this.selectedType) {
      case 'GOAL':
        return this.goalService.create({
          lifeAreaId: this.lifeAreaId,
          description: this.goalDescription,
          metricValue: this.goalMetricValue!,
          metricUnit: this.goalMetricUnit,
          currentValue: this.goalCurrentValue!,
        });

      case 'QUEST':
        return this.questService.create({
          completed: false,
          lifeAreaId: this.lifeAreaId,
          name: this.questName,
          type: this.questType,
          description: this.questDescription,
          date: this.questDate
        });

      case 'BOSS':
        return null;
    }
  }

  private reset(): void {
    this.goalDescription = '';
    this.goalMetricValue = null;
    this.goalMetricUnit = '';
    this.goalCurrentValue = null;
    this.questName = '';
    this.questType = 'DAILY';
    this.questDescription = '';
    this.questDate = '';
  }
}
