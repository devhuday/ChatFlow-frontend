// Componente funcional sin import de React necesario
import { IconSearch, IconHelp, IconBell } from '@tabler/icons-react';

interface HeaderProps {
  title: string;
}

export default function Header({ title }: HeaderProps) {
  return (
    <header className="h-[60px] bg-[#0A0A1A]/80 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-8 shrink-0 relative z-20">
      {/* Título de la sección actual y Subtítulo */}
      <div>
        <h1 className="text-xl font-bold text-white tracking-tight" style={{ fontFamily: "'Outfit', sans-serif" }}>
          {title}
        </h1>
        {title === 'Insights de Rendimiento' && (
          <p className="text-[13px] text-[#9CA3AF] font-medium mt-0.5">Resumen de actividad — últimos 7 días</p>
        )}
      </div>

      {/* Herramientas Globales */}
      <div className="flex items-center gap-4">
        
        {/* Buscador Global (Oculto en móviles muy pequeños) */}
        <div className="hidden md:flex relative group">
          <IconSearch className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280] group-focus-within:text-[#818CF8] transition-colors" stroke={2} />
          <input 
            type="text" 
            placeholder="Buscar bots, chats..." 
            className="pl-9 pr-4 py-1.5 bg-[#111827] border border-white/10 rounded-full text-sm focus:outline-none focus:ring-1 focus:ring-[#5B4EE8] transition-all w-64 text-white placeholder:text-[#6B7280]"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 hidden lg:flex items-center gap-0.5">
             <kbd className="font-sans px-1.5 py-0.5 bg-white/5 border border-white/10 rounded text-[10px] font-bold text-[#9CA3AF] shadow-sm">Ctrl</kbd>
             <kbd className="font-sans px-1.5 py-0.5 bg-white/5 border border-white/10 rounded text-[10px] font-bold text-[#9CA3AF] shadow-sm">K</kbd>
          </div>
        </div>

        <div className="h-6 w-px bg-white/10 mx-1 hidden sm:block"></div>

        {/* Icono de Ayuda / Documentación */}
        <button className="p-2 text-[#9CA3AF] hover:text-white hover:bg-white/5 rounded-full transition-colors" title="Centro de Ayuda">
          <IconHelp className="w-5 h-5" stroke={2} />
        </button>

        {/* Campana de Notificaciones */}
        <button className="p-2 text-[#9CA3AF] hover:text-white hover:bg-white/5 rounded-full transition-colors relative" title="Notificaciones">
          <IconBell className="w-5 h-5" stroke={2} />
          {/* Indicador de notificación */}
          <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-[#F472B6] border-2 border-[#0A0A1A] rounded-full"></span>
        </button>
      </div>
    </header>
  );
}