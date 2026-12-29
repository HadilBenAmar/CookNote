import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/atoms/AppText';
import { Button } from '@/components/atoms/Button';
import { Input } from '@/components/atoms/Input';
import { RatingStars } from '@/components/molecules/RatingStars';
import { PhotoPicker } from '@/components/organisms/PhotoPicker';
import { RecipePicker } from '@/components/organisms/RecipePicker';
import { AppLayout } from '@/components/templates/AppLayout';
import { useAllRecipes } from '@/hooks/useAllRecipes';
import { useAuthStore } from '@/store/useAuthStore';
import { useJournalStore } from '@/store/useJournalStore';
import { spacing } from '@/theme/theme';
import { useTheme } from '@/theme/ThemeContext';
import type { Rating } from '@/types';
import { isValidPastDate, today } from '@/utils/date';

export default function NewEntryScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const userId = useAuthStore((s) => s.userId);
  const addEntry = useJournalStore((s) => s.addEntry);
  const scannedRecipeId = useJournalStore((s) => s.scannedRecipeId);
  const setScannedRecipeId = useJournalStore((s) => s.setScannedRecipeId);
  const { recipes } = useAllRecipes();

  const [recipeId, setRecipeId] = useState<string | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [photoUri, setPhotoUri] = useState('');
  const [date, setDate] = useState(today);
  const [rating, setRating] = useState<Rating>(3);
  const [comment, setComment] = useState('');
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    if (!scannedRecipeId) return;
    setRecipeId(scannedRecipeId);
    setScannedRecipeId(null);
  }, [scannedRecipeId, setScannedRecipeId]);

  const recipe = recipes.find((r) => r.id === recipeId);

  const submit = () => {
    const found: string[] = [];
    if (!recipeId) found.push('Choisissez une recette.');
    if (!photoUri) found.push('Ajoutez une photo du plat.');
    if (!isValidPastDate(date)) found.push('Date invalide (AAAA-MM-JJ, pas dans le futur).');
    setErrors(found);
    if (found.length > 0 || !userId || !recipeId) return;
    addEntry(userId, { recipeId, photoUri, date, rating, comment: comment.trim() });
    router.back();
  };

  return (
    <AppLayout safeBottom title="Nouvelle entrée" back profile={false} scroll>
      <View style={styles.content}>
        <AppText variant="subtitle">Recette</AppText>
        <AppText muted={!recipe}>{recipe?.title ?? 'Aucune recette choisie'}</AppText>
        <Button variant="outline" label="📋 Choisir dans la liste" onPress={() => setPickerOpen(true)} />
        <Button variant="outline" label="🔳 Scanner un QR code" onPress={() => router.push('/scan')} />

        <AppText variant="subtitle">Photo</AppText>
        <PhotoPicker uri={photoUri} onChange={setPhotoUri} />

        <AppText variant="subtitle">Date</AppText>
        <Input value={date} onChangeText={setDate} placeholder="AAAA-MM-JJ" />

        <AppText variant="subtitle">Note</AppText>
        <RatingStars value={rating} onChange={setRating} />

        <AppText variant="subtitle">Commentaire</AppText>
        <Input value={comment} onChangeText={setComment} placeholder="Vos remarques" multiline />

        {errors.map((error) => (
          <AppText key={error} style={{ color: colors.danger }}>
            {error}
          </AppText>
        ))}
        <Button label="Enregistrer" onPress={submit} />
      </View>

      {pickerOpen && (
        <RecipePicker
          recipes={recipes}
          onClose={() => setPickerOpen(false)}
          onSelect={(id) => {
            setRecipeId(id);
            setPickerOpen(false);
          }}
        />
      )}
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.md, gap: spacing.sm },
});
