import { type Bot } from '../utils/types';
import { AI_MODELS } from '../utils/botConstants';
import { parseFlows } from '../utils/botUtils';
import { IconClock, IconBolt, IconBrandWhatsapp, IconPhone, IconTrendingUp, IconPlayerPause, IconTrash, IconPencil } from '@tabler/icons-react';

interface BotListProps {
  bots: Bot[];
  onCreateNew: () => void;
  onEdit: (bot: Bot) => void;
  onDelete: (id: string) => void;
}

export default function BotList({ bots, onCreateNew, onEdit, onDelete }: BotListProps) {
  return (
    <div className="space-y-6 font-sans animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Tus Bots</h2>
          <p className="text-[#9CA3AF] mt-1 text-sm">Gestiona y configura los asistentes virtuales de tu cuenta.</p>
        </div>
        <button
          onClick={onCreateNew}
          className="px-4 py-2.5 bg-gradient-to-r from-[#6B63F0] to-[#8b5cf6] text-white font-bold rounded-xl hover:from-[#7c75f5] hover:to-[#a78bfa] transition-all shadow-[0_4px_14px_rgba(107,99,240,0.4)] flex items-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Crear Nuevo Bot
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 items-start">
        {/* Tarjeta de Crear Nuevo Bot (Interactiva) */}
        <button
          onClick={onCreateNew}
          className="bg-[#111827]/40 backdrop-blur-sm rounded-[24px] border-2 border-dashed border-white/10 hover:border-[#6B63F0]/50 hover:bg-[#111827] transition-all duration-300 flex flex-col items-center justify-center p-8 min-h-[340px] group text-center hover:shadow-[0_8px_32px_rgba(107,99,240,0.15)]"
        >
          <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 text-[#a78bfa] flex items-center justify-center mb-5 group-hover:bg-[#6B63F0]/20 group-hover:border-[#6B63F0]/50 group-hover:scale-110 transition-all duration-300 shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-7 h-7">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-white mb-2">Crear nuevo bot</h3>
          <p className="text-sm font-medium text-[#9CA3AF] max-w-[220px]">Empieza desde cero o usa una plantilla</p>
        </button>

        {bots.map((bot) => {
          // 🛠️ SOPORTE PARA EL FORMATO DEL BACKEND:
          // Si el backend devuelve los datos anidados, los extraemos correctamente para no mostrar tarjetas vacías.
          const botName = bot.name || (bot as any).botName || 'Bot sin nombre';
          const apiType = bot.apiType || (bot as any).botConfig?.aiProvider || (bot as any).apiType || AI_MODELS[0].id;
          const promptText = bot.prompt || (bot as any).botConfig?.aiPrompt || 'Sin prompt configurado.';
          const flowList = parseFlows(bot.flows || (bot as any).botConfig?.responseTree);

          // Nuevos campos provenientes del Backend actualizado
          const phoneNumber = (bot as any).linkedPhone || 'Sin número vinculado';
          const isConnected = (bot as any).connectionStatus === 'open';
          const profilePicUrl = (bot as any).profilePicUrl;

          const modelInfo = AI_MODELS.find(m => m.id === apiType) || ({ name: 'Desconocido', logo: <span className="text-xl">🤖</span> });
          return (
            <div key={bot.id} className="bg-[#111827] rounded-[24px] border border-white/5 shadow-lg hover:shadow-[0_8px_32px_rgba(0,0,0,0.4)] hover:border-white/10 transition-all duration-300 flex flex-col p-5 group min-h-[340px] relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#6B63F0]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>

              {/* 2. Cabecera (Estado e Identidad) */}
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="relative w-12 h-12 rounded-2xl bg-[#0A0A1A] border border-white/10 flex items-center justify-center text-xl shrink-0 p-1.5 z-10">
                    {profilePicUrl ? (
                      <img src={profilePicUrl} alt={botName} className="w-full h-full object-cover rounded-xl" />
                    ) : (
                      modelInfo.logo
                    )}
                    {isConnected && (
                      <span className="absolute -bottom-1 -right-1 w-3 h-3 bg-[#10B981] border-2 border-[#111827] rounded-full shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span>
                    )}
                  </div>
                  <div className="flex flex-col">
                    <h3 className="font-extrabold text-white text-base leading-tight relative z-10">{botName}</h3>
                    <div className="flex items-center gap-1 text-[#6B7280] mt-0.5 relative z-10">
                      <IconClock className="w-3 h-3" stroke={2} />
                      <span className="text-[11px] font-medium">Hace 2h</span>
                    </div>
                  </div>
                </div>
                <span className={`relative z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[9px] font-extrabold uppercase tracking-wider ${isConnected ? 'bg-[#10B981]/20 text-[#34D399] border border-[#10B981]/30' : 'bg-[#F43F5E]/20 text-[#FB7185] border border-[#F43F5E]/30'}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${isConnected ? 'bg-[#10B981] shadow-[0_0_6px_rgba(16,185,129,0.8)]' : 'bg-[#F43F5E] shadow-[0_0_6px_rgba(244,63,94,0.8)]'}`}></span>
                  {isConnected ? 'CONECTADO' : 'DESCONECTADO'}
                </span>
              </div>

              {/* 3 & 4. Etiquetas de Integración e Info de Contacto */}
              <div className="mt-4 flex flex-wrap items-center gap-2 relative z-10">
                <span className="bg-[#A855F7]/10 text-[#C084FC] px-2 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 border border-[#A855F7]/20">
                  <IconBolt className="w-3 h-3" stroke={2.5} />
                  {modelInfo.name}
                </span>
                <span className="bg-white/5 text-[#D1D5DB] px-2 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 border border-white/10">
                  <IconBrandWhatsapp className="w-3 h-3" stroke={2} />
                  WhatsApp
                </span>
                <span className="bg-white/5 text-[#9CA3AF] px-2 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 border border-white/10 truncate max-w-[120px]" title={phoneNumber}>
                  <IconPhone className="w-3 h-3" stroke={2} />
                  {phoneNumber}
                </span>
              </div>

              {/* 5. Widget del Prompt */}
              <div className="mt-4 bg-[#0A0A1A]/50 rounded-xl p-3 border border-white/5 relative z-10">
                <span className="block text-[9px] font-bold text-[#6B7280] uppercase tracking-widest mb-1">Prompt</span>
                <p className="text-xs text-[#D1D5DB] line-clamp-2 leading-relaxed font-medium" title={promptText}>
                  {promptText}
                </p>
              </div>

              {/* 6. KPIs */}
              <div className="mt-3 grid grid-cols-3 gap-2 relative z-10">
                <div className="bg-white/5 border border-white/5 rounded-lg p-2.5 flex flex-col">
                  <span className="text-[9px] text-[#6B7280] font-bold uppercase tracking-wider mb-0.5">Interacc.</span>
                  <span className="text-lg font-black text-white leading-none">{(bot.messagesSent || 0) + (bot.messagesReceived || 0)}</span>
                </div>
                <div className="bg-white/5 border border-white/5 rounded-lg p-2.5 flex flex-col">
                  <span className="text-[9px] text-[#6B7280] font-bold uppercase tracking-wider mb-0.5">Flujos</span>
                  <span className="text-lg font-black text-white leading-none">{flowList.length}</span>
                </div>
                <div className="bg-white/5 border border-white/5 rounded-lg p-2.5 flex flex-col">
                  <span className="text-[9px] text-[#6B7280] font-bold uppercase tracking-wider mb-0.5">Eficiencia</span>
                  <span className="text-lg font-black text-white leading-none">98%</span>
                </div>
              </div>

              {/* 7. Barra de Acciones y Tendencias (Pie) */}
              <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between relative z-10">
                <div className="flex items-center gap-1.5 text-[#34D399]">
                  <IconTrendingUp className="w-3.5 h-3.5" stroke={2.5} />
                  <span className="text-[11px] font-bold">+12.4% <span className="hidden sm:inline">esta sem.</span></span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button className="p-1.5 text-[#9CA3AF] hover:text-white bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-colors" title="Pausar Bot">
                    <IconPlayerPause className="w-3.5 h-3.5" stroke={2} />
                  </button>
                  <button
                    onClick={() => onDelete(bot.id)}
                    className="p-1.5 text-[#9CA3AF] hover:text-[#F43F5E] bg-white/5 border border-white/10 rounded-full hover:bg-[#F43F5E]/10 hover:border-[#F43F5E]/30 transition-colors" title="Eliminar Bot">
                    <IconTrash className="w-3.5 h-3.5" stroke={2} />
                  </button>
                  <button
                    onClick={() => onEdit(bot)}
                    className="ml-1 px-4 py-1.5 bg-gradient-to-r from-[#6B63F0] to-[#8b5cf6] hover:from-[#7c75f5] hover:to-[#a78bfa] text-white rounded-full text-xs font-bold flex items-center gap-1 transition-all shadow-[0_4px_14px_rgba(107,99,240,0.4)]"
                  >
                    <IconPencil className="w-3.5 h-3.5" stroke={2} />
                    Editar
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}