import { useState, useEffect } from 'react';
import Breadcrumb from '@/components/layout/Breadcrumb';
import SearchFilterBar from '@/components/sections/SearchFilterBar';
import EventCard from '@/components/cards/EventCard';
import EmptyState from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { events } from '@/data/events';

function EventSkeleton() {
  return (
    <div className="flex gap-4 p-4 bg-white border border-gray-200 rounded-lg">
      <Skeleton className="w-24 h-24 md:w-32 md:h-24 rounded-lg flex-shrink-0" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  );
}

export default function EventsArchivePage() {
  const [loading, setLoading] = useState(true);
  const categories = [...new Set(events.map(e => e.category))];
  const territories = [...new Set(events.map(e => e.territory))];

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 0);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <Breadcrumb />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="font-serif text-3xl font-bold text-gray-900 mb-2">Eventi</h1>
        <p className="text-gray-600 mb-8">Tutti gli eventi di Pavia e provincia. Sagre, mostre, concerti, rievocazioni storiche e molto altro.</p>

        <SearchFilterBar placeholder="Cerca un evento..." categories={categories} territories={territories} />

        <div className="mt-8 space-y-3">
          {loading ? (
            <>
              <EventSkeleton />
              <EventSkeleton />
              <EventSkeleton />
            </>
          ) : events.length === 0 ? (
            <EmptyState
              title="Nessun evento trovato"
              description="Non ci sono eventi corrispondenti ai filtri selezionati."
              icon="search"
            />
          ) : (
            events.map(e => <EventCard key={e.id} event={e} />)
          )}
        </div>

        {!loading && events.length > 0 && (
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200 text-sm text-gray-500">
            <span>{events.length} eventi trovati</span>
            <div className="flex gap-2">
              <Button size="sm" className="px-3 py-1.5 text-xs">1</Button>
              <Button size="sm" variant="outline" className="px-3 py-1.5 text-xs">2</Button>
              <Button size="sm" variant="outline" className="px-3 py-1.5 text-xs">Avanti</Button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}