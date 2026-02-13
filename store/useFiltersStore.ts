import { create } from 'zustand'

interface FiltersState {
  location: string
  jobType: string
  q: string
  setLocation: (value: string) => void
  setJobType: (value: string) => void
  setQ: (value: string) => void
}

export const useFiltersStore = create<FiltersState>((set) => ({
  location: '',
  jobType: '',
  q: '',
  setLocation: (location) => set({ location }),
  setJobType: (jobType) => set({ jobType }),
  setQ: (q) => set({ q }),
}))

