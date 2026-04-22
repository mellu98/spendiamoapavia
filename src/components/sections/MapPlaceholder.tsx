import { MapPin } from 'lucide-react';

export default function MapPlaceholder() {
  return (
    <div className="bg-gray-100 border border-gray-200 rounded-lg h-64 flex flex-col items-center justify-center text-gray-500">
      <MapPin size={32} className="text-gray-400 mb-2" />
      <span className="text-sm font-medium">Mappa</span>
      <span className="text-xs text-gray-400 mt-1">Integrazione Google Maps / OpenStreetMap</span>
    </div>
  );
}