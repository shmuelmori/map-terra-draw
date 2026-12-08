import { createServer } from 'node:http';
import { existsSync } from 'node:fs';
import { createApp } from './app';
import { createSocket } from './socket';
import { startSimulator } from './simulator';
import { ServerStore } from './services/serverStore';
import { AlertService } from './services/alerts';

if (existsSync('.env')) process.loadEnvFile('.env');

const port = Number(process.env.PORT) || 4000;
const tickMs = Number(process.env.TICK_MS) || 2000;

const store = new ServerStore();
const alerts = new AlertService();

// The socket needs the http server, which needs the app, which needs the alert callback.
let broadcastAlerts = () => {};
const app = createApp({ store, alerts, onAlertsChanged: () => broadcastAlerts() });
const httpServer = createServer(app);
const socket = createSocket(httpServer, store, alerts);
broadcastAlerts = socket.broadcastAlerts;

startSimulator(store, alerts, {
  intervalMs: tickMs,
  onServers: socket.broadcastServers,
  onAlerts: socket.broadcastAlerts,
});

httpServer.listen(port, () => console.log(`PulseWatch API listening on http://localhost:${port}`));
