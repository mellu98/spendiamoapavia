import { Store, Calendar, Users, Eye } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const stats = [
  { icon: Store, label: 'Attività censite', value: '100+' },
  { icon: Calendar, label: 'Eventi all\'anno', value: '200+' },
  { icon: Users, label: 'Lettori mensili', value: '25.000+' },
  { icon: Eye, label: 'Pagine viste/mese', value: '120.000+' },
];

export default function TrustSignals() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map(s => (
        <Card key={s.label} className="border-gray-200">
          <CardContent className="p-4 md:p-6 text-center">
            <s.icon className="mx-auto text-primary" size={28} />
            <div className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">{s.value}</div>
            <div className="text-xs text-gray-500 mt-1">{s.label}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
