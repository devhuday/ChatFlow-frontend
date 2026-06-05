import { useState } from 'react';
import { type Bot, BotStatus } from '../utils/types';
import { AI_MODELS } from '../utils/botConstants';
import { parseFlows } from '../utils/botUtils';
import { useQrPolling } from '../hooks/useQrPolling';
import QrModal from '../components/QrModal';
import BotForm from '../components/BotForm';
import BotList from '../components/BotList';
import DeleteConfirmationModal from '../components/DeleteConfirmationModal';

interface BotManagementProps {
  bots: Bot[];
  onAddBot: (bot: Partial<Bot>) => Promise<Bot | undefined>;
  onUpdateBot: (id: string, bot: Partial<Bot>) => Promise<void>;
  onDeleteBot: (id: string) => void;
}

export default function BotManagement({ bots, onAddBot, onUpdateBot, onDeleteBot }: BotManagementProps) {
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [currentBotId, setCurrentBotId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Bot>>({});
  
  // Estados para gestionar la pantalla de carga del QR
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [qrData, setQrData] = useState<{ isPolling: boolean, base64?: string, botName?: string } | null>(null);
  const [botToDelete, setBotToDelete] = useState<string | null>(null);

  // Hook para el polling del QR
  const { startPolling, stopPolling } = useQrPolling();

  // Abrir formulario para crear
  const handleCreateNew = () => {
    setFormData({
      name: '',
      apiType: AI_MODELS[0].id, // Seleccionamos el primero por defecto
      prompt: '',
      status: BotStatus.ACTIVE,
      flows: [],
      extensionId: null,
      aiMode: 'INTERNAL',
    } as any);
    setCurrentBotId(null);
    setIsEditing(true);
  };

  // Abrir formulario para editar
  const handleEdit = (bot: Bot) => {
    const legacyAiMode = (bot as any).aiMode ?? (bot as any).botConfig?.aiMode ?? 'INTERNAL';
    let parsedAiMode = legacyAiMode;
    if (legacyAiMode === true) parsedAiMode = 'INTERNAL';
    if (legacyAiMode === false) parsedAiMode = (bot as any).extensionId ? 'EXTERNAL' : 'DISABLED';

    const normalizedBot = {
      ...bot,
      name: bot.name || (bot as any).botName || '',
      apiType: bot.apiType || (bot as any).botConfig?.aiProvider || AI_MODELS[0].id,
      prompt: bot.prompt || (bot as any).botConfig?.aiPrompt || '',
      status: bot.status || (bot as any).status || BotStatus.ACTIVE,
      flows: parseFlows(bot.flows || (bot as any).botConfig?.responseTree),
      extensionId: (bot as any).extensionId || null,
      aiMode: parsedAiMode,
    };
    setFormData(normalizedBot);
    setCurrentBotId(bot.id);
    setIsEditing(true);
  };

  // Guardar cambios
  const handleSave = async () => {
    setIsSaving(true);
    try {
      if (currentBotId) {
        await onUpdateBot(currentBotId, formData);
        setIsEditing(false);
      } else {
        const createdBot = await onAddBot(formData);
        if (createdBot) {
          // Usamos una propiedad 'botName' si el backend la devuelve, o el 'name' en su defecto
          const identifier = (createdBot as any).botName || createdBot.name;
          setQrData({ isPolling: true, botName: identifier });
          startPolling(identifier, (statusData) => {
            if (statusData.instance?.state === 'open') {
              stopPolling();
              setQrData({ isPolling: false, botName: identifier }); // Bot ya conectado
            } else if (statusData.base64) {
              // Obtenemos el QR pero NO detenemos el intervalo, seguimos consultando
              setQrData({ isPolling: false, base64: statusData.base64, botName: identifier });
            }
          });
        } else {
          setIsEditing(false);
        }
      }
    } finally {
      setIsSaving(false);
    }
  };

  // Limpiar memoria al cerrar el modal del QR
  const handleCloseQr = () => {
    stopPolling();
    setQrData(null);
    setIsEditing(false);
  };

  // Vista de Espera / Código QR
  if (qrData) {
    return <QrModal qrData={qrData} onClose={handleCloseQr} />;
  }

  // Vista de Formulario (Edición / Creación)
  if (isEditing) {
    return (
      <BotForm
        formData={formData}
        setFormData={setFormData}
        onSave={handleSave}
        onCancel={() => setIsEditing(false)}
        isSaving={isSaving}
        isEditing={!!currentBotId}
      />
    );
  }

  // Vista de Lista Principal
  return (
    <>
      <BotList
        bots={bots}
        onCreateNew={handleCreateNew}
        onEdit={handleEdit}
        onDelete={(id: string) => setBotToDelete(id)}
      />
      <DeleteConfirmationModal
        isOpen={!!botToDelete}
        onCancel={() => setBotToDelete(null)}
        onConfirm={() => {
          if (botToDelete) onDeleteBot(botToDelete);
          setBotToDelete(null);
        }}
      />
    </>
  );
}