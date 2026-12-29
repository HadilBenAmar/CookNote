import { Pressable, StyleSheet, Text } from 'react-native';

import { radius, spacing } from '@/theme/theme';
import { useTheme } from '@/theme/ThemeContext';

interface Props {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'outline';
}

export function Button({ label, onPress, variant = 'primary' }: Props) {
  const { colors } = useTheme();
  const isPrimary = variant === 'primary';
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { borderColor: colors.primary, backgroundColor: isPrimary ? colors.primary : 'transparent' },
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.label, { color: isPrimary ? colors.onPrimary : colors.primary }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { borderWidth: 1, borderRadius: radius.sm, padding: spacing.sm + 2, alignItems: 'center' },
  pressed: { opacity: 0.7 },
  label: { fontWeight: '600' },
});
