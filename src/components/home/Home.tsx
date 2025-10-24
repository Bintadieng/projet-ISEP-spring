import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';
import { Users, Briefcase, Calendar, Bus, TrendingUp } from 'lucide-react';

type Stats = {
  servicesCount: number;
  eventsCount: number;
  announcementsCount: number;
  busRoutesCount: number;
};

export function Home() {
  const { profile } = useAuth();
  const [stats, setStats] = useState<Stats>({
    servicesCount: 0,
    eventsCount: 0,
    announcementsCount: 0,
    busRoutesCount: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [services, events, announcements, routes] = await Promise.all([
        supabase.from('services').select('id', { count: 'exact', head: true }),
        supabase.from('events').select('id', { count: 'exact', head: true }),
        supabase.from('announcements').select('id', { count: 'exact', head: true }),
        supabase.from('bus_routes').select('id', { count: 'exact', head: true }),
      ]);

      setStats({
        servicesCount: services.count || 0,
        eventsCount: events.count || 0,
        announcementsCount: announcements.count || 0,
        busRoutesCount: routes.count || 0,
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  const statCards = [
    {
      title: 'Services',
      value: stats.servicesCount,
      icon: Briefcase,
      color: 'bg-blue-500',
    },
    {
      title: 'Événements',
      value: stats.eventsCount,
      icon: Calendar,
      color: 'bg-green-500',
    },
    {
      title: 'Annonces',
      value: stats.announcementsCount,
      icon: TrendingUp,
      color: 'bg-orange-500',
    },
    {
      title: 'Lignes de bus',
      value: stats.busRoutesCount,
      icon: Bus,
      color: 'bg-purple-500',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Bienvenue, {profile?.full_name}
        </h1>
        <p className="text-gray-600">
          Voici un aperçu de la plateforme ISEP Connect
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${card.color}`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">{card.value}</h3>
              <p className="text-gray-600 text-sm">{card.title}</p>
            </div>
          );
        })}
      </div>

      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-8 text-white">
        <h2 className="text-2xl font-bold mb-4">À propos de ISEP Connect</h2>
        <p className="text-blue-100 mb-6 leading-relaxed">
          ISEP Connect est la plateforme de communication interne de l'Institut Supérieur
          d'Enseignement Professionnel. Elle facilite les échanges entre étudiants, enseignants
          et administration, tout en permettant aux étudiants de partager leurs compétences et
          services professionnels.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white bg-opacity-10 rounded-lg p-4">
            <Users className="w-8 h-8 mb-2" />
            <h3 className="font-semibold mb-1">Communication</h3>
            <p className="text-sm text-blue-100">
              Échangez facilement avec toute la communauté ISEP
            </p>
          </div>
          <div className="bg-white bg-opacity-10 rounded-lg p-4">
            <Briefcase className="w-8 h-8 mb-2" />
            <h3 className="font-semibold mb-1">Services</h3>
            <p className="text-sm text-blue-100">
              Partagez vos compétences professionnelles
            </p>
          </div>
          <div className="bg-white bg-opacity-10 rounded-lg p-4">
            <Calendar className="w-8 h-8 mb-2" />
            <h3 className="font-semibold mb-1">Activités</h3>
            <p className="text-sm text-blue-100">
              Restez informé de tous les événements
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
