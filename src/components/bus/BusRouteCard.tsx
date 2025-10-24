import { BusRoute } from '../../lib/supabase';
import { Bus, MapPin, Clock } from 'lucide-react';

type BusRouteCardProps = {
  route: BusRoute;
  onReserve: (route: BusRoute) => void;
  isReserved?: boolean;
};

export function BusRouteCard({ route, onReserve, isReserved }: BusRouteCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-center mb-4">
        <div className="p-3 bg-blue-100 rounded-lg mr-4">
          <Bus className="w-6 h-6 text-blue-600" />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900">{route.name}</h3>
          <p className="text-sm text-gray-600">Capacité: {route.capacity} places</p>
        </div>
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex items-start">
          <MapPin className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-gray-700">Départ</p>
            <p className="text-sm text-gray-600">{route.departure_location}</p>
          </div>
        </div>

        <div className="flex items-start">
          <MapPin className="w-5 h-5 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-gray-700">Arrivée</p>
            <p className="text-sm text-gray-600">{route.arrival_location}</p>
          </div>
        </div>

        <div className="flex items-center">
          <Clock className="w-5 h-5 text-gray-600 mr-2" />
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-gray-700">{route.departure_time}</span>
            <span className="text-gray-400">→</span>
            <span className="text-sm font-medium text-gray-700">{route.arrival_time}</span>
          </div>
        </div>
      </div>

      <button
        onClick={() => onReserve(route)}
        disabled={isReserved}
        className={`w-full py-2 px-4 rounded-md transition-colors ${
          isReserved
            ? 'bg-green-100 text-green-800 cursor-default'
            : 'bg-blue-600 text-white hover:bg-blue-700'
        }`}
      >
        {isReserved ? 'Déjà réservé' : 'Réserver'}
      </button>
    </div>
  );
}
