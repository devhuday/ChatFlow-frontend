import { type Flow } from '../utils/types';

// Helper para asegurar que los flows se decodifiquen si el backend los envía como texto (String JSON)
export const parseFlows = (rawFlows: any): Flow[] => {
  if (!rawFlows) return [];
  if (typeof rawFlows === 'string') {
    try { return JSON.parse(rawFlows); } 
    catch (e) { return []; }
  }
  return Array.isArray(rawFlows) ? rawFlows : [];
};