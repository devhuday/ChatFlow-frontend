import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onLogout: () => void;
  user?: any;
}

export default function Layout({ children, activeTab, onLogout, user }: LayoutProps) {
  const titles: Record<string, string> = {
    dashboard: 'Insights de Rendimiento',
    bots: 'Gestión de Bots',
    chats: 'Conversaciones en Directo',
    integrations: 'Integraciones Externas',
    settings: 'Configuración del Sistema',
  };

  return (
    <div className="flex h-screen hero-bg grain overflow-hidden text-white">
      <div className="animate-slide-right h-full z-20">
        <Sidebar 
          activeTab={activeTab} 
          onLogout={onLogout} 
          user={user}
        />
      </div>
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative z-10">
        <div className="grid-lines" />
        <div className="animate-fade-in delay-100 relative z-10">
          <Header title={titles[activeTab] || 'Dashboard'} />
        </div>
        <main className="flex-1 flex flex-col min-h-0 overflow-y-auto p-8 relative z-10">
          {children}
        </main>
      </div>
    </div>
  );
}
