import app from "../app.js";
import jest from "jest-mock";
import request from "supertest";

let agent;
let mockFetch;

describe("GET /api/trivia Enpoint", () => {
  beforeEach(() => {
    mockFetch = jest.spyOn(global, "fetch").mockImplementation(() =>
      Promise.resolve({
        json: () =>
          Promise.resolve({
            response_code: 0,
            results: Array(10).fill({
              difficulty: "easy",
              type: "multiple",
              category: "General Knowledge",
              question: "Sample?",
              correct_answer: "Yes",
              incorrect_answers: ["No"],
            }),
          }),
      })
    );
  });

  afterEach(() => {
    mockFetch.mockRestore();
  });

  beforeAll(async () => {
    try {
      agent = request.agent(app);
    } catch (error) {
      console.error(error);
    }
  });

  it("Should return 10 trivia questions and success message", async () => {
    const results = await agent.get("/api/trivia");
    expect(results.statusCode).toBe(200);
    expect(results.body.questions.length).toBe(10);
    expect(results.type).toBe("application/json");
    expect(results.body.message).toBe("Trivia Retrieved");
  });

  it("should return 429 Too Many Requests after repeated calls", async () => {
    mockFetch.mockImplementationOnce(() =>
      Promise.resolve({
        json: () =>
          Promise.resolve({ message: "Rate Limit", response_code: "5" }),
      })
    );

    const results = await agent.get("/api/trivia");
    expect(results.statusCode).toBe(429);
    expect(results.header["retry-after"]).toBe("5");
    expect(results.body.questions).toBe(undefined);
    expect(results.type).toBe("application/json");
    expect(results.body.message).toBe("Rate Limit");
  });

  //   it("should return 20 trivia questions with url parameter specified", () => {
  //     setTimeout(async () => {
  //       const results = await agent.get("/api/trivia?numberOfQuestions=20");
  //       expect(results.statusCode).toBe(200);
  //       expect(results.body.questions.length).toBe(20);
  //       expect(results.type).toBe("application/json");
  //       expect(results.body.message).toBe("Trivia Retrieved");
  //     }, 5000);
  //   });

  //   it("should return maximum 50 questions with url paramter over 50", async () => {
  //     const results = await agent.get("/api/trivia?numberOfQuestions=100");
  //     expect(results.statusCode).toBe(200);
  //     expect(results.body.questions.length).toBe(50);
  //     expect(results.type).toBe("application/json");
  //     expect(results.body.message).toBe("Trivia Retrieved");
  //   });
});
