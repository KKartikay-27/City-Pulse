import * as WebBrowser from 'expo-web-browser';
import Constants from 'expo-constants';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Linking, Platform, SafeAreaView, Text, TouchableOpacity, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

// Check if we're in Expo Go (WebView doesn't work in Expo Go)
const isExpoGo = Constants.executionEnvironment === 'storeClient';

export default function NewsWebViewScreen() {
  const params = useLocalSearchParams<{ url: string }>();
  const url = Array.isArray(params.url) ? params.url[0] : params.url;
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Handle web platform with expo-web-browser
  useEffect(() => {
    if (Platform.OS === 'web' && url) {
      setLoading(false);
      WebBrowser.openBrowserAsync(url).catch((err) => {
        setError('Failed to open article in browser');
        console.error('WebBrowser error:', err);
      });
    }
  }, [url]);

  if (!url) {
    return (
      <SafeAreaView style={{ flex: 1 }}>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <Text style={{ fontSize: 16, color: '#e63946' }}>No URL provided</Text>
        </View>
      </SafeAreaView>
    );
  }

  // For web platform
  if (Platform.OS === 'web') {
    return (
      <SafeAreaView style={{ flex: 1 }}>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <Text style={{ fontSize: 18, fontWeight: '600', textAlign: 'center', marginBottom: 12 }}>
            Opening article in your browser...
          </Text>
          <Text style={{ fontSize: 14, opacity: 0.7, textAlign: 'center', marginBottom: 24 }}>
            WebView is not supported on web platform. Click below to open the article:
          </Text>
          <TouchableOpacity
            onPress={async () => {
              try {
                await WebBrowser.openBrowserAsync(url);
              } catch (err) {
                // Fallback to Linking if WebBrowser fails
                Linking.openURL(url).catch(console.error);
              }
            }}
            style={{
              backgroundColor: '#0a7ea4',
              paddingHorizontal: 24,
              paddingVertical: 12,
              borderRadius: 8,
            }}
          >
            <Text style={{ color: '#fff', fontSize: 16, fontWeight: '600' }}>Open Article</Text>
          </TouchableOpacity>
          <Text
            style={{ fontSize: 12, color: '#0a7ea4', marginTop: 16, textDecorationLine: 'underline' }}
            onPress={() => Linking.openURL(url)}
          >
            {url.length > 50 ? `${url.substring(0, 50)}...` : url}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  // For native platforms in Expo Go - open in browser
  if (isExpoGo) {
    return (
      <SafeAreaView style={{ flex: 1 }}>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <Text style={{ fontSize: 18, fontWeight: '600', textAlign: 'center', marginBottom: 12 }}>
            Opening article in browser...
          </Text>
          <Text style={{ fontSize: 14, opacity: 0.7, textAlign: 'center', marginBottom: 24 }}>
            WebView is not available in Expo Go. Opening in external browser instead.
          </Text>
          <TouchableOpacity
            onPress={async () => {
              try {
                await WebBrowser.openBrowserAsync(url);
              } catch (err) {
                Linking.openURL(url).catch(console.error);
              }
            }}
            style={{
              backgroundColor: '#0a7ea4',
              paddingHorizontal: 24,
              paddingVertical: 12,
              borderRadius: 8,
            }}
          >
            <Text style={{ color: '#fff', fontSize: 16, fontWeight: '600' }}>Open Article</Text>
          </TouchableOpacity>
          <Text
            style={{ fontSize: 12, color: '#0a7ea4', marginTop: 16, textDecorationLine: 'underline' }}
            onPress={() => Linking.openURL(url)}
          >
            {url.length > 50 ? `${url.substring(0, 50)}...` : url}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  // For native builds with WebView support
  const WebView = require('react-native-webview').default;

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        {loading && (
          <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff', zIndex: 1 }}>
            <ActivityIndicator size="large" />
          </View>
        )}
        {error && (
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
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
        />
      </View>
    </SafeAreaView>
  );
}