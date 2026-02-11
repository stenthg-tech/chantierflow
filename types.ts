
export enum ReserveStatus {
  TO_DO = 'TO_DO',
  IN_PROGRESS = 'IN_PROGRESS',
  RESOLVED = 'RESOLVED'
}

export interface Lot {
  id: string;
  name: string;
  color: string;
}

export interface ReserveImage {
  id: string;
  data: string; // base64
  comment?: string;
  createdAt: string;
}

export interface Reserve {
  id: string;
  title: string;
  description: string;
  lotId: string;
  status: ReserveStatus;
  createdAt: string;
  resolvedAt?: string;
  images: ReserveImage[];
}

export interface AppData {
  projectName: string;
  lots: Lot[];
  reserves: Reserve[];
}
