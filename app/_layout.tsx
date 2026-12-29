import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { useAuthStore } from '@/store/useAuthStore';
import { useFavoritesStore } from '@/store/useFavoritesStore';
import { useJournalStore } from '@/store/useJournalStore';
import { useRecipesStore } from '@/store/useRecipesStore';
import { useShoppingStore } from '@/store/useShoppingStore';
import { ThemeProvider } from '@/theme/ThemeContext';

void SplashScreen.preventAutoHideAsync();

const stores = [useAuthStore, useFavoritesStore, useRecipesStore, useShoppingStore, useJournalStore];
const allHydrated = () => stores.every((store) => store.persist.hasHydrated());

/** Vrai quand tous les stores persistés ont été relus depuis MMKV. */
function useHydrated() {
  const [hydrated, setHydrated] = useState(allHydrated);
  useEffect(() => {
    const check = () => setHydrated(allHydrated());
    const unsubscribers = stores.map((store) => store.persist.onFinishHydration(check));
    check();
    return () => unsubscribers.forEach((unsubscribe) => unsubscribe());
  }, []);
  return hydrated;
}

export default function RootLayout() {
  const hydrated = useHydrated();
  const isLoggedIn = useAuthStore((s) => s.userId !== null);

  useEffect(() => {
    if (hydrated) void SplashScreen.hideAsync();
  }, [hydrated]);

  if (!hydrated) return null;

  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Protected guard={isLoggedIn}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="profile" />
            <Stack.Screen name="recipe/[id]" />
            <Stack.Screen name="recipe-form" />
            <Stack.Screen name="journal-new" />
            <Stack.Screen name="entry/[id]" />
            <Stack.Screen name="scan" options={{ presentation: 'modal' }} />
          </Stack.Protected>
          <Stack.Protected guard={!isLoggedIn}>
            <Stack.Screen name="(auth)" />
          </Stack.Protected>
        </Stack>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
