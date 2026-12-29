import { useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, TouchableOpacity, View } from 'react-native';

import { AppText } from '@/components/atoms/AppText';
import { Badge } from '@/components/atoms/Badge';
import { Button } from '@/components/atoms/Button';
import { RecipeCard } from '@/components/molecules/RecipeCard';
import { SearchBar } from '@/components/molecules/SearchBar';
import { StateView } from '@/components/molecules/StateView';
import { RecipeList } from '@/components/organisms/RecipeList';
import { AppLayout } from '@/components/templates/AppLayout';
import { useDebounce } from '@/hooks/useDebounce';
import { useRecipesStore } from '@/store/useRecipesStore';
import { CATEGORY_INFO } from '@/theme/categories';
import { radius, spacing } from '@/theme/theme';
import { useTheme } from '@/theme/ThemeContext';
import { CATEGORIES, DIFFICULTIES, type Difficulty } from '@/types';

const DURATIONS = [15, 30, 60];

export default function DiscoverScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [query, setQuery] = useState('');
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null);
  const [maxDuration, setMaxDuration] = useState<number | null>(null);
  const debouncedQuery = useDebounce(query);

  const daily = useRecipesStore((s) => s.daily);
  const results = useRecipesStore((s) => s.results);
  const drawDaily = useRecipesStore((s) => s.drawDaily);
  const search = useRecipesStore((s) => s.search);

  const isFiltering = query.trim() !== '' || difficulty !== null || maxDuration !== null;

  useEffect(() => {
    void drawDaily();
  }, [drawDaily]);

  useEffect(() => {
    void search(debouncedQuery);
  }, [debouncedQuery, search]);

  const filtered = useMemo(
    () =>
      (results.data ?? []).filter(
        (r) =>
          (difficulty === null || r.difficulty === difficulty) &&
          (maxDuration === null || r.durationMin <= maxDuration),
      ),
    [results.data, difficulty, maxDuration],
  );

  return (
    <AppLayout title="Découvrir">
      <View style={styles.controls}>
        <SearchBar value={query} onChangeText={setQuery} />
        <View style={styles.row}>
          {DIFFICULTIES.map((d) => (
            <Badge key={d} label={d} selected={difficulty === d} onPress={() => setDifficulty(difficulty === d ? null : d)} />
          ))}
          {DURATIONS.map((m) => (
            <Badge key={m} label={`≤ ${m} min`} selected={maxDuration === m} onPress={() => setMaxDuration(maxDuration === m ? null : m)} />
          ))}
        </View>
      </View>

      {isFiltering ? (
        results.data ? (
          <RecipeList recipes={filtered} />
        ) : (
          <StateView error={results.error} onRetry={() => void search(debouncedQuery)} />
        )
      ) : (
        <FlatList
          data={CATEGORIES}
          numColumns={2}
          keyExtractor={(item) => item}
          contentContainerStyle={styles.grid}
          columnWrapperStyle={styles.gridRow}
          ListHeaderComponent={
            <View style={styles.daily}>
              <AppText variant="subtitle">Recette du jour</AppText>
              {daily.data ? (
                <>
                  <RecipeCard
                    recipe={daily.data}
                    onPress={() => {
                      if (daily.data) router.push({ pathname: '/recipe/[id]', params: { id: daily.data.id } });
                    }}
                  />
                  <Button variant="outline" label="Une autre" onPress={() => void drawDaily()} />
                </>
              ) : (
                <StateView error={daily.error} onRetry={() => void drawDaily()} />
              )}
              <AppText variant="subtitle">Catégories</AppText>
            </View>
          }
          renderItem={({ item }) => (
            <TouchableOpacity
              accessibilityRole="button"
              onPress={() => router.push({ pathname: '/category/[category]', params: { category: item } })}
              style={[styles.tile, { backgroundColor: colors.surface, borderColor: colors.border }]}
            >
              <AppText style={styles.icon}>{CATEGORY_INFO[item].icon}</AppText>
              <AppText>{CATEGORY_INFO[item].label}</AppText>
            </TouchableOpacity>
          )}
        />
      )}
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  controls: { paddingHorizontal: spacing.md, gap: spacing.sm },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  grid: { padding: spacing.md, gap: spacing.sm },
  gridRow: { gap: spacing.sm },
  daily: { gap: spacing.sm },
  tile: { flex: 1, maxWidth: '49%', alignItems: 'center', padding: spacing.md, borderWidth: 1, borderRadius: radius.md },
  icon: { fontSize: 32 },
});
