import { useState, useEffect } from 'react';
import Breadcrumb from '@/components/layout/Breadcrumb';
import SearchFilterBar from '@/components/sections/SearchFilterBar';
import BusinessCard from '@/components/cards/BusinessCard';
import EmptyState from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { businesses } from '@/data/businesses';

function BusinessSkeleton() {
  return (
    <div className="space-y-3">
      <Skeleton className="h-40 w-full rounded-lg" />
      <Skeleton className="h-4 w-20" />
      <Skeleton className="h-5 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
    </div>
  );
}

export default function BusinessesArchivePage() {
  const [loading, setLoading] = useState(true);
  const categories = [...new Set(businesses.map(b => b.category))];
  const territories = [...new Set(businesses.map(b => b.territory))];

  // Sort: premium first
  const sorted = [...businesses].sort((a, b) => (b.isPremium ? 1 : 0) - (a.isPremium ? 1 : 0));

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 0);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <Breadcrumb />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="font-serif text-3xl font-bold text-gray-900 mb-2">100 Vetrine</h1>
        <p className="text-gray-600 mb-8">Le migliori attività commerciali di Pavia e provincia. Ristoranti, negozi, professionisti e servizi.</p>

        <SearchFilterBar placeholder="Cerca un'attività..." categories={categories} territories={territories} />

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {loading ? (
            <>
              <BusinessSkeleton />
              <BusinessSkeleton />
              <BusinessSkeleton />
              <BusinessSkeleton />
            </>
          ) : sorted.length === 0 ? (
            <div className="col-span-full">
              <EmptyState
                title="Nessuna attività trovata"
                description="Non ci sono attività corrispondenti ai filtri selezionati."
                icon="search"
              />
            </div>
          ) : (
            sorted.map(b => <BusinessCard key={b.id} business={b} />)
          )}
        </div>

        {!loading && sorted.length > 0 && (
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200 text-sm text-gray-500">
            <span>{businesses.length} attività trovate</span>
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