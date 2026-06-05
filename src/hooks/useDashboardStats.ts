import { useState, useEffect, useCallback } from 'react';
import { api } from '../api/api';
import { type DashboardStats } from '../utils/types';

export function useDashboardStats(isAuthenticated: boolean) {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const fetchStats = useCallback(async (silent = false) => {
    try {
      if (!silent) setIsLoading(true);
      
      // 1. Calculamos las fechas de los últimos 7 días
      const endDate = new Date();
      const startDate = new Date();
      startDate.setDate(endDate.getDate() - 6);
      
      const formatDate = (d: Date) => d.toISOString().split('T')[0];

      // 2. Hacemos ambas peticiones en paralelo
      const [data, dailyData] = await Promise.all([
        api.getDashboardStats(),
        api.getDailyStats(formatDate(startDate), formatDate(endDate))
      ]);
      
      // 3. Agrupamos la respuesta en un diccionario por si el backend omite días vacíos
      const dailyMap = (dailyData.data || []).reduce((acc: any, item: any) => {
        acc[item.date] = item;
        return acc;
      }, {});

      // 4. Aseguramos que siempre se generen 7 días en la vista
      const daysOfWeek = ['Dom', 'Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab'];
      const chartData = [];
      for (let i = 0; i <= 6; i++) {
        const d = new Date(startDate);
        d.setDate(startDate.getDate() + i);
        const dateStr = formatDate(d);
        
        const dayData = dailyMap[dateStr];
        chartData.push({
          name: daysOfWeek[d.getDay()],
          sent: dayData?.sent || 0,
          received: dayData?.received || 0
        });
      }

      // Mapeamos la respuesta del backend a la interfaz DashboardStats del frontend
      setStats({
        totalMessagesSent: data.mensajesEnviados || 0,
        totalMessagesReceived: data.mensajesRecibidos || 0,
        activeBots: data.botsOperativos || 0,
        totalConversations: data.conversacionesActivas || 0,
        chartData: chartData
      });
    } catch (error) {
      console.error('Error obteniendo estadísticas del dashboard:', error);
    } finally {
      if (!silent) setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      fetchStats();
      
      // Polling silencioso cada 5 segundos para actualizar el dashboard en tiempo real
      const interval = setInterval(() => fetchStats(true), 5000);
      return () => clearInterval(interval);
    }

    // Escuchamos el evento de cuando el backend responde con el token
    const handleAuthUpdate = () => {
      if (localStorage.getItem('jwt_token')) fetchStats();
    };
    window.addEventListener('auth_updated', handleAuthUpdate);
    return () => window.removeEventListener('auth_updated', handleAuthUpdate);
  }, [isAuthenticated, fetchStats]);

  return { stats, isLoading, fetchStats };
}