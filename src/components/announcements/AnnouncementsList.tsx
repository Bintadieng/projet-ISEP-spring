import { useState, useEffect } from 'react';
import { supabase, Announcement } from '../../lib/supabase';
import { AnnouncementCard } from './AnnouncementCard';
import { useAuth } from '../../contexts/AuthContext';
import { Plus } from 'lucide-react';

type AnnouncementsListProps = {
  onCreateAnnouncement?: () => void;
};

export function AnnouncementsList({ onCreateAnnouncement }: AnnouncementsListProps) {
  const { profile } = useAuth();
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const canCreateAnnouncement = profile?.role === 'admin' || profile?.role === 'teacher';

  const categories = [
    { value: 'all', label: 'Toutes' },
    { value: 'general', label: 'Général' },
    { value: 'academic', label: 'Académique' },
    { value: 'administrative', label: 'Administratif' },
    { value: 'event', label: 'Événement' },
  ];

  useEffect(() => {
    loadAnnouncements();
  }, []);

  const loadAnnouncements = async () => {
    try {
      const { data, error } = await supabase
        .from('announcements')
        .select('*, profiles(*)')
        .eq('published', true)
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) throw error;
      setAnnouncements(data || []);
    } catch (error) {
      console.error('Error loading announcements:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredAnnouncements = announcements.filter((announcement) =>
    selectedCategory === 'all' || announcement.category === selectedCategory
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Chargement des annonces...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Actualités et Annonces</h2>
        {canCreateAnnouncement && onCreateAnnouncement && (
          <button
            onClick={onCreateAnnouncement}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-5 h-5 mr-2" />
            Nouvelle annonce
          </button>
        )}
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((category) => (
          <button
            key={category.value}
            onClick={() => setSelectedCategory(category.value)}
            className={`px-4 py-2 rounded-md whitespace-nowrap transition-colors ${
              selectedCategory === category.value
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      {filteredAnnouncements.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">Aucune annonce disponible</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredAnnouncements.map((announcement) => (
            <AnnouncementCard key={announcement.id} announcement={announcement} />
          ))}
        </div>
      )}
    </div>
  );
}
