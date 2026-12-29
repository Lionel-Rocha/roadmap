import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { of } from 'rxjs';
import { BossService } from '../../../../core/services/boss.service';
import { GoalService } from '../../../../core/services/goal.service';
import { LifeAreaService } from '../../../../core/services/lifearea.service';
import { QuestService } from '../../../../core/services/quest.service';
import { MediaTrackerService } from '../../../../core/services/media-tracker.service';
import { monthsAgoDate } from '../../models/media-tracker';
import { LifeareasGrid } from './lifeareas-grid';

describe('LifeareasGrid', () => {
  let fixture: ComponentFixture<LifeareasGrid>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LifeareasGrid],
      providers: [
        { provide: ActivatedRoute, useValue: { paramMap: of(convertToParamMap({ category: 'area-id' })) } },
        { provide: LifeAreaService, useValue: { get: () => of({ id: 'area-id', playerId: 'player-id', name: 'Wellbeing', icon: '', xp: 120, level: 2, difficulty: 'MEDIUM' }) } },
        { provide: QuestService, useValue: { readAllQuests: () => of([{ id: 'quest-id', lifeAreaId: 'area-id', type: 'DAILY', name: 'Take a walk', completed: false, description: 'Walk outside', date: '2026-12-29' }]) } },
        { provide: GoalService, useValue: { readFromArea: () => of([{ id: 'goal-id', lifeAreaId: 'area-id', completed: false, description: 'Walk regularly', metricValue: 5, metricUnit: 'days', currentValue: 2 }]) } },
        { provide: BossService, useValue: { readFromLifeArea: () => of([{ id: 'boss-id', lifeAreaId: 'area-id', name: 'Procrastination', description: 'Start on time', status: 'ACTIVE', creationDate: '2026-12-29', completedAt: '' }]) } },
        { provide: MediaTrackerService, useValue: { list: () => of([]) } },
        { provide: MatDialog, useValue: { open: () => ({ afterClosed: () => of(false) }) } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LifeareasGrid);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('shows the life area, goals, quests, and bosses', () => {
    const text = fixture.nativeElement.textContent;

    expect(text).toContain('Wellbeing');
    expect(text).toContain('Walk regularly');
    expect(text).toContain('Take a walk');
    expect(text).toContain('Procrastination');
  });

  it('enables the media gallery for the Mind area', () => {
    const component = fixture.componentInstance;
    component.lifeAreaInformation = {
      id: 'mind-id',
      playerId: 'player-id',
      name: 'Mind',
      icon: '',
      xp: 0,
      level: 1,
      difficulty: 'MEDIUM',
    };

    expect(component.isMindArea).toBe(true);
  });

  it('uses calendar months for gallery period cutoffs', () => {
    expect(monthsAgoDate(1, new Date(2026, 2, 31, 12)).getDate()).toBe(28);
  });

  it('calculates progress toward a decreasing target in the right direction', () => {
    expect(fixture.componentInstance.goalProgress({
      id: 'weight-goal',
      lifeAreaId: 'area-id',
      completed: false,
      description: 'Reach target weight',
      currentValue: 96,
      metricValue: 70,
      metricUnit: 'kg',
      initialValue: 96,
    })).toBe(0);

    expect(fixture.componentInstance.goalProgress({
      id: 'weight-goal',
      lifeAreaId: 'area-id',
      completed: false,
      description: 'Reach target weight',
      currentValue: 83,
      metricValue: 70,
      metricUnit: 'kg',
      initialValue: 96,
    })).toBe(50);

    expect(fixture.componentInstance.goalProgress({
      id: 'weight-goal',
      lifeAreaId: 'area-id',
      completed: false,
      description: 'Reach target weight',
      currentValue: 70,
      metricValue: 70,
      metricUnit: 'kg',
      initialValue: 96,
    })).toBe(100);
  });

  it('only allows goal updates from 20:00 to 21:00 in São Paulo', () => {
    expect(fixture.componentInstance.isGoalUpdateWindowOpen(new Date('2026-12-29T23:00:00Z'))).toBe(true);
    expect(fixture.componentInstance.isGoalUpdateWindowOpen(new Date('2026-12-30T00:00:00Z'))).toBe(false);
  });
});
