import request from 'supertest';
import app from './app.js'; 

  
describe('GET /api/color', () => {

    test('should return a valid hex color code', async () => {
        const response = await request(app)
        .get('/api/color')
        .expect(200);

        const hexColorRegex = /^#[0-9A-F]{6}$/i;
        expect(response.body.color).toMatch(hexColorRegex);
    });
});

// Test for invalid endpoint
describe('GET /api/invalid-endpoint', () => {
    test('should return 404 for invalid endpoint', async () => {
        const response = await request(app)
        .get('/api/invalid-endpoint')
        .expect(404);

        expect(response.body.error).toBe('Not Found');
    });
});

// Test for invalid method
describe('POST /api/color', () => {
    test('should return 405 for invalid method', async () => {
        const response = await request(app)
        .post('/api/color')
        .expect(405);

        expect(response.body.error).toBe('Method Not Allowed');
    });
});