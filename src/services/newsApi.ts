import axios from 'axios';
import Constants from 'expo-constants';

export type News = {
  title: string;
  description: string;
  image: string;
  url: string;
  date: string;
  source?: string;
};

const apiKey = (Constants.expoConfig as any)?.extra?.NEWS_API_KEY || '';

const api = axios.create({
  baseURL: 'https://gnews.io/api/v4',
  timeout: 15000,
});

function isValidCityName(city: string): boolean {
  const trimmed = city.trim();

  if (!trimmed) return false;
  if (trimmed.length < 3) return false;
  if (!/[a-zA-Z]/.test(trimmed)) return false;

  return true;
}

export async function fetchCityNews(city: string): Promise<News[]> {
  try {
    if (!apiKey) {
      throw new Error('NEWS_API_KEY is missing');
    }

    if (!isValidCityName(city)) {
      throw new Error('Please enter a valid city name');
    }

    const query = `${city.trim()} city news`;

    const response = await api.get('/search', {
      params: {
        q: query,
        lang: 'en',
        max: 10,
        token: apiKey,
      },
    });

    const articles = response.data?.articles || [];

    return articles.map((a: any) => ({
      title: a.title,
      description: a.description,
      image: a.image,
      url: a.url,
      date: a.publishedAt,
      source: a.source?.name,
    }));
  } catch (error: any) {
    if (error.response) {
      if (error.response.status === 400) {
        throw new Error('Bad request. Please try another city name.');
      }
      if (error.response.status === 429) {
        throw new Error('Too many requests. Please try again later.');
      }
      throw new Error('Failed to load news from server.');
    }

    throw new Error('Network error. Please check your internet connection.');
  }
}
