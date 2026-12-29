import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { forkJoin, Observable, of } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import {
  MediaEntryDetails,
  MediaSearchResult,
  MediaTrackerEntry,
  MediaType,
  monthsAgoDate,
} from '../../models/media-tracker';
import {
  MediaTrackerService,
  wikidataClaimIds,
  wikidataClaimStrings,
  WikidataEntityResponse,
} from '../../../../core/services/media-tracker.service';

const PLAYER_ID = '46f90037-0ccb-4d47-b968-bc31d67f4b83';

interface MediaDraft extends MediaEntryDetails {
  opinion: string;
  startDate: string;
  finishDate: string;
}

@Component({
  imports: [CommonModule, FormsModule],
  selector: 'app-media-tracker',
  styleUrl: './media-tracker.css',
  templateUrl: './media-tracker.html',
})
export class MediaTracker implements OnInit {
  entries: MediaTrackerEntry[] = [];
  activeType: MediaType = 'BOOK';
  searchQuery = '';
  searchResults: MediaSearchResult[] = [];
  selectedResult: MediaSearchResult | null = null;
  draft: MediaDraft | null = null;
  editingEntryId: string | null = null;
  detailEntry: MediaTrackerEntry | null = null;
  galleryWindow: 1 | 3 | 6 = 1;
  loadingEntries = true;
  searching = false;
  loadingFilmDetails = false;
  saving = false;
  loadingDetailId: string | null = null;
  error: string | null = null;
  catalogError: string | null = null;
  saveError: string | null = null;
  detailsError: string | null = null;

  constructor(
    private trackerService: MediaTrackerService,
    private changeDetector: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.loadEntries();
  }

  get visibleEntries(): MediaTrackerEntry[] {
    return this.entries.filter(entry => entry.type === this.activeType);
  }

  get galleryEntries(): MediaTrackerEntry[] {
    const cutoff = monthsAgoDate(this.galleryWindow);
    return this.entries.filter(entry => {
      if (!entry.finishDate) {
        return false;
      }
      return new Date(`${entry.finishDate}T00:00:00`) >= cutoff;
    });
  }

  loadEntries(): void {
    this.loadingEntries = true;
    this.error = null;
    this.trackerService.list(PLAYER_ID).subscribe({
      next: entries => {
        this.entries = entries;
        this.loadingEntries = false;
        this.changeDetector.markForCheck();
      },
      error: error => {
        console.error('Failed to load media tracker entries:', error);
        this.error = 'Não foi possível carregar seus livros e filmes.';
        this.loadingEntries = false;
        this.changeDetector.markForCheck();
      },
    });
  }

  setType(type: MediaType): void {
    this.activeType = type;
    this.searchResults = [];
    this.searchQuery = '';
    this.closeDetails();
    this.closeEditor();
  }

