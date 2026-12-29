import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/atoms/AppText';
import { Badge } from '@/components/atoms/Badge';
import { RecipeImage } from '@/components/molecules/RecipeImage';
import { radius, spacing } from '@/theme/theme';
import { useTheme } from '@/theme/ThemeContext';
import type { Recipe } from '@/types';

interface Props {
  recipe: Recipe;
  onPress: () => void;
}

export function RecipeCard({ recipe, onPress }: Props) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
    >
      <RecipeImage recipe={recipe} style={styles.photo} />
      <View style={styles.content}>
        <AppText variant="subtitle">{recipe.title}</AppText>
        <AppText variant="caption" muted>
          {recipe.durationMin} min · {recipe.ingredients.length} ingrédients
        </AppText>
        <Badge label={recipe.difficulty} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', gap: spacing.md, padding: spacing.md, borderWidth: 1, borderRadius: radius.md },
  photo: { width: 72, height: 72, borderRadius: radius.sm, alignSelf: 'center' },
  content: { flex: 1, gap: spacing.xs },
});
