import { Link } from 'react-router-dom';
import { Calendar, User } from 'lucide-react';
import type { Article } from '@/types';
import Badge from '@/components/ui/Badge';
import { Card, CardContent } from '@/components/ui/card';

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      to={`/articolo/${article.slug}`}
      className="group block"
    >
      <Card className="overflow-hidden hover:shadow-md transition-shadow flex flex-col h-full border-gray-200">
        <div className="relative">
          <img src={article.imageUrl} alt={article.title} className="w-full h-44 object-cover" />
          <div className="absolute top-2 left-2">
            <Badge label={article.category} variant="primary" size="sm" />
          </div>
        </div>
        <CardContent className="p-4 flex flex-col flex-1">
          <h3 className="font-serif font-bold text-base text-gray-900 group-hover:text-primary transition-colors line-clamp-2">
            {article.title}
          </h3>
          <p className="text-sm text-gray-600 mt-1.5 line-clamp-2 flex-1">{article.excerpt}</p>
          <div className="flex items-center gap-3 text-xs text-gray-500 mt-3">
            <span className="flex items-center gap-1"><User size={12} />{article.author}</span>
            <span className="flex items-center gap-1"><Calendar size={12} />{article.date}</span>
            <span>{article.readTime}</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
