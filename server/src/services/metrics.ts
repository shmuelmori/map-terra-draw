import type { MetricPoint, Server, ServerStatus } from '../types';

export type Rng = () => number;

const clamp = (n: number, min = 0, max = 100) => Math.min(max, Math.max(min, n));
const round = (n: number) => Math.round(n * 10) / 10;

/** Random walk step with a small chance of a spike, clamped to 0-100. */
export function nextValue(prev: number, rng: Rng = Math.random, maxStep = 15): number {
  let next = prev + (rng() - 0.5) * 2 * maxStep;
  if (rng() < 0.05) next += 25; // occasional spike
  return round(clamp(next));
}

/** Disk drifts slowly upward. */
export function nextDisk(prev: number, rng: Rng = Math.random): number {
  return round(clamp(prev + rng() * 0.4 - 0.05));
}

/** Servers go offline rarely and recover fairly quickly. */
export function nextStatus(current: ServerStatus, rng: Rng = Math.random): ServerStatus {
  if (current === 'online') return rng() < 0.03 ? 'offline' : 'online';
  return rng() < 0.25 ? 'online' : 'offline';
}

export const HISTORY_LIMIT = 30;

/** Returns the server's next state (a new object); offline servers report 0 CPU/memory. */
export function generateMetrics(server: Server, now = Date.now(), rng: Rng = Math.random): Server {
  const status = nextStatus(server.status, rng);
  const online = status === 'online';
  const cpu = online ? nextValue(server.cpu || 30, rng) : 0;
  const memory = online ? nextValue(server.memory || 40, rng, 8) : 0;
  const disk = nextDisk(server.disk, rng);
  const point: MetricPoint = { timestamp: now, cpu, memory, disk };
  return {
    ...server,
    status,
    cpu,
    memory,
    disk,
    lastUpdate: now,
    history: [...server.history, point].slice(-HISTORY_LIMIT),
  };
}
