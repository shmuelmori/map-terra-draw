import { Link, useParams } from 'react-router-dom';
import { useMonitor } from '../hooks/useMonitor';
import StatusBadge from '../components/StatusBadge';
import StatCard from '../components/StatCard';
import MetricChart from '../components/MetricChart';
import Loading from '../components/Loading';

export default function ServerDetails() {
  const { id } = useParams();
  const { servers, loading, error } = useMonitor();

  if (loading || (!servers.length && !error)) return <Loading error={error} />;
  const server = servers.find((s) => s.id === id);
  if (!server) {
    return (
      <div className="space-y-2">
        <p className="text-gray-400">Server not found.</p>
        <Link to="/servers" className="text-accent hover:underline">← Back to servers</Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link to="/servers" className="text-sm text-gray-400 hover:text-gray-200">← Servers</Link>
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-semibold tracking-tight">{server.name}</h1>
        <StatusBadge status={server.status} />
      </div>
      <dl className="grid grid-cols-2 gap-4 rounded-xl border border-line bg-panel p-4 text-sm sm:grid-cols-4">
        <div><dt className="text-gray-500">ID</dt><dd>{server.id}</dd></div>
        <div><dt className="text-gray-500">Operating system</dt><dd>{server.os}</dd></div>
        <div><dt className="text-gray-500">Status</dt><dd className="capitalize">{server.status}</dd></div>
        <div><dt className="text-gray-500">Last update</dt><dd>{new Date(server.lastUpdate).toLocaleTimeString()}</dd></div>
      </dl>
      <div className="grid grid-cols-3 gap-3">
        <StatCard label="CPU" value={`${server.cpu}%`} />
        <StatCard label="Memory" value={`${server.memory}%`} />
        <StatCard label="Disk" value={`${server.disk}%`} />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <MetricChart title="CPU history" data={server.history} dataKey="cpu" color="#22d3ee" />
        <MetricChart title="Memory history" data={server.history} dataKey="memory" color="#a78bfa" />
      </div>
    </div>
  );
}
