import { useState, useEffect } from 'react';
import { supabase, Event } from '../../lib/supabase';
import { EventCard } from './EventCard';
import { useAuth } from '../../contexts/AuthContext';
import { Plus } from 'lucide-react';

type EventsListProps = {
  onCreateEvent?: () => void;
};

export function EventsList({ onCreateEvent }: EventsListProps) {
  const { user, profile } = useAuth();
  const [events, setEvents] = useState<Event[]>([]);
  const [registeredEventIds, setRegisteredEventIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  const canCreateEvent = profile?.role === 'admin' || profile?.role === 'teacher';

  useEffect(() => {
    loadEvents();
    if (user) {
      loadRegistrations();
    }
  }, [user]);

  const loadEvents = async () => {
    try {
      const { data, error } = await supabase
        .from('events')
        .select('*, profiles(*)')
        .gte('end_time', new Date().toISOString())
        .order('start_time', { ascending: true });

      if (error) throw error;
      setEvents(data || []);
    } catch (error) {
      console.error('Error loading events:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadRegistrations = async () => {
    try {
      const { data, error } = await supabase
        .from('event_registrations')
        .select('event_id')
        .eq('user_id', user!.id)
        .eq('status', 'confirmed');

      if (error) throw error;
      setRegisteredEventIds(new Set(data?.map((r) => r.event_id) || []));
    } catch (error) {
      console.error('Error loading registrations:', error);
    }
  };

  const handleRegister = async (event: Event) => {
    if (!user) return;

    try {
      const { error } = await supabase.from('event_registrations').insert({
        event_id: event.id,
        user_id: user.id,
        status: 'confirmed',
      });

      if (error) throw error;

      await supabase
        .from('events')
        .update({ current_participants: event.current_participants + 1 })
        .eq('id', event.id);

      setRegisteredEventIds(new Set(registeredEventIds).add(event.id));
      loadEvents();
    } catch (error) {
      console.error('Error registering for event:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Chargement des événements...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Calendrier des Activités</h2>
        {canCreateEvent && onCreateEvent && (
          <button
            onClick={onCreateEvent}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-5 h-5 mr-2" />
            Créer un événement
          </button>
        )}
      </div>

      {events.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">Aucun événement à venir</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onRegister={handleRegister}
              isRegistered={registeredEventIds.has(event.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
