import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ApplicationData {
  name: string;
  businessName: string;
  businessType: string;
  monthlyVolume: string;
  neighborhood: string;
  email: string;
  phone: string;
  aboutSpace: string;
}

interface ApplicationState {
  data: ApplicationData;
  isSubmitting: boolean;
  isSubmitted: boolean;
  updateField: (field: keyof ApplicationData, value: string) => void;
  submitApplication: () => Promise<void>;
  resetForm: () => void;
}

const initialData: ApplicationData = {
  name: '',
  businessName: '',
  businessType: 'Cafe',
  monthlyVolume: '1-5 cases',
  neighborhood: '',
  email: '',
  phone: '',
  aboutSpace: '',
};

export const useApplicationStore = create<ApplicationState>()(
  persist(
    (set) => ({
      data: initialData,
      isSubmitting: false,
      isSubmitted: false,
      updateField: (field, value) => 
        set((state) => ({ data: { ...state.data, [field]: value } })),
      submitApplication: async () => {
        set({ isSubmitting: true });
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500));
        set({ isSubmitting: false, isSubmitted: true });
      },
      resetForm: () => set({ data: initialData, isSubmitted: false }),
    }),
    { name: 'te-stockist-app' }
  )
);
