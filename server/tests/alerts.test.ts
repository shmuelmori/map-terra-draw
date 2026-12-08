import { describe, expect, it } from 'vitest';
import { AlertService, evaluateServer } from '../src/services/alerts';
import { createSeedServers } from '../src/services/serverStore';
import type { Server } from '../src/types';

const base = (patch: Partial<Server>): Server => ({ ...createSeedServers(0)[0], ...patch });

describe('alert rules', () => {
  it('flags CPU above 90 as critical', () => {
    const [b] = evaluateServer(base({ cpu: 91 }));
    expect(b).toMatchObject({ condition: 'cpu', severity: 'critical' });
    expect(evaluateServer(base({ cpu: 90 }))).toHaveLength(0);
  });

  it('flags memory above 85 as warning', () => {
    const [b] = evaluateServer(base({ memory: 86 }));
    expect(b).toMatchObject({ condition: 'memory', severity: 'warning' });
    expect(evaluateServer(base({ memory: 85 }))).toHaveLength(0);
  });

  it('flags offline as critical', () => {
    const [b] = evaluateServer(base({ status: 'offline', cpu: 0, memory: 0 }));
    expect(b).toMatchObject({ condition: 'offline', severity: 'critical' });
  });
});

describe('AlertService', () => {
  it('does not duplicate active alerts for the same server and condition', () => {
    const svc = new AlertService();
    const hot = base({ cpu: 95 });
    expect(svc.evaluate([hot])).toBe(true);
    expect(svc.evaluate([hot])).toBe(false);
    expect(svc.list()).toHaveLength(1);
  });

  it('keeps an acknowledged alert from being re-raised while active', () => {
    const svc = new AlertService();
    const hot = base({ cpu: 95 });
    svc.evaluate([hot]);
    const acked = svc.acknowledge(svc.list()[0].id);
    expect(acked?.acknowledged).toBe(true);
    svc.evaluate([hot]);
    expect(svc.list()).toHaveLength(1);
  });

  it('resolves cleared alerts and raises a new one if the condition returns', () => {
    const svc = new AlertService();
    svc.evaluate([base({ cpu: 95 })], 1);
    svc.evaluate([base({ cpu: 10 })], 2);
    expect(svc.list()[0].resolved).toBe(true);
    svc.evaluate([base({ cpu: 96 })], 3);
    expect(svc.list()).toHaveLength(2);
    expect(svc.list().filter((a) => !a.resolved)).toHaveLength(1);
  });

  it('returns undefined when acknowledging an unknown alert', () => {
    expect(new AlertService().acknowledge('nope')).toBeUndefined();
  });
});
