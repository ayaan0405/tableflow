import React, { createContext, useContext, useState, useEffect } from 'react';
import { Table, WaitlistEntry, TableStatus, Floor } from '../types';

interface MockDataContextType {
  floors: Floor[];
  tables: Table[];
  waitlist: WaitlistEntry[];
  updateTableStatus: (tableId: string, status: TableStatus) => void;
  addWaitlistEntry: (entry: Omit<WaitlistEntry, 'id' | 'addedAt'>) => void;
  seatWaitlistEntry: (entryId: string, tableId: string) => void;
  addTable: (tableNumber: number, capacity: number, floorId: string) => void;
  deleteTable: (tableId: string) => void;
  addFloor: (name: string) => void;
}

const MockDataContext = createContext<MockDataContextType | undefined>(undefined);

// Initial Mock Data
const initialFloors: Floor[] = [
  { id: 'f1', name: 'Main Floor' }
];
const initialTables: Table[] = Array.from({ length: 12 }, (_, i) => ({
  id: `t${i + 1}`,
  floorId: 'f1',
  number: i + 1,
  capacity: (i % 3 === 0) ? 6 : ((i % 2 === 0) ? 4 : 2),
  status: 'available',
}));

const initialWaitlist: WaitlistEntry[] = [
  { id: 'w1', name: 'Smith Party', phoneNumber: '5551234567', partySize: 4, type: 'walk-in', addedAt: Date.now() - 15 * 60000 },
  { id: 'w2', name: 'Johnson', phoneNumber: '5559876543', partySize: 2, type: 'reservation', addedAt: Date.now() - 5 * 60000 },
];

export const MockDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [floors, setFloors] = useState<Floor[]>(initialFloors);
  const [tables, setTables] = useState<Table[]>(initialTables);
  const [waitlist, setWaitlist] = useState<WaitlistEntry[]>(initialWaitlist);

  const updateTableStatus = (tableId: string, status: TableStatus) => {
    setTables(prev => prev.map(t => {
      if (t.id === tableId) {
        return { 
          ...t, 
          status, 
          occupiedAt: status === 'occupied' ? Date.now() : undefined 
        };
      }
      return t;
    }));
  };

  const addWaitlistEntry = (entry: Omit<WaitlistEntry, 'id' | 'addedAt'>) => {
    const newEntry: WaitlistEntry = {
      ...entry,
      id: `w${Date.now()}`,
      addedAt: Date.now(),
    };
    setWaitlist(prev => [...prev, newEntry]);
  };

  const seatWaitlistEntry = (entryId: string, tableId: string) => {
    // Remove from waitlist
    setWaitlist(prev => prev.filter(w => w.id !== entryId));
    // Update table status
    updateTableStatus(tableId, 'occupied');
  };

  const addTable = (tableNumber: number, capacity: number, floorId: string) => {
    const newTable: Table = {
      id: `t${Date.now()}`,
      floorId,
      number: tableNumber,
      capacity,
      status: 'available'
    };
    setTables(prev => [...prev, newTable]);
  };

  const deleteTable = (tableId: string) => {
    setTables(prev => prev.filter(t => t.id !== tableId));
  };

  const addFloor = (name: string) => {
    const newFloor: Floor = {
      id: `f${Date.now()}`,
      name,
    };
    setFloors(prev => [...prev, newFloor]);
  };

  return (
    <MockDataContext.Provider value={{
      floors,
      tables,
      waitlist,
      updateTableStatus,
      addWaitlistEntry,
      seatWaitlistEntry,
      addTable,
      deleteTable,
      addFloor
    }}>
      {children}
    </MockDataContext.Provider>
  );
};

export const useMockData = () => {
  const context = useContext(MockDataContext);
  if (context === undefined) {
    throw new Error('useMockData must be used within a MockDataProvider');
  }
  return context;
};
