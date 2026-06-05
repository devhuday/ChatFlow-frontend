import { type Bot, BotStatus, type Chat, type DashboardStats } from './types';

export const INITIAL_BOTS: Bot[] = [
  {
    id: '1',
    name: 'EchoBot',
    status: BotStatus.ACTIVE,
    apiType: 'Official API',
    apiToken: '••••••••',
    prompt: 'Eres un asistente útil que responde a las consultas de los clientes.',
    messagesSent: 1250,
    messagesReceived: 1100,
    createdAt: '2023-10-01',
    extensionId: null,
    aiMode: 'INTERNAL',
    flows: [
      { id: 'f1', trigger: 'hola', response: '¡Hola! ¿En qué puedo ayudarte hoy?' },
      { id: 'f2', trigger: 'precio', response: 'Nuestros precios varían según el plan. ¿Te gustaría ver el catálogo?' }
    ]
  },
  {
    id: '2',
    name: 'SalesBot Pro',
    aiMode: 'INTERNAL',
    status: BotStatus.ACTIVE,
    apiType: 'Twilio',
    apiToken: '••••••••',
    prompt: 'Eres un vendedor experto especializado en cerrar tratos inmobiliarios.',
    messagesSent: 850,
    messagesReceived: 920,
    createdAt: '2023-11-15',
    extensionId: null,
    flows: [
      { id: 'fs1', trigger: 'casa', response: 'Tenemos opciones increíbles en la zona norte. ¿Buscas comprar o alquilar?' }
    ]
  },
  {
     id: '3',
     name: 'SupportAI',
     aiMode: 'DISABLED',
     status: BotStatus.INACTIVE,
     apiType: 'Custom Webhook',
     apiToken: '••••••••',
     prompt: 'Atención al cliente nivel 1.',
     messagesSent: 0,
     messagesReceived: 0,
     createdAt: '2024-01-20',
     extensionId: null,
     flows: []
  }
];

export const INITIAL_CHATS: Chat[] = [
  {
    id: 'c1',
    botId: '1',
    userName: 'Juan Pérez',
    userPhone: '+54 11 1234-5678',
    lastMessage: 'Hola, ¿qué servicios ofrecen?',
    lastTimestamp: '2024-04-16 10:30',
    messages: [
      { id: 'm1', text: 'Hola, ¿qué servicios ofrecen?', sender: 'user', timestamp: '2024-04-16 10:30' },
      { id: 'm2', text: '¡Hola Juan! Ofrecemos soluciones integrales de automatización para tu negocio.', sender: 'bot', timestamp: '2024-04-16 10:31' },
    ],
  },
  {
    id: 'c2',
    botId: '2',
    userName: 'María García',
    userPhone: '+34 600 000 000',
    lastMessage: 'Me gustaría agendar una cita para mañana.',
    lastTimestamp: '2024-04-16 09:15',
    messages: [
      { id: 'm3', text: 'Me gustaría agendar una cita para mañana.', sender: 'user', timestamp: '2024-04-16 09:15' },
    ],
  },
];

export const INITIAL_STATS: DashboardStats = {
  totalMessagesSent: 2100,
  totalMessagesReceived: 2020,
  activeBots: 2,
  totalConversations: 156,
  chartData: [
    { name: 'Lun', sent: 400, received: 340 },
    { name: 'Mar', sent: 300, received: 450 },
    { name: 'Mie', sent: 600, received: 500 },
    { name: 'Jue', sent: 800, received: 700 },
    { name: 'Vie', sent: 500, received: 600 },
    { name: 'Sab', sent: 200, received: 150 },
    { name: 'Dom', sent: 300, received: 250 },
  ],
};