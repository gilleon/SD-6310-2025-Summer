import app from '../app.js';
import request from 'supertest';

describe('GET /api/status', () => {
  it('should return status active and a valid ISO timestamp', async () => {
    const res = await request(app).get('/api/status');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('status', 'active');
    expect(res.body).toHaveProperty('timestamp');
    // Check if timestamp is a valid ISO string
    expect(() => new Date(res.body.timestamp).toISOString()).not.toThrow();
  });
});