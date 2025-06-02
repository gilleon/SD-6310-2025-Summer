import request from 'supertest';
import app from '../app.js';
let agent;


describe("GET api/mood Endpoint", () => {
    // Create instance of request agent prior to all tests running
    beforeAll(async () => {
        try {
            agent = request.agent(app);
        } catch(error) {    
            console.error(error);
        }
    });

    it("Should return a JSON Object", async () => {
        const res = await agent.get('/api/mood');
        expect(res.type).toBe("application/json");
    });

    it("Should return a Status 200", async () => {
        const res = await agent.get('/api/mood');
        expect(res.status).toBe(200);
    });

    it('Should return a mood', async () => {
        const res = await agent.get('/api/mood');
        expect(res.body).toHaveProperty('mood');
        expect(typeof res.body.mood).toBe("string");
    });
    
    it('Should return a emoji', async () => {
        const res = await agent.get('/api/mood');
        expect(res.body).toHaveProperty('emoji');
        expect(typeof res.body.emoji).toBe("string");
    });
});

