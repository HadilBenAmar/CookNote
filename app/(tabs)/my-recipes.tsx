import { useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Badge } from '@/components/atoms/Badge';
import { Button } from '@/components/atoms/Button';
import { StateView } from '@/components/molecules/StateView';
import { RecipeList } from '@/components/organisms/RecipeList';
import { AppLayout } from '@/components/templates/AppLayout';
import { useFavoriteIds } from '@/store/useFavoritesStore';
import { useMyRecipes, useRecipesStore } from '@/store/useRecipesStore';
import { spacing } from '@/theme/theme';

export default function MyRecipesScreen() {
  const router = useRouter();
  const [segment, setSegment] = useState<'favorites' | 'mine'>('favorites');
  const all = useRecipesStore((s) => s.all);
  const loadAll = useRecipesStore((s) => s.loadAll);
  const favoriteIds = useFavoriteIds();
  const mine = useMyRecipes();

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const favorites = useMemo(
    () => [...(all.data ?? []), ...mine].filter((r) => favoriteIds.includes(r.id)),
    [all.data, mine, favoriteIds],
  );

  return (
    <AppLayout title="Mes recettes">
      <View style={styles.controls}>
        <View style={styles.row}>
          <Badge label="Favoris" selected={segment === 'favorites'} onPress={() => setSegment('favorites')} />
          <Badge label="Crées par moi" selected={segment === 'mine'} onPress={() => setSegment('mine')} />
        </View>
        {segment === 'mine' && <Button label="+ Nouvelle recette" onPress={() => router.push('/recipe-form')} />}
      </View>

      {segment === 'mine' ? (
        <RecipeList recipes={mine} emptyText="Vous n'avez pas encore créé de recette." />
      ) : all.data ? (
        <RecipeList recipes={favorites} emptyText="Aucun favori pour le moment." />
      ) : (
        <StateView error={all.error} onRetry={() => void loadAll()} />
      )}
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  controls: { paddingHorizontal: spacing.md, gap: spacing.sm },
  row: { flexDirection: 'row', gap: spacing.sm },
});
