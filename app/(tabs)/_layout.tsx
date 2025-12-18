import { Tabs } from 'expo-router';
import React from 'react';
import { View, Text, TouchableOpacity, Button } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../../src/context/AppContext';
import { Colors } from '@/constants/theme';
import { useRouter } from 'expo-router';

export default function TabLayout() {
  const { themeMode, toggleTheme, city } = useApp();
  const theme = Colors[themeMode];
  const router = useRouter();

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      {/* Global Header */}
      <View
        style={{
          padding: 12,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: theme.background,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 3,
          zIndex: 1,
        }}
      >
        <Text style={{ fontSize: 18, fontWeight: '600', color: theme.text }}>
          {city} • City Pulse
        </Text>

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <TouchableOpacity onPress={toggleTheme}>
            <Ionicons
              name={themeMode === 'dark' ? 'sunny-outline' : 'moon-outline'}
              size={22}
              color={theme.tint}
            />
          </TouchableOpacity>

          <Button title="City" onPress={() => router.push('/city')} />
        </View>
      </View>

      {/* Tabs */}
      <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.background,
          height: 55,
          paddingTop: 8,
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
          headerRight: () => (
            <TouchableOpacity onPress={toggleTheme} style={{ marginRight: 16 }}>
              <Ionicons
                name={themeMode === 'dark' ? 'sunny-outline' : 'moon-outline'}
                size={22}
                color={theme.tint}
              />
            </TouchableOpacity>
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
    </View>
  );
}
