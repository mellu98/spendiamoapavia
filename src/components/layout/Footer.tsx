import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-white/80">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Col 1: Brand */}
        <div>
          <h3 className="text-xl font-serif font-bold text-white mb-3">
            Spendiamo<span className="text-secondary"> a </span>Pavia
          </h3>
          <p className="text-sm leading-relaxed mb-4">
            Il portale digitale di Pavia e provincia. News, attività commerciali, eventi, annunci e tutto ciò che rende unico il nostro territorio.
          </p>
          <div className="flex gap-3">
            <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors text-xs font-semibold" aria-label="Facebook">FB</a>
            <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors text-xs font-semibold" aria-label="Instagram">IG</a>
            <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors" aria-label="Email"><Mail size={16} /></a>
          </div>
        </div>

        {/* Col 2: Navigazione */}
        <div>
          <h4 className="font-semibold text-white mb-3">Navigazione</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/news" className="hover:text-white transition-colors">News</Link></li>
            <li><Link to="/attivita" className="hover:text-white transition-colors">Attività commerciali</Link></li>
            <li><Link to="/eventi" className="hover:text-white transition-colors">Eventi</Link></li>
            <li><Link to="/annunci" className="hover:text-white transition-colors">Annunci</Link></li>
            <li><Link to="/per-le-attivita" className="hover:text-white transition-colors">Per le Attività</Link></li>
          </ul>
        </div>

        {/* Col 3: Territori */}
        <div>
          <h4 className="font-semibold text-white mb-3">Territori</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/territorio/pavia" className="hover:text-white transition-colors">Pavia</Link></li>
            <li><Link to="/territorio/vigevano" className="hover:text-white transition-colors">Vigevano</Link></li>
            <li><Link to="/territorio/voghera" className="hover:text-white transition-colors">Voghera</Link></li>
            <li><Link to="/territorio/mortara" className="hover:text-white transition-colors">Mortara</Link></li>
            <li><Link to="/territorio/broni" className="hover:text-white transition-colors">Broni</Link></li>
            <li><Link to="/territorio/stradella" className="hover:text-white transition-colors">Stradella</Link></li>
          </ul>
        </div>

        {/* Col 4: Contatti */}
        <div>
          <h4 className="font-semibold text-white mb-3">Contatti</h4>
          <ul className="space-y-2 text-sm">
            <li>redazione@spendiamoapavia.it</li>
            <li>0382 000000</li>
            <li>Pavia, Italia</li>
          </ul>
          <Separator className="my-4 bg-white/10" />
          <div className="text-xs text-white/50">
            <p>&copy; 2025 Spendiamo a Pavia</p>
            <p className="mt-1">P.IVA 00000000000</p>
            <Link to="#" className="hover:text-white mt-2 inline-block">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
