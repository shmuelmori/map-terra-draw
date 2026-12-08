import type { Server, StatusFilter } from '../types';

export function filterServers(servers: Server[], query: string, status: StatusFilter): Server[] {
  const q = query.trim().toLowerCase();
  return servers.filter(
    (s) => (status === 'all' || s.status === status) && (!q || s.name.toLowerCase().includes(q)),
  );
}

export function average(values: number[]): number {
  if (!values.length) return 0;
  return Math.round((values.reduce((a, b) => a + b, 0) / values.length) * 10) / 10;
}

export function summarize(servers: Server[]) {
  const online = servers.filter((s) => s.status === 'online');
  return {
    total: servers.length,
    online: online.length,
    offline: servers.length - online.length,
    avgCpu: average(online.map((s) => s.cpu)),
    avgMemory: average(online.map((s) => s.memory)),
  };
}

/** Fleet-wide average CPU/memory per tick (online servers only), built from per-server history. */
export function fleetSeries(servers: Server[]) {
  const byTime = new Map<number, { cpu: number[]; memory: number[] }>();
  for (const s of servers) {
    for (const p of s.history) {
      if (s.status === 'offline' && p.cpu === 0 && p.memory === 0) continue;
      const bucket = byTime.get(p.timestamp) ?? { cpu: [], memory: [] };
      bucket.cpu.push(p.cpu);
      bucket.memory.push(p.memory);
      byTime.set(p.timestamp, bucket);
    }
  }
  return [...byTime.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([timestamp, v]) => ({ timestamp, cpu: average(v.cpu), memory: average(v.memory) }));
}
