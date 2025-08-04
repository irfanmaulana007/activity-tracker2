import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface TimeEntry {
  id: string;
  startTime: Date;
  endTime?: Date;
  description: string;
  project?: string;
  tags?: string[];
  isRunning: boolean;
}

export interface TimeStore {
  // State
  entries: TimeEntry[];
  currentEntry: TimeEntry | null;
  isTracking: boolean;
  
  // Actions
  startTimer: (description: string, project?: string, tags?: string[]) => void;
  stopTimer: () => void;
  pauseTimer: () => void;
  resumeTimer: () => void;
  addEntry: (entry: Omit<TimeEntry, 'id'>) => void;
  updateEntry: (id: string, updates: Partial<TimeEntry>) => void;
  deleteEntry: (id: string) => void;
  clearEntries: () => void;
  getTotalTime: () => number;
  getTodayTime: () => number;
}

export const useTimeStore = create<TimeStore>()(
  persist(
    (set, get) => ({
      // Initial state
      entries: [],
      currentEntry: null,
      isTracking: false,

      // Actions
      startTimer: (description: string, project?: string, tags?: string[]) => {
        const newEntry: TimeEntry = {
          id: Date.now().toString(),
          startTime: new Date(),
          description,
          project,
          tags,
          isRunning: true,
        };

        set({
          currentEntry: newEntry,
          isTracking: true,
        });
      },

      stopTimer: () => {
        const { currentEntry } = get();
        if (currentEntry) {
          const updatedEntry: TimeEntry = {
            ...currentEntry,
            endTime: new Date(),
            isRunning: false,
          };

          set((state) => ({
            entries: [...state.entries, updatedEntry],
            currentEntry: null,
            isTracking: false,
          }));
        }
      },

      pauseTimer: () => {
        const { currentEntry } = get();
        if (currentEntry) {
          const updatedEntry: TimeEntry = {
            ...currentEntry,
            endTime: new Date(),
            isRunning: false,
          };

          set((state) => ({
            entries: [...state.entries, updatedEntry],
            currentEntry: null,
            isTracking: false,
          }));
        }
      },

      resumeTimer: () => {
        const { entries } = get();
        const lastEntry = entries[entries.length - 1];
        
        if (lastEntry && !lastEntry.isRunning) {
          const resumedEntry: TimeEntry = {
            ...lastEntry,
            id: Date.now().toString(),
            startTime: new Date(),
            endTime: undefined,
            isRunning: true,
          };

          set({
            currentEntry: resumedEntry,
            isTracking: true,
          });
        }
      },

      addEntry: (entry: Omit<TimeEntry, 'id'>) => {
        const newEntry: TimeEntry = {
          ...entry,
          id: Date.now().toString(),
        };

        set((state) => ({
          entries: [...state.entries, newEntry],
        }));
      },

      updateEntry: (id: string, updates: Partial<TimeEntry>) => {
        set((state) => ({
          entries: state.entries.map((entry) =>
            entry.id === id ? { ...entry, ...updates } : entry
          ),
        }));
      },

      deleteEntry: (id: string) => {
        set((state) => ({
          entries: state.entries.filter((entry) => entry.id !== id),
        }));
      },

      clearEntries: () => {
        set({
          entries: [],
          currentEntry: null,
          isTracking: false,
        });
      },

      getTotalTime: () => {
        const { entries } = get();
        return entries.reduce((total, entry) => {
          if (entry.endTime) {
            return total + (entry.endTime.getTime() - entry.startTime.getTime());
          }
          return total;
        }, 0);
      },

      getTodayTime: () => {
        const { entries } = get();
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        return entries.reduce((total, entry) => {
          if (entry.endTime && entry.startTime >= today) {
            return total + (entry.endTime.getTime() - entry.startTime.getTime());
          }
          return total;
        }, 0);
      },
    }),
    {
      name: 'time-tracker-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
); 