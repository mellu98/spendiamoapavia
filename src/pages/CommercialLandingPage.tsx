import { ArrowRight, TrendingUp, Users, Eye, Zap } from 'lucide-react';
import Breadcrumb from '@/components/layout/Breadcrumb';
import HeroSection from '@/components/sections/HeroSection';
import PackageCard from '@/components/ui/PackageCard';
import FAQAccordion from '@/components/ui/FAQAccordion';
import ContactForm from '@/components/ui/ContactForm';
import TrustSignals from '@/components/ui/TrustSignals';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { commercialFAQs } from '@/data/faq';

export default function CommercialLandingPage() {
  const packages = [
    {
      name: 'Base', price: 'Gratis', period: '',
      features: ['Nome attività e categoria', 'Indirizzo e territorio', 'Descrizione (200 caratteri)', 'Link al sito web'],
    },
    {
      name: 'Premium', price: '€29', period: '/mese', isFeatured: true,
      features: ['Tutto del piano Base', 'Gallery fotografica (max 10)', 'Orari di apertura', 'Recensioni e valutazioni', 'Badge Premium', 'Posizione prioritaria nelle ricerche', 'Report visite mensile'],
    },
    {
      name: 'Elite', price: '€79', period: '/mese',
      features: ['Tutto del piano Premium', 'Posizione fissa in homepage', 'Banner promozionale dedicato', 'Articolo dedicato sul portale', 'Report analytics avanzato', 'Supporto dedicato', 'Social media integration'],
    },
  ];

  return (
    <>
      <Breadcrumb />

      {/* Hero */}
      <HeroSection
        title="Fai crescere la tua attività locale"
        subtitle="Unisciti a oltre 100 attività che hanno scelto Spendiamo a Pavia per farsi trovare da chi cerca nel territorio."
        variant="commercial"
      >
        <Button asChild size="lg" variant="secondary" className="mt-6">
          <a href="#pacchetti" className="inline-flex items-center gap-2">
            Scopri i pacchetti <ArrowRight size={16} />
          </a>
        </Button>
      </HeroSection>

      {/* Benefits */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-gray-900 text-center mb-10">Perché scegliere Spendiamo a Pavia</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: TrendingUp, title: 'Visibilità locale', desc: 'Sei trovato da chi cerca nel tuo territorio. Il nostro SEO locale porta traffico qualificato alla tua scheda.' },
            { icon: Users, title: '25.000+ lettori mensili', desc: 'Una community attiva di residenti, turisti e professionisti che cercano attività e servizi locali.' },
            { icon: Eye, title: '120.000+ pagine viste', desc: 'Ogni mese, migliaia di persone navigano il nostro portale. La tua attività sarà dove gli occhi guardano.' },
          ].map(benefit => (
            <div key={benefit.title} className="text-center">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <benefit.icon className="text-primary" size={24} />
              </div>
              <h3 className="font-serif text-xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <Separator />

      {/* How it works */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-gray-900 text-center mb-10">Come funziona</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '1', title: 'Scegli il tuo pacchetto', desc: 'Dalla scheda gratuita al piano Elite con massima visibilità.' },
              { step: '2', title: 'Compila la tua scheda', desc: 'Inserisci informazioni, foto e servizi. Il team ti assiste.' },
              { step: '3', title: 'Fatti trovare', desc: 'La tua attività appare nelle ricerche, nel territorio e negli eventi.' },
            ].map(item => (
              <div key={item.step} className="bg-white rounded-xl p-6 border border-gray-200">
                <div className="w-10 h-10 bg-secondary text-primary font-bold rounded-full flex items-center justify-center text-lg mb-4">{item.step}</div>
                <h3 className="font-serif text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Separator />

      {/* Packages */}
      <section id="pacchetti" className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-gray-900 text-center mb-3">Scegli la soluzione per te</h2>
        <p className="text-gray-600 text-center max-w-xl mx-auto mb-10">Dalla scheda base gratuita al piano Elite con massima visibilità.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {packages.map(p => <PackageCard key={p.name} {...p} />)}
        </div>
      </section>

      <Separator />

      {/* Trust */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <TrustSignals />
      </section>

      {/* Testimonial */}
      <section className="max-w-3xl mx-auto px-4 pb-16">
        <div className="bg-warm-50 border border-secondary/30 rounded-xl p-8 text-center">
          <div className="flex justify-center gap-1 text-secondary mb-3">
            {Array.from({ length: 5 }).map((_, i) => <Zap key={i} size={20} fill="currentColor" />)}
          </div>
          <blockquote className="font-serif text-lg text-gray-900 italic">
            "Da quando siamo su Spendiamo a Pavia, le richieste dalla zona sono aumentate del 40%. Uno strumento fondamentale per chi opera sul territorio."
          </blockquote>
          <p className="text-sm text-gray-500 mt-4">— Proprietario, Trattoria del Ponte, Pavia</p>
        </div>
      </section>

      <Separator />

      {/* FAQ */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-serif text-2xl font-bold text-gray-900 mb-6 text-center">Domande frequenti</h2>
          <FAQAccordion items={commercialFAQs} />
        </div>
      </section>

      <Separator />

      {/* Contact Form */}
      <section className="max-w-3xl mx-auto px-4 py-16">
        <h2 className="font-serif text-2xl font-bold text-gray-900 mb-3 text-center">Contattaci</h2>
        <p className="text-gray-600 text-center mb-8">Compila il modulo e ti ricontatteremo entro 24 ore.</p>
        <ContactForm />
      </section>
    </>
  );
}