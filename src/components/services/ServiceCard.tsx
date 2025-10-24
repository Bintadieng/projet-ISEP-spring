import { Service } from '../../lib/supabase';
import { Star, MapPin, DollarSign } from 'lucide-react';

type ServiceCardProps = {
  service: Service;
  onClick: (service: Service) => void;
};

export function ServiceCard({ service, onClick }: ServiceCardProps) {
  return (
    <div
      onClick={() => onClick(service)}
      className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{service.title}</h3>
          <p className="text-sm text-gray-600 mb-2">Par {service.profiles?.full_name}</p>
        </div>
        <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
          {service.category}
        </span>
      </div>

      <p className="text-gray-700 text-sm mb-4 line-clamp-2">{service.description}</p>

      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center space-x-4">
          {service.location && (
            <div className="flex items-center text-gray-600">
              <MapPin className="w-4 h-4 mr-1" />
              <span>{service.location}</span>
            </div>
          )}
          {service.price_range && (
            <div className="flex items-center text-gray-600">
              <DollarSign className="w-4 h-4 mr-1" />
              <span>{service.price_range}</span>
            </div>
          )}
        </div>

        {service.rating_count > 0 && (
          <div className="flex items-center text-yellow-500">
            <Star className="w-4 h-4 fill-current mr-1" />
            <span className="text-gray-900 font-medium">
              {service.rating_avg.toFixed(1)}
            </span>
            <span className="text-gray-500 ml-1">({service.rating_count})</span>
          </div>
        )}
      </div>
    </div>
  );
}
