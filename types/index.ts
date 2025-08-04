export interface TimeSession {
  id: string;
  startTime: Date;
  endTime?: Date;
  duration?: number; // in seconds
  title?: string;
  description?: string;
}

export interface TimerState {
  isRunning: boolean;
  startTime?: Date;
  elapsedTime: number; // in seconds
} 