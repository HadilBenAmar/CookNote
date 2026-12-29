import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';

import { mmkv } from '@/store/storage';
import { darkColors, lightColors, type Colors } from './theme';

interface ThemeValue {
  colors: Colors;
  isDark: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const system = useColorScheme();
  // null = suivre le réglage du téléphone. Le choix de l'utilisateur est gardé dans MMKV.
  const [override, setOverride] = useState<boolean | null>(() => mmkv.getBoolean('theme.dark') ?? null);
  const isDark = override ?? system === 'dark';

  const toggleTheme = useCallback(() => {
    mmkv.set('theme.dark', !isDark);
    setOverride(!isDark);
  }, [isDark]);
  const value = useMemo(
    () => ({ colors: isDark ? darkColors : lightColors, isDark, toggleTheme }),
    [isDark, toggleTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeValue {
  const theme = useContext(ThemeContext);
  if (!theme) throw new Error('useTheme doit être utilisé dans ThemeProvider');
  return theme;
}
