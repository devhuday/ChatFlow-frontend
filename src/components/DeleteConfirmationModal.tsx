// Componente funcional sin import de React necesario
import { IconTrash } from '@tabler/icons-react';
import { createPortal } from 'react-dom';

interface DeleteConfirmationModalProps {
  isOpen: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function DeleteConfirmationModal({ isOpen, onCancel, onConfirm }: DeleteConfirmationModalProps) {
  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 w-screen h-screen z-[9999] flex items-center justify-center p-4 bg-zinc-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl shadow-2xl border border-zinc-100 w-full max-w-sm overflow-hidden animate-slide-up">
        <div className="p-6">
          <div className="w-12 h-12 rounded-full bg-rose-50 flex items-center justify-center text-rose-600 mb-4 border border-rose-100/50">
            <IconTrash className="w-6 h-6" stroke={2} />
          </div>
          <h3 className="text-xl font-extrabold text-zinc-900 tracking-tight">Eliminar Bot</h3>
          <p className="text-sm text-zinc-500 mt-2 font-medium leading-relaxed">¿Estás seguro de que deseas eliminar este bot? Esta acción es <strong className="text-zinc-700">irreversible</strong> y se perderán todas las configuraciones y flujos de respuesta.</p>
        </div>
        <div className="bg-zinc-50/80 px-6 py-4 border-t border-zinc-100 flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="px-4 py-2.5 text-sm font-bold text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200/50 rounded-xl transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={onConfirm}
            className="px-5 py-2.5 text-sm font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-xl transition-colors shadow-md shadow-rose-600/20"
          >
            Sí, eliminar
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}