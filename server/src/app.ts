import express from 'express';
import cors from 'cors';
import { createApiRouter } from './routes/api';
import type { ServerStore } from './services/serverStore';
import type { AlertService } from './services/alerts';

export function createApp(deps: {
  store: ServerStore;
  alerts: AlertService;
  onAlertsChanged?: () => void;
}) {
  const app = express();
  app.use(cors());
  app.use(express.json());
  app.use('/api', createApiRouter(deps));
  return app;
}
