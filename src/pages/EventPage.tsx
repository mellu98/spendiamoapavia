import { useParams, Link } from 'react-router-dom';
import { Calendar, MapPin, Clock, User, ArrowRight } from 'lucide-react';
import Breadcrumb from '@/components/layout/Breadcrumb';
import Badge from '@/components/ui/Badge';
import EventCard from '@/components/cards/EventCard';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { events } from '@/data/events';

export default function EventPage() {
  const { slug } = useParams<{ slug: string }>();
  const event = events.find(e => e.slug === slug);

  if (!event) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-2xl font-bold text-gray-900">Evento non trovato</h1>
        <Link to="/eventi" className="text-primary mt-4 inline-block hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-md">Torna agli eventi</Link>
      </div>
    );
  }

  const date = new Date(event.date);
  const related = events.filter(e => e.id !== event.id && (e.category === event.category || e.territory === event.territory)).slice(0, 3);

  return (
    <>
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        {/* Meta */}
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <Badge label={event.category} variant="accent" size="md" />
          <Link to={`/territorio/${event.territory.toLowerCase()}`} className="flex items-center gap-1 text-xs text-gray-500 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-md">
            <MapPin size={12} /> {event.territory}
          </Link>
        </div>

        {/* Headline */}
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-gray-900">{event.title}</h1>

        {/* Info bar */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mt-4 bg-gray-50 rounded-lg p-4">
          <span className="flex items-center gap-2"><Calendar size={16} className="text-primary" /> <strong>{date.toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</strong></span>
          <span className="flex items-center gap-2"><Clock size={16} className="text-primary" /> {event.time}</span>
          <span className="flex items-center gap-2"><MapPin size={16} className="text-primary" /> {event.location}</span>
          <span className="flex items-center gap-2"><User size={16} className="text-primary" /> {event.organizer}</span>
        </div>

        {/* Image */}
        <div className="mt-6 rounded-xl overflow-hidden">
          <img src={event.imageUrl} alt={event.title} className="w-full h-64 md:h-80 object-cover" />
        </div>

        <Separator className="my-8" />

        {/* Description */}
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
          <p>{event.description}</p>
        </div>

        <Separator className="my-8" />

        {/* CTA */}
        <div className="p-6 bg-primary/5 border border-primary/20 rounded-xl">
          <h3 className="font-serif font-bold text-lg text-gray-900 mb-2">Partecipa all'evento</h3>
          <p className="text-sm text-gray-600 mb-4">Per maggiori informazioni o per partecipare, contatta l'organizzatore.</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button>Richiedi informazioni</Button>
            <Button variant="outline">Aggiungi al calendario</Button>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Link to territory */}
        <div className="p-4 bg-gray-50 rounded-lg flex items-center justify-between">
          <div>
            <span className="text-sm text-gray-500">Scopri tutto su</span>
            <h3 className="font-serif font-bold text-gray-900">{event.territory}</h3>
          </div>
          <Link to={`/territorio/${event.territory.toLowerCase()}`} className="flex items-center gap-1 text-sm text-primary font-medium hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-md">
            Vai alla pagina <ArrowRight size={14} />
          </Link>
        </div>
      </article>

      <Separator />

      {/* Related events */}
      {related.length > 0 && (
        <section className="max-w-4xl mx-auto px-4 py-16">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-xl font-bold text-gray-900">Eventi correlati</h2>
            <Link to="/eventi" className="flex items-center gap-1 text-sm text-primary font-medium hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-md">
              Vedi tutti <ArrowRight size={14} />
            </Link>
          </div>
          <div className="space-y-3">
            {related.map(e => <EventCard key={e.id} event={e} />)}
          </div>
        </section>
      )}
    </>
  );
}