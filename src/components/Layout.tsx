import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import CustomScrollbar from './CustomScrollbar';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onLogout: () => void;
  user?: any;
}

export default function Layout({ children, activeTab, onLogout, user }: LayoutProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const titles: Record<string, string> = {
    dashboard: 'Insights de Rendimiento',
    bots: 'Gestión de Bots',
    chats: 'Conversaciones en Directo',
    integrations: 'Integraciones Externas',
    settings: 'Configuración del Sistema',
  };

  return (
    <div className="flex h-screen hero-bg grain overflow-hidden text-white relative">
      {/* Fondo oscuro para móvil cuando el menú está abierto */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden animate-fade-in"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <div className={`fixed inset-y-0 left-0 transform ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 transition-transform duration-300 ease-in-out z-50 md:z-20 h-full`}>
        <Sidebar 
          activeTab={activeTab} 
          onLogout={onLogout} 
          user={user}
          onCloseMobile={() => setIsMobileMenuOpen(false)}
        />
      </div>
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative z-10">
        <div className="grid-lines" />
        <div className="animate-fade-in delay-100 relative z-10">
          <Header 
            title={titles[activeTab] || 'Dashboard'} 
            onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          />
        </div>
        <CustomScrollbar className="flex-1 flex flex-col min-h-0 overflow-y-auto p-4 md:p-8 relative z-10">
          {children}
        </CustomScrollbar>
      </div>
    </div>
  );
}
