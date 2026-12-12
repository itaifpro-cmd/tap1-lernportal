import { useEffect } from 'react';
import { useLocation } from 'react-router';

/**
 * Neue Seite → nach oben. Mit Anker (#id) → zum Element scrollen,
 * auch wenn die Seite erst nachgeladen wird (lazy) – bis zu 2 Sekunden lang.
 */
export function useScrollOnNavigate() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 });
      return;
    }
    const id = decodeURIComponent(hash.slice(1));
    const until = performance.now() + 2000;
    let raf = 0;
    const attempt = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ block: 'start' });
        return;
      }
      if (performance.now() < until) raf = requestAnimationFrame(attempt);
    };
    attempt();
    return () => cancelAnimationFrame(raf);
  }, [pathname, hash]);
}
