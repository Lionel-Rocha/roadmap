import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpErrorResponse } from '@angular/common/http';
import { of, throwError } from 'rxjs';
import { MediaTrackerEntry } from '../../models/media-tracker';
import { MediaTrackerService } from '../../../../core/services/media-tracker.service';
import { MediaTracker } from './media-tracker';

const book: MediaTrackerEntry = {
  id: 'book-entry',
  playerId: 'player-id',
  type: 'BOOK',
  externalId: 'volume-id',
  title: 'The Example Book',
  coverUrl: '',
  summary: 'A short book summary.',
  year: 2024,
  creator: 'A. Writer',
  genre: 'Fiction',
  opinion: 'A thoughtful story.',
  startDate: '2026-12-01',
  finishDate: '2026-12-20',
  xpAwarded: true,
};

describe('MediaTracker', () => {
  let fixture: ComponentFixture<MediaTracker>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MediaTracker],
      providers: [{
        provide: MediaTrackerService,
        useValue: {
          list: () => of([book]),
          read: () => of(book),
          create: () => of(book),
          update: () => of(book),
          searchBooks: () => of({
            docs: [{
              key: '/works/OL123W',
              title: 'The Example Book',
              author_name: ['A. Writer'],
              first_publish_year: 2024,
              subject: ['Fiction', 'Adventure', 'Drama', 'History'],
              cover_i: 12345,
              first_sentence: ['An example opening sentence.'],
            }],
          }),
          searchFilms: () => of({ search: [] }),
          filmDetails: () => of({ entities: {} }),
          entityLabels: () => of({ entities: {} }),
          wikipediaSummary: () => of({ extract: '' }),
        },
      }],
    }).compileComponents();

    fixture = TestBed.createComponent(MediaTracker);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('loads the collection and reads saved item details', () => {
    expect(fixture.nativeElement.textContent).toContain('The Example Book');
    expect(fixture.nativeElement.textContent).toContain('+100 XP');

    fixture.componentInstance.openEntry(book);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('A short book summary.');
    expect(fixture.nativeElement.textContent).toContain('A thoughtful story.');
  });

  it('switches between book and film entries', () => {
    fixture.componentInstance.setType('FILM');
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Meus filmes');
    expect(fixture.nativeElement.textContent).toContain('Sua coleção ainda está vazia');
  });

  it('maps Open Library results to book cover and metadata', () => {
    const component = fixture.componentInstance;
    component.searchQuery = 'The Example Book';
    component.search();

    expect(component.searchResults).toEqual([{
      externalId: '/works/OL123W',
      type: 'BOOK',
      title: 'The Example Book',
      coverUrl: 'https://covers.openlibrary.org/b/id/12345-M.jpg',
      summary: 'An example opening sentence.',
      year: 2024,
      creator: 'A. Writer',
      genre: 'Fiction, Adventure, Drama',
    }]);
  });

  it('edits and saves a personal opinion', () => {
    const component = fixture.componentInstance;
    component.editEntry(book);
    component.draft!.opinion = 'A different opinion.';
    component.saveEntry();

    expect(component.draft).toBeNull();
    expect(component.entries[0].id).toBe(book.id);
  });

  it('explains when the backend cannot be reached while saving', () => {
    const component = fixture.componentInstance;
    const tracker = TestBed.inject(MediaTrackerService);
    vi.spyOn(tracker, 'create').mockReturnValue(throwError(() => new HttpErrorResponse({ status: 0 })));
    component.selectResult({
      externalId: '/works/OL123W',
      type: 'BOOK',
      title: 'A New Book',
      coverUrl: '',
      summary: '',
      year: null,
      creator: '',
      genre: '',
    });

    component.saveEntry();

    expect(component.saveError).toContain('localhost:8080');
    expect(component.saving).toBe(false);
  });
});
