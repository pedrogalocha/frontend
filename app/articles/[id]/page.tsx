import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getArticle } from '@/lib/apiClient';
import Breadcrumb from '@/components/Breadcrumb';
import LanguageSelector from '@/components/LanguageSelector';

interface PageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ lang?: string }>;
}

export default async function ArticlePage({ params, searchParams }: PageProps) {
  const { id } = await params;
  const { lang } = await searchParams;
  const articleId = parseInt(id);

  if (isNaN(articleId)) {
    notFound();
  }

  let article;
  try {
    article = await getArticle(articleId, lang);
  } catch (error) {
    console.error('Error fetching article:', error);
    notFound();
  }

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
  ];

  if (article.continent) {
    breadcrumbItems.push({
      label: article.continent.name,
      href: `/continents/${article.continent.id}`,
    });
  }

  breadcrumbItems.push({ label: article.title });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Breadcrumb items={breadcrumbItems} />

        <LanguageSelector currentLang={lang} articleId={articleId} />

        <article className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {article.title}
          </h1>

          {article.source_language && (
            <div className="mb-4 text-sm text-gray-500">
              Idioma original: {article.source_language.name} ({article.source_language.iso_code})
            </div>
          )}

          <div className="prose max-w-none mb-6">
            <p className="text-xl text-gray-700 leading-relaxed">
              {article.summary}
            </p>
          </div>

          <div className="prose max-w-none mt-8">
            <div className="text-gray-800 whitespace-pre-wrap leading-relaxed">
              {article.content}
            </div>
          </div>

          {article.continent && (
            <div className="mt-8 pt-6 border-t border-gray-200">
              <Link
                href={`/continents/${article.continent.id}`}
                className="text-blue-600 hover:text-blue-800"
              >
                ← Voltar para {article.continent.name}
              </Link>
            </div>
          )}
        </article>
      </div>
    </div>
  );
}

