import { Fragment } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home } from 'lucide-react';
import {
  Breadcrumb as ShadcnBreadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

const labelMap: Record<string, string> = {
  news: 'News', attivita: 'Attività', eventi: 'Eventi', annunci: 'Annunci',
  territorio: 'Territorio', 'per-le-attivita': 'Per le Attività',
  articolo: 'Articolo', evento: 'Evento',
};

export default function Breadcrumb() {
  const location = useLocation();
  const parts = location.pathname.split('/').filter(Boolean);

  if (parts.length === 0) return null;

  return (
    <ShadcnBreadcrumb className="max-w-7xl mx-auto px-4 py-3 text-sm">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link to="/" className="flex items-center gap-1 hover:text-primary transition-colors">
              <Home size={14} /> Home
            </Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        {parts.map((part, i) => {
          const isLast = i === parts.length - 1;
          const path = '/' + parts.slice(0, i + 1).join('/');
          const label = labelMap[part] || part.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

          return (
            <Fragment key={part}>
              <BreadcrumbItem>
                {isLast ? (
                  <BreadcrumbPage>{label}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink asChild>
                    <Link to={path} className="hover:text-primary transition-colors">{label}</Link>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
              {!isLast && <BreadcrumbSeparator />}
            </Fragment>
          );
        })}
      </BreadcrumbList>
    </ShadcnBreadcrumb>
  );
}
