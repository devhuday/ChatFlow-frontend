import React, { useState, useRef, useEffect } from 'react';
import type { Bot } from '../utils/types';
import { IconChevronDown, IconRobot, IconUser, IconSend } from '@tabler/icons-react';
import { useChats } from '../hooks/useChats';
import CustomScrollbar from '../components/CustomScrollbar';

interface ChatInterfaceProps {
  bots: Bot[];
}

export default function ChatInterface({ bots }: ChatInterfaceProps) {
  const {
    chats,
    isLoadingChats,
    selectedBotId,
    setSelectedBotId,
    selectedChatId,
    setSelectedChatId,
    activeChat,
    sendMessage,
    isChatPaused,
    toggleChatPause
  } = useChats(bots);

  const [isBotSelectOpen, setIsBotSelectOpen] = useState(false);
  const botSelectRef = useRef<HTMLDivElement>(null);
  const [messageText, setMessageText] = useState('');
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Cerrar el selector al hacer clic fuera de él
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (botSelectRef.current && !botSelectRef.current.contains(event.target as Node)) {
        setIsBotSelectOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Auto-scroll al último mensaje
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [activeChat?.messages.length, activeChat?.id]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim()) return;
    
    const textToSend = messageText.trim();
    setMessageText('');

    try {
      await sendMessage(textToSend);
    } catch (error) {
      setMessageText(textToSend);
    }
  };

  const selectedBot = bots.find(b => b.id === selectedBotId);
  const selectedBotName = selectedBot ? (selectedBot.name || (selectedBot as any).botName || selectedBot.id) : 'Selecciona un bot';

  return (
    <div className="flex flex-1 w-full min-h-[500px] md:min-h-[600px] bg-gradient-to-br from-[#111827] to-[#0A0A1A] rounded-[24px] shadow-[0_16px_32px_rgba(0,0,0,0.4)] overflow-hidden border border-white/10 relative z-10">
      {/* Sidebar de Chats */}
      <div className={`w-full md:w-1/3 flex-col border-r border-white/10 bg-[#0A0A1A]/30 backdrop-blur-sm z-10 relative ${activeChat ? 'hidden md:flex' : 'flex'}`}>
        <div className="p-4 bg-[#111827]/50 border-b border-white/5 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white tracking-tight">Mensajes</h2>
            <span className="bg-[#6B63F0]/20 text-[#818CF8] border border-[#6B63F0]/30 text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full">
              {chats.length} Activos
            </span>
          </div>
          
          {/* Selector de Bot Personalizado */}
          <div className="relative" ref={botSelectRef}>
            <button
              onClick={() => setIsBotSelectOpen(!isBotSelectOpen)}
              className="w-full flex items-center justify-between p-2.5 bg-[#111827] border border-white/10 hover:border-[#6B63F0]/50 rounded-xl text-sm text-white shadow-sm transition-all focus:outline-none focus:ring-1 focus:ring-[#6B63F0]"
            >
              <div className="flex items-center gap-2 truncate">
                <div className="w-7 h-7 rounded-lg bg-[#6B63F0]/20 flex items-center justify-center text-[#818CF8] border border-[#6B63F0]/30 shrink-0">
                  <IconRobot size={18} stroke={1.5} />
                </div>
                <span className="font-medium truncate">{selectedBotName}</span>
              </div>
              <IconChevronDown size={16} stroke={2} className={`text-[#818CF8] transition-transform duration-200 shrink-0 ${isBotSelectOpen ? 'rotate-180' : ''}`} />
            </button>

            {isBotSelectOpen && (
              <div className="absolute z-50 top-full left-0 right-0 mt-2 bg-[#111827] border border-white/10 rounded-xl shadow-[0_16px_32px_rgba(0,0,0,0.5)] py-1.5 overflow-hidden animate-fade-in-fast">
                {bots.length === 0 ? (
                  <div className="px-4 py-3 text-sm text-[#6B7280] text-center">No hay bots disponibles</div>
                ) : (
                  bots.map(b => {
                    const val = b.id;
                    const display = b.name || (b as any).botName || b.id;
                    const isSelected = val === selectedBotId;
                    return (
                      <button
                        key={b.id}
                        onClick={() => {
                          setSelectedBotId(val);
                          setIsBotSelectOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 text-sm transition-colors flex items-center gap-2.5 ${
                          isSelected ? 'bg-[#6B63F0]/20 text-[#818CF8] font-bold' : 'text-[#9CA3AF] hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <div className={`w-2 h-2 rounded-full shrink-0 ${isSelected ? 'bg-[#818CF8] shadow-[0_0_8px_rgba(129,140,248,0.8)]' : 'bg-white/10'}`} />
                        <span className="truncate">{display}</span>
                      </button>
                    );
                  })
                )}
              </div>
            )}
          </div>
        </div>
        
        <CustomScrollbar className="flex-1 overflow-y-auto">
          {isLoadingChats ? (
            <div className="p-8 flex justify-center text-[#818CF8]">
              <svg className="animate-spin h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
            </div>
          ) : chats.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#6B7280]">
              No hay chats para este bot.
            </div>
          ) : (
            chats.map((chat) => (
              <div
                key={chat.id}
                onClick={() => setSelectedChatId(chat.id)}
                className={`flex items-center p-4 cursor-pointer border-b border-white/5 transition-all ${
                  selectedChatId === chat.id ? 'bg-white/5 border-l-2 border-l-[#818CF8]' : 'hover:bg-white/5 border-l-2 border-l-transparent'
                }`}
              >
                <div className="h-12 w-12 rounded-full bg-[#6B63F0]/20 flex items-center justify-center text-[#818CF8] border border-[#6B63F0]/30 flex-shrink-0">
                  <IconUser size={24} stroke={1.5} />
                </div>
                <div className="ml-4 flex-1 overflow-hidden">
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className={`font-bold truncate ${selectedChatId === chat.id ? 'text-white' : 'text-[#D1D5DB]'}`}>{chat.userName}</h3>
                    <span className="text-[10px] font-medium text-[#6B7280] flex-shrink-0">
                      {chat.lastTimestamp}
                    </span>
                  </div>
                  <p className="text-xs text-[#9CA3AF] truncate font-medium">{chat.lastMessage}</p>
                </div>
              </div>
            ))
          )}
        </CustomScrollbar>
      </div>

      {/* Área Principal de Chat */}
      {activeChat ? (
        <div className="flex-1 flex flex-col relative z-10">
          {/* Fondo sutil tipo WhatsApp Oscuro */}
          <div className="absolute inset-0 bg-[url('https://i.pinimg.com/736x/8c/98/99/8c98994518b575bfd8c949e91d20548b.jpg')] opacity-5 mix-blend-overlay pointer-events-none z-0"></div>
          
          {/* Header del Chat */}
          <div className="flex items-center p-4 bg-[#111827]/80 backdrop-blur-md border-b border-white/5 shadow-sm z-20">
            <button 
              onClick={() => setSelectedChatId(null)}
              className="md:hidden mr-3 p-1.5 -ml-2 text-[#9CA3AF] hover:text-white hover:bg-white/5 rounded-lg transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
            </button>
            <div className="h-10 w-10 rounded-full bg-[#6B63F0]/20 flex items-center justify-center text-[#818CF8] border border-[#6B63F0]/30">
              <IconUser size={20} stroke={1.5} />
            </div>
            <div className="ml-3 sm:ml-4 flex-1 overflow-hidden">
              <h2 className="font-bold text-white tracking-tight truncate">{activeChat.userName}</h2>
              <p className="text-[11px] font-medium text-[#9CA3AF]">{activeChat.userPhone}</p>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Botón de Pausa / Reanudar (Intervención Humana) */}
              <button
                onClick={toggleChatPause}
                title={isChatPaused ? 'Reanudar respuestas automáticas del bot' : 'Pausar bot para responder manualmente'}
                className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl text-white font-bold text-xs transition-all shadow-[0_4px_14px_rgba(0,0,0,0.2)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.3)] active:scale-95 ${
                  isChatPaused 
                    ? 'bg-gradient-to-r from-[#F59E0B] to-[#D97706] shadow-[0_0_15px_rgba(245,158,11,0.3)]' 
                    : 'bg-gradient-to-r from-[#6B63F0] to-[#8b5cf6] shadow-[0_0_15px_rgba(107,99,240,0.3)]'
                }`}
              >
                {isChatPaused ? <IconUser size={16} stroke={2.5} /> : <IconRobot size={16} stroke={2.5} />}
                <span className="hidden sm:inline">
                  {isChatPaused ? 'Modo Humano' : 'Bot Activo'}
                </span>
              </button>

              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-[#0A0A1A]/50 border border-white/10 rounded-lg shadow-sm">
                <span className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider">Asignado a:</span>
                <span className="text-xs font-bold text-[#818CF8]">{bots.find(b => b.id === activeChat.botId)?.name || activeChat.botId || 'Desconocido'}</span>
              </div>
            </div>
          </div>

          {/* Contenedor de Mensajes */}
          <CustomScrollbar className="flex-1 overflow-y-auto p-4 space-y-4 z-10 relative" ref={chatContainerRef}>
            {activeChat.messages.map((msg: any) => {
              const isBot = msg.sender === 'bot'; // 'bot' es tu sistema (derecha), 'user' es el cliente de WP (izquierda)
              return (
                <div
                  key={msg.id}
                  className={`flex ${isBot ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[75%] px-4 py-2.5 rounded-2xl shadow-sm relative ${
                      isBot
                        ? 'bg-gradient-to-br from-[#6B63F0] to-[#8b5cf6] text-white rounded-tr-sm shadow-[0_4px_14px_rgba(107,99,240,0.3)] border border-[#a78bfa]/20'
                        : 'bg-[#1F2937] text-[#E5E7EB] rounded-tl-sm border border-white/5 shadow-[0_4px_14px_rgba(0,0,0,0.2)]'
                    }`}
                  >
                    {isBot && (
                      <span className="block text-[9px] text-[#C084FC] font-extrabold mb-1 tracking-wider uppercase">
                        {bots.find(b => b.id === activeChat.botId)?.name || activeChat.botId || 'Bot'}
                      </span>
                    )}
                    <div className="text-sm leading-relaxed whitespace-pre-wrap">
                      {msg.actionType === 'image' && msg.mediaUrl && (
                        <div className="mb-2 -mx-1 -mt-1">
                          <img src={msg.mediaUrl} alt="Adjunto" className="max-w-full rounded-xl object-cover border border-white/10" />
                        </div>
                      )}
                      {msg.actionType === 'document' && msg.mediaUrl && (
                        <div className="mb-2">
                          <a href={msg.mediaUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-black/20 p-2.5 rounded-xl hover:bg-black/30 transition-colors border border-white/10 text-white no-underline">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#818CF8]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" /></svg>
                            <span className="text-xs font-bold truncate">{msg.fileName || 'Documento adjunto'}</span>
                          </a>
                        </div>
                      )}
                      
                      <p>{msg.payload?.text || msg.payload?.caption || msg.payload?.description || msg.text}</p>
                      
                      {msg.actionType === 'list' && (
                        <div className="mt-2 bg-black/20 rounded-xl overflow-hidden border border-white/10">
                          <div className="p-3 border-b border-white/10 bg-black/20">
                            <p className="font-bold text-[13px]">{msg.payload?.title || 'Menú de opciones'}</p>
                          </div>
                          <div className="p-2 text-center text-[12px] font-bold text-[#818CF8] bg-black/40">
                            {msg.payload?.buttonText || 'Ver Opciones'}
                          </div>
                        </div>
                      )}
                      
                      {msg.actionType === 'buttons' && (
                        <>
                          {msg.payload?.buttons ? (
                            <div className="mt-2 flex flex-col gap-1.5">
                              {msg.payload.buttons.map((b: any, idx: number) => (
                                 <div key={idx} className="bg-white/10 hover:bg-white/20 text-center py-1.5 px-3 rounded-lg text-xs font-bold border border-white/10 transition-colors cursor-default">
                                   {b.text}
                                 </div>
                              ))}
                            </div>
                          ) : (
                            <div className="mt-2 text-xs text-[#818CF8] font-bold italic">
                              [Contiene botones interactivos]
                            </div>
                          )}
                          {msg.payload?.footer && (
                             <p className="text-[10px] opacity-60 mt-1.5">{msg.payload.footer}</p>
                          )}
                        </>
                      )}
                    </div>
                    <span className={`text-[9px] font-bold block text-right mt-1.5 ${isBot ? 'text-[#a78bfa]' : 'text-[#6B7280]'}`}>
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              );
            })}
          </CustomScrollbar>

          {/* Input de Mensaje */}
          <div className="p-4 bg-[#111827]/80 backdrop-blur-md border-t border-white/5 z-20">
            <form onSubmit={handleSend} className="flex items-center gap-2">
              <input
                type="text"
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                placeholder="Escribe un mensaje..."
                className="flex-1 p-3.5 bg-[#0A0A1A] rounded-xl border border-white/10 focus:outline-none focus:border-[#6B63F0] focus:ring-1 focus:ring-[#6B63F0] shadow-sm text-sm text-white placeholder:text-[#4B5563] transition-all"
              />
              <button
                type="submit"
                disabled={!messageText.trim()}
                className="p-3.5 bg-gradient-to-r from-[#6B63F0] to-[#8b5cf6] text-white rounded-xl hover:from-[#7c75f5] hover:to-[#a78bfa] disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center shadow-[0_4px_14px_rgba(107,99,240,0.4)] active:scale-95"
              >
              <IconSend size={20} stroke={1.5} />
              </button>
            </form>
          </div>
        </div>
      ) : (
        <div className="hidden md:flex flex-1 flex-col items-center justify-center bg-[#0A0A1A]/30 text-[#6B7280] relative z-10">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 mb-4 text-[#111827] drop-shadow-[0_0_15px_rgba(107,99,240,0.2)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          <p className="text-lg font-bold text-white tracking-tight">Selecciona un chat</p>
          <p className="text-sm mt-2 font-medium text-[#9CA3AF]">Elige una conversación para empezar a mensajear.</p>
        </div>
      )}
    </div>
  );
}