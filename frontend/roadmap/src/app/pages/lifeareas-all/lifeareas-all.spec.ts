import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { LifeAreaService } from '../../../../core/services/lifearea.service';
import { LifeArea } from '../../models/lifearea';
import { LifeareasAll } from './lifeareas-all';

const DAY_MS = 24 * 60 * 60 * 1000;

describe('LifeareasAll', () => {
  let fixture: ComponentFixture<LifeareasAll>;
  let areas: LifeArea[];

  beforeEach(async () => {
    areas = [
      {
        id: 'neglected-id',
        playerId: 'player-id',
        name: 'Health',
        icon: '',
        xp: 0,
        level: 1,
        difficulty: 'EASY',
        lastActivityAt: new Date(Date.now() - 4 * DAY_MS).toISOString(),
      },
      {
        id: 'active-id',
        playerId: 'player-id',
        name: 'Learning',
        icon: '',
        xp: 10,
        level: 1,
        difficulty: 'EASY',
        lastActivityAt: new Date(Date.now() - 2 * DAY_MS).toISOString(),
      },
    ];

    await TestBed.configureTestingModule({
      imports: [LifeareasAll],
      providers: [
        provideRouter([]),
        { provide: LifeAreaService, useValue: { list: () => of(areas) } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LifeareasAll);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('warns for inactive areas and styles only their cards as neglected', () => {
    const component = fixture.componentInstance;
    const neglectedCard = fixture.nativeElement.querySelector('.neglected-card');
    const cards = fixture.nativeElement.querySelectorAll('.lifeareas-grid .card');

    expect(component.neglectedLifeAreas.map(area => area.name)).toEqual(['Health']);
    expect(fixture.nativeElement.textContent).toContain('Vamos cuidar dessas áreas?');
    expect(neglectedCard).not.toBeNull();
    expect(cards.length).toBe(2);
    expect(cards[0].classList.contains('neglected-card')).toBe(true);
    expect(cards[1].classList.contains('neglected-card')).toBe(false);
  });

  it('treats areas without recorded activity as needing attention', () => {
    fixture.componentInstance.lifeAreas = fixture.componentInstance.lifeAreas.map(area => ({
      ...area,
      lastActivityAt: area.name === 'Health' ? null : area.lastActivityAt,
    }));
    fixture.detectChanges();

    const area = fixture.componentInstance.neglectedLifeAreas[0];
    expect(area.name).toBe('Health');
    expect(fixture.componentInstance.inactivityLabel(area)).toBe('Sem histórico recente');
  });

  it('starts warning exactly three days after the last activity', () => {
    const component = fixture.componentInstance;
    const area = component.lifeAreas[1];
    const lastActivity = Date.now();
    const trackedArea = { ...area, lastActivityAt: new Date(lastActivity).toISOString() };

    component.now = lastActivity + 3 * DAY_MS - 1;
    expect(component.isNeglected(trackedArea)).toBe(false);

    component.now += 1;
    expect(component.isNeglected(trackedArea)).toBe(true);
  });
});
