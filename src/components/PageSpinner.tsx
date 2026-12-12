export function PageSpinner() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center" role="status" aria-label="Lädt">
      <span className="size-6 animate-spin rounded-full border-2 border-border-strong border-t-primary" />
    </div>
  );
}
