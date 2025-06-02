import request from 'supertest';
import app from '../app.js';

describe('Climbing Routes API Tests', () => {
  let agent;

  beforeAll(async () => {
    agent = request.agent(app);
  });

  describe('GET /api/climbing-routes', () => {
    it('should return 200 status code', async () => {
      const response = await agent.get('/api/climbing-routes');
      
      expect(response.statusCode).toBe(200);
    });

    it('should return an array of climbing routes', async () => {
      const response = await agent.get('/api/climbing-routes');
      
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBeGreaterThan(0);
    });

    it('should return routes with correct database schema fields', async () => {
      const response = await agent.get('/api/climbing-routes');
      
      const route = response.body[0];
      
      expect(route).toHaveProperty('id');
      expect(route).toHaveProperty('route_name');
      expect(route).toHaveProperty('grade');
      expect(route).toHaveProperty('route_type');
      expect(route).toHaveProperty('location');
      expect(route).toHaveProperty('description');
      expect(route).toHaveProperty('length_feet');
      expect(route).toHaveProperty('first_ascent_year');
      expect(route).toHaveProperty('rating');
      expect(route).toHaveProperty('created_at');
      
      expect(typeof route.id).toBe('number');
      expect(typeof route.route_name).toBe('string');
      expect(typeof route.grade).toBe('string');
      expect(typeof route.route_type).toBe('string');
    });

    it('should handle route type filtering', async () => {
      const response = await agent.get('/api/climbing-routes?type=sport');
      
      expect(response.statusCode).toBe(200);
      expect(response.body.length).toBe(2);
      response.body.forEach(route => {
        expect(route.route_type).toBe('sport');
      });
    });
  });
});