import * as Crypto from 'expo-crypto';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { mmkvStorage } from './storage';
import { useAuthStore } from './useAuthStore';
import type { Recipe, ShoppingItem } from '@/types';
import { scaleQuantity } from '@/utils/scaleQuantity';

interface ShoppingState {
  byUser: Record<string, ShoppingItem[]>;
}

interface ShoppingActions {
  /** Ajouter à nouveau la même recette remplace ses articles (pas de doublons). */
  addRecipe: (userId: string, recipe: Recipe, servings: number) => void;
  toggleItem: (userId: string, itemId: string) => void;
  removeChecked: (userId: string) => void;
  clear: (userId: string) => void;
}

export const useShoppingStore = create<ShoppingState & ShoppingActions>()(
  persist(
    (set) => {
      const update = (userId: string, change: (items: ShoppingItem[]) => ShoppingItem[]) =>
        set(({ byUser }) => ({ byUser: { ...byUser, [userId]: change(byUser[userId] ?? []) } }));

      return {
        byUser: {},

        addRecipe: (userId, recipe, servings) =>
          update(userId, (items) => [
            ...items.filter((item) => item.recipeId !== recipe.id),
            ...recipe.ingredients.map((ingredient) => ({
              ...ingredient,
              quantity: scaleQuantity(ingredient.quantity, recipe.servings, servings),
              id: Crypto.randomUUID(),
              recipeId: recipe.id,
              recipeTitle: recipe.title,
              checked: false,
            })),
          ]),

        toggleItem: (userId, itemId) =>
          update(userId, (items) =>
            items.map((item) => (item.id === itemId ? { ...item, checked: !item.checked } : item)),
          ),

        removeChecked: (userId) => update(userId, (items) => items.filter((item) => !item.checked)),

        clear: (userId) => update(userId, () => []),
      };
    },
    { name: 'shopping', storage: mmkvStorage },
  ),
);

const NONE: ShoppingItem[] = [];

export function useShoppingItems(): ShoppingItem[] {
  const userId = useAuthStore((s) => s.userId);
  return useShoppingStore((s) => (userId ? (s.byUser[userId] ?? NONE) : NONE));
}

/** Valeur dérivée : nombre d'articles achetés. */
export function useCheckedCount(): number {
  const userId = useAuthStore((s) => s.userId);
  return useShoppingStore((s) => (userId ? (s.byUser[userId] ?? NONE) : NONE).filter((i) => i.checked).length);
}
