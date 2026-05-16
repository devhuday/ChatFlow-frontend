import { useState, useEffect, useCallback } from 'react';
import { type Bot } from '../utils/types';
import { api } from '../api/api';

export function useBots(isAuthenticated: boolean, logout: () => void) {
  const [bots, setBots] = useState<Bot[]>([]);

  // Extraemos la función con useCallback para poder reutilizarla sin causar re-renders
  const fetchBots = useCallback(async () => {
    try {
      const data = await api.getBots();
      setBots(data);
    } catch (error) {
      console.error('Error obteniendo los bots:', error);
      if (error instanceof Error && error.message === 'Unauthorized') logout();
    }
  }, [logout]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchBots();
    }

    // Escuchamos el evento de cuando el backend responde con el token
    const handleAuthUpdate = () => {
      if (localStorage.getItem('jwt_token')) fetchBots();
    };
    window.addEventListener('auth_updated', handleAuthUpdate);
    return () => window.removeEventListener('auth_updated', handleAuthUpdate);
  }, [isAuthenticated, fetchBots]);

  const addBot = async (newBotData: Partial<Bot>) => {
    try {
      const createdBot = await api.createBot(newBotData);
      await fetchBots(); // Recargamos la lista desde el servidor para traer los flujos y detalles anidados
      return createdBot; // Devolvemos el bot para que la UI sepa a quién consultar el QR
    } catch (error) {
      console.error('Error en la petición de creación:', error);
    }
  };

  const updateBot = async (id: string, updates: Partial<Bot>) => {
    try {
      const updatedBot = await api.updateBot(id, updates);
      await fetchBots(); // Recargamos la lista
      return updatedBot;
    } catch (error) {
      console.error('Error actualizando el bot:', error);
    }
  };

  const deleteBot = async (id: string) => {
    try {
      await api.deleteBot(id);
      await fetchBots(); // Recargamos la lista
    } catch (error) {
      console.error('Error eliminando el bot:', error);
    }
  };

  return { bots, addBot, updateBot, deleteBot };
}