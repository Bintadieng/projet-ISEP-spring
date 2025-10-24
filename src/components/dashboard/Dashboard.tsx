import { useState } from 'react';
import { Header } from '../layout/Header';
import { Sidebar } from '../layout/Sidebar';
import { ServicesList } from '../services/ServicesList';
import { AnnouncementsList } from '../announcements/AnnouncementsList';
import { EventsList } from '../events/EventsList';
import { BusList } from '../bus/BusList';
import { Home as HomeView } from '../home/Home';

export function Dashboard() {
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomeView />;
      case 'services':
        return (
          <ServicesList
            onCreateService={() => alert('Feature coming soon')}
            onViewService={() => alert('Feature coming soon')}
          />
        );
      case 'announcements':
        return <AnnouncementsList />;
      case 'events':
        return <EventsList />;
      case 'bus':
        return <BusList />;
      default:
        return <HomeView />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">{renderContent()}</div>
        </main>
      </div>
    </div>
  );
}
