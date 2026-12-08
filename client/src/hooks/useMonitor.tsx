import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Alert, Server } from '../types';
import { acknowledgeAlert, fetchAlerts, fetchServers } from '../services/api';
import { socket } from '../services/socket';

interface MonitorState {
  servers: Server[];
  alerts: Alert[];
  loading: boolean;
  connected: boolean;
  error: string | null;
  acknowledge: (id: string) => Promise<void>;
}

const MonitorContext = createContext<MonitorState | null>(null);

export function MonitorProvider({ children }: { children: ReactNode }) {
  const [servers, setServers] = useState<Server[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    Promise.all([fetchServers(), fetchAlerts()])
      .then(([s, a]) => {
        if (cancelled) return;
        setServers((cur) => (cur.length ? cur : s));
        setAlerts((cur) => (cur.length ? cur : a));
      })
      .catch((e: Error) => !cancelled && setError(e.message))
      .finally(() => !cancelled && setLoading(false));

    const onServers = (s: Server[]) => {
      setServers(s);
      setLoading(false);
      setError(null);
    };
    socket.on('servers:update', onServers);
    socket.on('alerts:update', setAlerts);
    socket.on('connect', () => setConnected(true));
    socket.on('disconnect', () => setConnected(false));
    socket.connect();

    return () => {
      cancelled = true;
      socket.off();
      socket.disconnect();
    };
  }, []);

  const acknowledge = async (id: string) => {
    const updated = await acknowledgeAlert(id);
    setAlerts((cur) => cur.map((a) => (a.id === id ? updated : a)));
  };

  return (
    <MonitorContext.Provider value={{ servers, alerts, loading, connected, error, acknowledge }}>
      {children}
    </MonitorContext.Provider>
  );
}

export function useMonitor(): MonitorState {
  const ctx = useContext(MonitorContext);
  if (!ctx) throw new Error('useMonitor must be used inside MonitorProvider');
  return ctx;
}
