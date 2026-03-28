export type TableStatus = 'available' | 'occupied' | 'reserved' | 'cleaning';

export interface Floor {
  id: string;
  name: string;
}

export interface Table {
  id: string;
  floorId: string;
  number: number;
  capacity: number;
  status: TableStatus;
  occupiedAt?: number; // timestamp
}

export interface WaitlistEntry {
  id: string;
  name: string;
  phoneNumber: string;
  partySize: number;
  type: 'walk-in' | 'reservation';
  addedAt: number; // timestamp
}

export interface DashboardStats {
  availableTables: number;
  occupiedTables: number;
  waitlistCount: number;
  estimatedWaitTime: number; // in minutes
}
