import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { Badge, PageHeader, Segmented, Switch } from '@/components/ui';
import { Illustration, type IllustrationAnimation } from '@/illustrations/Illustration';
import { GROUP_LABEL, ILLUSTRATIONS, ILLUSTRATION_NAMES, type IllustrationGroup } from '@/illustrations/registry';
import { cn } from '@/lib/cn';

const GROUPS = Object.keys(GROUP_LABEL) as IllustrationGroup[];

/** Galerie aller Illustrationen – Werkzeug für Inhalte und Gestaltung (nicht in der Navigation) */
export function IllustrationGalleryPage() {
  const [params] = useSearchParams();
  const [anim, setAnim] = useState<IllustrationAnimation>((params.get('anim') as IllustrationAnimation) ?? 'loop');
  const [backdrop, setBackdrop] = useState(params.get('fleck') === '1');
  const [small, setSmall] = useState(params.get('klein') === '1');

  return (
    <div>
      <PageHeader
        kicker="Für Inhalte"
        title="Illustrationen"
        subtitle="Alle animierten Illustrationen. Teile und Themen finden ihre Illustration über die id, ein Thema kann mit „illustration“ eine andere wählen."
        illustration={<Illustration name="lernen" className="size-28 sm:size-36" />}
      />
      <div className="card mb-8 flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
        <Segmented
          label="Animation"
          value={anim}
          onChange={setAnim}
          options={[
            { value: 'loop', label: 'Dauernd' },
            { value: 'hover', label: 'Bei Hover' },
            { value: 'none', label: 'Aus' },
          ]}
        />
        <div className="flex flex-col gap-3 sm:flex-row sm:gap-6">
          <Switch checked={backdrop} onChange={setBackdrop} label="Hintergrund-Fleck" />
          <Switch checked={small} onChange={setSmall} label="Klein (wie in Listen)" />
        </div>
      </div>
      <div className="space-y-10">
        {GROUPS.map((g) => (
          <section key={g} aria-labelledby={`ill-${g}`}>
            <h2 id={`ill-${g}`} className="mb-3 text-lg font-semibold">
              {GROUP_LABEL[g]}
            </h2>
            <ul
              className={cn(
                'grid gap-3',
                small ? 'grid-cols-3 sm:grid-cols-5 lg:grid-cols-8' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
              )}
            >
              {ILLUSTRATION_NAMES.filter((n) => ILLUSTRATIONS[n].group === g).map((n) => {
                const e = ILLUSTRATIONS[n];
                const part = 'part' in e ? e.part : undefined;
                return (
                  <li key={n} className={cn('group card flex flex-col items-center p-3 text-center', part && `part-${part}`)}>
                    <div className={cn('flex w-full items-center justify-center rounded-xl bg-part-soft', small ? 'p-2' : 'p-4')}>
                      <Illustration name={n} animate={anim} backdrop={backdrop} className={small ? 'size-14' : 'size-36'} />
                    </div>
                    {!small && <div className="mt-3 text-sm font-medium">{e.label}</div>}
                    <Badge className="mt-1.5">{n}</Badge>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
