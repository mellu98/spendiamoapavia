import { useParams, Link } from 'react-router-dom';
import { MapPin, Phone, Globe, Clock, Star, Shield } from 'lucide-react';
import Breadcrumb from '@/components/layout/Breadcrumb';
import Badge from '@/components/ui/Badge';
import MapPlaceholder from '@/components/sections/MapPlaceholder';
import BusinessCard from '@/components/cards/BusinessCard';
import CTABanner from '@/components/ui/CTABanner';
import FAQAccordion from '@/components/ui/FAQAccordion';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { businesses } from '@/data/businesses';
import { businessFAQs } from '@/data/faq';

export default function BusinessCardPage() {
  const { slug } = useParams<{ slug: string }>();
  const business = businesses.find(b => b.slug === slug);

  if (!business) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-2xl font-bold text-gray-900">Attività non trovata</h1>
        <Link to="/attivita" className="text-primary mt-4 inline-block hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-md">Torna alle attività</Link>
      </div>
    );
  }

  const related = businesses.filter(b => b.id !== business.id && b.category === business.category).slice(0, 3);

  return (
    <>
      <Breadcrumb />
      <div className="max-w-7xl mx-auto px-4 pb-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <Badge label={business.category} variant="primary" size="md" />
              {business.isPremium && <Badge label="Premium" variant="premium" size="md" />}
            </div>
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-gray-900">{business.name}</h1>
            <div className="flex items-center gap-2 text-sm text-gray-500 mt-2">
              <MapPin size={14} /> {business.location}, {business.territory}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 text-sm text-yellow-600"><Star size={16} fill="currentColor" /> 4.8</span>
            <span className="text-xs text-gray-400">(23 recensioni)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Gallery */}
            {business.gallery ? (
              <div>
                <img src={business.gallery[0]} alt={business.name} className="w-full h-64 md:h-80 object-cover rounded-xl" />
                <div className="grid grid-cols-3 gap-2 mt-2">
                  {business.gallery.map((img, i) => (
                    <img key={i} src={img} alt="" className="w-full h-24 object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity" />
                  ))}
                </div>
              </div>
            ) : (
              <img src={business.imageUrl} alt={business.name} className="w-full h-64 object-cover rounded-xl" />
            )}

            <Separator />

            {/* Description */}
            <section>
              <h2 className="font-serif text-xl font-bold text-gray-900 mb-3">Chi siamo</h2>
              <p className="text-gray-700 leading-relaxed">{business.description}</p>
            </section>

            <Separator />

            {/* Services */}
            {business.services && (
              <section>
                <h2 className="font-serif text-xl font-bold text-gray-900 mb-3">Servizi</h2>
                <div className="flex flex-wrap gap-2">
                  {business.services.map(s => (
                    <span key={s} className="flex items-center gap-1.5 text-sm bg-primary/10 text-primary px-3 py-1.5 rounded-full">
                      <Shield size={14} /> {s}
                    </span>
                  ))}
                </div>
              </section>
            )}

            <Separator />

            {/* Hours */}
            {business.hours && (
              <section>
                <h2 className="font-serif text-xl font-bold text-gray-900 mb-3">Orari</h2>
                <div className="bg-gray-50 rounded-lg p-4 space-y-1">
                  {Object.entries(business.hours).map(([day, hours]) => (
                    <div key={day} className="flex justify-between text-sm">
                      <span className="font-medium text-gray-700">{day}</span>
                      <span className="text-gray-600">{hours}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <Separator />

            {/* Map */}
            <section>
              <h2 className="font-serif text-xl font-bold text-gray-900 mb-3">Dove siamo</h2>
              <MapPlaceholder />
            </section>

            <Separator />

            {/* Reviews */}
            <section>
              <h2 className="font-serif text-xl font-bold text-gray-900 mb-3">Recensioni</h2>
              <div className="space-y-4">
                {[
                  { name: 'Marco T.', text: 'Ottimo posto, ci torno sempre. Cucina casereccia e personale gentile.', rating: 5 },
                  { name: 'Laura M.', text: 'Rapporto qualità-prezzo eccellente. Porzioni abbondanti.', rating: 4 },
                ].map((r, i) => (
                  <div key={i} className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-semibold text-sm">{r.name}</span>
                      <span className="flex items-center gap-0.5 text-yellow-500">
                        {Array.from({ length: r.rating }).map((_, j) => <Star key={j} size={12} fill="currentColor" />)}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{r.text}</p>
                  </div>
                ))}
              </div>
            </section>

            <Separator />

            {/* FAQ */}
            <section>
              <h2 className="font-serif text-xl font-bold text-gray-900 mb-3">Domande su questa attività</h2>
              <FAQAccordion items={businessFAQs} />
            </section>
          </div>

          {/* Sidebar */}
          <aside className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-xl p-5">
              <h3 className="font-serif font-bold text-gray-900 mb-4">Contatti</h3>
              {business.phone && (
                <a href={`tel:${business.phone}`} className="flex items-center gap-2 text-sm text-primary hover:underline mb-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-md">
                  <Phone size={16} /> {business.phone}
                </a>
              )}
              {business.website && (
                <a href={`https://${business.website}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-primary hover:underline mb-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-md">
                  <Globe size={16} /> {business.website}
                </a>
              )}
              <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                <Clock size={16} /> Vedi orari sotto
              </div>
              <Button className="w-full">Chiama ora</Button>
            </div>

            <div className="bg-gray-50 rounded-xl p-5 text-center">
              <p className="text-sm text-gray-600 mb-3">Sei il proprietario?</p>
              <Button variant="outline" className="w-full">Gestisci questa scheda</Button>
            </div>

            <CTABanner
              title="Promuovi la tua attività"
              subtitle="Unisciti a noi su Spendiamo a Pavia"
              ctaText="Scopri come"
              ctaLink="/per-le-attivita"
            />
          </aside>
        </div>

        <Separator className="my-10" />

        {/* Related */}
        {related.length > 0 && (
          <section>
            <h2 className="font-serif text-xl font-bold text-gray-900 mb-4">Attività simili</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {related.map(b => <BusinessCard key={b.id} business={b} />)}
            </div>
          </section>
        )}
      </div>
    </>
  );
}