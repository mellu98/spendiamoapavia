import { Link, useLocation } from 'react-router-dom';
import { Menu, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'News', path: '/news' },
  { label: 'Attività', path: '/attivita' },
  { label: 'Eventi', path: '/eventi' },
  { label: 'Territorio', path: '/territorio/pavia' },
  { label: 'Annunci', path: '/annunci' },
];

export default function Header() {
  const location = useLocation();

  return (
    <header className="bg-primary text-white sticky top-0 z-50 shadow-lg">
      {/* Top bar */}
      <div className="bg-primary-dark text-white/70 text-xs py-1.5">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <span>Il portale di Pavia e provincia</span>
        </div>
      </div>

      {/* Main nav */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-md">
          <span className="text-xl font-serif font-bold tracking-tight">
            Spendiamo<span className="text-secondary"> a </span>Pavia
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path))
                  ? 'bg-white/10 text-white'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/10" aria-label="Cerca">
            <Search size={18} />
          </Button>
          <Link
            to="/per-le-attivita"
            className="hidden md:inline-flex items-center px-4 py-2 bg-secondary hover:bg-secondary-light text-primary font-semibold text-sm rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Per le Attività
          </Link>
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden text-white hover:bg-white/10"
                aria-label="Menu"
              >
                <Menu size={22} />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-primary-dark border-l border-white/10 w-3/4 sm:max-w-sm p-0">
              <div className="px-4 py-4 space-y-1 mt-12">
                {navItems.map(item => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="block px-4 py-3 text-white/90 hover:bg-white/10 rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  to="/per-le-attivita"
                  className="block mt-3 px-4 py-3 bg-secondary text-primary font-semibold text-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  Per le Attività
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
