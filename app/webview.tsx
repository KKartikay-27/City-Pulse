import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Linking, Platform, Text, TouchableOpacity, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as WebBrowser from 'expo-web-browser';

const isExpoGo = Platform.OS !== 'web' && process.env.EXPO_RUNTIME === 'storeClient';

export default function NewsWebViewScreen() {
  const params = useLocalSearchParams<{ url: string }>();
  const url = Array.isArray(params.url) ? params.url[0] : params.url;

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Open in browser for web
  useEffect(() => {
    if (Platform.OS === 'web' && url) {
      WebBrowser.openBrowserAsync(url).catch(console.error);
    }
  }, [url]);

  if (!url) {
    return (
      <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 }}>
        <Text style={{ fontSize: 16, color: '#e63946' }}>No URL provided</Text>
      </SafeAreaView>
    );
  }

  // For web or Expo Go fallback
  if (Platform.OS === 'web' || isExpoGo) {
    return (
      <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: '#f5f5f5' }}>
        <Text style={{ fontSize: 18, fontWeight: '600', textAlign: 'center', marginBottom: 12 }}>
          Opening article in your browser...
        </Text>
        <TouchableOpacity
          onPress={async () => {
            try {
              await WebBrowser.openBrowserAsync(url);
            } catch {
              Linking.openURL(url).catch(console.error);
            }
          }}
          style={{
            backgroundColor: '#0a7ea4',
            paddingVertical: 12,
            paddingHorizontal: 24,
            borderRadius: 8,
          }}
        >
          <Text style={{ color: '#fff', fontSize: 16, fontWeight: '600' }}>Open Article</Text>
        </TouchableOpacity>
        <Text
          style={{ fontSize: 12, color: '#0a7ea4', marginTop: 16, textDecorationLine: 'underline', textAlign: 'center' }}
          onPress={() => Linking.openURL(url)}
        >
          {url.length > 50 ? `${url.substring(0, 50)}...` : url}
        </Text>
      </SafeAreaView>
    );
  }

  // Native WebView for standalone iOS/Android
  const WebView = require('react-native-webview').default;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={{ flex: 1 }}>
        {loading && (
          <View style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'rgba(255,255,255,0.9)',
            zIndex: 10,
          }}>
            <ActivityIndicator size="large" color="#0a7ea4" />
          </View>
        )}
        {error && (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 }}>
            <Text style={{ fontSize: 16, color: '#e63946', textAlign: 'center' }}>{error}</Text>
          </View>
        )}
        <WebView
          source={{ uri: url }}
          startInLoadingState
          onLoadStart={() => {
            setLoading(true);
            setError(null);
          }}
          onLoadEnd={() => setLoading(false)}
          onError={(syntheticEvent: any) => {
            const { nativeEvent } = syntheticEvent;
            setError(`Failed to load page: ${nativeEvent.description || 'Unknown error'}`);
            setLoading(false);
          }}
          style={{ flex: 1 }}
        />
      </View>
    </SafeAreaView>
  );
}
