import app from '../app.js'; 
import request from 'supertest';  
import jest from 'jest-mock';

// Mock the database setup using the pattern from other test files
const mockDb = {
    any: jest.fn(),
    one: jest.fn(),
    oneOrNone: jest.fn(),
    none: jest.fn(),
};

// Mock setupDatabase function
jest.mock('../dbSetup.js', () => {
    return jest.fn(() => mockDb);
});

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

    // Reset mocks before each test
    beforeEach(() => {
        jest.clearAllMocks();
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
            
            // Test specific expected values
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
            expect(results.body.questions.length).toBe(20);
            expect(results.body.message).toBe("Trivia Retrieved");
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
        });
    });

    // NEW TESTS - Database CRUD Operations with proper mocking
    describe("Trivia Database Operations (Mocked)", () => {
        it("GET /api/trivia/activities returns mocked trivia activities", async () => {
            // Mock database response
            const mockActivities = [
                {
                    id: 1,
                    question: "What is the capital of France?",
                    correct_answer: "Paris",
                    incorrect_answers: ["London", "Berlin", "Madrid"],
                    category: "Geography",
                    difficulty: "easy",
                    points: 5
                },
                {
                    id: 2,
                    question: "What is 2+2?",
                    correct_answer: "4", 
                    incorrect_answers: ["3", "5", "6"],
                    category: "Math",
                    difficulty: "easy",
                    points: 5
                }
            ];

            mockDb.any.mockResolvedValue(mockActivities);

            const res = await request(app).get('/api/trivia/activities');
            
            expect(res.statusCode).toBe(200);
            expect(res.body.message).toBe("Trivia activities retrieved successfully");
            expect(res.body.count).toBe(2);
            expect(res.body.activities).toEqual(mockActivities);
            expect(res.body.activities[0].question).toBe("What is the capital of France?");
            expect(res.body.activities[1].correct_answer).toBe("4");
        });

        it("POST /api/trivia/activities creates new trivia activity", async () => {
            const newTrivia = {
                id: 3,
                question: "What is the largest planet?",
                correct_answer: "Jupiter",
                incorrect_answers: ["Saturn", "Earth", "Mars"],
                category: "Science",
                difficulty: "medium",
                points: 10
            };

            mockDb.one.mockResolvedValue(newTrivia);

            const postData = {
                question: "What is the largest planet?",
                correct_answer: "Jupiter",
                incorrect_answers: ["Saturn", "Earth", "Mars"],
                category: "Science",
                difficulty: "medium",
                points: 10
            };

            const res = await request(app)
                .post('/api/trivia/activities')
                .send(postData);

            expect(res.statusCode).toBe(201);
            expect(res.body.message).toBe("Trivia activity created successfully");
            expect(res.body.activity.question).toBe("What is the largest planet?");
            expect(res.body.activity.correct_answer).toBe("Jupiter");
            expect(res.body.activity.category).toBe("Science");
        });

        it("POST /api/trivia/activities validates required fields", async () => {
            const incompleteData = {
                question: "Incomplete question"
                // Missing required fields
            };

            const res = await request(app)
                .post('/api/trivia/activities')
                .send(incompleteData);

            expect(res.statusCode).toBe(400);
            expect(res.body.message).toContain("Missing required fields");
        });

        it("GET /api/trivia/activities/:id returns specific trivia", async () => {
            const mockActivity = {
                id: 1,
                question: "What is the capital of Spain?",
                correct_answer: "Madrid",
                incorrect_answers: ["Barcelona", "Seville", "Valencia"],
                category: "Geography",
                difficulty: "easy",
                points: 5
            };

            mockDb.oneOrNone.mockResolvedValue(mockActivity);

            const res = await request(app).get('/api/trivia/activities/1');
            
            expect(res.statusCode).toBe(200);
            expect(res.body.message).toBe("Trivia activity retrieved successfully");
            expect(res.body.activity).toEqual(mockActivity);
            expect(res.body.activity.correct_answer).toBe("Madrid");
        });

        it("GET /api/trivia/activities/:id returns 404 for non-existent ID", async () => {
            mockDb.oneOrNone.mockResolvedValue(null);

            const res = await request(app).get('/api/trivia/activities/999');
            
            expect(res.statusCode).toBe(404);
            expect(res.body.message).toContain("not found");
        });
    });
});