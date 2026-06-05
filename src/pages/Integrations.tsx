import React, { useState, useEffect } from 'react';
import { api } from '../api/api';
import { IconPuzzle, IconPlus, IconTrash, IconCopy, IconCheck, IconExternalLink } from '@tabler/icons-react';
import { createPortal } from 'react-dom';

export interface Extension {
  id: string;
  name: string;
  webhookUrl: string;
}

export default function Integrations() {
  const [extensions, setExtensions] = useState<Extension[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newExtName, setNewExtName] = useState('');
  const [newExtUrl, setNewExtUrl] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  
  const [secretModalData, setSecretModalData] = useState<{name: string, secret: string} | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    loadExtensions();
  }, []);

  const loadExtensions = async () => {
    setIsLoading(true);
    try {
      const data = await api.getExtensions();
      setExtensions(data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExtName.trim() || !newExtUrl.trim()) return;
    setIsCreating(true);
    try {
      const data = await api.createExtension(newExtName, newExtUrl);
      setExtensions([...extensions, data.extension]);
      setIsCreateModalOpen(false);
      setNewExtName('');
      setNewExtUrl('');
      setSecretModalData({ name: data.extension.name, secret: data.extension.webhookSecret });
    } catch (e) {
      console.error(e);
      alert('Error al crear extensión');
    } finally {
      setIsCreating(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar esta extensión? Los bots que la usen dejarán de enviar eventos.')) return;
    try {
      await api.deleteExtension(id);
      setExtensions(extensions.filter(ext => ext.id !== id));
    } catch (e) {
      console.error(e);
      alert('Error al eliminar extensión');
    }
  };

  const copyToClipboard = () => {
    if (secretModalData) {
      navigator.clipboard.writeText(secretModalData.secret);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-6 font-sans animate-fade-in text-white relative z-10">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Integraciones y Webhooks</h2>
          <p className="text-[#9CA3AF] mt-1 text-sm">Conecta Chatflow con plataformas externas como n8n, Make, o tu propio backend.</p>
        </div>
        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="px-4 py-2.5 bg-gradient-to-r from-[#6B63F0] to-[#8b5cf6] text-white font-bold rounded-xl hover:from-[#7c75f5] hover:to-[#a78bfa] transition-all shadow-[0_4px_14px_rgba(107,99,240,0.4)] flex items-center gap-2"
        >
          <IconPlus size={20} stroke={2} />
          Nueva Integración
        </button>
      </div>

      {isLoading ? (
        <div className="flex justify-center p-10"><div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-[#6B63F0]"></div></div>
      ) : extensions.length === 0 ? (
        <div className="bg-[#111827]/40 backdrop-blur-sm rounded-[24px] border-2 border-dashed border-white/10 flex flex-col items-center justify-center p-10 min-h-[300px] text-center">
          <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 text-[#a78bfa] flex items-center justify-center mb-4">
             <IconPuzzle size={32} stroke={1.5} />
          </div>
          <h3 className="text-lg font-bold text-white mb-2">No hay integraciones creadas</h3>
          <p className="text-sm font-medium text-[#9CA3AF] max-w-sm mb-6">Crea webhooks para enviar los mensajes de tus bots a herramientas de automatización como n8n.</p>
          <button onClick={() => setIsCreateModalOpen(true)} className="px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors font-bold text-sm">Crear la primera</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {extensions.map(ext => (
            <div key={ext.id} className="bg-[#111827] rounded-[24px] border border-white/5 shadow-lg p-5 flex flex-col relative group">
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#6B63F0]/20 to-[#F472B6]/20 border border-white/10 flex items-center justify-center text-[#a78bfa]">
                  <IconPuzzle size={24} stroke={1.5} />
                </div>
                <button onClick={() => handleDelete(ext.id)} className="p-2 text-[#6B7280] hover:text-[#F43F5E] hover:bg-[#F43F5E]/10 rounded-lg transition-colors" title="Eliminar">
                  <IconTrash size={18} />
                </button>
              </div>
              <h3 className="text-lg font-bold text-white mb-1 truncate">{ext.name}</h3>
              <div className="flex items-center gap-1.5 text-[#9CA3AF] text-xs font-medium bg-[#0A0A1A] p-2 rounded-lg border border-white/5 mt-2 overflow-hidden">
                <IconExternalLink size={14} className="shrink-0 text-[#6B7280]" />
                <span className="truncate block w-full">{ext.webhookUrl}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal de Creación */}
      {isCreateModalOpen && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-[#111827] rounded-3xl shadow-2xl border border-white/10 w-full max-w-md overflow-hidden animate-slide-up">
            <div className="p-6 border-b border-white/5">
              <h3 className="text-xl font-bold text-white tracking-tight">Nueva Integración</h3>
              <p className="text-sm text-[#9CA3AF] mt-1">Configura un webhook para enviar datos externos.</p>
            </div>
            <form onSubmit={handleCreate} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#9CA3AF] mb-1.5 uppercase tracking-wider">Nombre identificador</label>
                <input type="text" value={newExtName} onChange={e => setNewExtName(e.target.value)} placeholder="Ej: IA Ventas n8n" required className="w-full px-4 py-2.5 bg-[#0A0A1A] border border-white/10 rounded-xl focus:ring-1 focus:ring-[#6B63F0] outline-none text-white text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#9CA3AF] mb-1.5 uppercase tracking-wider">URL del Webhook (Destino)</label>
                <input type="url" value={newExtUrl} onChange={e => setNewExtUrl(e.target.value)} placeholder="https://n8n.midominio.com/webhook/..." required className="w-full px-4 py-2.5 bg-[#0A0A1A] border border-white/10 rounded-xl focus:ring-1 focus:ring-[#6B63F0] outline-none text-white text-sm" />
              </div>
              <div className="pt-4 flex gap-3">
                <button type="button" onClick={() => setIsCreateModalOpen(false)} className="flex-1 px-4 py-2.5 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl transition-colors text-sm">Cancelar</button>
                <button type="submit" disabled={isCreating} className="flex-1 px-4 py-2.5 bg-[#6B63F0] hover:bg-[#8b5cf6] text-white font-bold rounded-xl transition-colors text-sm disabled:opacity-50 flex justify-center items-center">
                  {isCreating ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : 'Guardar'}
                </button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}

      {/* Modal de Token (Solo una vez) */}
      {secretModalData && createPortal(
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="bg-[#111827] rounded-3xl shadow-[0_0_50px_rgba(107,99,240,0.2)] border border-[#6B63F0]/50 w-full max-w-lg overflow-hidden animate-slide-up relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#6B63F0] to-[#F472B6]"></div>
            <div className="p-8 text-center flex flex-col items-center">
              <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mb-4 border border-emerald-500/30">
                <IconCheck size={32} stroke={2} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">¡Integración Creada!</h3>
              <p className="text-sm text-[#9CA3AF] mb-6 font-medium">Copia este Token y pégalo en tu {secretModalData.name}. <strong className="text-white">Por seguridad, no se volverá a mostrar.</strong></p>
              
              <div className="w-full bg-[#0A0A1A] border border-[#6B63F0]/30 rounded-xl p-4 mb-6 relative group">
                <code className="text-sm text-[#818CF8] break-all font-mono select-all">{secretModalData.secret}</code>
                <button onClick={copyToClipboard} className="absolute top-1/2 -translate-y-1/2 right-2 p-2 bg-[#6B63F0]/20 hover:bg-[#6B63F0]/40 text-[#818CF8] rounded-lg transition-colors" title="Copiar Token">
                  {copied ? <IconCheck size={20} /> : <IconCopy size={20} />}
                </button>
              </div>

              <button onClick={() => setSecretModalData(null)} className="w-full py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition-colors">
                Entendido, ya lo copié
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}