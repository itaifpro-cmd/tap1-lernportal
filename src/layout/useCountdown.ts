import { useSettings } from '@/stores/settings';
import { diffDaysISO, fmt, todayISO } from '@/lib/dates';

export function useCountdown() {
  const examDate = useSettings((s) => s.examDate);
  const days = diffDaysISO(todayISO(), examDate);
  return {
    examDate,
    days,
    label: days > 1 ? `Noch ${days} Tage` : days === 1 ? 'Morgen ist Prüfung' : days === 0 ? 'Heute ist Prüfung' : 'Prüfung vorbei',
    dateLabel: fmt(examDate, 'EEEE, d. MMMM yyyy'),
    shortDate: fmt(examDate, 'EEEEEE, d. MMM'),
  };
}
