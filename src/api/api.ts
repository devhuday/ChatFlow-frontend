import { type Bot } from '../utils/types';

const API_URL = `${import.meta.env.VITE_API_URL}/api`;

// Función auxiliar para inyectar el token automáticamente en cada petición
const getHeaders = () => {
  const token = localStorage.getItem('backend_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
  };
};

export const api = {
  // --- AUTENTICACIÓN ---
  login: async (email: string, pass: string) => {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password: pass })
    });
    if (!res.ok) throw new Error('Error en login');
    return res.json();
  },

  register: async (name: string, email: string, pass: string) => {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password: pass })
    });
    if (!res.ok) throw new Error('Error en registro');
    return res.json();
  },

  // --- BOTS (CRUD) ---
  getBots: async () => {
    const res = await fetch(`${API_URL}/bot/list`, { headers: getHeaders() });
    if (!res.ok) {
      if (res.status === 401) throw new Error('Unauthorized');
      throw new Error('Error obteniendo bots');
    }
    return res.json();
  },

  createBot: async (botData: Partial<Bot>) => {
    const res = await fetch(`${API_URL}/bot/create`, { method: 'POST', headers: getHeaders(), body: JSON.stringify(botData) });
    if (!res.ok) throw new Error('Error creando bot');
    return res.json();
  },

  updateBot: async (id: string, botData: Partial<Bot>) => {
    const res = await fetch(`${API_URL}/bot/update/${id}`, { method: 'PUT', headers: getHeaders(), body: JSON.stringify(botData) });
    if (!res.ok) throw new Error('Error actualizando bot');
    return res.json();
  },

  deleteBot: async (id: string) => {
    const res = await fetch(`${API_URL}/bot/delete/${id}`, { method: 'DELETE', headers: getHeaders() });
    if (!res.ok) throw new Error('Error eliminando bot');
    return res.json();
  },

  getBotStatus: async (botName: string) => {
    const res = await fetch(`${API_URL}/bot/${botName}/status`, { headers: getHeaders() });
    if (!res.ok) throw new Error('Error obteniendo estado del bot');
    return res.json();
  },

  // --- ESTADÍSTICAS ---
  getDashboardStats: async () => {
    const res = await fetch(`${API_URL}/bot/dashboard/stats`, { headers: getHeaders() });
    if (!res.ok) {
      if (res.status === 401) throw new Error('Unauthorized');
      throw new Error('Error obteniendo estadísticas del dashboard');
    }
    return res.json();
  },

  getDailyStats: async (start?: string, end?: string, botName?: string) => {
    const params = new URLSearchParams();
    if (start) params.append('start', start);
    if (end) params.append('end', end);
    if (botName) params.append('botName', botName);
    
    const qs = params.toString();
    const url = `${API_URL}/bot/dashboard/daily-stats${qs ? `?${qs}` : ''}`;
    
    const res = await fetch(url, { headers: getHeaders() });
    if (!res.ok) {
      if (res.status === 401) throw new Error('Unauthorized');
      throw new Error('Error obteniendo estadísticas diarias');
    }
    return res.json();
  },

  // --- CHATS ---
  getBotChats: async (botName: string) => {
    const res = await fetch(`${API_URL}/bot/${encodeURIComponent(botName)}/chats`, { headers: getHeaders() });
    if (!res.ok) {
      if (res.status === 401) throw new Error('Unauthorized');
      
      // Intentar obtener el mensaje de error real del backend si lo envía
      let errorMessage = 'Error obteniendo chats del bot';
      try {
        const errorData = await res.json();
        errorMessage = errorData.error || errorData.message || errorMessage;
      } catch (e) { /* ignorar si no es un JSON válido */ }
      throw new Error(errorMessage);
    }
    return res.json();
  },

  sendChatMessage: async (botName: string, chatId: string, text: string) => {
    const res = await fetch(`${API_URL}/bot/${encodeURIComponent(botName)}/chats/${encodeURIComponent(chatId)}/send`, { 
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ text })
    });
    if (!res.ok) {
      let errorMessage = 'Error enviando mensaje';
      try {
        const errorData = await res.json();
        errorMessage = errorData.error || errorData.message || errorMessage;
      } catch (e) { /* ignorar */ }
      throw new Error(errorMessage);
    }
    return res.json();
  },

  getChatStatus: async (botName: string, chatId: string) => {
    const res = await fetch(`${API_URL}/bot/${encodeURIComponent(botName)}/chats/${encodeURIComponent(chatId)}/status`, { headers: getHeaders() });
    if (!res.ok) throw new Error('Error obteniendo estado del chat');
    return res.json();
  },

  pauseChat: async (botName: string, chatId: string) => {
    const res = await fetch(`${API_URL}/bot/${encodeURIComponent(botName)}/chats/${encodeURIComponent(chatId)}/pause`, { method: 'POST', headers: getHeaders() });
    if (!res.ok) throw new Error('Error pausando chat');
    return res.json();
  },

  resumeChat: async (botName: string, chatId: string) => {
    const res = await fetch(`${API_URL}/bot/${encodeURIComponent(botName)}/chats/${encodeURIComponent(chatId)}/resume`, { method: 'POST', headers: getHeaders() });
    if (!res.ok) throw new Error('Error reanudando chat');
    return res.json();
  },

  // --- ARCHIVOS ---
  uploadFile: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    
    // El navegador asigna el Content-Type automáticamente (con su boundary)
    const token = localStorage.getItem('jwt_token') || localStorage.getItem('backend_token');
    const res = await fetch(`${API_URL}/upload/file`, {
      method: 'POST',
      headers: token ? { 'Authorization': `Bearer ${token}` } : {},
      body: formData
    });
    if (!res.ok) throw new Error('Error subiendo el archivo');
    return res.json();
  },

  // --- EXTENSIONES ---
  getExtensions: async () => {
    const res = await fetch(`${API_URL}/extensions/list`, { headers: getHeaders() });
    if (!res.ok) {
      if (res.status === 401) throw new Error('Unauthorized');
      throw new Error('Error obteniendo extensiones');
    }
    return res.json();
  },

  createExtension: async (name: string, webhookUrl: string) => {
    const res = await fetch(`${API_URL}/extensions/create`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ name, webhookUrl })
    });
    if (!res.ok) throw new Error('Error creando extensión');
    return res.json();
  },

  deleteExtension: async (id: string) => {
    const res = await fetch(`${API_URL}/extensions/delete/${id}`, { method: 'DELETE', headers: getHeaders() });
    if (!res.ok) throw new Error('Error eliminando extensión');
    return res.json();
  }
};