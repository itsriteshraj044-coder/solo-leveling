export default function PageFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-ink" role="status" aria-label="Loading">
      <div className="relative h-16 w-16">
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-aura border-r-arcane" />
        <div className="absolute inset-2 animate-aura-pulse rounded-full bg-aura/20 blur-md" />
      </div>
    </div>
  );
}
