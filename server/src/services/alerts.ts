import { randomUUID } from 'node:crypto';
import type { Alert, AlertCondition, AlertSeverity, Server } from '../types';

export const CPU_THRESHOLD = 90;
export const MEMORY_THRESHOLD = 85;
const MAX_RESOLVED = 50;

interface Breach {
  condition: AlertCondition;
  severity: AlertSeverity;
  message: string;
}

/** Pure rule evaluation: which conditions does this server currently breach? */
export function evaluateServer(server: Server): Breach[] {
  if (server.status === 'offline') {
    return [{ condition: 'offline', severity: 'critical', message: `${server.name} is offline` }];
  }
  const breaches: Breach[] = [];
  if (server.cpu > CPU_THRESHOLD) {
    breaches.push({
      condition: 'cpu',
      severity: 'critical',
      message: `${server.name} CPU at ${server.cpu}% (above ${CPU_THRESHOLD}%)`,
    });
  }
  if (server.memory > MEMORY_THRESHOLD) {
    breaches.push({
      condition: 'memory',
      severity: 'warning',
      message: `${server.name} memory at ${server.memory}% (above ${MEMORY_THRESHOLD}%)`,
    });
  }
  return breaches;
}

export class AlertService {
  private alerts: Alert[] = [];

  list(): Alert[] {
    return [...this.alerts].sort((a, b) => b.createdAt - a.createdAt);
  }

  /**
   * Raise alerts for new breaches (never duplicating an active alert for the same
   * server + condition) and resolve alerts whose condition has cleared.
   * Returns true if anything changed.
   */
  evaluate(servers: Server[], now = Date.now()): boolean {
    let changed = false;
    for (const server of servers) {
      const breaches = evaluateServer(server);
      for (const b of breaches) {
        const active = this.alerts.some(
          (a) => !a.resolved && a.serverId === server.id && a.condition === b.condition,
        );
        if (active) continue;
        this.alerts.push({
          id: randomUUID(),
          serverId: server.id,
          serverName: server.name,
          condition: b.condition,
          severity: b.severity,
          message: b.message,
          createdAt: now,
          acknowledged: false,
          resolved: false,
        });
        changed = true;
      }
      for (const a of this.alerts) {
        if (a.resolved || a.serverId !== server.id) continue;
        if (!breaches.some((b) => b.condition === a.condition)) {
          a.resolved = true;
          changed = true;
        }
      }
    }
    // Keep memory bounded: drop the oldest resolved alerts.
    const resolved = this.alerts.filter((a) => a.resolved);
    if (resolved.length > MAX_RESOLVED) {
      const drop = new Set(resolved.sort((a, b) => a.createdAt - b.createdAt).slice(0, resolved.length - MAX_RESOLVED));
      this.alerts = this.alerts.filter((a) => !drop.has(a));
    }
    return changed;
  }

  acknowledge(id: string): Alert | undefined {
    const alert = this.alerts.find((a) => a.id === id);
    if (alert) alert.acknowledged = true;
    return alert;
  }
}
