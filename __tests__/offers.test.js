import request from 'supertest';
import app from '../app.js';

describe('Offers API', () => {
    test('GET /api/offers returns an array of offers', async () => {
      const response = await request(app).get('/api/offers')
      const data = await response.body;
      expect(Array.isArray(data)).toBe(true);
      expect(data.length).toBeGreaterThan(0);
      //refined to check all ads since data set is small
      data.forEach(offer => {
        expect(offer).toHaveProperty("id");
        expect(offer).toHaveProperty("businessName");
        expect(offer).toHaveProperty("service");
        expect(offer).toHaveProperty("description");
        expect(offer).toHaveProperty("discount");
      });
      //changed expect 200 to expect response status code to be 200 for clarity
      expect(response.statusCode).toBe(200);
    });
    //additional test to check if offers have correct data types
    test('GET /aip/offers return offers with correct data types', async () => {
      const response = await request(app).get('/api/offers');
      const data = await response.body;
      data.forEach(offer => {
        expect(typeof offer.id).toBe('string');
        expect(typeof offer.businessName).toBe('string');
        expect(typeof offer.service).toBe('string');
        expect(typeof offer.description).toBe('string');
        expect(typeof offer.discount).toBe('number');
      });
    });
  });

  