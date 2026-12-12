import { Compass } from 'lucide-react';
import { ButtonLink, EmptyState } from '@/components/ui';

export function NotFound() {
  return (
    <EmptyState
      icon={Compass}
      title="Diese Seite gibt es nicht"
      text="Vielleicht hat sich ein Link geändert. Über die Navigation findest du alles wieder."
      action={<ButtonLink to="/">Zur Startseite</ButtonLink>}
      className="py-24"
    />
  );
}