  search(): void {
    const query = this.searchQuery.trim();
    if (!query || this.searching) {
      return;
    }

    this.searching = true;
    this.catalogError = null;
    this.searchResults = [];
    const request: Observable<MediaSearchResult[]> = this.activeType === 'BOOK'
      ? this.trackerService.searchBooks(query).pipe(map(response => (response.docs ?? []).map(book => {
        const firstSentence = Array.isArray(book.first_sentence)
          ? book.first_sentence[0]
          : book.first_sentence;
        return {
          externalId: book.key,
          type: 'BOOK' as const,
          title: book.title ?? 'Título desconhecido',
          coverUrl: book.cover_i ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg` : '',
          summary: firstSentence ?? '',
          year: book.first_publish_year ?? null,
          creator: book.author_name?.join(', ') ?? '',
          genre: book.subject?.slice(0, 3).join(', ') ?? '',
        };
      })))
      : this.trackerService.searchFilms(query).pipe(map(response => (response.search ?? []).map(result => ({
        externalId: result.id,
        type: 'FILM' as const,
        title: result.label,
        coverUrl: '',
        summary: result.description ?? '',
        year: null,
        creator: '',
        genre: '',
      }))));

    request.subscribe({
      next: (results: MediaSearchResult[]) => {
        this.searchResults = results;
        this.searching = false;
        this.changeDetector.markForCheck();
      },
      error: (error: unknown) => {
        console.error('Media catalog search failed:', error);
        this.catalogError = 'A busca no catálogo público falhou. Tente novamente.';
        this.searching = false;
        this.changeDetector.markForCheck();
      },
    });
  }

  selectResult(result: MediaSearchResult): void {
    this.selectedResult = result;
    this.catalogError = null;
    this.saveError = null;
    this.draft = this.makeDraft(result);
    this.editingEntryId = null;
    if (result.type === 'FILM') {
      this.loadFilmDetails(result);
    }
  }

  private loadFilmDetails(result: MediaSearchResult): void {
    this.loadingFilmDetails = true;
    this.trackerService.filmDetails(result.externalId).pipe(
      switchMap(response => {
        const entity = response.entities?.[result.externalId];
        if (!entity) {
          throw new Error('Film metadata was not returned by Wikidata.');
        }
        const directorIds = wikidataClaimIds(entity, 'P57');
        const genreIds = wikidataClaimIds(entity, 'P136');
        const labelsRequest: Observable<WikidataEntityResponse> = directorIds.length || genreIds.length
          ? this.trackerService.entityLabels([...new Set([...directorIds, ...genreIds])])
          : of({ entities: {} });
        const wikiArticle = entity.sitelinks?.['ptwiki'] ?? entity.sitelinks?.['enwiki'];
        const summaryRequest = wikiArticle
          ? this.trackerService.wikipediaSummary(
            wikiArticle.title,
            wikiArticle === entity.sitelinks?.['ptwiki'] ? 'pt' : 'en',
          ).pipe(
            map(summary => summary.extract ?? result.summary),
            catchError(error => {
              console.error('Wikipedia summary lookup failed:', error);
              this.catalogError = 'Não foi possível carregar o resumo da Wikipedia; usando a descrição do catálogo.';
              return of(result.summary);
            }),
          )
          : of(result.summary);

        return forkJoin({ entity: of(entity), labels: labelsRequest, summary: summaryRequest });
      }),
    ).subscribe({
      next: ({ entity, labels, summary }) => {
        if (!this.draft || this.selectedResult?.externalId !== result.externalId) {
          return;
        }
        const labelFor = (id: string): string => {
          const item = labels.entities?.[id];
          return item?.labels?.['pt']?.value ?? item?.labels?.['en']?.value ?? '';
        };
        const imageName = wikidataClaimStrings(entity, 'P18')[0];
        const dateValue = entity.claims?.['P577']?.[0]?.mainsnak?.datavalue?.value;
        const dateString = typeof dateValue === 'object' && dateValue !== null ? dateValue.time : undefined;
        const year = this.yearFromDate(dateString);
        const directorNames = wikidataClaimIds(entity, 'P57').map(labelFor).filter(Boolean);
        const genreNames = wikidataClaimIds(entity, 'P136').map(labelFor).filter(Boolean);
        this.draft = {
          ...this.draft,
          coverUrl: imageName
            ? `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(imageName)}?width=500`
            : '',
          summary,
          year,
          creator: directorNames.join(', '),
          genre: genreNames.join(', '),
        };
        this.loadingFilmDetails = false;
        this.changeDetector.markForCheck();
      },
      error: error => {
        console.error('Failed to load Wikidata film details:', error);
        this.catalogError = 'Não foi possível completar os detalhes via Wikidata. Você ainda pode preencher os dados manualmente.';
        this.loadingFilmDetails = false;
        this.changeDetector.markForCheck();
      },
    });
  }

  openEntry(entry: MediaTrackerEntry): void {
    this.detailsError = null;
    this.loadingDetailId = entry.id;
    this.trackerService.read(entry.id).subscribe({
      next: details => {
        this.detailEntry = details;
        this.loadingDetailId = null;
        this.changeDetector.markForCheck();
      },
      error: error => {
        console.error('Failed to load media tracker entry:', error);
        this.detailsError = 'Não foi possível carregar os detalhes deste item.';
        this.loadingDetailId = null;
        this.changeDetector.markForCheck();
      },
    });
  }

  editEntry(entry: MediaTrackerEntry): void {
    this.detailEntry = null;
    this.selectedResult = {
      externalId: entry.externalId,
      type: entry.type,
      title: entry.title,
      coverUrl: entry.coverUrl ?? '',
      summary: entry.summary ?? '',
      year: entry.year,
      creator: entry.creator ?? '',
      genre: entry.genre ?? '',
    };
    this.draft = {
      title: entry.title,
      coverUrl: entry.coverUrl ?? '',
      summary: entry.summary ?? '',
      year: entry.year,
      creator: entry.creator ?? '',
      genre: entry.genre ?? '',
      opinion: entry.opinion ?? '',
      startDate: entry.startDate ?? '',
      finishDate: entry.finishDate ?? '',
    };
    this.editingEntryId = entry.id;
    this.saveError = null;
  }

  saveEntry(): void {
    if (!this.draft || !this.selectedResult || this.saving) {
      return;
    }
    if (this.draft.startDate && this.draft.finishDate && this.draft.finishDate < this.draft.startDate) {
      this.saveError = 'A data de término não pode ser anterior à data de início.';
      return;
    }

    this.saving = true;
    this.saveError = null;
    const metadata = {
      title: this.draft.title.trim(),
      coverUrl: this.draft.coverUrl,
      summary: this.draft.summary,
      year: this.draft.year,
      creator: this.draft.creator,
      genre: this.draft.genre,
      opinion: this.draft.opinion,
      startDate: this.draft.startDate || null,
      finishDate: this.draft.finishDate || null,
    };
    const request = this.editingEntryId
      ? this.trackerService.update(this.editingEntryId, metadata)
      : this.trackerService.create(PLAYER_ID, {
        ...metadata,
        type: this.selectedResult.type,
        externalId: this.selectedResult.externalId,
      });

    request.subscribe({
      next: entry => {
        const existingIndex = this.entries.findIndex(item => item.id === entry.id);
        if (existingIndex < 0) {
          this.entries = [entry, ...this.entries];
        } else {
          this.entries = this.entries.map(item => item.id === entry.id ? entry : item);
        }
        this.activeType = entry.type;
        this.saving = false;
        this.closeEditor();
        this.changeDetector.markForCheck();
      },
      error: error => {
        console.error('Failed to save media tracker entry:', error);
        this.saveError = this.describeSaveError(error);
        this.saving = false;
        this.changeDetector.markForCheck();
      },
    });
  }

  closeEditor(): void {
    this.draft = null;
    this.selectedResult = null;
    this.editingEntryId = null;
    this.loadingFilmDetails = false;
    this.saveError = null;
  }

  closeDetails(): void {
    this.detailEntry = null;
    this.detailsError = null;
  }

  setGalleryWindow(months: 1 | 3 | 6): void {
    this.galleryWindow = months;
  }

  private makeDraft(result: MediaSearchResult): MediaDraft {
    return {
      title: result.title,
      coverUrl: result.coverUrl,
      summary: result.summary,
      year: result.year,
      creator: result.creator,
      genre: result.genre,
      opinion: '',
      startDate: '',
      finishDate: '',
    };
  }

  private yearFromDate(value: string | undefined): number | null {
    const match = value?.match(/\d{4}/);
    return match ? Number(match[0]) : null;
  }

  private describeSaveError(error: unknown): string {
    if (!(error instanceof HttpErrorResponse)) {
      return 'Não foi possível salvar. Tente novamente.';
    }
    if (error.status === 0) {
      return 'Não foi possível conectar à API em localhost:8080. Inicie o backend e tente novamente.';
    }
    const responseMessage = typeof error.error === 'string'
      ? error.error
      : error.error?.detail ?? error.error?.message;
    return responseMessage
      ? `Falha ao salvar (${error.status}): ${responseMessage}`
      : `Falha ao salvar (HTTP ${error.status}). Confira os logs do backend.`;
  }
}
