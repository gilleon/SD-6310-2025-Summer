
import request from "supertest";
import app from './app.js';

describe('/api/shorts-weather endpoint', () => {
    test('GET /api/shorts-weather returns 200', async () => {
        const res = await request(app)
            .get('/api/shorts-weather')
            .expect(200)
    });
    test('GET /api/shorts-weather returns a message', async () => {
        const response = await request(app)
            .get('/api/shorts-weather')
            .query({ temp: 90 });
        expect(response.status).toBe(200);
        expect(response.body).toEqual({
            temperature: 90,
            recommendation: 'Short everything! Sunscreen, shade, and an ice bath are definitely in order.',
        });
    });
    test('GET /api/shorts-weather returns "NaN" ', () => {
        const response = await request(app)
            .get('/api/shorts-weather')
            .query({ temp: "Q" });
        expect(response.status).toBe(400);
        expect(response.body).toEqual({
            temperature: '90',
            recommendation: 'NaN',
        });
    });

})