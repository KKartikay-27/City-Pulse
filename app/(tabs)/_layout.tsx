import { Tabs } from 'expo-router';
import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Colors } from '@/constants/theme';
import { useApp } from '../../src/context/AppContext';

export default function TabLayout() {
  const { themeMode } = useApp();
  const theme = Colors[themeMode];

  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        // ⬆️ push tab bar slightly up
        tabBarStyle: {
          backgroundColor: theme.background,
          // marginBottom: 1,
          marginTop: 2,
          height: 64,
          paddingTop: 2,
          borderTopColor: themeMode === 'dark' ? '#333' : '#e5e5e5',
        },

        tabBarActiveTintColor: theme.tint,
        tabBarInactiveTintColor: theme.tabIconDefault,
      }}
    >
      {/* NEWS */}
      <Tabs.Screen
        name="news"
        options={{
          tabBarLabel: () => null,
          tabBarIcon: ({ color, focused }) => (
            <View style={{ alignItems: 'center' }}>
              <Ionicons
                name={focused ? 'newspaper' : 'newspaper-outline'}
                size={22}
                color={color}
              />
              <Text style={{ fontSize: 11, color, marginTop: 2 }}>
                News
              </Text>
            </View>
          ),
        }}
      />

      {/* BOOKMARKS */}
      <Tabs.Screen
        name="bookmarks"
        options={{
          tabBarLabel: () => null,
          tabBarIcon: ({ color, focused }) => (
            <View style={{ alignItems: 'center' }}>
              <Ionicons
                name={focused ? 'bookmark' : 'bookmark-outline'}
                size={22}
                color={color}
              />
              <Text style={{ fontSize: 11, color, marginTop: 2 }}>
                Bookmarks
              </Text>
            </View>
          ),
        }}
      />

      {/* ALERTS */}
      <Tabs.Screen
        name="alerts"
        options={{
          tabBarLabel: () => null,
          tabBarIcon: ({ color, focused }) => (
            <View style={{ alignItems: 'center' }}>
              <Ionicons
                name={focused ? 'notifications' : 'notifications-outline'}
                size={22}
                color={color}
              />
              <Text style={{ fontSize: 11, color, marginTop: 2 }}>
                Alerts
              </Text>
            </View>
          ),
        }}
      />
    </Tabs>
  );
}
