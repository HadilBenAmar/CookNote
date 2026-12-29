import { Text, type TextProps } from 'react-native';

import { typography } from '@/theme/theme';
import { useTheme } from '@/theme/ThemeContext';

interface Props extends TextProps {
  variant?: keyof typeof typography;
  muted?: boolean;
}

export function AppText({ variant = 'body', muted = false, style, ...props }: Props) {
  const { colors } = useTheme();
  return (
    <Text style={[typography[variant], { color: muted ? colors.muted : colors.text }, style]} {...props} />
  );
}
