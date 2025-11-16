const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080';

export interface Continent {
  id: number;
  name: string;
  created_at?: string;
  updated_at?: string;
}

export interface Article {
  id: number;
  title: string;
  slug: string;
  summary: string;
  content: string;
  source_language_id: number;
  source_language?: Language;
  continent_id?: number;
  continent?: Continent;
  people_id?: number;
  people?: any;
  civilization_id?: number;
  civilization?: any;
  religion_id?: number;
  religion?: any;
  created_at?: string;
  updated_at?: string;
}

export interface Language {
  id: number;
  name: string;
  iso_code: string;
  script: string;
  family: string;
  description?: string;
}

async function fetchAPI<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`);
  }

  return response.json();
}

export async function getContinents(): Promise<Continent[]> {
  return fetchAPI<Continent[]>('/api/v1/continents');
}

export async function getContinent(id: number): Promise<Continent> {
  return fetchAPI<Continent>(`/api/v1/continents/${id}`);
}

export async function getArticles(continentId?: number): Promise<Article[]> {
  const endpoint = continentId 
    ? `/api/v1/articles?continent_id=${continentId}`
    : '/api/v1/articles';
  return fetchAPI<Article[]>(endpoint);
}

export async function getArticle(id: number, lang?: string): Promise<Article> {
  const endpoint = lang
    ? `/api/v1/articles/${id}?lang=${lang}`
    : `/api/v1/articles/${id}`;
  return fetchAPI<Article>(endpoint);
}

