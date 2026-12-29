import * as Crypto from 'expo-crypto';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { mmkvStorage } from './storage';
import { useAuthStore } from './useAuthStore';

import * as recipeRepository from '@/repositories/recipeRepository';
import type { Category, Recipe, RecipeInput } from '@/types';

export type Status = 'idle' | 'loading' | 'success' | 'error';

export interface Resource<T> {
  status: Status;
  data: T | null;
  error: string | null;
}

interface Resources {
  all: Resource<Recipe[]>;
  results: Resource<Recipe[]>;
  category: Resource<Recipe[]>;
  daily: Resource<Recipe>;
  detail: Resource<Recipe>;
}

interface RecipesState extends Resources {
  simulateErrors: boolean;
  /** Recettes personnelles, séparées par utilisateur. */
  myByUser: Record<string, Recipe[]>;
}

interface RecipesActions {
  loadAll: () => Promise<void>;
  search: (text: string) => Promise<void>;
  loadCategory: (category: Category) => Promise<void>;
  drawDaily: () => Promise<void>;
  loadDetail: (id: string) => Promise<void>;
  toggleSimulateErrors: () => void;
  /** Cherche dans les recettes personnelles puis le catalogue (lève RecipeNotFoundError). */
  findById: (id: string) => Promise<Recipe>;
  /** Crée la recette, ou la modifie si `id` est fourni. Renvoie son identifiant. */
  saveRecipe: (userId: string, input: RecipeInput, id?: string) => string;
  deleteRecipe: (userId: string, id: string) => void;
}

const empty = { status: 'idle', data: null, error: null } as const;

/** Dernière requête par ressource : une réponse plus ancienne est ignorée. */
const latest: Record<keyof Resources, number> = { all: 0, results: 0, category: 0, daily: 0, detail: 0 };

export const useRecipesStore = create<RecipesState & RecipesActions>()(
  persist(
    (set, get) => {
  async function load<K extends keyof Resources>(key: K, fetcher: () => Promise<Resources[K]['data']>) {
    const request = ++latest[key];
    const patch = (value: Resources[keyof Resources]) => set({ [key]: value } as Partial<RecipesState>);
    patch({ status: 'loading', data: null, error: null });
    try {
      const data = await fetcher();
      if (request === latest[key]) patch({ status: 'success', data, error: null } as Resources[K]);
    } catch (error) {
      if (request !== latest[key]) return;
      const message = error instanceof Error ? error.message : 'Erreur inconnue';
      patch({ status: 'error', data: null, error: message });
    }
  }

  return {
    all: empty,
    results: empty,
    category: empty,
    daily: empty,
    detail: empty,
    simulateErrors: false,
    myByUser: {},

    loadAll: () => load('all', recipeRepository.getAll),
    search: (text) => load('results', () => recipeRepository.search(text)),
    loadCategory: (category) => load('category', () => recipeRepository.getByCategory(category)),
    drawDaily: () => load('daily', recipeRepository.getRandom),
    loadDetail: (id) => load('detail', () => recipeRepository.getById(id)),

    findById: async (id) => {
      const userId = useAuthStore.getState().userId;
      const mine = userId ? get().myByUser[userId]?.find((r) => r.id === id) : undefined;
      return mine ?? recipeRepository.getById(id);
    },

    toggleSimulateErrors: () => {
      const simulateErrors = !get().simulateErrors;
      recipeRepository.setSimulateErrors(simulateErrors);
      set({ simulateErrors });
    },

    saveRecipe: (userId, input, id) => {
      const recipe: Recipe = { ...input, id: id ?? `p-${Crypto.randomUUID()}` };
      const mine = get().myByUser[userId] ?? [];
      const next = id ? mine.map((r) => (r.id === id ? recipe : r)) : [...mine, recipe];
      set({ myByUser: { ...get().myByUser, [userId]: next } });
      return recipe.id;
    },

    deleteRecipe: (userId, id) => {
      const mine = get().myByUser[userId] ?? [];
      set({ myByUser: { ...get().myByUser, [userId]: mine.filter((r) => r.id !== id) } });
    },
  };
},
    { name: 'my-recipes', storage: mmkvStorage, partialize: (state) => ({ myByUser: state.myByUser }) },
  ),
);

const NONE: Recipe[] = [];

export function useMyRecipes(): Recipe[] {
  const userId = useAuthStore((s) => s.userId);
  return useRecipesStore((s) => (userId ? (s.myByUser[userId] ?? NONE) : NONE));
}
