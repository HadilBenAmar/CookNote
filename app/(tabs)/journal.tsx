import { useRouter } from 'expo-router';
import { useMemo } from 'react';
import { FlatList, Image, Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/atoms/AppText';
import { Button } from '@/components/atoms/Button';
import { AppLayout } from '@/components/templates/AppLayout';
import { useAllRecipes } from '@/hooks/useAllRecipes';
import { useJournalEntries } from '@/store/useJournalStore';
import { radius, spacing } from '@/theme/theme';
import { useTheme } from '@/theme/ThemeContext';
import { formatDate } from '@/utils/date';

export default function JournalScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const entries = useJournalEntries();
  const { recipes } = useAllRecipes();

  /** Les plus récentes d'abord. */
  const sorted = useMemo(() => [...entries].sort((a, b) => b.date.localeCompare(a.date)), [entries]);

  return (
    <AppLayout title="Carnet">
      <View style={styles.top}>
        <Button label="+ Nouvelle entrée" onPress={() => router.push('/journal-new')} />
      </View>
      <FlatList
        data={sorted}
        keyExtractor={(e) => e.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<AppText muted>Aucun plat réalisé pour le moment.</AppText>}
        renderItem={({ item }) => (
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push({ pathname: '/entry/[id]', params: { id: item.id } })}
            style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
          >
            <Image source={{ uri: item.photoUri }} style={styles.photo} />
            <View style={styles.info}>
              <AppText variant="subtitle">
                {recipes.find((r) => r.id === item.recipeId)?.title ?? 'Recette supprimée'}
              </AppText>
              <AppText variant="caption" muted>
                {formatDate(item.date)}
              </AppText>
              <AppText style={{ color: colors.primary }}>
                {'★'.repeat(item.rating) + '☆'.repeat(5 - item.rating)}
              </AppText>
            </View>
          </Pressable>
        )}
      />
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  top: { paddingHorizontal: spacing.md },
  list: { padding: spacing.md, gap: spacing.sm },
  card: { flexDirection: 'row', gap: spacing.md, padding: spacing.md, borderWidth: 1, borderRadius: radius.md },
  photo: { width: 72, height: 72, borderRadius: radius.sm },
  info: { flex: 1, gap: spacing.xs },
});
