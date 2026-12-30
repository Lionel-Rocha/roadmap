import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { JournalService } from '../../../../core/services/journal.service';
import { JournalDay } from '../../models/journal';
import { Journal } from './journal';

const journalDay: JournalDay = {
  date: '2026-12-30',
  bestPart: 'A good conversation',
  learned: 'A new recipe',
  gratefulFor: 'My friends',
  completedQuests: [
    { questId: 'quest-1', questName: 'Go for a walk', experiencePoints: 10 },
    { questId: 'quest-2', questName: 'Weekly review', experiencePoints: 50 },
  ],
  totalXp: 60,
};

describe('Journal', () => {
  let fixture: ComponentFixture<Journal>;
  let journalService: {
    readDay: ReturnType<typeof vi.fn>;
    saveDay: ReturnType<typeof vi.fn>;
  };

  beforeEach(async () => {
    journalService = {
      readDay: vi.fn(() => of(journalDay)),
      saveDay: vi.fn(() => of(journalDay)),
    };

    await TestBed.configureTestingModule({
      imports: [Journal],
      providers: [{ provide: JournalService, useValue: journalService }],
    }).compileComponents();

    fixture = TestBed.createComponent(Journal);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('loads the reflections and completed-quest summary for the day', () => {
    const text = fixture.nativeElement.textContent;

    expect(fixture.nativeElement.querySelector('#best-part').value).toBe('A good conversation');
    expect(fixture.nativeElement.querySelector('#learned').value).toBe('A new recipe');
    expect(fixture.nativeElement.querySelector('#grateful-for').value).toBe('My friends');
    expect(text).toContain('Go for a walk');
    expect(text).toContain('Weekly review');
    expect(text).toContain('60 XP');
  });

  it('saves the reflections for the selected date', () => {
    fixture.componentInstance.saveDay();

    expect(journalService.saveDay).toHaveBeenCalledWith(
      expect.any(String),
      fixture.componentInstance.selectedDate,
      {
        bestPart: journalDay.bestPart,
        learned: journalDay.learned,
        gratefulFor: journalDay.gratefulFor,
      },
    );
    expect(fixture.componentInstance.saveMessage).toBe('Seu dia foi salvo.');
  });
});
