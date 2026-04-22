import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import HeroSection from '@/components/sections/HeroSection';
import ArticleCard from '@/components/cards/ArticleCard';
import BusinessCard from '@/components/cards/BusinessCard';
import EventCard from '@/components/cards/EventCard';
import CTABanner from '@/components/ui/CTABanner';
import FAQAccordion from '@/components/ui/FAQAccordion';
import EmptyState from '@/components/ui/EmptyState';
import { Separator } from '@/components/ui/separator';
import { articles } from '@/data/articles';
import { businesses } from '@/data/businesses';
import { events } from '@/data/events';
import { territories } from '@/data/territories';
import { territoryFAQs } from '@/data/faq';

export default function TerritoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const territory = territories.find(t => t.slug === slug);

  if (!territory || !slug) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-2xl font-bold text-gray-900">Territorio non trovato</h1>
        <Link to="/" className="text-primary mt-4 inline-block hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-md">Torna alla home</Link>
      </div>
    );
  }

  const territoryArticles = articles.filter(a => a.territory?.toLowerCase() === slug).slice(0, 3);
  const territoryBusinesses = businesses.filter(b => b.territory.toLowerCase() === slug).slice(0, 4);
  const territoryEvents = events.filter(e => e.territory.toLowerCase() === slug).slice(0, 3);
  const faqs = (territoryFAQs as Record<string, any>)[slug] || [];

  return (
    <>
      {/* Hero */}
      <HeroSection
        title={territory.name}
        subtitle={territory.description}
        variant="territory"
        bgImage={territory.imageUrl}
      />

      <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
        {/* Cosa Fare */}
        <section>
          <h2 className="font-serif text-2xl font-bold text-gray-900 mb-6">Cosa fare a {territory.name}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { title: 'Luoghi da visitare', desc: 'Monumenti, chiese e musei del territorio', icon: '🏛️' },
              { title: 'Gastronomia locale', desc: 'Piatti tipici e ristoranti consigliati', icon: '🍽️' },
              { title: 'Natura e trekking', desc: 'Percorsi all\'aperto e aree verdi', icon: '🌿' },
            ].map(item => (
              <div key={item.title} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-serif font-bold text-gray-900">{item.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <Separator />

        {/* Attività del territorio */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-2xl font-bold text-gray-900">Attività a {territory.name}</h2>
            <Link to="/attivita" className="flex items-center gap-1 text-sm text-primary font-medium hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-md">
              Vedi tutte <ArrowRight size={14} />
            </Link>
          </div>
          {territoryBusinesses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {territoryBusinesses.map(b => <BusinessCard key={b.id} business={b} />)}
            </div>
          ) : (
            <EmptyState
              title="Nessuna attività"
              description={`Nessuna attività censita a ${territory.name} al momento.`}
              icon="inbox"
            />
          )}
        </section>

        <Separator />

        {/* Eventi */}
        <section className="bg-gray-50 -mx-4 px-4 py-12">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-2xl font-bold text-gray-900">Eventi a {territory.name}</h2>
              <Link to="/eventi" className="flex items-center gap-1 text-sm text-primary font-medium hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-md">
                Vedi tutti <ArrowRight size={14} />
              </Link>
            </div>
            {territoryEvents.length > 0 ? (
              <div className="space-y-3">
                {territoryEvents.map(e => <EventCard key={e.id} event={e} />)}
              </div>
            ) : (
              <EmptyState
                title="Nessun evento"
                description={`Nessun evento in programma a ${territory.name} al momento.`}
                icon="inbox"
              />
            )}
          </div>
        </section>

        <Separator />

        {/* Articoli */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-2xl font-bold text-gray-900">Notizie da {territory.name}</h2>
            <Link to="/news" className="flex items-center gap-1 text-sm text-primary font-medium hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-md">
              Vedi tutte <ArrowRight size={14} />
            </Link>
          </div>
          {territoryArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {territoryArticles.map(a => <ArticleCard key={a.id} article={a} />)}
            </div>
          ) : (
            <EmptyState
              title="Nessuna notizia"
              description={`Nessun articolo recente per ${territory.name}.`}
              icon="inbox"
            />
          )}
        </section>

        <Separator />

        {/* FAQ */}
        {faqs.length > 0 && (
          <section>
            <h2 className="font-serif text-2xl font-bold text-gray-900 mb-6">Domande su {territory.name}</h2>
            <FAQAccordion items={faqs} />
            <Separator className="mt-12" />
          </section>
        )}

        {/* CTA */}
        <CTABanner
          title="Hai un'attività a {territory.name}?"
          subtitle={`Falla scoprire a migliaia di persone che cercano a ${territory.name} e nel suo territorio.`}
          ctaText="Promuovi la tua attività"
          ctaLink="/per-le-attivita"
        />
      </div>
    </>
  );
}