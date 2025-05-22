import request from "supertest";
import app from './app.js';

// describe will let me group a bunch of tests together
describe('/api/bighelp endpoint', () => {
    test('get /api/bighelp returns returns a response and message', async () => {
        const res = await request(app)
            .get('/api/bighelp')
            .expect(200)
            .expect('Content-Type', /json/);

        expect(res.body).toHaveProperty('response');
        expect(res.body).toHaveProperty('message',"You're welcome :)");
    });
})
