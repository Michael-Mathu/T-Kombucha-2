import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface WholesaleAuthState {
  isAuthenticated: boolean;
  partnerToken: string | null;
  partnerName: string | null;
  login: (code: string) => Promise<boolean>;
  logout: () => void;
}

export const useWholesaleAuthStore = create<WholesaleAuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      partnerToken: null,
      partnerName: null,
      login: async (code: string) => {
        // Mock verification
        if (code.toUpperCase() === 'BREW2026') {
          set({ 
            isAuthenticated: true, 
            partnerToken: 'mock-jwt-token',
            partnerName: 'Urban Coffee Grounds'
          });
          return true;
        }
        return false;
      },
      logout: () => set({ isAuthenticated: false, partnerToken: null, partnerName: null }),
    }),
    { name: 'te-wholesale-auth' }
  )
);
