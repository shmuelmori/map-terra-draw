import { beforeEach, describe, expect, it, vi } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app';
import { ServerStore } from '../src/services/serverStore';
import { AlertService } from '../src/services/alerts';

let store: ServerStore;
let alerts: AlertService;
let onAlertsChanged: ReturnType<typeof vi.fn<() => void>>;
let app: ReturnType<typeof createApp>;

beforeEach(() => {
  store = new ServerStore();
  alerts = new AlertService();
  onAlertsChanged = vi.fn<() => void>();
  app = createApp({ store, alerts, onAlertsChanged });
});

describe('API', () => {
  it('GET /api/servers returns the 5 simulated servers', async () => {
    const res = await request(app).get('/api/servers');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(5);
    expect(res.body[0]).toMatchObject({ id: '1', name: 'web-01', status: 'online' });
  });

  it('GET /api/servers/:id returns a server or 404', async () => {
    store.tick();
    const ok = await request(app).get('/api/servers/2');
    expect(ok.status).toBe(200);
    expect(ok.body.history).toHaveLength(1);
    expect((await request(app).get('/api/servers/999')).status).toBe(404);
  });

  it('GET /api/alerts lists alerts', async () => {
    const [s] = store.list();
    alerts.evaluate([{ ...s, cpu: 99 }]);
    const res = await request(app).get('/api/alerts');
    expect(res.body).toHaveLength(1);
    expect(res.body[0]).toMatchObject({ condition: 'cpu', acknowledged: false });
  });

  it('POST /api/alerts/:id/acknowledge acknowledges and notifies', async () => {
    const [s] = store.list();
    alerts.evaluate([{ ...s, cpu: 99 }]);
    const id = alerts.list()[0].id;
    const res = await request(app).post(`/api/alerts/${id}/acknowledge`);
    expect(res.status).toBe(200);
    expect(res.body.acknowledged).toBe(true);
    expect(onAlertsChanged).toHaveBeenCalledOnce();
    expect((await request(app).post('/api/alerts/missing/acknowledge')).status).toBe(404);
  });
});
