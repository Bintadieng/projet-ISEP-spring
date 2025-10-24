import { Home, Briefcase, Bell, Calendar, Bus } from 'lucide-react';

type SidebarProps = {
  activeTab: string;
  onTabChange: (tab: string) => void;
};

const menuItems = [
  { id: 'home', label: 'Accueil', icon: Home },
  { id: 'services', label: 'Services', icon: Briefcase },
  { id: 'announcements', label: 'Annonces', icon: Bell },
  { id: 'events', label: 'Événements', icon: Calendar },
  { id: 'bus', label: 'Transport', icon: Bus },
];

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  return (
    <aside className="w-64 bg-white border-r border-gray-200 h-[calc(100vh-4rem)] sticky top-16">
      <nav className="p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Icon className={`w-5 h-5 mr-3 ${isActive ? 'text-blue-700' : 'text-gray-600'}`} />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
