import type { Alert, Server } from '../types';

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, init);
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json() as Promise<T>;
}

export const fetchServers = () => request<Server[]>('/api/servers');
export const fetchAlerts = () => request<Alert[]>('/api/alerts');
export const acknowledgeAlert = (id: string) =>
  request<Alert>(`/api/alerts/${id}/acknowledge`, { method: 'POST' });
