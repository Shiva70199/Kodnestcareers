import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AppState {
  selectedJobId: string | null
  setSelectedJobId: (id: string | null) => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      selectedJobId: null,
      setSelectedJobId: (selectedJobId) => set({ selectedJobId }),
    }),
    { name: 'kodnest-selected-job' }
  )
)
