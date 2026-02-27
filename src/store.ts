import { create } from 'zustand';

export type DataStream = 'lowercase' | 'mixed' | 'code' | 'numeric';

interface TypingState {
  // Session Config
  selectedStreams: DataStream[];
  toggleStream: (stream: DataStream) => void;
  
  // Active Test State
  isActive: boolean;
  isFinished: boolean;
  startTime: number | null;
  targetText: string;
  userInput: string;
  
  // Metrics
  wpm: number;
  accuracy: number;
  correctChars: number;
  totalChars: number;
  stumbledKeys: Record<string, number>; // Heatmap data
  
  // Actions
  startTest: (text: string) => void;
  updateInput: (input: string) => void;
  resetTest: () => void;
  finishTest: () => void;
}

export const useTypingStore = create<TypingState>((set, get) => ({
  selectedStreams: ['lowercase'],
  toggleStream: (stream) => set((state) => ({
    selectedStreams: state.selectedStreams.includes(stream)
      ? state.selectedStreams.filter(s => s !== stream)
      : [...state.selectedStreams, stream]
  })),

  isActive: false,
  isFinished: false,
  startTime: null,
  targetText: '',
  userInput: '',
  
  wpm: 0,
  accuracy: 100,
  correctChars: 0,
  totalChars: 0,
  stumbledKeys: {},

  startTest: (text) => set({
    targetText: text,
    userInput: '',
    isActive: false,
    isFinished: false,
    startTime: null,
    wpm: 0,
    accuracy: 100,
    correctChars: 0,
    totalChars: 0,
    stumbledKeys: {},
  }),

  updateInput: (input) => {
    const { targetText, startTime, isActive, stumbledKeys } = get();
    const now = Date.now();
    
    let newStartTime = startTime;
    let newIsActive = isActive;

    if (!isActive && input.length > 0) {
      newStartTime = now;
      newIsActive = true;
    }

    // Calculate metrics
    let correct = 0;
    const newStumbledKeys = { ...stumbledKeys };
    
    for (let i = 0; i < input.length; i++) {
      if (input[i] === targetText[i]) {
        correct++;
      } else {
        // Track stumbled key
        const key = targetText[i];
        newStumbledKeys[key] = (newStumbledKeys[key] || 0) + 1;
      }
    }

    const total = input.length;
    const accuracy = total > 0 ? (correct / total) * 100 : 100;
    
    // WPM = (chars / 5) / minutes
    let wpm = 0;
    if (newStartTime) {
      const minutes = (now - newStartTime) / 60000;
      wpm = minutes > 0 ? Math.round((correct / 5) / minutes) : 0;
    }

    set({
      userInput: input,
      startTime: newStartTime,
      isActive: newIsActive,
      correctChars: correct,
      totalChars: total,
      accuracy,
      wpm,
      stumbledKeys: newStumbledKeys,
    });

    if (input.length === targetText.length) {
      get().finishTest();
    }
  },

  finishTest: () => set({ isActive: false, isFinished: true }),
  
  resetTest: () => set({
    isActive: false,
    isFinished: false,
    startTime: null,
    userInput: '',
    wpm: 0,
    accuracy: 100,
    correctChars: 0,
    totalChars: 0,
  }),
}));
