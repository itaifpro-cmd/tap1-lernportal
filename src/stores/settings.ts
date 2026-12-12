import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { EXAM } from '@/config/exam';

export type ThemePref = 'system' | 'light' | 'dark';
/** interaktiv = Diagramme zum Erkunden, Animationen · fokus = alles sofort sichtbar, ruhig */
export type LearnMode = 'interaktiv' | 'fokus';
export type MotionPref = 'auto' | 'reduziert';

interface SettingsState {
  theme: ThemePref;
  learnMode: LearnMode;
  motion: MotionPref;
  showPlaceholderHints: boolean;
  examDate: string;
  welcomeDismissed: boolean;
  setTheme: (t: ThemePref) => void;
  setLearnMode: (m: LearnMode) => void;
  setMotion: (m: MotionPref) => void;
  setShowPlaceholderHints: (v: boolean) => void;
  setExamDate: (d: string) => void;
  dismissWelcome: () => void;
}

export const useSettings = create<SettingsState>()(
  persist(
    (set) => ({
      theme: 'system',
      learnMode: 'interaktiv',
      motion: 'auto',
      showPlaceholderHints: true,
      examDate: EXAM.defaultDate,
      welcomeDismissed: false,
      setTheme: (theme) => set({ theme }),
      setLearnMode: (learnMode) => set({ learnMode }),
      setMotion: (motion) => set({ motion }),
      setShowPlaceholderHints: (showPlaceholderHints) => set({ showPlaceholderHints }),
      setExamDate: (examDate) => set({ examDate }),
      dismissWelcome: () => set({ welcomeDismissed: true }),
    }),
    { name: 'ap1:settings', version: 1 },
  ),
);
