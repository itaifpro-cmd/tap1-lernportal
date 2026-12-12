import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { todayISO, type ISODate } from '@/lib/dates';
import { defaultConfig, type DayType, type PlanConfig } from '@/lib/planner';

interface PlanStore {
  config: PlanConfig | null;
  setConfig: (c: PlanConfig) => void;
  setOverride: (date: ISODate, type: DayType | null) => void;
  replanFromToday: () => void;
  clear: () => void;
}

/** Lernplan-Einstellungen (nur lokal). Der Plan selbst wird daraus jedes Mal neu berechnet. */
export const usePlanStore = create<PlanStore>()(
  persist(
    (set, get) => ({
      config: null,
      setConfig: (config) => set({ config }),
      setOverride: (date, type) => {
        const c = get().config;
        if (!c) return;
        const overrides = { ...c.overrides };
        if (type) overrides[date] = type;
        else delete overrides[date];
        set({ config: { ...c, overrides } });
      },
      replanFromToday: () => {
        const c = get().config;
        if (c) set({ config: { ...c, start: todayISO() } });
      },
      clear: () => set({ config: null }),
    }),
    { name: 'ap1:plan', version: 1 },
  ),
);

export const recommendedConfig = () => defaultConfig(todayISO());
