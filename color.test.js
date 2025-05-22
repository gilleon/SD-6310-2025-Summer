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
