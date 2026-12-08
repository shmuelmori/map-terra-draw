import type { Alert } from '../types';

export default function AlertsPanel({
  alerts,
  onAcknowledge,
}: {
  alerts: Alert[];
  onAcknowledge: (id: string) => void;
}) {
  const active = alerts.filter((a) => !a.resolved);
  return (
    <section className="rounded-xl border border-line bg-panel p-4">
      <h2 className="mb-3 flex items-center gap-2 text-sm font-medium text-gray-300">
        Active alerts
        <span className="rounded-full bg-white/10 px-2 text-xs">{active.length}</span>
      </h2>
      {active.length === 0 ? (
        <p className="py-6 text-center text-sm text-gray-500">All clear — no active alerts.</p>
      ) : (
        <ul className="space-y-2">
          {active.map((a) => {
            const critical = a.severity === 'critical';
            return (
              <li
                key={a.id}
                className={`flex items-center justify-between gap-3 rounded-lg border px-3 py-2 text-sm ${
                  critical ? 'border-red-500/30 bg-red-500/5' : 'border-amber-400/30 bg-amber-400/5'
                } ${a.acknowledged ? 'opacity-50' : ''}`}
              >
                <div className="min-w-0">
                  <span className={`mr-2 text-xs font-semibold uppercase ${critical ? 'text-red-400' : 'text-amber-300'}`}>
                    {a.severity}
                  </span>
                  <span className="text-gray-200">{a.message}</span>
                  <div className="text-xs text-gray-500">{new Date(a.createdAt).toLocaleTimeString()}</div>
                </div>
                {a.acknowledged ? (
                  <span className="shrink-0 text-xs text-gray-400">Acknowledged</span>
                ) : (
                  <button
                    onClick={() => onAcknowledge(a.id)}
                    className="shrink-0 rounded-md border border-line px-2.5 py-1 text-xs hover:bg-white/10"
                  >
                    Acknowledge
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
