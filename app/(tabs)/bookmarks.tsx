import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, Image, Text, TouchableOpacity, View } from 'react-native';
import { useApp } from '../../src/context/AppContext';

export default function BookmarksScreen() {
  const { bookmarks, toggleBookmark } = useApp();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  if (bookmarks.length === 0) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16, backgroundColor: theme.background }}>
        <Text style={{ fontSize: 16, color: theme.text, opacity: 0.7 }}>No bookmarks yet.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={bookmarks}
      keyExtractor={(item) => item.url}
      style={{ backgroundColor: theme.background }}
      renderItem={({ item }) => (
        <TouchableOpacity
          onPress={() => router.push({ pathname: '/webview', params: { url: item.url } })}
          style={{
            padding: 12,
            borderBottomWidth: 1,
            borderBottomColor: colorScheme === 'dark' ? '#333' : '#eee',
            gap: 8,
            backgroundColor: theme.background,
          }}
        >
          {item.image ? (
            <Image source={{ uri: item.image }} style={{ width: '100%', height: 180, borderRadius: 8 }} />
          ) : null}
          <Text style={{ fontWeight: '700', color: theme.text }}>{item.title}</Text>
          <Text numberOfLines={2} style={{ color: theme.text, opacity: 0.7 }}>{item.description}</Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 }}>
            <Text style={{ color: theme.text, opacity: 0.6, fontSize: 12 }}>{item.source}</Text>
            <TouchableOpacity onPress={() => toggleBookmark(item)}>
              <Text style={{ color: '#e63946' }}>Remove</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      )}
    />
  );
}
