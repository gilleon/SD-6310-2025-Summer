
import app from '../app.js';
import request from 'supertest';
// Initialize agent for supertest request
let agent;

describe("GET /api/trivia Enpoint", () => {
    // Create instance of request agent prior to all tests running
    beforeAll(async () => {
        try {
            agent = request.agent(app);
        } catch(error) {    
            console.error(error);
        }
    });

    it("Should return 10 trivia questions and success message", async() => {
        // Simulate waiting 5 seconds for API too many requests
        setTimeout(async () => {
            const results = await agent.get("/api/trivia");
            expect(results.statusCode).toBe(200);
            expect(results.body.questions.length).toBe(10);
            expect(results.type).toBe("application/json");
            expect(results.body.message).toBe("Trivia Retrieved");
        }, 5000)
    });

    it("should return 429 Too Many Requests after repeated calls", async() => {
        await agent.get("/api/trivia");
        // No wait I Want to fail
        const results = await agent.get("/api/trivia");
        expect(results.statusCode).toBe(429);
        expect(results.header["retry-after"]).toBe("5");
        expect(results.body.questions).toBe(undefined);
        expect(results.type).toBe("application/json");
        expect(results.body.message).toBe("Rate Limit");
    });

    it("should return 20 trivia questions with url parameter specified", () => {
        // Simulate waiting 5 seconds for API too many requests
        setTimeout(async () => {

            const results = await agent.get("/api/trivia?numberOfQuestions=20");
            expect(results.statusCode).toBe(200);
            expect(results.body.questions.length).toBe(20);
            expect(results.type).toBe("application/json");
            expect(results.body.message).toBe("Trivia Retrieved");
        }, 5000)
    });
    it("should return maximum 50 questions with url paramter over 50", () => {
        // Simulate waiting 5 seconds for API too many requests
        setTimeout(async () => {

            const results = await agent.get("/api/trivia?numberOfQuestions=100");
            expect(results.statusCode).toBe(200);
            expect(results.body.questions.length).toBe(50);
            expect(results.type).toBe("application/json");
            expect(results.body.message).toBe("Trivia Retrieved");
        }, 5000)
    });
});