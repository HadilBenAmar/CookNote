import { Pressable, StyleSheet, Text } from 'react-native';

import { spacing } from '@/theme/theme';
import { useTheme } from '@/theme/ThemeContext';

interface Props {
  label: string;
  selected?: boolean;
  onPress?: () => void;
}

export function Badge({ label, selected = false, onPress }: Props) {
  const { colors } = useTheme();
  return (
    <Pressable
      disabled={!onPress}
      onPress={onPress}
      style={[
        styles.badge,
        { borderColor: colors.border, backgroundColor: selected ? colors.primary : colors.surface },
      ]}
    >
      <Text style={{ color: selected ? colors.onPrimary : colors.muted, fontSize: 13 }}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    alignSelf: 'flex-start',
  },
});
