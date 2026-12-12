import { create } from 'zustand';

export type ToastTone = 'neutral' | 'success' | 'warning' | 'celebrate';

export interface Toast {
  id: number;
  title: string;
  text?: string;
  tone: ToastTone;
}

interface ToastState {
  toasts: Toast[];
  push: (t: Omit<Toast, 'id' | 'tone'> & { tone?: ToastTone; duration?: number }) => void;
  dismiss: (id: number) => void;
}

let counter = 0;

export const useToasts = create<ToastState>()((set, get) => ({
  toasts: [],
  push: ({ duration = 4200, tone = 'neutral', ...t }) => {
    const id = ++counter;
    set({ toasts: [...get().toasts.slice(-2), { id, tone, ...t }] });
    window.setTimeout(() => get().dismiss(id), duration);
  },
  dismiss: (id) => set({ toasts: get().toasts.filter((t) => t.id !== id) }),
}));

export const toast = (t: Parameters<ToastState['push']>[0]) => useToasts.getState().push(t);
