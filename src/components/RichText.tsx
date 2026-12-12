import { Fragment, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

/**
 * Minimaler, sicherer Markdown-Renderer für Inhaltstexte (kein HTML, kein dangerouslySetInnerHTML).
 * Unterstützt: **fett**, *kursiv*, `Code`, [Link](https://…), Absätze, Zeilenumbrüche,
 * Listen ("- " / "1. ") und einfache Tabellen ("| a | b |").
 */

const INLINE = /(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g;

export function renderInline(text: string, keyPrefix = 'i'): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  let n = 0;
  INLINE.lastIndex = 0;
  while ((m = INLINE.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const tok = m[0];
    const key = `${keyPrefix}-${n++}`;
    if (tok.startsWith('**')) out.push(<strong key={key}>{tok.slice(2, -2)}</strong>);
    else if (tok.startsWith('`')) out.push(<code key={key}>{tok.slice(1, -1)}</code>);
    else if (tok.startsWith('[')) {
      const lm = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(tok);
      const href = lm?.[2] ?? '';
      const safe = /^https?:\/\//.test(href) || href.startsWith('/');
      out.push(
        safe ? (
          <a key={key} href={href} target={href.startsWith('/') ? undefined : '_blank'} rel="noreferrer noopener">
            {lm?.[1]}
          </a>
        ) : (
          lm?.[1]
        ),
      );
    } else out.push(<em key={key}>{tok.slice(1, -1)}</em>);
    last = m.index + tok.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** Inline-Text mit Zeilenumbrüchen */
export function Inline({ text, className }: { text: string; className?: string }) {
  const lines = text.split('\n');
  return (
    <span className={className}>
      {lines.map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {renderInline(line, `l${i}`)}
        </Fragment>
      ))}
    </span>
  );
}

type Chunk =
  | { kind: 'p'; lines: string[] }
  | { kind: 'ul'; items: string[] }
  | { kind: 'ol'; items: string[] }
  | { kind: 'table'; rows: string[][] };

function parse(text: string): Chunk[] {
  const chunks: Chunk[] = [];
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  let cur: Chunk | null = null;
  const flush = () => {
    if (cur) chunks.push(cur);
    cur = null;
  };
  for (const raw of lines) {
    const line = raw.trimEnd();
    if (!line.trim()) {
      flush();
      continue;
    }
    const t = line.trim();
    if (t.startsWith('|')) {
      const cells = t.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
      if (cells.every((c) => /^:?-{2,}:?$/.test(c))) continue; // Trennzeile
      if (cur?.kind !== 'table') {
        flush();
        cur = { kind: 'table', rows: [] };
      }
      (cur as Extract<Chunk, { kind: 'table' }>).rows.push(cells);
      continue;
    }
    const ul = /^[-•]\s+(.*)$/.exec(t);
    if (ul) {
      if (cur?.kind !== 'ul') {
        flush();
        cur = { kind: 'ul', items: [] };
      }
      (cur as Extract<Chunk, { kind: 'ul' }>).items.push(ul[1]);
      continue;
    }
    const ol = /^\d+[.)]\s+(.*)$/.exec(t);
    if (ol) {
      if (cur?.kind !== 'ol') {
        flush();
        cur = { kind: 'ol', items: [] };
      }
      (cur as Extract<Chunk, { kind: 'ol' }>).items.push(ol[1]);
      continue;
    }
    if (cur?.kind !== 'p') {
      flush();
      cur = { kind: 'p', lines: [] };
    }
    (cur as Extract<Chunk, { kind: 'p' }>).lines.push(t);
  }
  flush();
  return chunks;
}

export function RichText({ text, className }: { text: string; className?: string }) {
  const chunks = parse(text);
  return (
    <div className={cn('prose-lite space-y-3', className)}>
      {chunks.map((c, i) => {
        if (c.kind === 'p')
          return (
            <p key={i}>
              {c.lines.map((l, j) => (
                <Fragment key={j}>
                  {j > 0 && <br />}
                  {renderInline(l, `p${i}-${j}`)}
                </Fragment>
              ))}
            </p>
          );
        if (c.kind === 'ul')
          return (
            <ul key={i} className="space-y-1.5 pl-1">
              {c.items.map((it, j) => (
                <li key={j} className="flex gap-2.5">
                  <span className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-fg-subtle" aria-hidden />
                  <span>{renderInline(it, `u${i}-${j}`)}</span>
                </li>
              ))}
            </ul>
          );
        if (c.kind === 'ol')
          return (
            <ol key={i} className="list-decimal space-y-1.5 pl-5 marker:text-fg-subtle">
              {c.items.map((it, j) => (
                <li key={j}>{renderInline(it, `o${i}-${j}`)}</li>
              ))}
            </ol>
          );
        const [head, ...body] = c.rows;
        return (
          <div key={i} className="overflow-x-auto rounded-xl border border-border" data-noswipe>
            <table className="w-full text-left text-sm">
              <thead className="bg-surface-2">
                <tr>
                  {head.map((h, j) => (
                    <th key={j} className="px-3 py-2 font-semibold whitespace-nowrap">
                      {renderInline(h, `th${i}-${j}`)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {body.map((row, r) => (
                  <tr key={r} className="border-t border-border">
                    {row.map((cell, j) => (
                      <td key={j} className="px-3 py-2 tabular-nums">
                        {renderInline(cell, `td${i}-${r}-${j}`)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
}
