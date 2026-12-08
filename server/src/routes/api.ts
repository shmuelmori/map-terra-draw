import { Router } from 'express';
import type { ServerStore } from '../services/serverStore';
import type { AlertService } from '../services/alerts';

export function createApiRouter(deps: {
  store: ServerStore;
  alerts: AlertService;
  onAlertsChanged?: () => void;
}): Router {
  const { store, alerts, onAlertsChanged } = deps;
  const router = Router();

  router.get('/servers', (_req, res) => {
    res.json(store.list());
  });

  router.get('/servers/:id', (req, res) => {
    const server = store.get(req.params.id);
    if (!server) return res.status(404).json({ error: 'Server not found' });
    res.json(server);
  });

  router.get('/alerts', (_req, res) => {
    res.json(alerts.list());
  });

  router.post('/alerts/:id/acknowledge', (req, res) => {
    const alert = alerts.acknowledge(req.params.id);
    if (!alert) return res.status(404).json({ error: 'Alert not found' });
    onAlertsChanged?.();
    res.json(alert);
  });

  return router;
}
