import Link from 'next/link';
import { getContinents, type Continent } from '@/lib/apiClient';

export default async function Home() {
  let continents: Continent[] = [];
  try {
    continents = await getContinents();
  } catch (error) {
    console.error('Error fetching continents:', error);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Humanity Library
          </h1>
          <p className="text-lg text-gray-600">
            Enciclopédia de História da Humanidade, Religiões e Idiomas
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {continents.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-500">Nenhum continente encontrado.</p>
              <p className="text-sm text-gray-400 mt-2">
                Certifique-se de que o backend está rodando em http://localhost:8080
              </p>
            </div>
          ) : (
            continents.map((continent) => (
              <Link
                key={continent.id}
                href={`/continents/${continent.id}`}
                className="block"
              >
                <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer border border-gray-200">
                  <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                    {continent.name}
                  </h2>
                  <p className="text-gray-600">
                    Explore artigos sobre {continent.name}
                  </p>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
