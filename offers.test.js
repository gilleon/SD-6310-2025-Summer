import request from 'supertest';
import app from './app.js';

describe('Offers API', () => {
    test('GET /api/offers returns an array of offers', async () => {
      const response = await request(app).get('/api/offers')
      const data = await response.body;
  
      expect(Array.isArray(data)).toBe(true);
      expect(data.length).toBeGreaterThan(0);
      expect(data[0]).toHaveProperty('id');
      expect(data[0]).toHaveProperty('businessName');
      expect(data[0]).toHaveProperty('service');
      expect(data[0]).toHaveProperty('description');
      expect(data[0]).toHaveProperty('discount');
    });})