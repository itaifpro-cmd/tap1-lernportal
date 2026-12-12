import { useState } from 'react';
import { ExternalLink, Headphones, Play, Sparkles } from 'lucide-react';
import type { Media } from '@/content/types';
import { YouTubeEmbed } from '@/components/YouTubeEmbed';

/** Optionale Vertiefung – bewusst eingeklappt, damit die Seite nicht überladen wirkt. */
export function MediaList({ media }: { media: Media[] }) {
  const [openVideo, setOpenVideo] = useState<string | null>(null);
  return (
    <div className="mt-4 border-t border-border pt-3">
      <div className="mb-2 flex items-center gap-1.5 text-xs font-medium tracking-wide text-fg-subtle uppercase">
        <Sparkles className="size-3.5" aria-hidden /> Vertiefen (optional)
      </div>
      <ul className="flex flex-wrap gap-2">
        {media.map((m, i) => (
          <li key={i}>
            {m.type === 'youtube' && (
              <button
                type="button"
                onClick={() => setOpenVideo(openVideo === m.youtubeId ? null : m.youtubeId)}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border px-2.5 text-sm hover:bg-surface-2"
              >
                <Play className="size-3.5 text-[#ff0033]" aria-hidden />
                {m.title}
                {m.minutes && <span className="text-fg-subtle">· {m.minutes} Min.</span>}
              </button>
            )}
            {m.type === 'link' && (
              <a
                href={m.url}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border px-2.5 text-sm hover:bg-surface-2"
              >
                <ExternalLink className="size-3.5" aria-hidden />
                {m.title}
                {m.source && <span className="text-fg-subtle">· {m.source}</span>}
              </a>
            )}
            {m.type === 'podcast' && (
              <span className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-dashed border-border-strong px-2.5 text-sm text-fg-muted">
                <Headphones className="size-3.5" aria-hidden />
                {m.title} {!m.src && '· folgt'}
              </span>
            )}
          </li>
        ))}
      </ul>
      {openVideo && (
        <div className="mt-3">
          {media
            .filter((m): m is Extract<Media, { type: 'youtube' }> => m.type === 'youtube' && m.youtubeId === openVideo)
            .map((m) => (
              <YouTubeEmbed key={m.youtubeId} youtubeId={m.youtubeId} title={m.title} channel={m.channel} />
            ))}
        </div>
      )}
    </div>
  );
}
