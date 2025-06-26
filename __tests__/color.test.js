import request from 'supertest';
import app from '../app.js'; 
import jest from "jest-mock";


const { describe, test, expect, beforeEach } = global;

describe('GET /api/color', () => {

    test('should return a valid hex color code', async () => {
        const response = await request(app)
        .get('/api/color')
        .expect(200);

        const hexColorRegex = /^#[0-9A-F]{6}$/i;
        expect(response.body.color).toMatch(hexColorRegex);
    });

    test('should return color from predefined list only', async () => {
        const expectedColors = [
            "#FF6B35", "#007BA7", "#228B22", "#6A0DAD",
            "#FF1493", "#F7931E", "#40E0D0", "#32CD32"
        ];

        const response = await request(app)
            .get('/api/color')
            .expect(200);

        expect(expectedColors).toContain(response.body.color);
    });
});

describe('GET /api/invalid-endpoint', () => {
    test('should return 404 for invalid endpoint', async () => {
        const response = await request(app)
        .get('/api/invalid-endpoint')
        .expect(404);
    });
});

describe('POST /api/color', () => {
    test('should return 405 for invalid method', async () => {
        const response = await request(app)
        .post('/api/color')
        .expect(405);

        expect(response.body.error).toBe('Method Not Allowed');
    });
});