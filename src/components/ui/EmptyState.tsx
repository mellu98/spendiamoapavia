import { SearchX, FileX, Inbox, type LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: 'search' | 'file' | 'inbox' | LucideIcon;
  action?: React.ReactNode;
}

const iconMap: Record<string, LucideIcon> = {
  search: SearchX,
  file: FileX,
  inbox: Inbox,
};

export default function EmptyState({
  title = 'Nessun risultato',
  description = 'Non abbiamo trovato elementi corrispondenti alla tua richiesta.',
  icon = 'search',
  action,
}: EmptyStateProps) {
  const IconComponent = typeof icon === 'string' ? iconMap[icon] || SearchX : icon;

  return (
    <Card className="border-dashed border-gray-300 bg-gray-50/50">
      <CardContent className="flex flex-col items-center justify-center py-12 px-6 text-center">
        <div className="rounded-full bg-muted p-3 mb-4">
          <IconComponent className="h-6 w-6 text-muted-foreground" />
        </div>
        <h3 className="font-serif text-lg font-semibold text-gray-900">{title}</h3>
        <p className="text-sm text-gray-500 mt-1 max-w-sm">{description}</p>
        {action && <div className="mt-5">{action}</div>}
      </CardContent>
    </Card>
  );
}
