import { Link } from 'react-router-dom';
import type { Server } from '../types';
import StatusBadge from './StatusBadge';
import UsageBar from './UsageBar';

export default function ServerTable({ servers }: { servers: Server[] }) {
  if (!servers.length) {
    return (
      <div className="rounded-xl border border-dashed border-line p-10 text-center text-sm text-gray-500">
        No servers match your filters.
      </div>
    );
  }
  return (
    <div className="overflow-x-auto rounded-xl border border-line bg-panel">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead className="border-b border-line text-xs uppercase tracking-wide text-gray-500">
          <tr>
            {['Server', 'OS', 'Status', 'CPU', 'Memory', 'Disk', 'Updated'].map((h) => (
              <th key={h} className="px-4 py-3 font-medium">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {servers.map((s) => (
            <tr key={s.id} className="border-b border-line/60 last:border-0 hover:bg-white/5">
              <td className="px-4 py-3">
                <Link to={`/servers/${s.id}`} className="font-medium text-accent hover:underline">
                  {s.name}
                </Link>
                <div className="text-xs text-gray-500">ID {s.id}</div>
              </td>
              <td className="px-4 py-3 text-gray-300">{s.os}</td>
              <td className="px-4 py-3"><StatusBadge status={s.status} /></td>
              <td className="px-4 py-3"><UsageBar value={s.cpu} warnAt={90} /></td>
              <td className="px-4 py-3"><UsageBar value={s.memory} /></td>
              <td className="px-4 py-3"><UsageBar value={s.disk} /></td>
              <td className="px-4 py-3 text-xs text-gray-400">{new Date(s.lastUpdate).toLocaleTimeString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
