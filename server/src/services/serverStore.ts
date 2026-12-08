import type { Server } from '../types';
import { generateMetrics } from './metrics';

const SEED = [
  { name: 'web-01', os: 'Ubuntu 22.04' },
  { name: 'api-01', os: 'Debian 12' },
  { name: 'db-01', os: 'Ubuntu 24.04' },
  { name: 'cache-01', os: 'Alpine 3.19' },
  { name: 'worker-01', os: 'Windows Server 2022' },
];

export function createSeedServers(now = Date.now()): Server[] {
  return SEED.map((s, i) => ({
    id: String(i + 1),
    name: s.name,
    os: s.os,
    status: 'online',
    cpu: 20 + i * 8,
    memory: 35 + i * 7,
    disk: 40 + i * 6,
    lastUpdate: now,
    history: [],
  }));
}

export class ServerStore {
  private servers: Server[];

  constructor(servers: Server[] = createSeedServers()) {
    this.servers = servers;
  }

  list(): Server[] {
    return this.servers;
  }

  get(id: string): Server | undefined {
    return this.servers.find((s) => s.id === id);
  }

  /** Advance the simulation by one tick. */
  tick(now = Date.now()): Server[] {
    this.servers = this.servers.map((s) => generateMetrics(s, now));
    return this.servers;
  }
}
