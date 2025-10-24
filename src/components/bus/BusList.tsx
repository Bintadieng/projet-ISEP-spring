import { useState, useEffect } from 'react';
import { supabase, BusRoute, BusReservation } from '../../lib/supabase';
import { BusRouteCard } from './BusRouteCard';
import { useAuth } from '../../contexts/AuthContext';
import { Calendar } from 'lucide-react';
import { format } from 'date-fns';

export function BusList() {
  const { user } = useAuth();
  const [routes, setRoutes] = useState<BusRoute[]>([]);
  const [reservations, setReservations] = useState<BusReservation[]>([]);
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRoutes();
    if (user) {
      loadReservations();
    }
  }, [user, selectedDate]);

  const loadRoutes = async () => {
    try {
      const { data, error } = await supabase
        .from('bus_routes')
        .select('*')
        .eq('active', true)
        .order('departure_time', { ascending: true });

      if (error) throw error;
      setRoutes(data || []);
    } catch (error) {
      console.error('Error loading routes:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadReservations = async () => {
    try {
      const { data, error } = await supabase
        .from('bus_reservations')
        .select('*, bus_routes(*)')
        .eq('user_id', user!.id)
        .eq('date', selectedDate)
        .eq('status', 'confirmed');

      if (error) throw error;
      setReservations(data || []);
    } catch (error) {
      console.error('Error loading reservations:', error);
    }
  };

  const handleReserve = async (route: BusRoute) => {
    if (!user) return;

    try {
      const { error } = await supabase.from('bus_reservations').insert({
        route_id: route.id,
        user_id: user.id,
        date: selectedDate,
        status: 'confirmed',
      });

      if (error) {
        if (error.code === '23505') {
          alert('Vous avez déjà réservé ce trajet pour cette date');
        } else {
          throw error;
        }
        return;
      }

      loadReservations();
    } catch (error) {
      console.error('Error making reservation:', error);
      alert('Erreur lors de la réservation');
    }
  };

  const isReserved = (routeId: string) => {
    return reservations.some((r) => r.route_id === routeId);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Chargement des itinéraires...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Bus de Ramassage</h2>
      </div>

      <div className="bg-white rounded-lg shadow p-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Sélectionner une date
        </label>
        <div className="flex items-center">
          <Calendar className="w-5 h-5 text-gray-400 mr-2" />
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            min={format(new Date(), 'yyyy-MM-dd')}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {reservations.length > 0 && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <h3 className="font-semibold text-green-900 mb-2">Vos réservations pour cette date</h3>
          <div className="space-y-2">
            {reservations.map((reservation) => (
              <div key={reservation.id} className="flex items-center text-sm text-green-800">
                <span className="font-medium">{reservation.bus_routes?.name}</span>
                <span className="mx-2">-</span>
                <span>{reservation.bus_routes?.departure_time}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {routes.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">Aucun itinéraire disponible</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {routes.map((route) => (
            <BusRouteCard
              key={route.id}
              route={route}
              onReserve={handleReserve}
              isReserved={isReserved(route.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
