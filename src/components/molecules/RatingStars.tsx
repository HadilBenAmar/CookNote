import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/atoms/AppText';
import { spacing } from '@/theme/theme';
import { useTheme } from '@/theme/ThemeContext';
import type { Rating } from '@/types';

const VALUES: Rating[] = [1, 2, 3, 4, 5];

interface Props {
  value: Rating;
  /** Absent : affichage seul. */
  onChange?: (value: Rating) => void;
}

export function RatingStars({ value, onChange }: Props) {
  const { colors } = useTheme();
  return (
    <View style={styles.row}>
      {VALUES.map((star) => (
        <Pressable key={star} accessibilityLabel={`Note ${star} sur 5`} disabled={!onChange} onPress={() => onChange?.(star)}>
          <AppText style={[styles.star, { color: colors.primary }]}>{star <= value ? '★' : '☆'}</AppText>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing.xs },
  star: { fontSize: 28 },
});
