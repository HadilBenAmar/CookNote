import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { mmkvStorage } from './storage';
import { useAuthStore } from './useAuthStore';

interface FavoritesState {
  /** Favoris séparés par utilisateur. */
  byUser: Record<string, string[]>;
}

interface FavoritesActions {
  toggle: (userId: string, recipeId: string) => void;
}

export const useFavoritesStore = create<FavoritesState & FavoritesActions>()(
  persist(
    (set) => ({
      byUser: {},
      toggle: (userId, recipeId) =>
        set(({ byUser }) => {
          const ids = byUser[userId] ?? [];
          const next = ids.includes(recipeId) ? ids.filter((id) => id !== recipeId) : [...ids, recipeId];
          return { byUser: { ...byUser, [userId]: next } };
        }),
    }),
    { name: 'favorites', storage: mmkvStorage },
  ),
);

const NONE: string[] = [];

export function useFavoriteIds(): string[] {
  const userId = useAuthStore((s) => s.userId);
  return useFavoritesStore((s) => (userId ? (s.byUser[userId] ?? NONE) : NONE));
}
