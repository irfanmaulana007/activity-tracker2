# Zustand Store Setup

This project uses Zustand for global state management with persistence using AsyncStorage.

## Store Structure

### `useTimeStore` - Time Tracking Store

Located in `stores/useTimeStore.ts`

#### State Properties:
- `entries: TimeEntry[]` - Array of all time entries
- `currentEntry: TimeEntry | null` - Currently active timer entry
- `isTracking: boolean` - Whether a timer is currently running

#### Actions:
- `startTimer(description, project?, tags?)` - Start a new timer
- `stopTimer()` - Stop the current timer and save entry
- `pauseTimer()` - Pause the current timer
- `resumeTimer()` - Resume the last paused timer
- `addEntry(entry)` - Manually add a time entry
- `updateEntry(id, updates)` - Update an existing entry
- `deleteEntry(id)` - Delete an entry
- `clearEntries()` - Clear all entries
- `getTotalTime()` - Get total tracked time in milliseconds
- `getTodayTime()` - Get today's tracked time in milliseconds

#### TimeEntry Interface:
```typescript
interface TimeEntry {
  id: string;
  startTime: Date;
  endTime?: Date;
  description: string;
  project?: string;
  tags?: string[];
  isRunning: boolean;
}
```

## Usage Examples

### Basic Usage in a Component:
```typescript
import { useTimeStore } from '../stores/useTimeStore';

function MyComponent() {
  const { 
    entries, 
    isTracking, 
    startTimer, 
    stopTimer 
  } = useTimeStore();

  const handleStart = () => {
    startTimer('Working on project', 'MyProject');
  };

  const handleStop = () => {
    stopTimer();
  };

  return (
    // Your component JSX
  );
}
```

### Accessing State:
```typescript
const { entries, currentEntry, isTracking } = useTimeStore();
```

### Calling Actions:
```typescript
const { startTimer, stopTimer, getTotalTime } = useTimeStore();

// Start a timer
startTimer('Coding', 'React App');

// Stop current timer
stopTimer();

// Get total time
const totalTime = getTotalTime();
```

## Persistence

The store automatically persists data to AsyncStorage with the key `'time-tracker-storage'`. Data is automatically loaded when the app starts.

## Adding New Stores

To add a new store:

1. Create a new file in the `stores/` directory
2. Define your state interface
3. Use Zustand's `create` function with persistence middleware
4. Export the store hook

Example:
```typescript
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface MyStore {
  data: string[];
  addItem: (item: string) => void;
}

export const useMyStore = create<MyStore>()(
  persist(
    (set) => ({
      data: [],
      addItem: (item) => set((state) => ({ 
        data: [...state.data, item] 
      })),
    }),
    {
      name: 'my-store-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
``` 