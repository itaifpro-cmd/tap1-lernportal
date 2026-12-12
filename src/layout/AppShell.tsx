import { Suspense, useEffect } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router';
import { motion } from 'motion/react';
import {
  BookOpen,
  CalendarDays,
  Dumbbell,
  GraduationCap,
  House,
  Monitor,
  Moon,
  Settings,
  Sun,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { Segmented } from '@/components/ui';
import { useSettings } from '@/stores/settings';
import { useCountdown } from './useCountdown';
import { useScrollOnNavigate } from './useScrollOnNavigate';
import { useIsDark } from './theme';
import { Logo } from '@/components/Logo';
import { PageSpinner } from '@/components/PageSpinner';

export const NAV: { to: string; label: string; icon: LucideIcon; end?: boolean }[] = [
  { to: '/', label: 'Start', icon: House, end: true },
  { to: '/lernen', label: 'Lernen', icon: BookOpen },
  { to: '/ueben', label: 'Üben', icon: Dumbbell },
  { to: '/pruefung', label: 'Prüfung', icon: GraduationCap },
  { to: '/plan', label: 'Lernplan', icon: CalendarDays },
];

function SidebarLink({ to, label, icon: Icon, end }: (typeof NAV)[number]) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        cn(
          'group flex h-10 items-center gap-3 rounded-xl px-3 text-[15px] font-medium transition-colors',
          isActive ? 'bg-primary-soft text-primary-ink' : 'text-fg-muted hover:bg-surface-2 hover:text-fg',
        )
      }
    >
      <Icon className="size-[18px]" aria-hidden />
      {label}
    </NavLink>
  );
}

function Countdown() {
  const c = useCountdown();
  return (
    <div className="rounded-2xl border border-border bg-surface-2/60 p-4">
      <div className="text-xs font-medium tracking-wide text-fg-subtle uppercase">AP1</div>
      <div className="mt-1 text-lg font-semibold tabular-nums">{c.label}</div>
      <div className="text-sm text-fg-muted">{c.shortDate}</div>
    </div>
  );
}

function Sidebar() {
  const theme = useSettings((s) => s.theme);
  const setTheme = useSettings((s) => s.setTheme);
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-border bg-surface px-4 py-5 lg:flex">
      <NavLink to="/" className="mb-7 flex items-center gap-3 px-2">
        <Logo className="size-9" />
        <div className="leading-tight">
          <div className="font-semibold tracking-tight">AP1 Lernportal</div>
          <div className="text-xs text-fg-muted">Fachinformatik · Teil 1</div>
        </div>
        <span className="sr-only">, zur Startseite</span>
      </NavLink>
      <nav aria-label="Hauptnavigation" className="flex flex-col gap-1">
        {NAV.map((n) => (
          <SidebarLink key={n.to} {...n} />
        ))}
      </nav>
      <div className="mt-auto flex flex-col gap-3">
        <Countdown />
        <SidebarLink to="/einstellungen" label="Einstellungen" icon={Settings} />
        <Segmented
          label="Farbschema"
          size="sm"
          value={theme}
          onChange={setTheme}
          className="w-full [&>button]:flex-1"
          options={[
            { value: 'light', label: 'Hell', icon: Sun },
            { value: 'system', label: 'Auto', icon: Monitor },
            { value: 'dark', label: 'Dunkel', icon: Moon },
          ]}
        />
      </div>
    </aside>
  );
}

function MobileTopBar() {
  const dark = useIsDark();
  const setTheme = useSettings((s) => s.setTheme);
  const c = useCountdown();
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border bg-surface/85 px-4 backdrop-blur-md lg:hidden">
      <NavLink to="/" className="flex items-center gap-2.5">
        <Logo className="size-8" />
        <span className="font-semibold tracking-tight">AP1 Lernportal</span>
        <span className="sr-only">, zur Startseite</span>
      </NavLink>
      <span className="ml-auto rounded-full bg-surface-2 px-2.5 py-1 text-xs font-medium text-fg-muted tabular-nums">
        {c.days >= 0 ? `${c.days} Tage` : 'vorbei'}
      </span>
      <button
        type="button"
        onClick={() => setTheme(dark ? 'light' : 'dark')}
        className="inline-flex size-9 items-center justify-center rounded-xl text-fg-muted hover:bg-surface-2 hover:text-fg"
        aria-label={dark ? 'Helles Design aktivieren' : 'Dunkles Design aktivieren'}
      >
        {dark ? <Sun className="size-5" /> : <Moon className="size-5" />}
      </button>
      <NavLink
        to="/einstellungen"
        className="inline-flex size-9 items-center justify-center rounded-xl text-fg-muted hover:bg-surface-2 hover:text-fg"
        aria-label="Einstellungen"
      >
        <Settings className="size-5" />
      </NavLink>
    </header>
  );
}

function BottomNav() {
  return (
    <nav
      aria-label="Hauptnavigation"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-surface/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
    >
      <ul className="mx-auto grid max-w-lg grid-cols-5">
        {NAV.map(({ to, label, icon: Icon, end }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  'flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors',
                  isActive ? 'text-primary-ink' : 'text-fg-subtle hover:text-fg',
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={cn(
                      'flex h-7 w-12 items-center justify-center rounded-full transition-colors',
                      isActive && 'bg-primary-soft',
                    )}
                  >
                    <Icon className="size-5" aria-hidden />
                  </span>
                  {label}
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function AppShell() {
  const { pathname } = useLocation();
  useScrollOnNavigate();

  return (
    <div className="min-h-dvh">
      <a
        href="#inhalt"
        className="sr-only z-50 rounded-lg bg-primary px-3 py-2 text-primary-fg focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Zum Inhalt springen
      </a>
      <Sidebar />
      <MobileTopBar />
      <main id="inhalt" className="lg:pl-64">
        <div className="mx-auto w-full max-w-6xl px-4 pt-6 pb-28 sm:px-6 lg:px-10 lg:pt-10 lg:pb-16">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <Suspense fallback={<PageSpinner />}>
              <Outlet />
            </Suspense>
          </motion.div>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}

/** Ablenkungsfreies Vollbild-Layout für Lektionen, Karten, Quiz und Prüfungen */
export function FocusShell() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);
  return (
    <div className="min-h-dvh bg-bg">
      <Suspense fallback={<PageSpinner />}>
        <Outlet />
      </Suspense>
    </div>
  );
}
