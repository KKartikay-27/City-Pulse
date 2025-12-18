import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react';
import type { News } from '../services/newsApi';

type ThemeMode = 'light' | 'dark';

type Ctx = {
  city: string | null;
  setCity: (c: string) => void;
  bookmarks: News[];
  toggleBookmark: (n: News) => void;
  isBookmarked: (url: string) => boolean;
  themeMode: ThemeMode;
  toggleTheme: () => void;
};

const AppContext = createContext<Ctx | null>(null);

const CITY_KEY = 'cityPulse:city';
const BM_KEY = 'cityPulse:bookmarks';
const THEME_KEY = 'cityPulse:theme';

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [city, setCityState] = useState<string | null>(null);
  const [bookmarks, setBookmarks] = useState<News[]>([]);
  const [themeMode, setThemeMode] = useState<ThemeMode>('dark');

  useEffect(() => {
    (async () => {
      try {
        const c = await AsyncStorage.getItem(CITY_KEY);
        const b = await AsyncStorage.getItem(BM_KEY);
        const t = await AsyncStorage.getItem(THEME_KEY);

        if (c) setCityState(c);
        else setCityState('New Delhi');

        if (b) setBookmarks(JSON.parse(b));

        if (t === 'light' || t === 'dark') setThemeMode(t);
      } catch {}
    })();
  }, []);

  const setCity = (c: string) => {
    setCityState(c);
    AsyncStorage.setItem(CITY_KEY, c).catch(() => {});
  };

  const toggleTheme = () => {
    setThemeMode(prev => {
      const next = prev === 'dark' ? 'light' : 'dark';
      AsyncStorage.setItem(THEME_KEY, next).catch(() => {});
      return next;
    });
  };

  const isBookmarked = (url: string) =>
    bookmarks.some(b => b.url === url);

  const toggleBookmark = (n: News) => {
    setBookmarks(prev => {
      const exists = prev.some(b => b.url === n.url);
      const next = exists
        ? prev.filter(b => b.url !== n.url)
        : [n, ...prev];

      AsyncStorage.setItem(BM_KEY, JSON.stringify(next)).catch(() => {});
      return next;
    });
  };

  return (
    <AppContext.Provider
      value={{
        city,
        setCity,
        bookmarks,
        toggleBookmark,
        isBookmarked,
        themeMode,
        toggleTheme,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
