import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ArticleCard from '@/components/cards/ArticleCard';
import BusinessCard from '@/components/cards/BusinessCard';
import EventCard from '@/components/cards/EventCard';
import TerritoryCard from '@/components/cards/TerritoryCard';
import CTABanner from '@/components/ui/CTABanner';
import FAQAccordion from '@/components/ui/FAQAccordion';
import TrustSignals from '@/components/ui/TrustSignals';
import HeroSection from '@/components/sections/HeroSection';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { articles } from '@/data/articles';
import { businesses } from '@/data/businesses';
import { events } from '@/data/events';
import { territories } from '@/data/territories';
import { homeFAQs } from '@/data/faq';

export default function HomePage() {
  const latestArticles = articles.slice(0, 4);
  const upcomingEvents = events.slice(0, 3);
  const featuredBusinesses = businesses.filter(b => b.isPremium || b.id === 'b5').slice(0, 4);

  return (
    <>
      {/* Hero */}
      <HeroSection
        title="Scopri Pavia e il suo territorio"
        subtitle="News, attività commerciali, eventi e annunci — tutto in un unico portale per la provincia di Pavia."
      >
        <div className="mt-8 max-w-xl mx-auto">
          <div className="relative">
            <Input
              type="text"
              placeholder="Cerca attività, eventi, news..."
              className="w-full pl-5 pr-14 py-3.5 text-gray-900 text-sm shadow-lg border-gray-200"
            />
            <Button size="icon" className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8">
              <ArrowRight size={18} />
            </Button>
          </div>
        </div>
      </HeroSection>

      {/* Latest News */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-gray-900">Ultime notizie</h2>
          <Link to="/news" className="flex items-center gap-1 text-sm text-primary font-medium hover:underline">
            Vedi tutte <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {latestArticles.map(a => <ArticleCard key={a.id} article={a} />)}
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-gray-900">Prossimi eventi</h2>
            <Link to="/eventi" className="flex items-center gap-1 text-sm text-primary font-medium hover:underline">
              Vedi tutti <ArrowRight size={14} />
            </Link>
          </div>
          <div className="space-y-3">
            {upcomingEvents.map(e => <EventCard key={e.id} event={e} />)}
          </div>
        </div>
      </section>

      {/* 100 Vetrine */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-gray-900">100 Vetrine</h2>
            <p className="text-sm text-gray-500 mt-1">Le migliori attività commerciali di Pavia e provincia</p>
          </div>
          <Link to="/attivita" className="flex items-center gap-1 text-sm text-primary font-medium hover:underline flex-shrink-0">
            Scopri tutte <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredBusinesses.map(b => <BusinessCard key={b.id} business={b} />)}
        </div>
      </section>

      {/* Territories */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-gray-900 mb-6">Esplora i territori</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {territories.map(t => <TerritoryCard key={t.slug} territory={t} />)}
          </div>
        </div>
      </section>

      {/* CTA Commerciale */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <CTABanner
          title="Sei un'attività commerciale?"
          subtitle="Unisciti alle 100+ attività già presenti su Spendiamo a Pavia. Fai crescere la tua visibilità nel territorio."
          ctaText="Promuovi la tua attività"
          ctaLink="/per-le-attivita"
        />
      </section>

      {/* Trust Signals */}
      <section className="max-w-7xl mx-auto px-4 pb-12">
        <TrustSignals />
      </section>

      {/* FAQ */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-serif text-2xl font-bold text-gray-900 mb-6 text-center">Domande frequenti</h2>
          <FAQAccordion items={homeFAQs} />
        </div>
      </section>
    </>
  );
}