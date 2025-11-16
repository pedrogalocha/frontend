import Link from 'next/link';
import { Article } from '@/lib/apiClient';

interface ArticleCardProps {
  article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <Link href={`/articles/${article.id}`}>
      <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow cursor-pointer">
        <h3 className="text-xl font-semibold mb-2 text-gray-900">{article.title}</h3>
        <p className="text-gray-600 line-clamp-3">{article.summary}</p>
        {article.continent && (
          <span className="inline-block mt-3 text-sm text-gray-500">
            {article.continent.name}
          </span>
        )}
      </div>
    </Link>
  );
}

