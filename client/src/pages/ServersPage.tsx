import { useMemo, useState } from 'react';
import { useMonitor } from '../hooks/useMonitor';
import { filterServers } from '../services/servers';
import ServerTable from '../components/ServerTable';
import Loading from '../components/Loading';
import type { StatusFilter } from '../types';

export default function ServersPage() {
  const { servers, loading, error } = useMonitor();
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<StatusFilter>('all');
  const visible = useMemo(() => filterServers(servers, query, status), [servers, query, status]);

  if (loading || !servers.length) return <Loading error={error} />;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">Servers</h1>
      <div className="flex flex-wrap gap-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name…"
          aria-label="Search servers by name"
          className="w-full rounded-lg border border-line bg-panel px-3 py-2 text-sm outline-none focus:border-accent sm:w-72"
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as StatusFilter)}
          aria-label="Filter by status"
          className="rounded-lg border border-line bg-panel px-3 py-2 text-sm outline-none focus:border-accent"
        >
          <option value="all">All statuses</option>
          <option value="online">Online</option>
          <option value="offline">Offline</option>
        </select>
      </div>
      <ServerTable servers={visible} />
    </div>
  );
}
