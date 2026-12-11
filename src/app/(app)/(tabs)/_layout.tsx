import React from 'react';
import type { ColorValue } from 'react-native';
import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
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
  const insets = useSafeAreaInsets();
  // Altura explícita: com os 49 do padrão o item fica com ~45 px úteis e o rótulo (linha de 15 px) sobra só 7 px e é cortado quando não há inset
  // inferior (web e Android com botões). Medido no navegador: ícone 27 px + rótulo 15 px + ~11 px de padding do item = ~53 px úteis.
  const tabBarHeight = 64 + insets.bottom;
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border, height: tabBarHeight, paddingTop: 4, paddingBottom: Math.max(insets.bottom, 6) },
        tabBarLabelStyle: { fontFamily: fonts.medium, fontSize: 11.5, lineHeight: 15 },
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
