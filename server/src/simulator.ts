import type { ServerStore } from './services/serverStore';
import type { AlertService } from './services/alerts';

/** Advances the simulation on an interval and reports changes via callbacks. */
export function startSimulator(
  store: ServerStore,
  alerts: AlertService,
  opts: { intervalMs: number; onServers: () => void; onAlerts: () => void },
) {
  const run = () => {
    const servers = store.tick();
    opts.onServers();
    if (alerts.evaluate(servers)) opts.onAlerts();
  };
  alerts.evaluate(store.list());
  const timer = setInterval(run, opts.intervalMs);
  return () => clearInterval(timer);
}
