import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/atoms/AppText';
import { Button } from '@/components/atoms/Button';
import { spacing } from '@/theme/theme';

interface Props {
  error: string | null;
  onRetry: () => void;
}

/** Affiché tant que les données ne sont pas là : chargement ou erreur avec Réessayer. */
export function StateView({ error, onRetry }: Props) {
  return (
    <View style={styles.box}>
      {error ? (
        <>
          <AppText>{error}</AppText>
          <Button label="Réessayer" onPress={onRetry} />
        </>
      ) : (
        <ActivityIndicator size="large" />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { padding: spacing.md, gap: spacing.sm },
});
