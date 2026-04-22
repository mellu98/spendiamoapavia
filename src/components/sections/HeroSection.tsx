interface HeroSectionProps {
  title: string;
  subtitle?: string;
  variant?: 'home' | 'territory' | 'commercial';
  bgImage?: string;
  children?: React.ReactNode;
}

export default function HeroSection({ title, subtitle, variant = 'home', bgImage, children }: HeroSectionProps) {
  if (variant === 'territory' && bgImage) {
    return (
      <div className="relative h-64 md:h-80 overflow-hidden">
        <img src={bgImage} alt={title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-4 pb-8">
          <h1 className="font-serif text-3xl md:text-5xl font-bold text-white">{title}</h1>
          {subtitle && <p className="text-white/80 mt-2 text-base max-w-2xl">{subtitle}</p>}
        </div>
      </div>
    );
  }

  if (variant === 'commercial') {
    return (
      <div className="relative bg-gradient-to-br from-primary to-primary-dark py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-64 h-64 bg-secondary rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-48 h-48 bg-accent rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <h1 className="font-serif text-3xl md:text-5xl font-bold text-white">{title}</h1>
          {subtitle && <p className="text-white/80 mt-4 text-lg max-w-2xl mx-auto">{subtitle}</p>}
          {children}
        </div>
      </div>
    );
  }

  // Home variant
  return (
    <div className="relative bg-gradient-to-br from-primary via-primary-light to-primary-dark py-16 md:py-24 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-white rounded-full blur-3xl" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 text-center">
        <h1 className="font-serif text-3xl md:text-5xl font-bold text-white leading-tight">{title}</h1>
        {subtitle && <p className="text-white/80 mt-4 text-lg max-w-2xl mx-auto">{subtitle}</p>}
        {children}
      </div>
    </div>
  );
}