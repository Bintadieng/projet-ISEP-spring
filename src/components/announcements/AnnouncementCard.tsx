import { Announcement } from '../../lib/supabase';
import { AlertCircle, Bell, Calendar } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';

type AnnouncementCardProps = {
  announcement: Announcement;
};

const priorityStyles = {
  normal: 'bg-blue-50 border-blue-200',
  important: 'bg-orange-50 border-orange-200',
  urgent: 'bg-red-50 border-red-200',
};

const priorityIcons = {
  normal: Bell,
  important: AlertCircle,
  urgent: AlertCircle,
};

const categoryLabels = {
  general: 'Général',
  academic: 'Académique',
  administrative: 'Administratif',
  event: 'Événement',
};

export function AnnouncementCard({ announcement }: AnnouncementCardProps) {
  const Icon = priorityIcons[announcement.priority];
  const timeAgo = formatDistanceToNow(new Date(announcement.created_at), {
    addSuffix: true,
    locale: fr,
  });

  return (
    <div
      className={`rounded-lg border-2 p-6 ${priorityStyles[announcement.priority]}`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Icon className="w-5 h-5 text-gray-700" />
          <span className="px-2 py-1 bg-white text-xs font-medium rounded">
            {categoryLabels[announcement.category]}
          </span>
        </div>
        <div className="flex items-center text-sm text-gray-600">
          <Calendar className="w-4 h-4 mr-1" />
          <span>{timeAgo}</span>
        </div>
      </div>

      <h3 className="text-lg font-semibold text-gray-900 mb-2">{announcement.title}</h3>
      <p className="text-gray-700 whitespace-pre-line">{announcement.content}</p>

      {announcement.profiles && (
        <div className="mt-4 pt-4 border-t border-gray-300">
          <p className="text-sm text-gray-600">
            Publié par <span className="font-medium">{announcement.profiles.full_name}</span>
          </p>
        </div>
      )}
    </div>
  );
}
