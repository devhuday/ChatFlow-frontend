import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { type Bot } from '../utils/types';
import { AI_MODELS } from '../utils/botConstants';
import VisualFlowBuilder from './VisualFlowBuilder';
import { api } from '../api/api';
import { IconPuzzle, IconChevronDown, IconCheck, IconSparkles, IconHandClick } from '@tabler/icons-react';
import CustomScrollbar from './CustomScrollbar';

interface BotFormProps {
  formData: Partial<Bot>;
  setFormData: (data: Partial<Bot>) => void;
  onSave: () => void;
  onCancel: () => void;
  isSaving: boolean;
  isEditing: boolean;
}

export default function BotForm({ formData, setFormData, onSave, onCancel, isSaving, isEditing }: BotFormProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const [isExtensionDropdownOpen, setIsExtensionDropdownOpen] = useState<boolean>(false);
  const [isVisualBuilderOpen, setIsVisualBuilderOpen] = useState<boolean>(false);

  const [extensions, setExtensions] = useState<any[]>([]);
  const [processingMode, setProcessingMode] = useState<'DISABLED' | 'INTERNAL' | 'EXTERNAL'>(() => {
    if (formData.aiMode === 'EXTERNAL' || (formData.aiMode === false && formData.extensionId)) return 'EXTERNAL';
    if (formData.aiMode === 'DISABLED' || (formData.aiMode === false && !formData.extensionId)) return 'DISABLED';
    return 'INTERNAL';
  });

  useEffect(() => {
    api.getExtensions().then(res => setExtensions(res || [])).catch(e => console.error('Error fetching extensions:', e));
  }, []);

  return (
    <>
      {isVisualBuilderOpen && createPortal(
        <div className="fixed inset-0 w-screen h-screen z-[9999] bg-[#07071A] flex flex-col animate-fade-in">
          <div className="absolute inset-0 hero-bg grain z-0">
            <div className="grid-lines z-0" />
          </div>
          <div className="absolute inset-0 z-10">
            <VisualFlowBuilder 
              initialFlows={formData.flows || []} 
              onSave={(flows: any) => { setFormData({ ...formData, flows }); setIsVisualBuilderOpen(false); }} 
              onClose={() => setIsVisualBuilderOpen(false)} 
            />
          </div>
        </div>,
        document.body
      )}

      <div className={`max-w-4xl mx-auto bg-gradient-to-br from-[#111827] to-[#0A0A1A] rounded-[24px] border border-white/10 shadow-[0_16px_32px_rgba(0,0,0,0.4)] overflow-hidden relative z-10 ${isVisualBuilderOpen ? 'hidden' : ''}`}>
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/5">
        <div className="flex items-center gap-4">
          <button
            onClick={onCancel}
            className="p-2 text-[#9CA3AF] hover:text-white hover:bg-white/5 rounded-full transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
          </button>
          <h2 className="text-xl font-bold text-white tracking-tight">
            {isEditing ? 'Editar Bot' : 'Crear Nuevo Bot'}
          </h2>
        </div>
        <button
          onClick={onSave}
          disabled={!formData.name || isSaving}
          className="px-5 py-2.5 bg-gradient-to-r from-[#6B63F0] to-[#8b5cf6] text-white text-sm font-bold rounded-xl hover:from-[#7c75f5] hover:to-[#a78bfa] transition-all shadow-[0_4px_14px_rgba(107,99,240,0.4)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {isSaving ? (
            <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          )}
          {isSaving ? 'Guardando...' : 'Guardar Bot'}
        </button>
      </div>

      <CustomScrollbar className="p-6 space-y-8 overflow-y-auto max-h-[calc(100vh-190px)]">
        {/* Configuración Básica */}
        <section>
          <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-4 border-b border-white/10 pb-2">Configuración Básica</h3>
          <div className="grid grid-cols-1 gap-6">
            <div>
              <label className="block text-xs font-bold text-[#9CA3AF] mb-1.5 uppercase tracking-wider">Nombre del Bot</label>
              <input
                type="text"
                value={formData.name || ''}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2.5 bg-[#0A0A1A]/50 border border-white/10 rounded-xl focus:ring-1 focus:ring-[#6B63F0] focus:border-[#6B63F0] outline-none transition-all text-white placeholder:text-[#4B5563]"
                placeholder="Ej: Asistente de Ventas"
              />
            </div>
          </div>
        </section>

        {/* Modo de Procesamiento */}
        <section>
          <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-4 border-b border-white/10 pb-2">Modo de Procesamiento</h3>
          
          <div className="flex bg-[#0A0A1A]/50 p-1 rounded-xl border border-white/10 mb-6">
            <button
              type="button"
              onClick={() => { setProcessingMode('DISABLED'); setFormData({ ...formData, extensionId: null, aiMode: 'DISABLED' }); }}
              className={`flex-1 py-2.5 text-[11px] sm:text-sm font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5 sm:gap-2 ${processingMode === 'DISABLED' ? 'bg-[#6B63F0] text-white shadow-md' : 'text-[#9CA3AF] hover:text-white'}`}
            >
              <IconHandClick size={18} /> <span className="hidden sm:inline">Solo Flujos</span><span className="sm:hidden">Manual</span>
            </button>
            <button
              type="button"
              onClick={() => { setProcessingMode('INTERNAL'); setFormData({ ...formData, extensionId: null, aiMode: 'INTERNAL' }); }}
              className={`flex-1 py-2.5 text-[11px] sm:text-sm font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5 sm:gap-2 ${processingMode === 'INTERNAL' ? 'bg-[#6B63F0] text-white shadow-md' : 'text-[#9CA3AF] hover:text-white'}`}
            >
              <IconSparkles size={18} /> <span className="hidden sm:inline">IA de Chatflow</span><span className="sm:hidden">IA Interna</span>
            </button>
            <button
              type="button"
              onClick={() => { setProcessingMode('EXTERNAL'); setFormData({ ...formData, aiMode: 'EXTERNAL' }); }}
              className={`flex-1 py-2.5 text-[11px] sm:text-sm font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5 sm:gap-2 ${processingMode === 'EXTERNAL' ? 'bg-[#6B63F0] text-white shadow-md' : 'text-[#9CA3AF] hover:text-white'}`}
            >
              <IconPuzzle size={18} /> <span className="hidden sm:inline">Integración Externa</span><span className="sm:hidden">Webhook</span>
            </button>
          </div>

          {processingMode === 'DISABLED' && (
            <div className="space-y-6 animate-fade-in">
              <div className="bg-[#111827]/50 p-6 rounded-xl border border-white/10 text-center flex flex-col items-center">
                <div className="w-12 h-12 bg-white/5 text-[#9CA3AF] rounded-full flex items-center justify-center mb-3 shadow-inner">
                  <IconHandClick size={24} />
                </div>
                <h4 className="text-white font-bold mb-2">IA Desactivada</h4>
                <p className="text-sm text-[#9CA3AF] max-w-md leading-relaxed">El bot solo responderá si el usuario envía una palabra clave exacta definida en tus flujos visuales (DAG). Cualquier otro mensaje libre será ignorado de forma predeterminada.</p>
              </div>
            </div>
          )}

          {processingMode === 'INTERNAL' && (
            <div className="space-y-6 animate-fade-in">
              <div className="relative">
                <label className="block text-xs font-bold text-[#9CA3AF] mb-1.5 uppercase tracking-wider">Modelo de Inteligencia Artificial</label>
                <button
                  type="button"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="w-full flex items-center justify-between px-4 py-3 bg-[#0A0A1A]/50 border border-white/10 rounded-xl focus:ring-1 focus:ring-[#6B63F0] focus:border-[#6B63F0] transition-all text-left hover:border-[#6B63F0]/50 text-white"
                >
                  {(() => {
                    const currentModel = AI_MODELS.find(m => m.id === formData.apiType) || AI_MODELS[0];
                    return (
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 flex items-center justify-center shrink-0">{currentModel.logo}</div>
                        <div className="flex flex-col">
                          <span className="text-sm font-bold text-white leading-none">{currentModel.name}</span>
                        </div>
                      </div>
                    );
                  })()}
                  <IconChevronDown size={16} className={`text-[#6B7280] transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {isDropdownOpen && (
                  <CustomScrollbar className="absolute z-20 w-full mt-1 bg-[#111827] border border-white/10 rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.5)] overflow-y-auto max-h-[180px]">
                    {AI_MODELS.map((model) => (
                      <button
                        key={model.id}
                        type="button"
                        onClick={() => {
                          setFormData({ ...formData, apiType: model.id });
                          setIsDropdownOpen(false);
                        }}
                        className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors text-left border-b border-white/5 last:border-0 ${formData.apiType === model.id ? 'bg-[#6B63F0]/20' : ''}`}
                      >
                        <div className="w-7 h-7 flex items-center justify-center shrink-0">{model.logo}</div>
                        <div className="flex flex-col">
                          <span className="text-sm font-bold text-white">{model.name}</span>
                          <span className="text-xs text-[#9CA3AF]">{model.provider}</span>
                        </div>
                        {formData.apiType === model.id && (
                          <IconCheck size={16} className="text-[#818CF8] ml-auto" stroke={2.5} />
                        )}
                      </button>
                    ))}
                  </CustomScrollbar>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-[#9CA3AF] mb-1.5 uppercase tracking-wider">Cerebro / Prompt de IA</label>
                <p className="text-xs text-[#9CA3AF] mb-3">
                  Define la personalidad y el contexto de tu bot. Las instrucciones aquí dictarán cómo la Inteligencia Artificial responderá a los mensajes no programados.
                </p>
                <textarea
                  value={formData.prompt || ''}
                  onChange={(e) => setFormData({ ...formData, prompt: e.target.value })}
                  className="w-full h-32 px-4 py-3 bg-[#0A0A1A]/50 border border-white/10 rounded-xl focus:ring-1 focus:ring-[#6B63F0] focus:border-[#6B63F0] outline-none transition-all resize-y text-white placeholder:text-[#4B5563]"
                  placeholder="Ej: Eres un vendedor experto para una tienda de zapatos. Tu objetivo es ayudar al cliente a encontrar su talla y cerrar la venta. Sé amable y usa emojis."
                ></textarea>
              </div>
            </div>
          )}

          {processingMode === 'EXTERNAL' && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <label className="block text-xs font-bold text-[#9CA3AF] mb-1.5 uppercase tracking-wider">Seleccionar Extensión</label>
                <p className="text-xs text-[#9CA3AF] mb-3">
                  Los mensajes que no coincidan con ningún flujo (DAG) serán enviados a este Webhook mediante una petición POST.
                </p>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setIsExtensionDropdownOpen(!isExtensionDropdownOpen)}
                    className="w-full flex items-center justify-between px-4 py-3 bg-[#0A0A1A]/50 border border-white/10 rounded-xl focus:ring-1 focus:ring-[#6B63F0] focus:border-[#6B63F0] transition-all text-left hover:border-[#6B63F0]/50 text-white"
                  >
                    {(() => {
                      const currentExt = extensions.find(e => e.id === (formData as any).extensionId);
                      return currentExt ? (
                        <div className="flex items-center gap-3 overflow-hidden pr-2">
                          <div className="w-8 h-8 rounded-lg bg-[#6B63F0]/20 flex items-center justify-center text-[#818CF8] shrink-0 border border-[#6B63F0]/30">
                            <IconPuzzle size={18} stroke={1.5} />
                          </div>
                          <div className="flex flex-col overflow-hidden">
                            <span className="text-sm font-bold text-white truncate">{currentExt.name}</span>
                            <span className="text-[11px] text-[#9CA3AF] truncate mt-0.5">{currentExt.webhookUrl}</span>
                          </div>
                        </div>
                      ) : (
                        <span className="text-[#9CA3AF] text-sm">-- Selecciona una extensión --</span>
                      );
                    })()}
                    <IconChevronDown size={16} className={`text-[#6B7280] shrink-0 transition-transform ${isExtensionDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isExtensionDropdownOpen && (
                    <CustomScrollbar className="absolute z-20 w-full mt-1 bg-[#111827] border border-white/10 rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.5)] overflow-y-auto max-h-[220px] animate-fade-in-fast">
                      {extensions.map((ext) => (
                        <button
                          key={ext.id}
                          type="button"
                          onClick={() => {
                            setFormData({ ...formData, extensionId: ext.id });
                            setIsExtensionDropdownOpen(false);
                          }}
                          className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors text-left border-b border-white/5 last:border-0 ${(formData as any).extensionId === ext.id ? 'bg-[#6B63F0]/20' : ''}`}
                        >
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
                            (formData as any).extensionId === ext.id 
                              ? 'bg-[#6B63F0]/30 text-[#818CF8] border-[#6B63F0]/50' 
                              : 'bg-white/5 text-[#9CA3AF] border-white/10'
                          }`}>
                            <IconPuzzle size={18} stroke={1.5} />
                          </div>
                          <div className="flex flex-col overflow-hidden">
                            <span className="text-sm font-bold text-white truncate">{ext.name}</span>
                            <span className="text-[11px] text-[#9CA3AF] truncate mt-0.5">{ext.webhookUrl}</span>
                          </div>
                          {(formData as any).extensionId === ext.id && (
                            <IconCheck size={16} className="text-[#818CF8] ml-auto shrink-0" stroke={2.5} />
                          )}
                        </button>
                      ))}
                    </CustomScrollbar>
                  )}
                </div>
                {extensions.length === 0 && (
                  <p className="text-xs text-[#F43F5E] mt-2 font-medium">No tienes extensiones creadas. Ve a la sección "Integraciones" para crear una.</p>
                )}
              </div>
            </div>
          )}
        </section>

        {/* Gestión de Flujos (Flows) */}
        <section>
          <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-widest">Flujos de Conversación (DAG)</h3>
          </div>

          <div className="bg-[#0A0A1A]/50 border-2 border-white/10 border-dashed rounded-[24px] p-8 text-center flex flex-col items-center hover:bg-white/5 hover:border-[#6B63F0]/50 transition-colors group">
            <div className="w-16 h-16 bg-[#6B63F0]/20 border border-[#6B63F0]/30 text-[#818CF8] rounded-2xl flex items-center justify-center mb-4 shadow-[0_0_16px_rgba(107,99,240,0.2)] group-hover:scale-110 transition-transform">
               <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" /></svg>
            </div>
            <h4 className="text-lg font-bold text-white mb-2 tracking-tight">Constructor Visual de Flujos</h4>
            <p className="text-sm text-[#9CA3AF] max-w-md mb-6">Diseña el comportamiento de tu bot en un lienzo infinito. Conecta mensajes, imágenes y botones de forma visual e intuitiva usando un Grafo Dirigido (DAG).</p>
            <button type="button" onClick={() => setIsVisualBuilderOpen(true)} className="px-6 py-3 bg-gradient-to-r from-[#6B63F0] to-[#8b5cf6] hover:from-[#7c75f5] hover:to-[#a78bfa] text-white font-bold rounded-xl shadow-[0_4px_14px_rgba(107,99,240,0.4)] transition-all flex items-center gap-2">
              Abrir Constructor Visual
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
            </button>
          </div>
        </section>
      </CustomScrollbar>
      </div>
    </>
  );
}