import { useState } from 'react';
import { Play, ShieldCheck } from 'lucide-react';

/**
 * Datenschutzfreundliches YouTube-Video (2-Klick-Lösung):
 * Erst nach Klick wird eine Verbindung zu YouTube (nocookie-Domain) aufgebaut.
 */
export function YouTubeEmbed({
  youtubeId,
  title,
  channel,
  start,
}: {
  youtubeId: string;
  title: string;
  channel?: string;
  start?: number;
}) {
  const [active, setActive] = useState(false);
  const src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeId)}?rel=0&modestbranding=1${
    start ? `&start=${start}` : ''
  }&autoplay=1`;
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-surface-2">
      <div className="relative aspect-video w-full">
        {active ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={src}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button
            type="button"
            onClick={() => setActive(true)}
            className="group absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-surface-3 to-surface-2 p-6 text-center"
          >
            <span className="flex size-14 items-center justify-center rounded-full bg-[#ff0033] text-white shadow-lg transition-transform group-hover:scale-105">
              <Play className="ml-0.5 size-6 fill-current" aria-hidden />
            </span>
            <span className="font-semibold">{title}</span>
            {channel && <span className="text-sm text-fg-muted">{channel}</span>}
            <span className="mt-1 inline-flex max-w-sm items-center gap-1.5 text-xs text-fg-subtle">
              <ShieldCheck className="size-3.5 shrink-0" aria-hidden />
              Erst beim Klick wird das Video von YouTube geladen.
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
