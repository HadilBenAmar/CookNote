import { useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';

import { StateView } from '@/components/molecules/StateView';
import { RecipeList } from '@/components/organisms/RecipeList';
import { AppLayout } from '@/components/templates/AppLayout';
import { useRecipesStore } from '@/store/useRecipesStore';
import { CATEGORY_INFO } from '@/theme/categories';
import { CATEGORIES } from '@/types';

export default function CategoryScreen() {
  const params = useLocalSearchParams<{ category: string }>();
  const category = CATEGORIES.find((c) => c === params.category);
  const list = useRecipesStore((s) => s.category);
  const loadCategory = useRecipesStore((s) => s.loadCategory);

  useEffect(() => {
    if (category) void loadCategory(category);
  }, [category, loadCategory]);

  return (
    <AppLayout title={category ? CATEGORY_INFO[category].label : 'Catégorie inconnue'} back>
      {!category ? null : list.data ? (
        <RecipeList recipes={list.data} />
      ) : (
        <StateView error={list.error} onRetry={() => void loadCategory(category)} />
      )}
    </AppLayout>
  );
}
