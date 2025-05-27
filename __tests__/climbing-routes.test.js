import request from 'supertest';
import app from '../app.js'; // Note the .js extension

describe('GET /api/climbing-routes', () => {
  
  test('should return 200 status code', async () => {
    const response = await request(app)
      .get('/api/climbing-routes');
    
    expect(response.statusCode).toBe(200);
  });

  test('should return an array of climbing routes', async () => {
    const response = await request(app)
      .get('/api/climbing-routes');
    
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);
  });

  test('should return routes with required fields', async () => {
    const response = await request(app)
      .get('/api/climbing-routes');
    
    const route = response.body[0];
    
    // Check that each route has all required properties
    expect(route).toHaveProperty('id');
    expect(route).toHaveProperty('name');
    expect(route).toHaveProperty('grade');
    expect(route).toHaveProperty('type');
    expect(route).toHaveProperty('location');
    expect(route).toHaveProperty('description');
    expect(route).toHaveProperty('length');
    expect(route).toHaveProperty('bolts');
    expect(route).toHaveProperty('difficulty');
    expect(route).toHaveProperty('rating');
    expect(route).toHaveProperty('totalRatings');
    
    // Check data types
    expect(typeof route.id).toBe('number');
    expect(typeof route.name).toBe('string');
    expect(typeof route.grade).toBe('string');
    expect(typeof route.type).toBe('string');
  });

});