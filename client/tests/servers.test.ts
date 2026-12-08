import { describe, expect, it } from 'vitest';
import { filterServers, fleetSeries, summarize } from '../src/services/servers';
import type { Server } from '../src/types';

const mk = (id: string, name: string, status: Server['status'], cpu = 10, memory = 20): Server => ({
  id, name, os: 'Linux', status, cpu, memory, disk: 50, lastUpdate: 0,
  history: [{ timestamp: 1, cpu, memory, disk: 50 }],
});

const servers = [mk('1', 'web-01', 'online', 20, 40), mk('2', 'db-01', 'offline', 0, 0), mk('3', 'Web-02', 'online', 40, 60)];

describe('filterServers', () => {
  it('returns everything with no filters', () => {
    expect(filterServers(servers, '', 'all')).toHaveLength(3);
  });
  it('searches by name case-insensitively', () => {
    expect(filterServers(servers, ' WEB ', 'all').map((s) => s.id)).toEqual(['1', '3']);
  });
  it('filters by status', () => {
    expect(filterServers(servers, '', 'offline').map((s) => s.id)).toEqual(['2']);
  });
  it('combines search and status', () => {
    expect(filterServers(servers, 'db', 'online')).toEqual([]);
  });
});

describe('summarize', () => {
  it('counts and averages online servers only', () => {
    expect(summarize(servers)).toEqual({ total: 3, online: 2, offline: 1, avgCpu: 30, avgMemory: 50 });
  });
  it('handles an empty list', () => {
    expect(summarize([]).avgCpu).toBe(0);
  });
});

describe('fleetSeries', () => {
  it('averages across online servers per timestamp', () => {
    expect(fleetSeries(servers)).toEqual([{ timestamp: 1, cpu: 30, memory: 50 }]);
  });
});
