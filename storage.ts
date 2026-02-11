
import { AppData } from '../types';
import { STORAGE_KEY, DEFAULT_LOTS } from '../constants';

export const saveData = (data: AppData) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const loadData = (): AppData => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error("Failed to parse stored data", e);
    }
  }
  return {
    projectName: 'Nouveau Chantier',
    lots: DEFAULT_LOTS,
    reserves: []
  };
};
