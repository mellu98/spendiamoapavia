import { Search, Filter } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface SearchFilterBarProps {
  placeholder?: string;
  categories?: string[];
  territories?: string[];
}

export default function SearchFilterBar({ placeholder = 'Cerca...', categories = [], territories = [] }: SearchFilterBarProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
      <div className="flex flex-col md:flex-row gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <Input type="text" placeholder={placeholder} className="w-full pl-10 pr-4 py-2.5 text-sm" />
        </div>
        {categories.length > 0 && (
          <Select>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Tutte le categorie" />
            </SelectTrigger>
            <SelectContent>
              {categories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
            </SelectContent>
          </Select>
        )}
        {territories.length > 0 && (
          <Select>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Tutti i territori" />
            </SelectTrigger>
            <SelectContent>
              {territories.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
            </SelectContent>
          </Select>
        )}
        <Button className="flex items-center justify-center gap-2">
          <Filter size={16} /> Filtra
        </Button>
      </div>
    </div>
  );
}