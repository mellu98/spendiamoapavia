import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Badge from '@/components/ui/Badge';

interface PackageCardProps {
  name: string;
  price: string;
  period?: string;
  features: string[];
  ctaText?: string;
  ctaLink?: string;
  isFeatured?: boolean;
}

export default function PackageCard({ name, price, period = '/mese', features, ctaText = 'Scegli', ctaLink = '/per-le-attivita', isFeatured = false }: PackageCardProps) {
  return (
    <Card className={`flex flex-col ${isFeatured ? 'border-secondary shadow-lg bg-warm-50' : 'border-gray-200 bg-white'}`}>
      <CardHeader className="pb-2">
        {isFeatured && <Badge label="Più scelto" variant="secondary" size="sm" />}
        <h3 className="font-serif text-xl font-bold text-gray-900">{name}</h3>
        <div className="mt-1 flex items-baseline gap-1">
          <span className="text-3xl font-bold text-gray-900">{price}</span>
          <span className="text-sm text-gray-500">{period}</span>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <ul className="space-y-3">
          {features.map(f => (
            <li key={f} className="flex items-start gap-2 text-sm text-gray-700">
              <Check size={16} className="text-accent flex-shrink-0 mt-0.5" /> {f}
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter>
        <Button
          asChild
          className="w-full"
          variant={isFeatured ? 'secondary' : 'default'}
        >
          <Link to={ctaLink}>
            {ctaText}
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
