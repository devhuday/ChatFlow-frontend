import { Link } from 'react-router-dom';
import { IconLayoutDashboard, IconRobot, IconMessageCircle, IconPuzzle, IconSettings, IconLogout, IconX } from '@tabler/icons-react';
import CustomScrollbar from './CustomScrollbar';

interface SidebarProps {
  activeTab: string;
  onLogout: () => void;
  user?: any;
  onCloseMobile?: () => void;
}

export default function Sidebar({ activeTab, onLogout, user, onCloseMobile }: SidebarProps) {
  const userName = user?.name || 'Usuario';
  const userEmail = user?.email || 'Administrador';
  const profilePicUrl = user?.profilePicUrl;

  const navItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: <IconLayoutDashboard className="w-5 h-5" stroke={2} />,
    },
    {
      id: 'bots',
      label: 'Mis Bots',
      icon: <IconRobot className="w-5 h-5" stroke={2} />,
    },
    {
      id: 'chats',
      label: 'Chats',
      icon: <IconMessageCircle className="w-5 h-5" stroke={2} />,
    },
    {
      id: 'integrations',
      label: 'Integraciones',
      icon: <IconPuzzle className="w-5 h-5" stroke={2} />,
    },
    {
      id: 'settings',
      label: 'Configuración',
      icon: <IconSettings className="w-5 h-5" stroke={2} />,
    },
  ];

  return (
    <div className="w-64 bg-[#07071A]/80 backdrop-blur-xl border-r border-white/5 flex flex-col h-full shadow-2xl relative z-20">
      {/* Logo & Marca */}
      <div className="h-[60px] flex items-center justify-between px-6 border-b border-white/5 shrink-0">
        <Link to="/dashboard" onClick={onCloseMobile} className="flex items-center gap-2.5 no-underline logo-glow">
          <div className="w-8 h-8 flex items-center justify-center shrink-0">
            <img src="/logo.png" alt="Chatflow Logo" className="w-full h-full object-contain rounded-xl" onError={(e) => { e.currentTarget.src = '/logo.svg'; }} />
          </div>
          <span className="logo-wordmark text-[20px]">Chatflow</span>
        </Link>
        {onCloseMobile && (
          <button 
            onClick={onCloseMobile} 
            className="md:hidden p-1.5 text-[#9CA3AF] hover:text-white hover:bg-white/10 rounded-lg transition-colors"
          >
            <IconX className="w-5 h-5" stroke={2} />
          </button>
        )}
      </div>

      {/* Navegación */}
      <CustomScrollbar className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        <div className="px-3 text-[11px] font-bold text-indigo-300/50 tracking-widest mb-3 mt-2">PRINCIPAL</div>
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <Link
              key={item.id}
              to={item.id === 'dashboard' ? '/dashboard' : `/dashboard/${item.id}`}
              onClick={onCloseMobile}
              className={`w-full flex items-center px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 ${
                isActive
                  ? 'bg-[#5B4EE8]/20 text-white border border-[#5B4EE8]/30'
                  : 'text-[#9CA3AF] hover:bg-white/5 hover:text-white border border-transparent'
              }`}
            >
              <span className={`mr-3 ${isActive ? 'text-[#818CF8]' : 'text-[#6B7280]'}`}>
                {item.icon}
              </span>
              {item.label}
              {isActive && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.8)]"></span>
              )}
            </Link>
          );
        })}
      </CustomScrollbar>

      {/* Perfil & Logout */}
      <div className="p-4 border-t border-white/5 space-y-3 bg-[#0A0A1A]/50">
        {/* Tarjeta de Perfil */}
        <div className="flex items-center gap-3 px-2 py-2">
          {profilePicUrl ? (
            <img src={profilePicUrl} alt={userName} className="w-10 h-10 rounded-full object-cover shadow-md shrink-0 border border-indigo-500/50" />
          ) : (
            <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold text-sm shadow-md shrink-0">
              {userName.charAt(0).toUpperCase()}
            </div>
          )}
          <div className="overflow-hidden">
            <p className="text-sm font-medium text-white leading-tight truncate">{userName}</p>
            <p className="text-[11px] text-indigo-300/70 truncate mt-0.5">{userEmail}</p>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center px-3 py-2.5 text-sm font-medium text-rose-400 rounded-lg hover:bg-rose-500/10 hover:text-rose-300 transition-colors"
        >
          <IconLogout className="w-5 h-5 mr-3" stroke={2} />
          Cerrar Sesión
        </button>
      </div>
    </div>
  );
}