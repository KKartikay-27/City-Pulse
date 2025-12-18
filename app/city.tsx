import { Colors } from '@/constants/theme';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Button, Text, TextInput, View } from 'react-native';
import { useApp } from '../src/context/AppContext';

function isValidCityName(city: string): boolean {
  const trimmed = city.trim();
  if (!trimmed || trimmed.length < 3) return false;
  if (!/[a-zA-Z]/.test(trimmed)) return false;
  if (trimmed.length > 50) return false;

  const firstChar = trimmed[0].toLowerCase();
  if (trimmed.split('').every(c => c.toLowerCase() === firstChar)) {
    return false;
  }

  const uniqueChars = new Set(
    trimmed.toLowerCase().replace(/[^a-z0-9]/g, '')
  );
  if (uniqueChars.size < 2) return false;

  const letterCount = (trimmed.match(/[a-zA-Z]/g) || []).length;
  if (letterCount < trimmed.length * 0.5) return false;

  return true;
}

export default function CitySelectorScreen() {
  const { city, setCity, themeMode } = useApp();
  const theme = Colors[themeMode];

  const [value, setValue] = useState(city || '');
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();

  const handleSave = () => {
    const trimmed = value.trim();

    if (!trimmed) {
      setError('City name cannot be empty');
      return;
    }

    if (!isValidCityName(trimmed)) {
      setError('Please enter a valid city name');
      return;
    }

    setError(null);
    setCity(trimmed);
    router.back();
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <View style={{ flex: 1, padding: 16, gap: 12 }}>
        <Text style={{ fontSize: 18, fontWeight: '600', color: theme.text }}>
          Choose your city
        </Text>

        <TextInput
          value={value}
          onChangeText={(text) => {
            setValue(text);
            setError(null);
          }}
          placeholder="Enter city name (e.g., New Delhi, Mumbai)"
          placeholderTextColor={themeMode === 'dark' ? '#9BA1A6' : '#687076'}
          style={{
            borderWidth: 1,
            borderColor: error
              ? '#e63946'
              : themeMode === 'dark'
              ? '#333'
              : '#ddd',
            borderRadius: 8,
            padding: 12,

            // ✅ THE REAL FIX
            backgroundColor: theme.background,
            color: theme.text,
          }}
        />

        {error && (
          <Text style={{ color: '#e63946', fontSize: 14 }}>
            {error}
          </Text>
        )}

        <Button title="Save" onPress={handleSave} />
      </View>
    </View>
  );
}
