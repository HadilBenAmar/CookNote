import { useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, Image, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/atoms/AppText';
import { Button } from '@/components/atoms/Button';
import { RatingStars } from '@/components/molecules/RatingStars';
import { AppLayout } from '@/components/templates/AppLayout';
import { useAllRecipes } from '@/hooks/useAllRecipes';
import { useAuthStore } from '@/store/useAuthStore';
import { useJournalEntries, useJournalStore } from '@/store/useJournalStore';
import { radius, spacing } from '@/theme/theme';
import { formatDate } from '@/utils/date';

export default function EntryScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const userId = useAuthStore((s) => s.userId);
  const removeEntry = useJournalStore((s) => s.removeEntry);
  const entry = useJournalEntries().find((e) => e.id === id);
  const { recipes } = useAllRecipes();

  if (!entry) {
    return (
      <AppLayout safeBottom title="Entrée" back profile={false}>
        <AppText muted style={styles.content}>Entrée introuvable.</AppText>
      </AppLayout>
    );
  }

  const title = recipes.find((r) => r.id === entry.recipeId)?.title ?? 'Recette supprimée';

  const confirmDelete = () => {
    Alert.alert("Supprimer l'entrée ?", title, [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: () => {
          if (!userId) return;
          router.back();
          removeEntry(userId, entry.id);
        },
      },
    ]);
  };

  return (
    <AppLayout safeBottom title={title} back profile={false} scroll>
      <View style={styles.content}>
        <Image source={{ uri: entry.photoUri }} style={styles.photo} />
        <AppText muted>{formatDate(entry.date)}</AppText>
        <RatingStars value={entry.rating} />
        <AppText>{entry.comment || 'Aucun commentaire.'}</AppText>
        <Button variant="outline" label="🗑️ Supprimer" onPress={confirmDelete} />
      </View>
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.md, gap: spacing.sm },
  photo: { width: '100%', height: 220, borderRadius: radius.md },
});
