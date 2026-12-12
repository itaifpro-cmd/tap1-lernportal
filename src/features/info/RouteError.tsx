import { isRouteErrorResponse, Link, useRouteError } from 'react-router';
import { TriangleExclamationPoint } from 'lucide-react';

export function RouteError() {
  const err = useRouteError();
  const notFound = isRouteErrorResponse(err) && err.status === 404;
  // Nach einem Deployment können alte Chunks fehlen → einmal neu laden hilft.
  const chunk = err instanceof Error && /dynamically imported module|Importing a module script failed/i.test(err.message);
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-4 p-6 text-center">
      <div className="flex size-12 items-center justify-center rounded-2xl bg-danger-soft text-danger-ink">
        <TriangleExclamationPoint className="size-6" />
      </div>
      <h1 className="text-xl font-semibold">{notFound ? 'Seite nicht gefunden' : 'Hier ist etwas schiefgelaufen'}</h1>
      <p className="max-w-md text-fg-muted">
        {chunk
          ? 'Es gibt eine neue Version des Lernportals. Lade die Seite neu, um weiterzumachen.'
          : 'Dein Lernfortschritt ist sicher gespeichert. Versuch es noch einmal oder geh zurück zur Startseite.'}
      </p>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="h-10 rounded-xl border border-border px-4 text-sm font-medium hover:bg-surface-2"
        >
          Neu laden
        </button>
        <Link to="/" className="inline-flex h-10 items-center rounded-xl bg-primary px-4 text-sm font-medium text-primary-fg">
          Zur Startseite
        </Link>
      </div>
    </div>
  );
}
