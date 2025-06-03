
import request from "supertest";
import app from './app.js';

describe('/api/shorts-weather endpoint', () => {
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

    test('GET /api/shorts-weather returns "NaN" ', async () => {
        const response = await request(app)
            .get('/api/shorts-weather')
            .query({ temp: 'Q' });
        
        expect(response.status).toBe(400);
        expect(response.body).toEqual({
            temperature: 'Q',
            recommendation: 'NaN',
        });
    });

    test ('GET /api/shorts-weather returns ↓ when temp is unspecified range', async () => {
        const response = await request(app)
            .get('/api/shorts-weather')
            .query({ temp: -40 })
        expect(response.status).toBe(200);
        expect(response.body).toEqual({
            temperature: -40,
            recommendation: "No shorts recommendation for this temperature."
        });
    });

    test ('GET /api/shorts-weather returns ↓ message when temp > 75 && < 90', async () => {
        const response = await request(app)
            .get('/api/shorts-weather')
            .query({ temp: 80 })
        expect(response.status).toBe(200);
        expect(response.body).toEqual({
            temperature: 80,
            recommendation: "It is definitely shorts weather! Short pants and short sleeves are recommended, as is a hat."
        });
    });

    test ('GET /api/shorts-weather returns ↓ message when temp > 68 && < 75', async () => {
        const response = await request(app)
            .get('/api/shorts-weather')
            .query({ temp: 70 })
        expect(response.status).toBe(200);
        expect(response.body).toEqual({
            temperature: 70,
            recommendation: "Maybe not shorts weather... Have you considered capris and a light jacket?"
        });
    });

    test ('GET /api/shorts-weather returns ↓ message when temp < 68', async () => {
        const response = await request(app)
            .get('/api/shorts-weather')
            .query({ temp: 60 })
        expect(response.status).toBe(200);
        expect(response.body).toEqual({
            temperature: 60,
            recommendation: "You would be happiest with pants I think"
        });
    });

    test ('GET /api/shorts-weather returns ↓ when temp < 0', async () => {
        const response = await request(app)
            .get('/api/shorts-weather')
            .query({ temp: 0 })
        expect(response.status).toBe(200);
        expect(response.body).toEqual({
            temperature: 0,
            recommendation: "May I suggest the great indoors?"
        });
    });
})