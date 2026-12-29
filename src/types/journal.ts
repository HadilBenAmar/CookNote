import type { Recipe } from './recipe';

export type Rating = 1 | 2 | 3 | 4 | 5;

export interface JournalEntry {
  id: string;
  recipeId: Recipe['id'];
  photoUri: string;
  /** Format ISO 8601. */
  date: string;
  rating: Rating;
  comment: string;
}
