import app from '../app.js'; 
import request from 'supertest';  
import jest from 'jest-mock';

import { 
    validateQuestionAmount, 
    TriviaGateway, 
} from '../controllers/triviaController.js';


let agent;
let fetchSpy;

describe("Trivia API Tests", () => {
    beforeAll(async () => {
        try {
            agent = request.agent(app);
        } catch(error) {
                console.error(error);
        }
    });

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
            
            expect(results.body.questions.length).toBeLessThanOrEqual(50);
        });
    });

    describe("GET /api/trivia/categories (New Endpoint)", () => {
        it("Should return list of trivia categories", async () => {
            const results = await agent.get("/api/trivia/categories");
            
            expect(results.statusCode).toBe(200);
            expect(results.body.message).toBe("Trivia categories retrieved successfully");
            expect(results.body.count).toBe(8);
            expect(Array.isArray(results.body.categories)).toBe(true);
            
            expect(results.body.categories[0]).toBe("General Knowledge");
            expect(results.body.categories).toContain("Science & Nature");
            expect(results.body.categories).toContain("Geography");
            expect(results.body.categories.length).toBe(8);
        });

        it("Should return correct data types", async () => {
            const results = await agent.get("/api/trivia/categories");
            
            expect(typeof results.body.count).toBe("number");
            expect(typeof results.body.message).toBe("string");
            expect(results.body.categories.every(cat => typeof cat === "string")).toBe(true);
        });
    });
    describe("Refactored Component Tests", () => {
        describe("validateQuestionAmount function", () => {
            it("Should return valid numbers as-is", () => {
                expect(validateQuestionAmount("5")).toBe(5);
                expect(validateQuestionAmount("20")).toBe(20);
                expect(validateQuestionAmount("1")).toBe(1);
            });

            it("Should default to 10 for invalid inputs", () => {
                expect(validateQuestionAmount("abc")).toBe(10);
                expect(validateQuestionAmount("-5")).toBe(10);
                expect(validateQuestionAmount("0")).toBe(10);
                expect(validateQuestionAmount(null)).toBe(10);
                expect(validateQuestionAmount(undefined)).toBe(10);
            });
        });

        describe("TriviaGateway", () => {
            it("Should correctly identify API errors", () => {
                expect(TriviaGateway.hasError({ response_code: 0 })).toBe(false);
                expect(TriviaGateway.hasError({ response_code: 1 })).toBe(true);
                expect(TriviaGateway.hasError({ response_code: 5 })).toBe(true);
            });

            it("Should translate error codes correctly", () => {
                const result = TriviaGateway.translateError("5");
                expect(result.message).toBe("Rate Limit");
                expect(result.status).toBe(429);

                const unknownResult = TriviaGateway.translateError("999");
                expect(unknownResult.message).toBe("An Unknown Error Occured");
                expect(unknownResult.status).toBe(500);
            });

            it("Should format success response correctly", () => {
                const mockData = {
                    results: [
                        { question: "Test?", correct_answer: "Yes", incorrect_answers: ["No"] }
                    ]
                };
                
                const result = TriviaGateway.formatSuccessResponse(mockData);
                expect(result.message).toBe("Trivia Retrieved");
                expect(result.questions).toEqual(mockData.results);
            });
        });
    });
});