import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

interface CTABannerProps {
  title: string;
  subtitle?: string;
  ctaText?: string;
  ctaLink?: string;
  variant?: 'default' | 'light';
}

export default function CTABanner({ title, subtitle, ctaText = 'Scopri di più', ctaLink = '/per-le-attivita', variant = 'default' }: CTABannerProps) {
  if (variant === 'light') {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-8 md:p-12 text-center">
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-gray-900">{title}</h2>
        {subtitle && <p className="text-gray-600 mt-3 max-w-xl mx-auto">{subtitle}</p>}
        <Separator className="my-6 max-w-xs mx-auto bg-gray-200" />
        <Button asChild size="lg">
          <Link to={ctaLink} className="inline-flex items-center gap-2">
            {ctaText} <ArrowRight size={16} />
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-primary to-primary-light rounded-xl p-8 md:p-12 text-center text-white">
      <h2 className="font-serif text-2xl md:text-3xl font-bold">{title}</h2>
      {subtitle && <p className="text-white/80 mt-3 max-w-xl mx-auto">{subtitle}</p>}
      <Separator className="my-6 max-w-xs mx-auto bg-white/20" />
      <Button asChild variant="secondary" size="lg">
        <Link to={ctaLink} className="inline-flex items-center gap-2">
          {ctaText} <ArrowRight size={16} />
        </Link>
      </Button>
    </div>
  );
}
