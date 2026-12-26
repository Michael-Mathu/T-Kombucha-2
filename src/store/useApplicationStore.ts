import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { sendMail } from '../utils/sendMail';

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
  error: boolean;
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
    (set, get) => ({
      data: initialData,
      isSubmitting: false,
      isSubmitted: false,
      error: false,
      updateField: (field, value) => 
        set((state) => ({ data: { ...state.data, [field]: value } })),
      submitApplication: async () => {
        if (get().isSubmitting) return;
        set({ isSubmitting: true, error: false });
        const d = get().data;
        try {
          await sendMail({
            subject: `Stockist application from ${d.businessName}`,
            Name: d.name,
            Business: d.businessName,
            'Business type': d.businessType,
            Phone: d.phone,
            email: d.email,
            Neighbourhood: d.neighborhood,
            Received: new Date().toLocaleString('en-KE'),
          });
          set({ isSubmitting: false, isSubmitted: true });
        } catch {
          set({ isSubmitting: false, error: true });
        }
      },
      resetForm: () => set({ data: initialData, isSubmitted: false }),
    }),
    {
      name: 'te-stockist-app',
      // Only the typed details are remembered, never the "submitted" state
      partialize: (state) => ({ data: state.data }),
      merge: (saved, current) => ({
        ...current,
        data: { ...current.data, ...(saved as Partial<ApplicationState> | undefined)?.data },
      }),
    }
  )
);
