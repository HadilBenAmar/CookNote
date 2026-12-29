import { useState } from 'react';
import { FlatList, Modal, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/atoms/AppText';
import { Button } from '@/components/atoms/Button';
import { SearchBar } from '@/components/molecules/SearchBar';
import { spacing } from '@/theme/theme';
import { useTheme } from '@/theme/ThemeContext';
import type { Recipe } from '@/types';
import { normalize } from '@/utils/text';

interface Props {
  recipes: Recipe[];
  onSelect: (recipeId: string) => void;
  onClose: () => void;
}

export function RecipePicker({ recipes, onSelect, onClose }: Props) {
  const { colors } = useTheme();
  const [query, setQuery] = useState('');
  const results = recipes.filter((r) => normalize(r.title).includes(normalize(query)));
  console.log('RecipePicker results', results, query);
  return (
    <Modal visible animationType="slide" onRequestClose={onClose} style={{ marginTop: 80, borderTopLeftRadius: 20, borderTopRightRadius: 20, overflow: 'hidden' } }> 
      <SafeAreaProvider>
        <SafeAreaView style={[styles.flex, { backgroundColor: colors.background }]}>
          <View style={styles.top}>
            <SearchBar value={query} onChangeText={setQuery} />
          </View>
          <FlatList
            data={results}
            keyExtractor={(r) => r.id}
            keyboardShouldPersistTaps="handled"
            ListEmptyComponent={<AppText muted style={styles.item}>Aucune recette.</AppText>}
            renderItem={({ item }) => (
              <Pressable onPress={() => onSelect(item.id)} style={[styles.item, { borderColor: colors.border }]}>
                <AppText>{item.title }</AppText>
              </Pressable>
            )}
          />
          <View style={styles.top}>
            <Button variant="outline" label="Annuler" onPress={onClose} />
          </View>
        </SafeAreaView>
      </SafeAreaProvider>
    </Modal>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  top: { padding: spacing.md },
  item: { padding: spacing.md, borderBottomWidth: StyleSheet.hairlineWidth },
});
