import { StyleSheet, TextInput, type TextInputProps } from 'react-native';

import { radius, spacing } from '@/theme/theme';
import { useTheme } from '@/theme/ThemeContext';

export function Input({ style, ...props }: TextInputProps) {
  const { colors } = useTheme();
  return (
    <TextInput
      placeholderTextColor={colors.muted}
      style={[
        styles.input,
        { color: colors.text, backgroundColor: colors.surface, borderColor: colors.border },
        style,
      ]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  input: { borderWidth: 1, borderRadius: radius.sm, padding: spacing.sm + 2, fontSize: 15 },
});
