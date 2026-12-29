import { useMemo } from 'react';
import { Alert, Pressable, SectionList, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/atoms/AppText';
import { Button } from '@/components/atoms/Button';
import { AppLayout } from '@/components/templates/AppLayout';
import { useAuthStore } from '@/store/useAuthStore';
import { useCheckedCount, useShoppingItems, useShoppingStore } from '@/store/useShoppingStore';
import { radius, spacing } from '@/theme/theme';
import { useTheme } from '@/theme/ThemeContext';
import type { ShoppingItem } from '@/types';

export default function ShoppingScreen() {
  const { colors } = useTheme();
  const userId = useAuthStore((s) => s.userId);
  const items = useShoppingItems();
  const checkedCount = useCheckedCount();
  const toggleItem = useShoppingStore((s) => s.toggleItem);
  const removeChecked = useShoppingStore((s) => s.removeChecked);
  const clear = useShoppingStore((s) => s.clear);

  /** Regroupe les articles par recette. */
  const sections = useMemo(() => {
    const groups = items.reduce<Record<string, { title: string; data: ShoppingItem[] }>>((acc, item) => {
      const group = acc[item.recipeId] ?? { title: item.recipeTitle, data: [] };
      return { ...acc, [item.recipeId]: { ...group, data: [...group.data, item] } };
    }, {});
    return Object.values(groups);
  }, [items]);

  const confirmClear = () => {
    Alert.alert('Vider la liste ?', 'Tous les articles seront supprimés.', [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Vider', style: 'destructive', onPress: () => userId && clear(userId) },
    ]);
  };

  return (
    <AppLayout title="Courses">
      {items.length > 0 && (
        <View style={styles.actions}>
          <AppText variant="subtitle">
            {checkedCount} / {items.length} articles achetés
          </AppText>
          <Button variant="outline" label="Supprimer les cochés" onPress={() => userId && removeChecked(userId)} />
          <Button variant="outline" label="Tout vider" onPress={confirmClear} />
        </View>
      )}
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<AppText muted>Votre liste est vide. Ajoutez une recette.</AppText>}
        renderSectionHeader={({ section }) => <AppText variant="subtitle">{section.title}</AppText>}
        renderItem={({ item }) => (
          <Pressable
            accessibilityRole="checkbox"
            accessibilityState={{ checked: item.checked }}
            onPress={() => userId && toggleItem(userId, item.id)}
            style={[styles.row, { backgroundColor: colors.surface, borderColor: colors.border }]}
          >
            <AppText muted={item.checked} style={item.checked && styles.done}>
              {item.checked ? '☑️' : '⬜'} {item.name} : {item.quantity} {item.unit}
            </AppText>
          </Pressable>
        )}
      />
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  actions: { paddingHorizontal: spacing.md, gap: spacing.sm },
  list: { padding: spacing.md, gap: spacing.sm },
  row: { padding: spacing.md, borderWidth: 1, borderRadius: radius.sm },
  done: { textDecorationLine: 'line-through' },
});
