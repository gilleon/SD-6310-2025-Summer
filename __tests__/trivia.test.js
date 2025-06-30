import app from '../app.js'; 
import request from 'supertest';  
import jest from 'jest-mock';

// Initialize agent for supertest request
let agent;
let fetchSpy;

describe("Trivia API Tests", () => {
    // Create instance of request agent prior to all tests running
    beforeAll(async () => {
        try {
            agent = request.agent(app);
        } catch(error) {
                console.error(error);
        }
    });

    // EXISTING TESTS - External Trivia API (GET /api/trivia with external fetch)
    describe("GET /api/trivia External API Endpoint", () => {
        beforeEach(() => {
            fetchSpy = jest.spyOn(global, "fetch").mockImplementation(() =>
                Promise.resolve({
                    json: () =>
                    Promise.resolve({
                        response_code: 0,
                        results: Array(10).fill({
                            question: "Sample?",
                            correct_answer: "Yes",
                            incorrect_answers: ["No"],
                        }),
                    }),
                })
            );
        });

        afterEach(() => {
            global.fetch.mockRestore();
        });

        it("Should return 10 trivia questions and success message", async() => {
            const results = await agent.get("/api/trivia");
            expect(results.statusCode).toBe(200);
            expect(results.type).toBe("application/json");
            expect(results.body.questions).toBeDefined();
            expect(results.body.questions.length).toBe(10);
            expect(results.body.message).toBe("Trivia Retrieved");
            
            // Test specific expected values instead of just existence
            expect(results.body.questions[0]).toEqual({
                question: "Sample?",
                correct_answer: "Yes",
                incorrect_answers: ["No"]
            });
        });

        it("Should return 429 Too Many Requests after repeated calls", async() => {
            fetchSpy.mockImplementationOnce(() =>
                Promise.resolve({
                    json: () => Promise.resolve({
                        response_code: 5,
                        results: [],
                    }),
                })
            );

            const results = await agent.get("/api/trivia");
            expect(results.statusCode).toBe(429);
            expect(results.type).toBe("application/json");
            expect(results.header["retry-after"]).toBe("5");
            expect(results.body.questions).toBeUndefined();
            expect(results.body.message).toBe("Rate Limit");
        });

        it("Should return 20 trivia questions with url parameter specified", async () => {
            const numberOfQuestions = 20;
            fetchSpy.mockImplementationOnce(() =>
                Promise.resolve({
                    json: () => Promise.resolve({
                        response_code: 0,
                        results: Array(numberOfQuestions).fill({
                            question: "Sample?",
                            correct_answer: "Yes",
                            incorrect_answers: ["No"],
                        }),
                    }),
                })
            );
            const results = await agent.get(`/api/trivia?numberOfQuestions=${numberOfQuestions}`);
            expect(results.statusCode).toBe(200);
            expect(results.type).toBe("application/json");
            expect(results.body.questions.length).toBe(numberOfQuestions);
            expect(results.body.message).toBe("Trivia Retrieved");
            
            // Test expected values
            expect(results.body.questions.every(q => q.question === "Sample?")).toBe(true);
            expect(results.body.questions.every(q => q.correct_answer === "Yes")).toBe(true);
        });

        it("Should return maximum 50 questions with url parameter over 50", async () => {
            fetchSpy.mockImplementationOnce(() =>
                Promise.resolve({
                    json: () => Promise.resolve({
                        response_code: 0,
                        results: Array(50).fill({
                            question: "Sample?",
                            correct_answer: "Yes",
                            incorrect_answers: ["No"],
                        }),
                    }),
                })
            );
            const results = await agent.get("/api/trivia?numberOfQuestions=100");
            expect(results.statusCode).toBe(200);
            expect(results.type).toBe("application/json");
            expect(results.body.questions.length).toBe(50);
            expect(results.body.message).toBe("Trivia Retrieved");
            
            // Test expected maximum value
            expect(results.body.questions.length).toBeLessThanOrEqual(50);
        });
    });
});