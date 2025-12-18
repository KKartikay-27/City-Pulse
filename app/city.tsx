import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Button, SafeAreaView, Text, TextInput, View } from 'react-native';
import { useApp } from '../src/context/AppContext';

function isValidCityName(city: string): boolean {
  const trimmed = city.trim();
  // Must be at least 3 characters (reject "uu", "aa", etc.)
  if (!trimmed || trimmed.length < 3) return false;
  // Check if it contains at least some letters (not just numbers/special chars)
  if (!/[a-zA-Z]/.test(trimmed)) return false;
  // Check if it's not too long (reasonable city name length)
  if (trimmed.length > 50) return false;
  // Reject single repeated characters (like "uuu", "aaa", "111")
  const firstChar = trimmed[0].toLowerCase();
  if (trimmed.split('').every(char => char.toLowerCase() === firstChar)) {
    return false;
  }
  // Must have at least 2 different characters
  const uniqueChars = new Set(trimmed.toLowerCase().replace(/[^a-z0-9]/g, ''));
  if (uniqueChars.size < 2) return false;
  // Reject if it's mostly numbers (at least 50% should be letters)
  const letterCount = (trimmed.match(/[a-zA-Z]/g) || []).length;
  if (letterCount < trimmed.length * 0.5) return false;
  return true;
}

export default function CitySelectorScreen() {
  const { city, setCity } = useApp();
  const [value, setValue] = useState(city || '');
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  const handleSave = () => {
    const trimmed = value.trim();
    if (!trimmed) {
      setError('City name cannot be empty');
      return;
    }
    if (!isValidCityName(trimmed)) {
      setError('Please enter a valid city name (at least 3 characters, with different letters)');
      return;
    }
    setError(null);
    setCity(trimmed);
    router.back();
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
      <View style={{ flex: 1, padding: 16, gap: 12, backgroundColor: theme.background }}>
        <Text style={{ fontSize: 18, fontWeight: '600', color: theme.text }}>Choose your city</Text>
        <TextInput
          value={value}
          onChangeText={(text) => {
            setValue(text);
            setError(null); // Clear error when user types
          }}
          placeholder="Enter city name (e.g., New Delhi, Mumbai)"
          placeholderTextColor={colorScheme === 'dark' ? '#9BA1A6' : '#687076'}
          style={{
            borderWidth: 1,
            borderColor: error ? '#e63946' : (colorScheme === 'dark' ? '#333' : '#ddd'),
            borderRadius: 8,
            padding: 12,
            backgroundColor: colorScheme === 'dark' ? '#1a1a1a' : '#fff',
            color: theme.text,
          }}
        />
        {error && (
          <Text style={{ color: '#e63946', fontSize: 14 }}>{error}</Text>
        )}
        <Button
          title="Save"
          onPress={handleSave}
        />
      </View>
    </SafeAreaView>
  );
}
