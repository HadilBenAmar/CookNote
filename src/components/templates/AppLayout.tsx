import { StatusBar } from 'expo-status-bar';
import type { ReactNode } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Header } from '@/components/organisms/Header';
import { useTheme } from '@/theme/ThemeContext';

interface Props {
  title: string;
  /** À laisser à false si l'écran contient déjà une FlatList. */
  scroll?: boolean;
  back?: boolean;
  profile?: boolean;
  /** Pour les écrans sans barre d'onglets : protège aussi le bas. */
  safeBottom?: boolean;
  /** Centre le contenu verticalement (avec `scroll`). */
  centered?: boolean;
  children: ReactNode;
}

export function AppLayout({ title, scroll = false, back, profile, safeBottom = false, centered = false, children }: Props) {
  const { colors, isDark } = useTheme();
  return (
    <SafeAreaView
      edges={safeBottom ? ['top', 'left', 'right', 'bottom'] : ['top', 'left', 'right']}
      style={[styles.flex, { backgroundColor: colors.background }]}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Header title={title} back={back} profile={profile} />
      <KeyboardAvoidingView style={styles.flex} behavior="padding">
        {scroll ? <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={centered && styles.centered}>
            {children}
          </ScrollView> : children}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  centered: { flexGrow: 1, justifyContent: 'center' },
});
