export default function Loading({ error }: { error?: string | null }) {
  return (
    <div className="flex h-64 flex-col items-center justify-center gap-3 text-sm text-gray-400">
      {error ? (
        <span className="text-red-400">Could not load data: {error}</span>
      ) : (
        <>
          <span className="h-6 w-6 animate-spin rounded-full border-2 border-line border-t-accent" />
          Connecting to monitor…
        </>
      )}
    </div>
  );
}
