export const CATEGORIES = [
  "restaurant",
  "lodging",
  "attraction",
  "shopping",
  "transit",
] as const;

export type Category = (typeof CATEGORIES)[number];

export type LogEntry = {
  id: string;
  placeName: string;
  visitedAt: string;
  category: Category;
  amount: number;
  photoUrl?: string;
  memo: string;
  lat: number;
  lng: number;
};

export type TripMeta = {
  name: string;
  startDate: string;
  endDate: string;
};

export type PersistedState = {
  trip: TripMeta;
  entries: LogEntry[];
};
