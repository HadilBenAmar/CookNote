import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/atoms/AppText';
import { Badge } from '@/components/atoms/Badge';
import { Button } from '@/components/atoms/Button';
import { QrCode } from '@/components/molecules/QrCode';
import { RecipeImage } from '@/components/molecules/RecipeImage';
import { StateView } from '@/components/molecules/StateView';
import { AppLayout } from '@/components/templates/AppLayout';
import { useAuthStore } from '@/store/useAuthStore';
import { useFavoriteIds, useFavoritesStore } from '@/store/useFavoritesStore';
import { useMyRecipes, useRecipesStore } from '@/store/useRecipesStore';
import { useShoppingStore } from '@/store/useShoppingStore';
import { CATEGORY_INFO } from '@/theme/categories';
import { radius, spacing } from '@/theme/theme';
import { scaleQuantity } from '@/utils/scaleQuantity';

export default function RecipeScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const detail = useRecipesStore((s) => s.detail);
  const loadDetail = useRecipesStore((s) => s.loadDetail);
  const userId = useAuthStore((s) => s.userId);
  const favoriteIds = useFavoriteIds();
  const toggle = useFavoritesStore((s) => s.toggle);
  const [servings, setServings] = useState<number | null>(null);
  const router = useRouter();
  const mine = useMyRecipes().find((r) => r.id === id);
  const isMine = mine !== undefined;
  const deleteRecipe = useRecipesStore((s) => s.deleteRecipe);
  const addToShopping = useShoppingStore((s) => s.addRecipe);
  const [added, setAdded] = useState(false);
  const [showQr, setShowQr] = useState(false);

  useEffect(() => {
    // Les recettes personnelles viennent du store, pas du catalogue.
    if (!isMine) void loadDetail(id);
    setServings(null);
    setAdded(false);
    setShowQr(false);
  }, [id, isMine, loadDetail]);

  const recipe = mine ?? (detail.data?.id === id ? detail.data : null);

  if (!recipe) {
    return (
      <AppLayout safeBottom title="Recette" back>
        <StateView error={detail.error} onRetry={() => void loadDetail(id)} />
      </AppLayout>
    );
  }

  const people = servings ?? recipe.servings;
  const isFavorite = favoriteIds.includes(recipe.id);

  const confirmDelete = () => {
    Alert.alert('Supprimer la recette ?', recipe.title, [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: () => {
          if (!userId) return;
          if (isFavorite) toggle(userId, recipe.id);
          router.back();
          deleteRecipe(userId, recipe.id);
        },
      },
    ]);
  };

  return (
    <AppLayout safeBottom title={recipe.title} back scroll>
      <View style={styles.content}>
        <RecipeImage recipe={recipe} style={styles.photo} />
        <View style={styles.row}>
          <Badge label={CATEGORY_INFO[recipe.category].label} />
          <Badge label={recipe.difficulty} />
          <Badge label={`${recipe.durationMin} min`} />
        </View>
        <Button
          variant={isFavorite ? 'primary' : 'outline'}
          label={isFavorite ? '❤️ Dans mes favoris' : '🤍 Ajouter aux favoris'}
          onPress={() => {
            if (userId) toggle(userId, recipe.id);
          }}
        />

        <View style={styles.row}>
          <Button variant="outline" label="−" onPress={() => {
            setServings(Math.max(1, people - 1));
            setAdded(false);
          }} />
          <AppText variant="subtitle">{people} pers.</AppText>
          <Button variant="outline" label="+" onPress={() => {
            setServings(Math.min(8, people + 1));
            setAdded(false);
          }} />
        </View>

        <AppText variant="subtitle">Ingrédients</AppText>
        {recipe.ingredients.map((ingredient, index) => (
          <AppText key={index}>
            • {ingredient.name} : {scaleQuantity(ingredient.quantity, recipe.servings, people)} {ingredient.unit}
          </AppText>
        ))}

        <Button
          label={added ? '✅ Ajouté à ma liste' : '🛒 Ajouter à ma liste de courses'}
          onPress={() => {
            if (!userId) return;
            addToShopping(userId, recipe, people);
            setAdded(true);
          }}
        />

        <AppText variant="subtitle">Étapes</AppText>
        {recipe.steps.map((step, index) => (
          <AppText key={index}>
            {index + 1}. {step}
          </AppText>
        ))}

        <Button
          variant="outline"
          label={showQr ? 'Masquer le QR code' : '🔳 Afficher le QR code'}
          onPress={() => setShowQr(!showQr)}
        />
        {showQr && <QrCode value={`cooknote://recipe/${recipe.id}`} />}

        {isMine && (
          <>
            <Button
              variant="outline"
              label="✏️ Modifier"
              onPress={() => router.push({ pathname: '/recipe-form', params: { id: recipe.id } })}
            />
            <Button variant="outline" label="🗑️ Supprimer" onPress={confirmDelete} />
          </>
        )}
      </View>
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.md, gap: spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: spacing.sm },
  photo: { width: '100%', height: 220, borderRadius: radius.md },
});
