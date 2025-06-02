
import request from "supertest";
import app from './app.js';

describe('/api/shorts-weather endpoint', () => {
    test('GET /api/shorts-weather returns 200', async () => {
    const res = await request(app)
      .get('/api/shorts-weather')
      .expect(200)
  });
})