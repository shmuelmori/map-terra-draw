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

export type AlertSeverity = 'critical' | 'warning';
export type AlertCondition = 'cpu' | 'memory' | 'offline';

export interface Alert {
  id: string;
  serverId: string;
  serverName: string;
  condition: AlertCondition;
  severity: AlertSeverity;
  message: string;
  createdAt: number;
  acknowledged: boolean;
  /** The triggering condition has cleared. Resolved alerts are kept as history. */
  resolved: boolean;
}
