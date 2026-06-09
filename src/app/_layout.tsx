import { Tabs } from 'expo-router';
import { Text } from 'react-native';

import { colors } from '@/theme';
import { ui } from '@/content/de';

function TabIcon({ emoji, focused }: { emoji: string; focused: boolean }) {
  return <Text style={{ fontSize: 22, opacity: focused ? 1 : 0.55 }}>{emoji}</Text>;
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.skyDeep,
        tabBarInactiveTintColor: colors.inkSoft,
        tabBarStyle: {
          backgroundColor: colors.white,
          borderTopColor: colors.line,
          height: 86,
          paddingTop: 8,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '800', marginTop: 2 },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: ui.tabs.start,
          tabBarIcon: ({ focused }) => <TabIcon emoji="🏠" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="spiele"
        options={{
          title: ui.tabs.matches,
          tabBarIcon: ({ focused }) => <TabIcon emoji="⚽" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="pass"
        options={{
          title: ui.tabs.passport,
          tabBarIcon: ({ focused }) => <TabIcon emoji="🛂" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="karte"
        options={{
          title: ui.tabs.map,
          tabBarIcon: ({ focused }) => <TabIcon emoji="🗺️" focused={focused} />,
        }}
      />
      {/* TEMPORÄR: Schrift-Vergleich – nach Entscheidung wieder entfernen */}
      <Tabs.Screen
        name="fonts"
        options={{
          title: 'Schrift',
          tabBarIcon: ({ focused }) => <TabIcon emoji="🔤" focused={focused} />,
        }}
      />
    </Tabs>
  );
}
