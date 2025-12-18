import { Colors } from '@/constants/theme';
import { useRouter } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Button,
  FlatList,
  Image,
  RefreshControl,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { useApp } from '../../src/context/AppContext';
import { fetchCityNews, News } from '../../src/services/newsApi';

export default function NewsScreen() {
  const router = useRouter();
  const {
    city,
    toggleBookmark,
    isBookmarked,
    themeMode,
    toggleTheme,
  } = useApp();

  const [items, setItems] = useState<News[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const theme = Colors[themeMode];

  const load = useCallback(async () => {
    if (!city) return;

    setLoading(true);
    setError(null);

    try {
      const data = await fetchCityNews(city);
      setItems(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load news');
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, [city]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      {/* Header */}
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

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <TouchableOpacity
            onPress={toggleTheme}
            style={{ marginTop: 2 }}
          >
            <Ionicons
              name={themeMode === 'dark' ? 'sunny-outline' : 'moon-outline'}
              size={22}
              color={theme.tint}
            />
          </TouchableOpacity>

          <Button title="City" onPress={() => router.push('/city')} />
        </View>
      </View>

      {/* Loading */}
      {loading && items.length === 0 && (
        <ActivityIndicator size="large" color={theme.tint} style={{ marginTop: 20 }} />
      )}

      {/* Error */}
      {!loading && error && (
        <View style={{ alignItems: 'center', marginTop: 20 }}>
          <Text style={{ color: '#e63946' }}>{error}</Text>
          <Button title="Retry" onPress={load} />
        </View>
      )}

      {/* List */}
      <FlatList
        data={items}
        keyExtractor={(item) => item.url}
        style={{ backgroundColor: theme.background, marginTop: 4 }}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={load} />
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() =>
              router.push({ pathname: '/webview', params: { url: item.url } })
            }
            style={{
              padding: 12,
              borderBottomWidth: 1,
              borderBottomColor: themeMode === 'dark' ? '#333' : '#eee',
            }}
          >
            {item.image && (
              <Image
                source={{ uri: item.image }}
                style={{ width: '100%', height: 180, borderRadius: 8, marginBottom: 8 }}
              />
            )}

            <Text style={{ fontWeight: '700', color: theme.text }}>
              {item.title}
            </Text>

            <Text numberOfLines={2} style={{ color: theme.text, opacity: 0.7 }}>
              {item.description}
            </Text>

            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: 6,
              }}
            >
              <Text style={{ fontSize: 12, opacity: 0.6, color: theme.text }}>
                {item.source}
              </Text>

              <TouchableOpacity onPress={() => toggleBookmark(item)}>
                <Ionicons
                  name={isBookmarked(item.url) ? 'bookmark' : 'bookmark-outline'}
                  size={22}
                  color={isBookmarked(item.url) ? '#e63946' : theme.tint}
                />
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
