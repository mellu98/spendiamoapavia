import { useParams, Link } from 'react-router-dom';
import { Calendar, User, Clock } from 'lucide-react';
import Breadcrumb from '@/components/layout/Breadcrumb';
import Badge from '@/components/ui/Badge';
import CTABanner from '@/components/ui/CTABanner';
import RelatedContentBlock from '@/components/sections/RelatedContentBlock';
import { Separator } from '@/components/ui/separator';
import { articles } from '@/data/articles';

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = articles.find(a => a.slug === slug);

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-2xl font-bold text-gray-900">Articolo non trovato</h1>
        <Link to="/news" className="text-primary mt-4 inline-block hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-md">Torna alle news</Link>
      </div>
    );
  }

  const related = articles.filter(a => a.id !== article.id && (a.category === article.category || a.territory === article.territory)).slice(0, 3);

  return (
    <>
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        {/* Meta */}
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <Badge label={article.category} variant="primary" size="md" />
          {article.territory && (
            <Link to={`/territorio/${article.territory.toLowerCase()}`} className="flex items-center gap-1 text-xs text-gray-500 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-md">
              <User size={12} /> {article.territory}
            </Link>
          )}
        </div>

        {/* Headline */}
        <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
          {article.title}
        </h1>

        {/* Author/Date */}
        <div className="flex items-center gap-4 text-sm text-gray-500 mt-4 flex-wrap">
          <span className="flex items-center gap-1"><User size={14} /> {article.author}</span>
          <span className="flex items-center gap-1"><Calendar size={14} /> {article.date}</span>
          <span className="flex items-center gap-1"><Clock size={14} /> {article.readTime} di lettura</span>
        </div>

        {/* Hero Image */}
        <div className="mt-6 rounded-xl overflow-hidden">
          <img src={article.imageUrl} alt={article.title} className="w-full h-64 md:h-96 object-cover" />
        </div>

        {/* Content */}
        <div
          className="prose prose-lg max-w-none mt-8 text-gray-700 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />

        {/* Tags */}
        <div className="flex items-center gap-2 mt-8 pt-6 border-t border-gray-200">
          <Badge label={article.category} variant="primary" />
          {article.territory && <Badge label={article.territory} variant="accent" />}
        </div>
      </article>

      <Separator />

      {/* Related */}
      <section className="max-w-4xl mx-auto px-4 py-16">
        <RelatedContentBlock
          title="Articoli correlati"
          items={related}
          linkText="Tutte le news"
          linkTo="/news"
        />
      </section>

      <Separator />

      {/* CTA Newsletter */}
      <section className="max-w-4xl mx-auto px-4 pb-16">
        <CTABanner
          title="Resta aggiornato su Pavia"
          subtitle="Iscriviti alla newsletter per ricevere le ultime notizie dal territorio."
          ctaText="Iscriviti"
          ctaLink="/news"
          variant="light"
        />
      </section>
    </>
  );
}