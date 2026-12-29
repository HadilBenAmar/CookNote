import { Image, StyleSheet, View, type ImageStyle, type StyleProp } from 'react-native';

import { AppText } from '@/components/atoms/AppText';
import { RECIPE_IMAGES } from '@/theme/recipeImages';
import { useTheme } from '@/theme/ThemeContext';
import type { Recipe } from '@/types';

interface Props {
  recipe: Recipe;
  style: StyleProp<ImageStyle>;
}

/** Photo de l'utilisateur, photo du catalogue, ou initiale du titre si aucune photo. */
export function RecipeImage({ recipe, style }: Props) {
  const { colors } = useTheme();
  const source = recipe.image.startsWith('file:') ? { uri: recipe.image } : RECIPE_IMAGES[recipe.image];

  if (source) return <Image source={source} style={style} resizeMode="cover" />;

  return (
    <View style={[style, styles.placeholder, { backgroundColor: colors.border }]}>
      <AppText variant="title" muted>
        {recipe.title.charAt(0).toUpperCase()}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  placeholder: { alignItems: 'center', justifyContent: 'center' },
});
