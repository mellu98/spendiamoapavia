import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import type { Business } from '@/types';
import Badge from '@/components/ui/Badge';
import { Card, CardContent } from '@/components/ui/card';

export default function BusinessCard({ business }: { business: Business }) {
  return (
    <Link
      to={`/attivita/${business.slug}`}
      className="group block"
    >
      <Card className="overflow-hidden hover:shadow-md transition-shadow flex flex-col h-full border-gray-200">
        <div className="relative">
          <img src={business.imageUrl} alt={business.name} className="w-full h-44 object-cover" />
          {business.isPremium && (
            <div className="absolute top-2 left-2">
              <Badge label="Premium" variant="premium" size="sm" />
            </div>
          )}
          <div className="absolute top-2 right-2">
            <Badge label={business.category} variant="primary" size="sm" />
          </div>
        </div>
        <CardContent className="p-4 flex flex-col flex-1">
          <h3 className="font-serif font-bold text-base text-gray-900 group-hover:text-primary transition-colors">
            {business.name}
          </h3>
          <div className="flex items-center gap-1 text-gray-500 text-xs mt-1">
            <MapPin size={12} />
            <span>{business.location}, {business.territory}</span>
          </div>
          <p className="text-sm text-gray-600 mt-2 line-clamp-2 flex-1">{business.description}</p>
          {business.services && (
            <div className="flex flex-wrap gap-1 mt-3">
              {business.services.slice(0, 3).map(s => (
                <span key={s} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{s}</span>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}
