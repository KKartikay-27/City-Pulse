import { Tabs } from 'expo-router';
import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../../src/context/AppContext';
import { Colors } from '@/constants/theme';

export default function TabLayout() {
  const { themeMode } = useApp();
  const theme = Colors[themeMode];

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.background,
          height: 55,           
          paddingTop: 8,
          // paddingBottom: 6,
          borderTopColor: themeMode === 'dark' ? '#333' : '#e5e5e5',
        },
        tabBarItemStyle: { justifyContent: 'center', alignItems: 'center' },
        tabBarActiveTintColor: theme.tint,
        tabBarInactiveTintColor: theme.tabIconDefault,
      }}
    >
      <Tabs.Screen
        name="news"
        options={{
          tabBarLabel: () => null,
          tabBarIcon: ({ color, focused }) => (
            <View style={{ alignItems: 'center', minWidth: 50 }}>
              <Ionicons name={focused ? 'newspaper' : 'newspaper-outline'} size={22} color={color} />
              <Text style={{ fontSize: 11, color, marginTop: 2, textAlign: 'center' }}>News</Text>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="bookmarks"
        options={{
          tabBarLabel: () => null,
          tabBarIcon: ({ color, focused }) => (
            <View style={{ alignItems: 'center', minWidth: 50 }}>
              <Ionicons name={focused ? 'bookmark' : 'bookmark-outline'} size={22} color={color} />
              <Text style={{ fontSize: 11, color, marginTop: 2, textAlign: 'center' }}>Bookmarks</Text>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="alerts"
        options={{
          tabBarLabel: () => null,
          tabBarIcon: ({ color, focused }) => (
            <View style={{ alignItems: 'center', minWidth: 50 }}>
              <Ionicons name={focused ? 'notifications' : 'notifications-outline'} size={22} color={color} />
              <Text style={{ fontSize: 11, color, marginTop: 2, textAlign: 'center' }}>Alerts</Text>
            </View>
          ),
        }}
      />
    </Tabs>
  );
}
