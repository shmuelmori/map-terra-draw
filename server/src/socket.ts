import type { Server as HttpServer } from 'node:http';
import { Server as IOServer } from 'socket.io';
import type { ServerStore } from './services/serverStore';
import type { AlertService } from './services/alerts';

export function createSocket(httpServer: HttpServer, store: ServerStore, alerts: AlertService) {
  const io = new IOServer(httpServer, { cors: { origin: '*' } });

  io.on('connection', (socket) => {
    socket.emit('servers:update', store.list());
    socket.emit('alerts:update', alerts.list());
  });

  return {
    broadcastServers: () => io.emit('servers:update', store.list()),
    broadcastAlerts: () => io.emit('alerts:update', alerts.list()),
  };
}
