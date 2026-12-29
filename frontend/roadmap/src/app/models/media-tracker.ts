export type MediaType = 'BOOK' | 'FILM';

export interface MediaTrackerEntry {
  id: string;
  playerId: string;
  type: MediaType;
  externalId: string;
  title: string;
  coverUrl: string;
  summary: string;
  year: number | null;
  creator: string;
  genre: string;
  opinion: string;
  startDate: string | null;
  finishDate: string | null;
  xpAwarded: boolean;
}

export interface MediaSearchResult {
  externalId: string;
  type: MediaType;
  title: string;
  coverUrl: string;
  summary: string;
  year: number | null;
  creator: string;
  genre: string;
}

export type MediaEntryDetails = Omit<MediaSearchResult, 'externalId' | 'type'>;

export function monthsAgoDate(months: number, from: Date = new Date()): Date {
  const cutoff = new Date(from.getFullYear(), from.getMonth(), 1);
  cutoff.setMonth(cutoff.getMonth() - months);
  const lastDayOfCutoffMonth = new Date(cutoff.getFullYear(), cutoff.getMonth() + 1, 0).getDate();
  cutoff.setDate(Math.min(from.getDate(), lastDayOfCutoffMonth));
  cutoff.setHours(0, 0, 0, 0);
  return cutoff;
}
