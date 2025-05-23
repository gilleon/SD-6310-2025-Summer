import request from 'supertest';
import app from './app.js';

test("get /api/mood returns json", () => {
    return request(app)
        .get('/api/mood')
        .expect('Content-Type', /json/)
        .expect(200);
});

describe("get api/mood", () =>{
    it('should return a mood and emoji and json', async () => {
    const res = await request(app).get('/api/mood');
    expect(res.body).toHaveProperty('mood');
    expect(res.body).toHaveProperty('emoji');
    expect(typeof res.body.mood).toBe("string");
    expect(typeof res.body.emoji).toBe("string");
    
    expect(200);
});
});

