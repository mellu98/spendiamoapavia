import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ArticleCard from '@/components/cards/ArticleCard';
import type { Article } from '@/types';

interface RelatedContentBlockProps {
  title?: string;
  items: Article[];
  linkText?: string;
  linkTo?: string;
}

export default function RelatedContentBlock({ title = 'Articoli correlati', items, linkText, linkTo }: RelatedContentBlockProps) {
  if (items.length === 0) return null;

  return (
    <section className="mt-10">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-serif text-xl font-bold text-gray-900">{title}</h2>
        {linkText && linkTo && (
          <Link to={linkTo} className="flex items-center gap-1 text-sm text-primary font-medium hover:underline">
            {linkText} <ArrowRight size={14} />
          </Link>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {items.map(item => (
          <ArticleCard key={item.id} article={item} />
        ))}
      </div>
    </section>
  );
}