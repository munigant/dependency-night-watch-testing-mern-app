import { describe, expect, it } from 'vitest';
import request from 'supertest';
import app from '../server/app.js';

describe('API', () => {
  it('reports a healthy status', async () => {
    const response = await request(app).get('/api/health');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });
  });

  it('returns the sample task list', async () => {
    const response = await request(app).get('/api/tasks');

    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(2);
    expect(response.body[0].name).toBe('Review dependency updates');
  });
});
