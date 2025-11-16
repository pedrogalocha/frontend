import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getContinent, getArticles } from '@/lib/apiClient';
import ArticleCard from '@/components/ArticleCard';
import Breadcrumb from '@/components/Breadcrumb';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ContinentPage({ params }: PageProps) {
  const { id } = await params;
  const continentId = parseInt(id);

  if (isNaN(continentId)) {
    notFound();
  }

  let continent;
  let articles;

  try {
    [continent, articles] = await Promise.all([
      getContinent(continentId),
      getArticles(continentId),
    ]);
  } catch (error) {
    console.error('Error fetching data:', error);
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: continent.name },
          ]}
        />

        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            {continent.name}
          </h1>
          <p className="text-lg text-gray-600">
            Artigos sobre {continent.name}
          </p>
        </div>

        {articles.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-500 text-lg">
              Nenhum artigo encontrado para este continente.
            </p>
            <Link
              href="/"
              className="mt-4 inline-block text-blue-600 hover:text-blue-800"
            >
              ← Voltar para Home
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

