import { useState, useEffect, useCallback } from 'react';
import { api } from '../api/api';
import type { Chat, Bot } from '../utils/types';

export function useChats(bots: Bot[]) {
  const [selectedBotId, setSelectedBotId] = useState<string | null>(null);
  const [chats, setChats] = useState<Chat[]>([]);
  const [isLoadingChats, setIsLoadingChats] = useState(false);
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const [isChatPaused, setIsChatPaused] = useState<boolean>(false);

  // Auto-seleccionar el primer bot si no hay ninguno seleccionado
  useEffect(() => {
    if (bots.length > 0 && !selectedBotId) {
      setSelectedBotId(bots[0].id);
    }
  }, [bots, selectedBotId]);

  // Obtener historial de chats del bot seleccionado
  const fetchChats = useCallback(async (botName: string, silent = false) => {
    if (!silent) setIsLoadingChats(true);
    try {
      const data = await api.getBotChats(botName);
      // Mapeamos los datos del backend a la interfaz del frontend
      const mappedChats: Chat[] = data.map((c: any) => {
        const sortedMsgs = (c.messages || []).sort((a: any, b: any) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
        const lastMsg = sortedMsgs.length > 0 ? sortedMsgs[sortedMsgs.length - 1] : null;
        
        const getMessagePreview = (m: any) => {
          if (!m) return 'Sin mensajes';
          let text = m.content;
          if (m.type === 'image' && !text) return 'Imagen adjunta';
          if (m.type === 'document') return m.fileName || 'Documento adjunto';
          try {
            if (typeof m.content === 'string' && (m.content.startsWith('{') || m.content.startsWith('['))) {
              const parsed = JSON.parse(m.content);
              if (parsed.type && parsed.payload) {
                return parsed.payload.text || parsed.payload.caption || parsed.payload.description || 'Contenido interactivo';
              } else if (parsed.buttons || parsed.url || parsed.sections) {
                return parsed.text || parsed.caption || parsed.description || 'Contenido interactivo';
              }
            }
          } catch (e) { /* ignore */ }
          return text;
        };

        let formattedPhone = 'Desconocido';
        if (c.customerPhone) {
          const numberPart = c.customerPhone.split('@')[0];
          if (numberPart.length > 10) {
            const ccLen = numberPart.length - 10;
            formattedPhone = `+${numberPart.slice(0, ccLen)} ${numberPart.slice(ccLen)}`;
          } else {
            formattedPhone = `+${numberPart}`;
          }
        }

        return {
          id: c.id,
          userName: formattedPhone,
          userPhone: formattedPhone,
          botId: botName,
          lastMessage: getMessagePreview(lastMsg),
          lastTimestamp: lastMsg ? new Date(lastMsg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '',
          messages: sortedMsgs.map((m: any) => {
            let actionType = m.type || 'text';
            let payload = m.payload || null;
            let text = m.content;

            // Intentar parsear si content es un JSON string (mensajes enriquecidos guardados)
            try {
              if (typeof m.content === 'string' && (m.content.startsWith('{') || m.content.startsWith('['))) {
                const parsed = JSON.parse(m.content);
                if (parsed.type && parsed.payload) {
                  actionType = parsed.type;
                  payload = parsed.payload;
                  text = payload.text || payload.caption || payload.description || 'Contenido interactivo';
                } else if (parsed.buttons || parsed.url || parsed.sections) {
                  actionType = parsed.buttons ? 'buttons' : parsed.url ? (parsed.fileName ? 'document' : 'image') : parsed.sections ? 'list' : 'text';
                  payload = parsed;
                  text = payload.text || payload.caption || payload.description || 'Contenido interactivo';
                }
              }
            } catch (e) { /* ignore */ }

            return {
              id: m.id,
              text: text || 'Mensaje interactivo',
              actionType,
              payload,
              mediaUrl: m.mediaUrl || payload?.url,
              fileName: m.fileName || payload?.fileName,
              sender: m.role === 'bot' ? 'bot' : 'user',
              timestamp: new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
          })
        };
      });
      
      setChats(mappedChats);
      
      // Asignar chat inicial usando función para evitar dependencias innecesarias
      setSelectedChatId(prevId => {
        if (mappedChats.length > 0 && !mappedChats.find(chat => chat.id === prevId)) {
          return mappedChats[0].id;
        } else if (mappedChats.length === 0) {
          return null;
        }
        return prevId;
      });
    } catch (err) {
      console.error('Error obteniendo chats:', err);
      if (!silent) setChats([]);
    } finally {
      if (!silent) setIsLoadingChats(false);
    }
  }, []); // Sin dependencias externas frágiles

  // Ejecutar carga cuando cambia el bot seleccionado
  useEffect(() => {
    if (selectedBotId) fetchChats(selectedBotId);
  }, [selectedBotId, fetchChats]);

  // Polling para auto-refrescar chats cada 5 segundos
  useEffect(() => {
    if (!selectedBotId) return;
    const intervalId = setInterval(() => fetchChats(selectedBotId, true), 5000);
    return () => clearInterval(intervalId);
  }, [selectedBotId, fetchChats]);

  const activeChat = chats.find((c) => c.id === selectedChatId);

  // Obtener el estado de pausa del chat activo
  useEffect(() => {
    if (!selectedBotId || !selectedChatId) return;
    api.getChatStatus(selectedBotId, selectedChatId)
      // Cubrimos varios posibles nombres de variable en el JSON devuelto por tu backend
      .then(res => setIsChatPaused(res.isPaused === true || res.paused === true || res.status === 'paused'))
      .catch(err => console.error('Error al obtener estado de pausa:', err));
  }, [selectedBotId, selectedChatId]);

  // Enviar mensaje con actualización optimista
  const sendMessage = async (textToSend: string) => {
    if (!activeChat || !selectedBotId) return;

    const tempId = `temp-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const tempMessage: any = {
      id: tempId,
      text: textToSend,
      actionType: 'text',
      payload: null,
      sender: 'bot',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChats(prev => prev.map(c => c.id === activeChat.id ? { ...c, lastMessage: textToSend, lastTimestamp: tempMessage.timestamp, messages: [...c.messages, tempMessage] } : c));

    try {
      await api.sendChatMessage(selectedBotId, activeChat.id, textToSend);
      
      // UX Handoff: Si el humano envía un mensaje, pausamos el bot automáticamente para evitar doble respuesta
      if (!isChatPaused) {
        await api.pauseChat(selectedBotId, activeChat.id);
        setIsChatPaused(true);
      }
    } catch (error) {
      console.error('Error enviando mensaje:', error);
      setChats(prev => prev.map(c => c.id === activeChat.id ? { ...c, messages: c.messages.filter(m => m.id !== tempId) } : c));
      throw error; // Lanzamos el error para que el componente sepa que falló
    }
  };

  // Alternar el estado (Pausar / Reanudar manualmente)
  const toggleChatPause = async () => {
    if (!selectedBotId || !selectedChatId) return;
    try {
      if (isChatPaused) {
        await api.resumeChat(selectedBotId, selectedChatId);
        setIsChatPaused(false);
      } else {
        await api.pauseChat(selectedBotId, selectedChatId);
        setIsChatPaused(true);
      }
    } catch (e) {
      console.error('Error cambiando el estado del chat:', e);
    }
  };

  return { chats, isLoadingChats, selectedBotId, setSelectedBotId, selectedChatId, setSelectedChatId, activeChat, sendMessage, isChatPaused, toggleChatPause };
}