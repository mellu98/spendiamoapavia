import { useState, useEffect } from 'react';
import { Calendar, MapPin } from 'lucide-react';
import Breadcrumb from '@/components/layout/Breadcrumb';
import SearchFilterBar from '@/components/sections/SearchFilterBar';
import Badge from '@/components/ui/Badge';
import EmptyState from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { announcements } from '@/data/announcements';

function AnnouncementSkeleton() {
  return (
    <div className="flex gap-4 p-5 bg-white border border-gray-200 rounded-lg">
      <Skeleton className="w-24 h-24 md:w-32 md:h-24 rounded-lg flex-shrink-0" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  );
}

export default function AnnouncementsPage() {
  const [loading, setLoading] = useState(true);
  const categories = [...new Set(announcements.map(a => a.category))];
  const territories = [...new Set(announcements.map(a => a.territory))];

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 0);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <Breadcrumb />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="font-serif text-3xl font-bold text-gray-900 mb-2">Annunci</h1>
        <p className="text-gray-600 mb-8">Annunci di lavoro, affitto, vendita, servizi e lezioni da Pavia e provincia.</p>

        <SearchFilterBar placeholder="Cerca un annuncio..." categories={categories} territories={territories} />

        <div className="mt-8 space-y-3">
          {loading ? (
            <>
              <AnnouncementSkeleton />
              <AnnouncementSkeleton />
              <AnnouncementSkeleton />
            </>
          ) : announcements.length === 0 ? (
            <EmptyState
              title="Nessun annuncio trovato"
              description="Non ci sono annunci corrispondenti ai filtri selezionati."
              icon="search"
            />
          ) : (
            announcements.map(a => (
              <div
                key={a.id}
                className="group block bg-white rounded-lg border border-gray-200 p-5 hover:shadow-md transition-shadow"
              >
                <div className="flex gap-4">
                  <img src={a.imageUrl} alt={a.title} className="w-24 h-24 md:w-32 md:h-24 object-cover rounded-lg flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <Badge label={a.category} variant="secondary" />
                      <span className="flex items-center gap-1 text-xs text-gray-500"><MapPin size={12} />{a.territory}</span>
                      <span className="flex items-center gap-1 text-xs text-gray-500"><Calendar size={12} />{a.date}</span>
                    </div>
                    <h3 className="font-serif font-bold text-base text-gray-900">
                      {a.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1 line-clamp-2">{a.description}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {!loading && announcements.length > 0 && (
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200 text-sm text-gray-500">
            <span>{announcements.length} annunci trovati</span>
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