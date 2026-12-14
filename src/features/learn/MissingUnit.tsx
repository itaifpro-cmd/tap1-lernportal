import { ButtonLink, EmptyState } from '@/components/ui';
import { Illustration } from '@/illustrations/Illustration';
import { topicHref, type SubtopicEntry } from '@/content';
import { FocusTopBar } from '@/components/FocusTopBar';

/** Wenn eine Einheit (noch) keinen Inhalt hat oder der Link ungültig ist */
export function MissingUnit({ entry, what }: { entry: SubtopicEntry | null; what: string }) {
  const back = entry ? topicHref(entry) : '/lernen';
  return (
    <div className="min-h-dvh">
      <FocusTopBar closeTo={back} title={entry?.subtopic.title ?? 'Nicht gefunden'} />
      <EmptyState
        art={<Illustration name={entry ? 'baustelle' : 'nicht-gefunden'} backdrop className="size-40" />}
        title={entry ? `${what} folgt noch` : 'Diese Einheit gibt es nicht'}
        text={
          entry
            ? 'Für dieses Unterthema sind noch keine Inhalte hinterlegt. Sie kommen mit den eigenen Lernmaterialien dazu.'
            : 'Vielleicht hat sich ein Link geändert.'
        }
        action={<ButtonLink to={back}>Zurück</ButtonLink>}
        className="py-24"
      />
    </div>
  );
}
