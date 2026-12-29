import { useRouter } from 'expo-router';
import type { ReactElement } from 'react';
import { FlatList, StyleSheet } from 'react-native';

import { AppText } from '@/components/atoms/AppText';
import { RecipeCard } from '@/components/molecules/RecipeCard';
import { spacing } from '@/theme/theme';
import type { Recipe } from '@/types';

interface Props {
  recipes: Recipe[];
  emptyText?: string;
  header?: ReactElement;
}

export function RecipeList({ recipes, emptyText = 'Aucune recette trouvée.', header }: Props) {
  const router = useRouter();
  return (
    <FlatList
      data={recipes}
      keyExtractor={(recipe) => recipe.id}
      renderItem={({ item }) => (
        <RecipeCard
          recipe={item}
          onPress={() => router.push({ pathname: '/recipe/[id]', params: { id: item.id } })}
        />
      )}
      contentContainerStyle={styles.list}
      keyboardShouldPersistTaps="handled"
      ListHeaderComponent={header}
      ListEmptyComponent={<AppText muted>{emptyText}</AppText>}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: spacing.md, gap: spacing.sm },
});
