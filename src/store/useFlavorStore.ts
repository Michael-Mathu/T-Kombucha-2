import { create } from 'zustand';

export type Flavor = 'default' | 'mango' | 'hibiscus' | 'lemon';

interface FlavorState {
  activeFlavor: Flavor;
  setActiveFlavor: (flavor: Flavor) => void;
}

export const useFlavorStore = create<FlavorState>((set) => ({
  activeFlavor: 'default',
  setActiveFlavor: (flavor) => set({ activeFlavor: flavor }),
}));
