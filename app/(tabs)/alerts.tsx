import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React, { useMemo } from 'react';
import { FlatList, SafeAreaView, Text, View } from 'react-native';
import { useApp } from '../../src/context/AppContext';
import { alerts } from '../../src/data/alerts';

export default function EmergencyAlertsScreen() {
  const { city } = useApp();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];
  const data = useMemo(() => alerts.filter(a => !a.city || a.city === city), [city]);

  const colorFor = (sev: string) => {
    if (sev === 'critical') return colorScheme === 'dark' ? '#4a1f1f' : '#fdecea';
    if (sev === 'warning') return colorScheme === 'dark' ? '#3d2a1a' : '#fff4e5';
    return colorScheme === 'dark' ? '#1a2332' : '#ecf5ff';
  };
  const borderFor = (sev: string) => {
    if (sev === 'critical') return '#e53935';
    if (sev === 'warning') return '#fb8c00';
    return '#1e88e5';
  };

  if (data.length === 0) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <Text style={{ fontSize: 16, color: theme.text, opacity: 0.7 }}>
            No alerts for {city} at this time.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
      <FlatList
        contentContainerStyle={{ padding: 12, gap: 12 }}
        data={data}
        keyExtractor={(i) => i.id}
        style={{ backgroundColor: theme.background }}
        renderItem={({ item }) => (
          <View style={{
            padding: 12,
            borderWidth: 1,
            borderColor: borderFor(item.severity),
            backgroundColor: colorFor(item.severity),
            borderRadius: 10,
          }}>
            <Text style={{ fontWeight: '700', color: theme.text }}>{item.title}</Text>
            <Text style={{ marginTop: 4, color: theme.text, opacity: 0.9 }}>{item.description}</Text>
            <Text style={{ marginTop: 6, color: theme.text, opacity: 0.6, fontSize: 12 }}>
              {new Date(item.time).toLocaleString()}
            </Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}
