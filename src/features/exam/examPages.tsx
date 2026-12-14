import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/cn';
import type { ArchiveFile } from './archive';

/** Objekt-URL für eine Archiv-Datei (PDF/Bild). Mitgelieferte Prüfungen haben Seitenbilder statt einer Datei. */
export function useObjectUrl(file: ArchiveFile | undefined, enabled = true) {
  const [url, setUrl] = useState<string>();
  useEffect(() => {
    if (!file || !enabled || file.bundled) return;
    let revoked = false;
    let u: string | undefined;
    file
      .getFile()
      .then((f) => {
        if (revoked) return;
        u = URL.createObjectURL(f);
        setUrl(u);
      })
      .catch(() => setUrl(undefined));
    return () => {
      revoked = true;
      if (u) URL.revokeObjectURL(u);
    };
  }, [file, enabled]);
  return url;
}

/**
 * Seitenbilder einer Prüfung untereinander. `focus` (1-basiert) scrollt die Seite in Sicht,
 * `only` blendet alle anderen Seiten aus.
 */
export function PageImages({
  pages,
  focus,
  only,
  label,
  className,
}: {
  pages: string[];
  focus?: number;
  only?: number[];
  label: string;
  className?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!focus || !box.current) return;
    const el = box.current.querySelector<HTMLElement>(`[data-page="${focus}"]`);
    if (el) box.current.scrollTo({ top: el.offsetTop - 12, behavior: 'smooth' });
  }, [focus, only]);

  const shown = pages.map((src, i) => ({ src, n: i + 1 })).filter((p) => !only?.length || only.includes(p.n));
  return (
    <div ref={box} className={cn('relative h-full overflow-auto bg-surface-2 p-3 sm:p-4', className)}>
      <div className="mx-auto flex max-w-3xl flex-col gap-3">
        {shown.map((p) => (
          <figure key={p.n} data-page={p.n} className="relative">
            <img
              src={p.src}
              alt={`${label}, Seite ${p.n}`}
              loading="lazy"
              decoding="async"
              className={cn(
                'w-full rounded-lg bg-white shadow-card ring-1 ring-border',
                focus === p.n && 'ring-2 ring-primary',
              )}
            />
            <figcaption className="absolute top-2 left-2 rounded-md bg-surface/90 px-1.5 py-0.5 text-[11px] font-medium text-fg-muted">
              S. {p.n}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
