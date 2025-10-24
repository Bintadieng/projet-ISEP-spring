import { Event } from '../../lib/supabase';
import { Calendar, MapPin, Users, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

type EventCardProps = {
  event: Event;
  onRegister?: (event: Event) => void;
  isRegistered?: boolean;
};

export function EventCard({ event, onRegister, isRegistered }: EventCardProps) {
  const startDate = new Date(event.start_time);
  const endDate = new Date(event.end_time);
  const isFull = event.max_participants && event.current_participants >= event.max_participants;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{event.title}</h3>
          <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded">
            {event.category}
          </span>
        </div>
      </div>

      <p className="text-gray-700 text-sm mb-4">{event.description}</p>

      <div className="space-y-2 mb-4">
        <div className="flex items-center text-sm text-gray-600">
          <Calendar className="w-4 h-4 mr-2" />
          <span>{format(startDate, 'PPP', { locale: fr })}</span>
        </div>

        <div className="flex items-center text-sm text-gray-600">
          <Clock className="w-4 h-4 mr-2" />
          <span>
            {format(startDate, 'HH:mm')} - {format(endDate, 'HH:mm')}
          </span>
        </div>

        <div className="flex items-center text-sm text-gray-600">
          <MapPin className="w-4 h-4 mr-2" />
          <span>{event.location}</span>
        </div>

        {event.max_participants && (
          <div className="flex items-center text-sm text-gray-600">
            <Users className="w-4 h-4 mr-2" />
            <span>
              {event.current_participants} / {event.max_participants} participants
            </span>
          </div>
        )}
      </div>

      {onRegister && (
        <button
          onClick={() => onRegister(event)}
          disabled={isFull || isRegistered}
          className={`w-full py-2 px-4 rounded-md transition-colors ${
            isRegistered
              ? 'bg-green-100 text-green-800 cursor-default'
              : isFull
              ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
              : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          {isRegistered ? 'Déjà inscrit' : isFull ? 'Complet' : 'S\'inscrire'}
        </button>
      )}
    </div>
  );
}
