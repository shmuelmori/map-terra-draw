export type ServerStatus = 'online' | 'offline';

export interface MetricPoint {
  timestamp: number;
  cpu: number;
  memory: number;
  disk: number;
}

export interface Server {
  id: string;
  name: string;
  os: string;
  status: ServerStatus;
  cpu: number;
  memory: number;
  disk: number;
  lastUpdate: number;
  history: MetricPoint[];
}

export interface Alert {
  id: string;
  serverId: string;
  serverName: string;
  condition: 'cpu' | 'memory' | 'offline';
  severity: 'critical' | 'warning';
  message: string;
  createdAt: number;
  acknowledged: boolean;
  resolved: boolean;
}

export type StatusFilter = 'all' | ServerStatus;
