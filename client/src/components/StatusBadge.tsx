import type { ServerStatus } from '../types';

export default function StatusBadge({ status }: { status: ServerStatus }) {
  const online = status === 'online';
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium ${
        online ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${online ? 'bg-emerald-400' : 'bg-red-400'}`} />
      {online ? 'Online' : 'Offline'}
    </span>
  );
}
