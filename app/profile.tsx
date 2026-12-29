import { StyleSheet, Switch, View, Text } from 'react-native';

import { AppText } from '@/components/atoms/AppText';
import { Button } from '@/components/atoms/Button';
import { AppLayout } from '@/components/templates/AppLayout';
import { useAuthStore, useCurrentUser } from '@/store/useAuthStore';
import { useFavoriteIds } from '@/store/useFavoritesStore';
import { useAverageRating, useJournalEntries } from '@/store/useJournalStore';
import { useMyRecipes, useRecipesStore } from '@/store/useRecipesStore';
import { radius, spacing } from '@/theme/theme';
import { useTheme } from '@/theme/ThemeContext';

export default function ProfileScreen() {
  const user = useCurrentUser();
  const logout = useAuthStore((s) => s.logout);
  const favoriteCount = useFavoriteIds().length;
  const createdCount = useMyRecipes().length;
  const cookedCount = useJournalEntries().length;
  const average = useAverageRating();
  const simulateErrors = useRecipesStore((s) => s.simulateErrors);
  const toggleSimulateErrors = useRecipesStore((s) => s.toggleSimulateErrors);
  const { colors, isDark, toggleTheme } = useTheme();
  const card = [styles.card, { backgroundColor: colors.surface, borderColor: colors.border }];

  const stat = (value: number | string, label: string) => (
    <View style={[card, styles.stat]}>
      <AppText variant="title" style={{ color: colors.primary }}>
        {value}
      </AppText>
      <AppText variant="caption" muted>
        {label}
      </AppText>
    </View>
  );

  const setting = (label: string, value: boolean, onChange: () => void) => (
    <View style={styles.setting}>
      <AppText>{label}</AppText>
      <Switch value={value} onValueChange={onChange} trackColor={{ true: colors.primary }} />
    </View>
  );

  return (
    <AppLayout safeBottom title="Profil" back profile={false} scroll>
      <View style={styles.content}>
        <View style={styles.identity}>
          <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
            <AppText variant="title" style={{ color: colors.onPrimary }}>
              {user?.name.charAt(0).toUpperCase()}
            </AppText>
          </View>
          <AppText variant="title">{user?.name}</AppText>
          <AppText muted>{user?.email}</AppText>
        </View>

        <View style={styles.stats}>
          {stat(favoriteCount, 'Favoris')}
          {stat(createdCount, 'Recettes crées')}
        </View>
        <View style={styles.stats}>
          {stat(cookedCount, 'Plats réalisés')}
          {stat(average === null ? '—' : average.toFixed(1), 'Note moyenne')}
        </View>
    
        <View style={card}>{setting('Thème sombre', isDark, toggleTheme)} </View>

        <AppText variant="caption" muted>
          Développement
        </AppText>
        <View style={card}>{setting('Simuler des erreurs', simulateErrors, toggleSimulateErrors)}</View>

        <Button variant="outline" label="Se déconnecter" onPress={logout} />
      </View>
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.md, gap: spacing.md },
  identity: { alignItems: 'center', gap: spacing.xs },
  avatar: { width: 80, height: 80, borderRadius: 40, alignItems: 'center', justifyContent: 'center' },
  stats: { flexDirection: 'row', gap: spacing.md },
  card: { padding: spacing.md, borderWidth: 1, borderRadius: radius.md },
  stat: { flex: 1, alignItems: 'center' },
  setting: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
});
