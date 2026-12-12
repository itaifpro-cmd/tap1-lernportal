import { useEffect, useState } from 'react';
import { useSettings } from '@/stores/settings';

const mq = () => window.matchMedia('(prefers-color-scheme: dark)');

/** Wendet Hell/Dunkel und Bewegungs-Einstellungen auf <html> an. */
export function useApplyTheme() {
  const theme = useSettings((s) => s.theme);
  const motionPref = useSettings((s) => s.motion);

  useEffect(() => {
    const media = mq();
    const apply = () => {
      const dark = theme === 'dark' || (theme === 'system' && media.matches);
      const root = document.documentElement;
      root.classList.toggle('dark', dark);
      root.style.colorScheme = dark ? 'dark' : 'light';
      document
        .querySelectorAll('meta[name="theme-color"]')
        .forEach((m) => m.setAttribute('content', dark ? '#0c0e13' : '#f5f6f8'));
      window.dispatchEvent(new Event('ap1-theme'));
    };
    apply();
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, [theme]);

  useEffect(() => {
    document.documentElement.classList.toggle('reduce-motion', motionPref === 'reduziert');
  }, [motionPref]);
}

/** true, wenn gerade das dunkle Farbschema aktiv ist */
export function useIsDark(): boolean {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  useEffect(() => {
    const update = () => setDark(document.documentElement.classList.contains('dark'));
    window.addEventListener('ap1-theme', update);
    return () => window.removeEventListener('ap1-theme', update);
  }, []);
  return dark;
}
