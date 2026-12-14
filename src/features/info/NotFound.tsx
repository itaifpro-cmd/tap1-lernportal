import { ButtonLink, EmptyState } from '@/components/ui';
import { Illustration } from '@/illustrations/Illustration';

export function NotFound() {
  return (
    <EmptyState
      art={<Illustration name="nicht-gefunden" backdrop className="size-40" />}
      title="Diese Seite gibt es nicht"
      text="Vielleicht hat sich ein Link geändert. Über die Navigation findest du alles wieder."
      action={<ButtonLink to="/">Zur Startseite</ButtonLink>}
      className="py-24"
    />
  );
}
