import { useState, useEffect } from 'react';
import Breadcrumb from '@/components/layout/Breadcrumb';
import SearchFilterBar from '@/components/sections/SearchFilterBar';
import ArticleCard from '@/components/cards/ArticleCard';
import EmptyState from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { articles } from '@/data/articles';

function ArticleSkeleton() {
  return (
    <div className="space-y-3">
      <Skeleton className="h-48 w-full rounded-lg" />
      <Skeleton className="h-4 w-20" />
      <Skeleton className="h-5 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
    </div>
  );
}

export default function NewsArchivePage() {
  const [loading, setLoading] = useState(true);
  const categories = [...new Set(articles.map(a => a.category))];
  const territories = [...new Set(articles.map(a => a.territory || '').filter(Boolean))];

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 0);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <Breadcrumb />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="font-serif text-3xl font-bold text-gray-900 mb-2">News</h1>
        <p className="text-gray-600 mb-8">Ultime notizie, approfondimenti e interviste da Pavia e provincia.</p>

        <SearchFilterBar placeholder="Cerca una notizia..." categories={categories} territories={territories} />

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {loading ? (
            <>
              <ArticleSkeleton />
              <ArticleSkeleton />
              <ArticleSkeleton />
            </>
          ) : articles.length === 0 ? (
            <div className="col-span-full">
              <EmptyState
                title="Nessun articolo trovato"
                description="Non ci sono articoli corrispondenti ai filtri selezionati."
                icon="search"
              />
            </div>
          ) : (
            articles.map(a => <ArticleCard key={a.id} article={a} />)
          )}
        </div>

        {!loading && articles.length > 0 && (
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200 text-sm text-gray-500">
            <span>{articles.length} articoli trovati</span>
            <div className="flex gap-2">
              <Button size="sm" className="px-3 py-1.5 text-xs">1</Button>
              <Button size="sm" variant="outline" className="px-3 py-1.5 text-xs">Avanti</Button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}