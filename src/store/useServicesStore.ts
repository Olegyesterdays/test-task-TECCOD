import { create } from 'zustand';
import type { Service } from '../types/service';

interface ServicesState {
  services: Service[];
  selected: Service[];
  toggleService: (service: Service) => void;
  total: () => number;
}

export const useServicesStore = create<ServicesState>((set, get) => ({
  services: [
    { id: 1, key: 'seat', price: 1200, icon: '💺' },
    { id: 2, key: 'baggage', price: 2500, icon: '🧳' },
    { id: 3, key: 'food', price: 800, icon: '🍱' },
    { id: 4, key: 'fast', price: 1500, icon: '⏱' }
  ],

  selected: [],

  toggleService: (service: Service) => {
    const { selected } = get();
    const exists = selected.find(s => s.id === service.id);

    if (exists) {
      set({ selected: selected.filter(s => s.id !== service.id) });
    } else {
      set({ selected: [...selected, service] });
    }
  },

  total: () => get().selected.reduce((sum, s) => sum + s.price, 0)
}));
