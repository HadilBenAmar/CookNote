import { Tabs } from 'expo-router';
import { Text } from 'react-native';

import { useTheme } from '@/theme/ThemeContext';

const icon = (emoji: string) => () => <Text style={{ fontSize: 20 }}>{emoji}</Text>;

export default function TabsLayout() {
  const { colors } = useTheme();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
      }}

    >
      <Tabs.Screen name="(discover)"  options={{ title: 'Découvrir', tabBarIcon: icon('🔍'), animation:'fade' }} />
      <Tabs.Screen name="my-recipes" options={{ title: 'Mes recettes', tabBarIcon: icon('❤️'), animation:'fade' }} />
      <Tabs.Screen name="shopping" options={{ title: 'Courses', tabBarIcon: icon('🛒'), animation:'fade' }} />
      <Tabs.Screen name="journal" options={{ title: 'Carnet', tabBarIcon: icon('📓'), animation:'fade' }} />
    </Tabs>
  );
}
