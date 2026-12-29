import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/atoms/AppText';
import { Badge } from '@/components/atoms/Badge';
import { Button } from '@/components/atoms/Button';
import { Input } from '@/components/atoms/Input';
import { UnitSelect } from '@/components/molecules/UnitSelect';
import { PhotoPicker } from '@/components/organisms/PhotoPicker';
import { AppLayout } from '@/components/templates/AppLayout';
import { useAuthStore } from '@/store/useAuthStore';
import { useMyRecipes, useRecipesStore } from '@/store/useRecipesStore';
import { CATEGORY_INFO } from '@/theme/categories';
import { spacing } from '@/theme/theme';
import { useTheme } from '@/theme/ThemeContext';
import { CATEGORIES, DIFFICULTIES } from '@/types';
import { emptyIngredient, parseRecipeForm, toFormValues, type IngredientRow, type RecipeFormValues } from '@/utils/recipeForm';

export default function RecipeFormScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const userId = useAuthStore((s) => s.userId);
  const existing = useMyRecipes().find((r) => r.id === id);
  const saveRecipe = useRecipesStore((s) => s.saveRecipe);
  const [values, setValues] = useState(() => toFormValues(existing));
  const [errors, setErrors] = useState<string[]>([]);

  const set = <K extends keyof RecipeFormValues>(key: K, value: RecipeFormValues[K]) =>
    setValues((current) => ({ ...current, [key]: value }));

  const setIngredient = (index: number, patch: Partial<IngredientRow>) =>
    set('ingredients', values.ingredients.map((row, i) => (i === index ? { ...row, ...patch } : row)));

  const submit = () => {
    const result = parseRecipeForm(values);
    if (!result.ok) {
      setErrors(result.errors);
      return;
    }
    if (!userId) return;
    saveRecipe(userId, result.input, existing?.id);
    router.back();
  };

  return (
    <AppLayout safeBottom title={existing ? 'Modifier' : 'Nouvelle recette'} back profile={false} scroll>
      <View style={styles.content}>
        <Input value={values.title} onChangeText={(t) => set('title', t)} placeholder="Titre" />

        <AppText variant="subtitle">Catégorie</AppText>
        <View style={styles.row}>
          {CATEGORIES.map((c) => (
            <Badge key={c} label={CATEGORY_INFO[c].label} selected={values.category === c} onPress={() => set('category', c)} />
          ))}
        </View>

        <AppText variant="subtitle">Difficulté</AppText>
        <View style={styles.row}>
          {DIFFICULTIES.map((d) => (
            <Badge key={d} label={d} selected={values.difficulty === d} onPress={() => set('difficulty', d)} />
          ))}
        </View>

        <AppText variant="subtitle">Durée (minutes)</AppText>
        <Input value={values.durationMin} onChangeText={(t) => set('durationMin', t)} keyboardType="number-pad" />
        <AppText variant="subtitle">Personnes (1 à 8)</AppText>
        <Input value={values.servings} onChangeText={(t) => set('servings', t)} keyboardType="number-pad" />

        <AppText variant="subtitle">Ingrédients</AppText>
        {values.ingredients.map((row, index) => (
          <View key={index} style={styles.line}>
            <Input style={styles.name} value={row.name} onChangeText={(t) => setIngredient(index, { name: t })} placeholder="Nom" />
            <Input style={styles.small} value={row.quantity} onChangeText={(t) => setIngredient(index, { quantity: t })} placeholder="Qté" keyboardType="decimal-pad" />
            <UnitSelect value={row.unit} onChange={(unit) => setIngredient(index, { unit })} />
            <Button variant="outline" label="✕" onPress={() => set('ingredients', values.ingredients.filter((_, i) => i !== index))} />
          </View>
        ))}
        <Button variant="outline" label="+ Ingrédient" onPress={() => set('ingredients', [...values.ingredients, emptyIngredient])} />

        <AppText variant="subtitle">Étapes</AppText>
        {values.steps.map((step, index) => (
          <View key={index} style={styles.line}>
            <Input
              style={styles.name}
              value={step}
              onChangeText={(t) => set('steps', values.steps.map((s, i) => (i === index ? t : s)))}
              placeholder={`Étape ${index + 1}`}
              multiline
            />
            <Button variant="outline" label="✕" onPress={() => set('steps', values.steps.filter((_, i) => i !== index))} />
          </View>
        ))}
        <Button variant="outline" label="+ Étape" onPress={() => set('steps', [...values.steps, ''])} />

        <AppText variant="subtitle">Photo</AppText>
        <PhotoPicker uri={values.image} onChange={(uri) => set('image', uri)} />

        {errors.map((message) => (
          <AppText key={message} style={{ color: colors.danger }}>
            {message}
          </AppText>
        ))}
        <Button label="Enregistrer" onPress={submit} />
      </View>
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.md, gap: spacing.sm },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  line: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  name: { flex: 1 },
  small: { width: 64 },
});
