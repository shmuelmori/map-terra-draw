import { useMemo } from 'react';
import { useMonitor } from '../hooks/useMonitor';
import { fleetSeries, summarize } from '../services/servers';
import StatCard from '../components/StatCard';
import MetricChart from '../components/MetricChart';
import AlertsPanel from '../components/AlertsPanel';
import ServerTable from '../components/ServerTable';
import Loading from '../components/Loading';

export default function Dashboard() {
  const { servers, alerts, loading, error, acknowledge } = useMonitor();
  const stats = useMemo(() => summarize(servers), [servers]);
  const series = useMemo(() => fleetSeries(servers), [servers]);

  if (loading || (!servers.length && !error)) return <Loading error={error} />;
  if (error && !servers.length) return <Loading error={error} />;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <StatCard label="Total servers" value={stats.total} />
        <StatCard label="Online" value={stats.online} tone="text-emerald-400" />
        <StatCard label="Offline" value={stats.offline} tone={stats.offline ? 'text-red-400' : 'text-gray-100'} />
        <StatCard label="Avg CPU" value={`${stats.avgCpu}%`} />
        <StatCard label="Avg memory" value={`${stats.avgMemory}%`} />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <MetricChart title="CPU usage (avg)" data={series} dataKey="cpu" color="#22d3ee" />
        <MetricChart title="Memory usage (avg)" data={series} dataKey="memory" color="#a78bfa" />
      </div>
      <AlertsPanel alerts={alerts} onAcknowledge={(id) => void acknowledge(id)} />
      <section>
        <h2 className="mb-3 text-sm font-medium text-gray-300">Servers</h2>
        <ServerTable servers={servers} />
      </section>
    </div>
  );
}
