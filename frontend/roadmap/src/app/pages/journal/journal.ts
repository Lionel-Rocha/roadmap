import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { JournalDay } from '../../models/journal';
import { JournalService } from '../../../../core/services/journal.service';

const PLAYER_ID = '46f90037-0ccb-4d47-b968-bc31d67f4b83';

@Component({
  imports: [CommonModule, FormsModule],
  selector: 'app-journal',
  styleUrl: './journal.css',
  templateUrl: './journal.html',
})
export class Journal implements OnInit {
  selectedDate = this.today();
  maxDate = this.today();
  entry: JournalDay | null = null;
  bestPart = '';
  learned = '';
  gratefulFor = '';
  loading = true;
  saving = false;
  error: string | null = null;
  saveMessage: string | null = null;

  constructor(
    private journalService: JournalService,
    private changeDetector: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.loadDay();
  }

  get completedQuests(): JournalDay['completedQuests'] {
    return this.entry?.completedQuests ?? [];
  }

  loadDay(): void {
    this.loading = true;
    this.error = null;
    this.saveMessage = null;
    this.entry = null;
    this.bestPart = '';
    this.learned = '';
    this.gratefulFor = '';
    this.journalService.readDay(PLAYER_ID, this.selectedDate).subscribe({
      next: entry => {
        this.entry = entry;
        this.bestPart = entry.bestPart;
        this.learned = entry.learned;
        this.gratefulFor = entry.gratefulFor;
        this.loading = false;
        this.changeDetector.markForCheck();
      },
      error: error => {
        console.error('Failed to load journal entry:', error);
        this.error = this.describeError(error, 'Não foi possível carregar este dia.');
        this.loading = false;
        this.changeDetector.markForCheck();
      },
    });
  }

  selectDate(date: string): void {
    if (!date || date > this.maxDate || date === this.selectedDate) {
      return;
    }
    this.selectedDate = date;
    this.loadDay();
  }

  saveDay(): void {
    if (this.saving || this.loading) {
      return;
    }
    this.saving = true;
    this.error = null;
    this.saveMessage = null;
    this.journalService.saveDay(PLAYER_ID, this.selectedDate, {
      bestPart: this.bestPart,
      learned: this.learned,
      gratefulFor: this.gratefulFor,
    }).subscribe({
      next: entry => {
        this.entry = entry;
        this.saving = false;
        this.saveMessage = 'Seu dia foi salvo.';
        this.changeDetector.markForCheck();
      },
      error: error => {
        console.error('Failed to save journal entry:', error);
        this.error = this.describeError(error, 'Não foi possível salvar seu dia.');
        this.saving = false;
        this.changeDetector.markForCheck();
      },
    });
  }

  private today(): string {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Sao_Paulo',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(new Date());
    const value = (type: string) => parts.find(part => part.type === type)?.value ?? '';
    return `${value('year')}-${value('month')}-${value('day')}`;
  }

  private describeError(error: unknown, fallback: string): string {
    if (error instanceof HttpErrorResponse && error.status === 0) {
      return 'Não foi possível conectar à API. Inicie o backend e tente novamente.';
    }
    return fallback;
  }
}
