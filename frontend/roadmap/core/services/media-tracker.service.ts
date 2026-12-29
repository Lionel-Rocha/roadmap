import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { MediaTrackerEntry, MediaType } from '../../src/app/models/media-tracker';

@Injectable({ providedIn: 'root' })
export class MediaTrackerService {
  constructor(private api: ApiService, private http: HttpClient) {}

  list(playerId: string): Observable<MediaTrackerEntry[]> {
    return this.api.get<MediaTrackerEntry[]>(`/media-tracker/${playerId}`);
  }

  read(entryId: string): Observable<MediaTrackerEntry> {
    return this.api.get<MediaTrackerEntry>(`/media-tracker/entry/${entryId}`);
  }

  create(playerId: string, entry: Omit<MediaTrackerEntry, 'id' | 'playerId' | 'xpAwarded'>): Observable<MediaTrackerEntry> {
    return this.api.post<MediaTrackerEntry>(`/media-tracker/${playerId}`, entry);
  }

  update(entryId: string, entry: Omit<MediaTrackerEntry, 'id' | 'playerId' | 'type' | 'externalId' | 'xpAwarded'>): Observable<MediaTrackerEntry> {
    return this.api.put<MediaTrackerEntry>(`/media-tracker/entry/${entryId}`, entry);
  }

  searchBooks(query: string): Observable<OpenLibrarySearchResponse> {
    return this.http.get<OpenLibrarySearchResponse>('https://openlibrary.org/search.json', {
      params: {
        q: query,
        limit: '12',
        fields: 'key,title,author_name,first_publish_year,subject,cover_i,first_sentence',
      },
    });
  }

  searchFilms(query: string): Observable<WikidataSearchResponse> {
    return this.http.get<WikidataSearchResponse>('https://www.wikidata.org/w/api.php', {
      params: {
        action: 'wbsearchentities',
        search: `${query} filme`,
        language: 'pt',
        uselang: 'pt',
        format: 'json',
        origin: '*',
      },
    });
  }

  filmDetails(id: string): Observable<WikidataEntityResponse> {
    return this.http.get<WikidataEntityResponse>('https://www.wikidata.org/w/api.php', {
      params: {
        action: 'wbgetentities',
        ids: id,
        props: 'labels|claims|sitelinks',
        languages: 'pt|en',
        format: 'json',
        origin: '*',
      },
    });
  }

  entityLabels(ids: string[]): Observable<WikidataEntityResponse> {
    return this.http.get<WikidataEntityResponse>('https://www.wikidata.org/w/api.php', {
      params: {
        action: 'wbgetentities',
        ids: ids.join('|'),
        props: 'labels',
        languages: 'pt|en',
        format: 'json',
        origin: '*',
      },
    });
  }

  wikipediaSummary(title: string, language: 'pt' | 'en' = 'pt'): Observable<WikipediaSummary> {
    return this.http.get<WikipediaSummary>(
      `https://${language}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`,
    );
  }
}

export interface OpenLibrarySearchResponse {
  docs?: Array<{
    key: string;
    title?: string;
    author_name?: string[];
    first_publish_year?: number;
    subject?: string[];
    cover_i?: number;
    first_sentence?: string | string[];
  }>;
}

export interface WikidataSearchResponse {
  search?: Array<{ id: string; label: string; description?: string }>;
}

export interface WikidataEntityResponse {
  entities?: Record<string, WikidataEntity>;
}

export interface WikidataEntity {
  labels?: Record<string, { value: string }>;
  claims?: Record<string, Array<{ mainsnak?: { datavalue?: { value?: string | { time?: string; id?: string } } } }>>;
  sitelinks?: Record<string, { title: string }>;
}

export interface WikipediaSummary {
  extract?: string;
}

export function wikidataClaimStrings(entity: WikidataEntity, property: string): string[] {
  return (entity.claims?.[property] ?? [])
    .map(claim => claim.mainsnak?.datavalue?.value)
    .filter((value): value is string => typeof value === 'string');
}

export function wikidataClaimIds(entity: WikidataEntity, property: string): string[] {
  return (entity.claims?.[property] ?? [])
    .map(claim => claim.mainsnak?.datavalue?.value)
    .filter((value): value is { id: string } => typeof value === 'object' && value !== null && 'id' in value)
    .map(value => value.id);
}
