// Componente funcional sin import de React necesario
import { useState, useEffect, useRef } from 'react';
import { IconSearch, IconHelp, IconBell, IconX } from '@tabler/icons-react';
import { api } from '../api/api';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';

interface HeaderProps {
  title: string;
  onOpenMobileMenu?: () => void;
}

export default function Header({ title, onOpenMobileMenu }: HeaderProps) {
  const [unreadCount, setUnreadCount] = useState(0);
  const [showNotification, setShowNotification] = useState(false);
  const navigate = useNavigate();
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const titleRef = useRef(title);
  const lastMessageCount = useRef<number | null>(null);

  // Solicitar permisos para notificaciones nativas del Sistema Operativo al cargar
  useEffect(() => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  }, []);

  // Mantiene la ref actualizada y resetea notificaciones al entrar a Chats
  useEffect(() => {
    titleRef.current = title;
    if (title === 'Conversaciones en Directo') {
      setUnreadCount(0);
      setShowNotification(false);
    }
  }, [title]);

  // Polling global (App-wide) para notificaciones de nuevos mensajes
  useEffect(() => {
    if (!localStorage.getItem('jwt_token')) return;

    const checkNewMessages = async () => {
      try {
        const data = await api.getDashboardStats();
        const currentRecibidos = data.mensajesRecibidos || 0;
        
        if (lastMessageCount.current !== null && currentRecibidos > lastMessageCount.current) {
          const newMessages = currentRecibidos - lastMessageCount.current;
          
          // Mostrar Toast y sumar contador solo si NO estamos viendo los chats actualmente
          if (titleRef.current !== 'Conversaciones en Directo') {
            setUnreadCount(prev => prev + newMessages);
            
            // 1. Reproducir sonido (Requiere el archivo public/notification.mp3)
            if (audioRef.current) {
              audioRef.current.currentTime = 0; // Reinicia el audio si ya estaba sonando
              audioRef.current.play().catch(e => console.log('Autoplay de audio bloqueado por el navegador', e));
            }

            // 2. Mostrar notificación nativa en Windows / macOS
            if ("Notification" in window && Notification.permission === "granted") {
              const notification = new Notification("¡Nuevo mensaje en Chatflow!", {
                body: `Tienes ${newMessages} mensaje(s) nuevo(s) sin revisar.`,
                icon: '/logo.png'
              });
              
              // Hacer que la notificación nativa también abra los chats al hacerle clic
              notification.onclick = () => {
                window.focus(); // Trae la ventana del navegador al frente
                navigate('/dashboard/chats');
              };
            }

            setShowNotification(true);
            setTimeout(() => setShowNotification(false), 5000);
          }
        }
        lastMessageCount.current = currentRecibidos;
      } catch (err) {
        // Ignorar silenciosamente si hay fallos temporales de red
      }
    };

    checkNewMessages();
    const interval = setInterval(checkNewMessages, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Elemento de Audio Oculto para notificaciones */}
      <audio ref={audioRef} src="/notification.mp3" preload="auto" />

      {/* Toast Notification Flotante */}
      {showNotification && createPortal(
        <div 
          className="fixed top-20 right-8 z-[99999] bg-[#111827] border border-[#6B63F0]/50 shadow-[0_8px_32px_rgba(107,99,240,0.3)] rounded-2xl p-4 flex items-start gap-4 animate-slide-right cursor-pointer"
          onClick={() => {
            setShowNotification(false);
            navigate('/dashboard/chats'); // Redirige al hacer click
          }}
        >
          <div className="w-10 h-10 rounded-full bg-[#6B63F0]/20 flex items-center justify-center text-[#818CF8] shrink-0">
            <IconBell size={20} className="animate-pulse" />
          </div>
          <div className="flex-1 pr-2">
            <h4 className="text-white font-bold text-sm">¡Mensaje recibido!</h4>
            <p className="text-[#9CA3AF] text-xs mt-0.5">Tienes {unreadCount} {unreadCount === 1 ? 'mensaje sin revisar' : 'mensajes sin revisar'}.</p>
          </div>
          <button 
            className="text-[#6B7280] hover:text-white transition-colors"
            onClick={(e) => {
              e.stopPropagation(); // Evita que se dispare el evento de redirección al cerrar
              setShowNotification(false);
            }}
            title="Cerrar notificación"
          >
            <IconX size={16} />
          </button>
        </div>,
        document.body
      )}

      <header className="h-[60px] bg-[#0A0A1A]/80 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-4 md:px-8 shrink-0 relative z-20">
      {/* Título de la sección actual y Subtítulo */}
      <div className="flex items-center gap-3">
        {onOpenMobileMenu && (
          <button 
            onClick={onOpenMobileMenu}
            className="md:hidden p-2 -ml-2 text-[#9CA3AF] hover:text-white hover:bg-white/5 rounded-lg transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>
        )}
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight" style={{ fontFamily: "'Outfit', sans-serif" }}>
            {title}
          </h1>
          {title === 'Insights de Rendimiento' && (
            <p className="hidden sm:block text-[13px] text-[#9CA3AF] font-medium mt-0.5">Resumen de actividad — últimos 7 días</p>
          )}
        </div>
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
        <button 
          onClick={() => setUnreadCount(0)}
          className="p-2 text-[#9CA3AF] hover:text-white hover:bg-white/5 rounded-full transition-colors relative" 
          title="Notificaciones"
        >
          <IconBell className="w-5 h-5" stroke={2} />
          {/* Indicador de notificación dinámico */}
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-[#F43F5E] border-2 border-[#0A0A1A] rounded-full animate-pulse shadow-[0_0_8px_rgba(244,63,94,0.6)]"></span>
          )}
        </button>
      </div>
      </header>
    </>
  );
}