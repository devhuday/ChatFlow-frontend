import { useRef } from 'react';
import { api } from '../api/api';

export function useQrPolling() {
  const pollingIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startPolling = (botName: string, onStatusUpdate: (statusData: any) => void) => {
    pollingIntervalRef.current = setInterval(async () => {
      try {
        const statusData = await api.getBotStatus(botName);
        onStatusUpdate(statusData);
      } catch (error) {
        console.error("Error al consultar el estado del QR:", error);
      }
    }, 2000);
  };

  const stopPolling = () => {
    if (pollingIntervalRef.current) {
      clearInterval(pollingIntervalRef.current);
      pollingIntervalRef.current = null;
    }
  };

  return { startPolling, stopPolling };
}