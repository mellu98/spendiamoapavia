import { Calendar, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Event } from '@/types';
import Badge from '@/components/ui/Badge';
import { Card, CardContent } from '@/components/ui/card';

export default function EventCard({ event }: { event: Event }) {
  const date = new Date(event.date);
  const day = date.getDate();
  const month = date.toLocaleDateString('it-IT', { month: 'short' }).toUpperCase();

  return (
    <Link
      to={`/evento/${event.slug}`}
      className="group block"
    >
      <Card className="overflow-hidden hover:shadow-md transition-shadow flex border-gray-200">
        <div className="flex-shrink-0 w-16 bg-primary text-white flex flex-col items-center justify-center py-3">
          <span className="text-2xl font-bold leading-none">{day}</span>
          <span className="text-xs uppercase tracking-wider">{month}</span>
        </div>
        <CardContent className="p-4 flex-1 min-w-0">
          <Badge label={event.category} variant="accent" size="sm" />
          <h3 className="font-serif font-bold text-sm mt-1.5 text-gray-900 group-hover:text-primary transition-colors line-clamp-2">
            {event.title}
          </h3>
          <div className="flex items-center gap-3 text-xs text-gray-500 mt-2">
            <span className="flex items-center gap-1"><MapPin size={12} />{event.location}</span>
            <span className="flex items-center gap-1"><Calendar size={12} />{event.time}</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
