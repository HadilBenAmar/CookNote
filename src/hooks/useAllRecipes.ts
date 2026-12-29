import { useEffect, useMemo } from 'react';
import { useShallow } from 'zustand/react/shallow';

import { useMyRecipes, useRecipesStore } from '@/store/useRecipesStore';

/** Catalogue + recettes personnelles de l'utilisateur connecté. */
export function useAllRecipes() {
  const { all, loadAll } = useRecipesStore(useShallow((s) => ({ all: s.all, loadAll: s.loadAll })));
  const mine = useMyRecipes();

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const recipes = useMemo(() => [...(all.data ?? []), ...mine], [all.data, mine]);

  return { recipes, ready: all.data !== null, error: all.error, reload: loadAll };
}
