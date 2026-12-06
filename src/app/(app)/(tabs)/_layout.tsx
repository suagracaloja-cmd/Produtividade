import React from 'react';
import type { ColorValue } from 'react-native';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/theme/ThemeProvider';

type IconName = React.ComponentProps<typeof Ionicons>['name'];
/** Ícone da aba: a cor vem do navegador (ativa/inativa), então já respeita o tema. */
const tab = (name: IconName, active: IconName) =>
  function TabIcon({ color, focused, size }: { color: ColorValue; focused: boolean; size: number }) {
    return <Ionicons name={focused ? active : name} size={size} color={color as string} />;
  };

export default function TabsLayout() {
  const { colors, fonts } = useTheme();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
        tabBarLabelStyle: { fontFamily: fonts.medium, fontSize: 11.5 },
        sceneStyle: { backgroundColor: colors.bg },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Início', tabBarIcon: tab('home-outline', 'home'), tabBarButtonTestID: 'tab-home' }} />
      <Tabs.Screen name="learn" options={{ title: 'Aprender', tabBarIcon: tab('school-outline', 'school'), tabBarButtonTestID: 'tab-learn' }} />
      <Tabs.Screen name="news" options={{ title: 'Notícias', tabBarIcon: tab('newspaper-outline', 'newspaper'), tabBarButtonTestID: 'tab-news' }} />
      <Tabs.Screen name="tutor" options={{ title: 'Professor IA', tabBarIcon: tab('sparkles-outline', 'sparkles'), tabBarButtonTestID: 'tab-tutor' }} />
      <Tabs.Screen name="profile" options={{ title: 'Perfil', tabBarIcon: tab('person-outline', 'person'), tabBarButtonTestID: 'tab-profile' }} />
    </Tabs>
  );
}
