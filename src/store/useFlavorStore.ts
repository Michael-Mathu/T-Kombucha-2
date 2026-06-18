import { create } from 'zustand';
import { captureEvent } from '../utils/posthog';

export type Flavor = 'default' | 'mango' | 'hibiscus' | 'lemon';

interface FlavorState {
  activeFlavor: Flavor;
  setActiveFlavor: (flavor: Flavor) => void;
}

export const useFlavorStore = create<FlavorState>((set) => ({
  activeFlavor: 'default',
  setActiveFlavor: (flavor) => {
    set({ activeFlavor: flavor });
    captureEvent('flavor_selected', { flavor });
  },
}));
