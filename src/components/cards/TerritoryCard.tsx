import { Link } from 'react-router-dom';
import { ArrowRight, Store, Calendar } from 'lucide-react';
import type { Territory } from '@/types';
import { Card } from '@/components/ui/card';

export default function TerritoryCard({ territory }: { territory: Territory }) {
  return (
    <Link
      to={`/territorio/${territory.slug}`}
      className="group block"
    >
      <Card className="relative rounded-lg overflow-hidden hover:shadow-lg transition-shadow border-0 p-0">
        <img src={territory.imageUrl} alt={territory.name} className="w-full h-52 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <h3 className="font-serif font-bold text-xl group-hover:text-secondary transition-colors">
            {territory.name}
          </h3>
          <p className="text-xs text-white/80 mt-1 line-clamp-2">{territory.description}</p>
          <div className="flex items-center gap-4 mt-2 text-xs text-white/70">
            <span className="flex items-center gap-1"><Store size={12} /> {territory.businessCount} attività</span>
            <span className="flex items-center gap-1"><Calendar size={12} /> {territory.eventCount} eventi</span>
          </div>
          <div className="flex items-center gap-1 text-secondary text-xs font-semibold mt-2 group-hover:gap-2 transition-all">
            Scopri <ArrowRight size={12} />
          </div>
        </div>
      </Card>
    </Link>
  );
}
