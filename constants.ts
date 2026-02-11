
import { Lot, ReserveStatus } from './types';

export const STATUS_COLORS = {
  [ReserveStatus.TO_DO]: 'bg-red-100 text-red-700 border-red-200',
  [ReserveStatus.IN_PROGRESS]: 'bg-orange-100 text-orange-700 border-orange-200',
  [ReserveStatus.RESOLVED]: 'bg-green-100 text-green-700 border-green-200',
};

export const STATUS_LABELS = {
  [ReserveStatus.TO_DO]: 'À lever',
  [ReserveStatus.IN_PROGRESS]: 'En cours',
  [ReserveStatus.RESOLVED]: 'Levée',
};

export const DEFAULT_LOTS: Lot[] = [
  { id: '1', name: 'Gros Œuvre', color: '#1e40af' },
  { id: '2', name: 'Électricité', color: '#b91c1c' },
  { id: '3', name: 'Plomberie', color: '#047857' },
  { id: '4', name: 'CVC', color: '#7e22ce' },
  { id: '5', name: 'Peinture', color: '#a16207' },
];

export const STORAGE_KEY = 'chantier_flow_data_v1';
