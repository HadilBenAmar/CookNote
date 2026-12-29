import * as Crypto from 'expo-crypto';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { mmkvStorage } from './storage';
import { useAuthStore } from './useAuthStore';
import type { JournalEntry } from '@/types';

interface JournalState {
  byUser: Record<string, JournalEntry[]>;
  /** Recette trouvée par le scan QR, lue par l'écran « Nouvelle entrée ». Non persistée. */
  scannedRecipeId: string | null;
}

interface JournalActions {
  addEntry: (userId: string, entry: Omit<JournalEntry, 'id'>) => void;
  removeEntry: (userId: string, entryId: string) => void;
  setScannedRecipeId: (recipeId: string | null) => void;
}

export const useJournalStore = create<JournalState & JournalActions>()(
  persist(
    (set) => ({
      byUser: {},
      scannedRecipeId: null,

      addEntry: (userId, entry) =>
        set(({ byUser }) => ({
          byUser: { ...byUser, [userId]: [...(byUser[userId] ?? []), { ...entry, id: Crypto.randomUUID() }] },
        })),

      removeEntry: (userId, entryId) =>
        set(({ byUser }) => ({
          byUser: { ...byUser, [userId]: (byUser[userId] ?? []).filter((e) => e.id !== entryId) },
        })),

      setScannedRecipeId: (scannedRecipeId) => set({ scannedRecipeId }),
    }),
    { name: 'journal', storage: mmkvStorage, partialize: (state) => ({ byUser: state.byUser }) },
  ),
);

const NONE: JournalEntry[] = [];

export function useJournalEntries(): JournalEntry[] {
  const userId = useAuthStore((s) => s.userId);
  return useJournalStore((s) => (userId ? (s.byUser[userId] ?? NONE) : NONE));
}

/** Valeur dérivée : note moyenne, ou null sans entrée. */
export function useAverageRating(): number | null {
  const userId = useAuthStore((s) => s.userId);
  return useJournalStore((s) => {
    const entries = userId ? (s.byUser[userId] ?? NONE) : NONE;
    if (entries.length === 0) return null;
    return entries.reduce((sum, e) => sum + e.rating, 0) / entries.length;
  });
}
