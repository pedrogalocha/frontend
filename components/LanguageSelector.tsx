'use client';

import { useRouter, useSearchParams } from 'next/navigation';

const LANGUAGES = [
  { code: 'pt', name: 'Português' },
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español' },
  { code: 'zh', name: '中文' },
];

interface LanguageSelectorProps {
  currentLang?: string;
  articleId: number;
}

export default function LanguageSelector({ currentLang, articleId }: LanguageSelectorProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleLanguageChange = (langCode: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('lang', langCode);
    router.push(`/articles/${articleId}?${params.toString()}`);
  };

  return (
    <div className="mb-6">
      <label htmlFor="language" className="block text-sm font-medium text-gray-700 mb-2">
        Idioma / Language:
      </label>
      <select
        id="language"
        value={currentLang || 'pt'}
        onChange={(e) => handleLanguageChange(e.target.value)}
        className="block w-full max-w-xs px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
      >
        {LANGUAGES.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {lang.name}
          </option>
        ))}
      </select>
    </div>
  );
}

