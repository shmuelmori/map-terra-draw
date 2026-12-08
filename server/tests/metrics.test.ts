import { describe, expect, it } from 'vitest';
import { generateMetrics, HISTORY_LIMIT, nextStatus, nextValue } from '../src/services/metrics';
import { createSeedServers } from '../src/services/serverStore';

describe('metric generation', () => {
  it('keeps values within 0-100', () => {
    expect(nextValue(99, () => 1)).toBe(100);
    expect(nextValue(1, () => 0.04)).toBeGreaterThanOrEqual(0);
    for (let i = 0; i < 500; i++) {
      const v = nextValue(Math.random() * 100);
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThanOrEqual(100);
    }
  });

  it('changes status according to the random roll', () => {
    expect(nextStatus('online', () => 0.01)).toBe('offline');
    expect(nextStatus('online', () => 0.5)).toBe('online');
    expect(nextStatus('offline', () => 0.1)).toBe('online');
    expect(nextStatus('offline', () => 0.9)).toBe('offline');
  });

  it('appends history, caps its length and does not mutate the input', () => {
    const server = createSeedServers(0)[0];
    let s = server;
    for (let i = 0; i < HISTORY_LIMIT + 10; i++) s = generateMetrics(s, i, () => 0.5);
    expect(s.history).toHaveLength(HISTORY_LIMIT);
    expect(s.lastUpdate).toBe(HISTORY_LIMIT + 9);
    expect(server.history).toHaveLength(0);
  });

  it('reports zero cpu/memory when offline', () => {
    const s = generateMetrics(createSeedServers(0)[0], 1, () => 0); // roll 0 => goes offline
    expect(s.status).toBe('offline');
    expect(s.cpu).toBe(0);
    expect(s.memory).toBe(0);
  });
});
