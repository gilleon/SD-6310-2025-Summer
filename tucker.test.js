import app from './app.js';
import request from 'supertest';

describe('/api/joke endpoint', () => {
  test('GET /api/joke should return a programming joke', async () => {
    const response = await request(app).get('/api/joke');
    
    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty('joke');
    expect(response.body).toHaveProperty('category', 'programming');
    expect(response.body).toHaveProperty('timestamp');
    expect(typeof response.body.joke).toBe('string');
    expect(response.body.joke.length).toBeGreaterThan(0);
  });

  test('GET /api/joke should return valid response structure on multiple calls', async () => {
    const response1 = await request(app).get('/api/joke');
    const response2 = await request(app).get('/api/joke');
    
    expect(response1.statusCode).toBe(200);
    expect(response2.statusCode).toBe(200);
    expect(typeof response1.body.joke).toBe('string');
    expect(typeof response2.body.joke).toBe('string');
  });
});